type Tier = "z0" | "z1" | "z2" | "z3" | "z4";
type Point = readonly [longitude: number, latitude: number];
type Bounds = readonly [west: number, south: number, east: number, north: number];
interface Viewport {
    bbox: Bounds;
    width: number;
    height: number;
}
interface PixelWindow {
    x: number;
    y: number;
    width: number;
    height: number;
}
type Geometry = {
    type: "Point";
    coordinates: Point;
} | {
    type: "MultiLineString";
    coordinates: Point[][];
} | {
    type: "MultiPolygon";
    coordinates: Point[][][];
};
type DatasetKind = "vector" | "raster" | "table";
type DatasetOperation = "features" | "pixels" | "grid" | "samples" | "rows";
interface DatasetSummary {
    id: string;
    title: string;
    description: string;
    theme: string;
    kind: DatasetKind;
    bbox: Bounds | null;
    related_to?: string;
}
interface Snapshot {
    version?: string;
}
interface PageRequest extends Snapshot {
    limit?: number;
    cursor?: string;
}
interface DatasetFilter extends PageRequest {
    kind?: DatasetKind;
    theme?: string;
    q?: string;
    bbox?: Bounds;
    related_to?: string;
}
interface Page {
    version: string;
    status: "OK" | "EMPTY" | "TRUNCATED";
    next_cursor: string | null;
}
interface DatasetsResponse extends Page {
    count: number;
    datasets: DatasetSummary[];
}
interface DatasetResponse {
    status: "OK";
    version: string;
    dataset: Dataset;
}
interface Field {
    type: "string" | "integer" | "number";
    title: string;
}
interface Relation {
    dataset: string;
    type: "one_to_many" | "many_to_one";
}
interface DatasetBase extends DatasetSummary {
    spec: 1;
    owner: string;
    source: {
        name: string;
        date: string | null;
        license?: string;
        attribution: string;
    };
    operations: DatasetOperation[];
    relations: Relation[];
}
type TierMap<T> = Partial<Record<Tier, T>>;
interface SpatialDataset extends DatasetBase {
    crs: "EPSG:4326";
    native_tier?: Tier;
    coverage?: string;
    metadata: TierMap<{
        count: number;
        bbox: Bounds;
    }>;
}
interface VectorDataset extends SpatialDataset {
    kind: "vector";
    tiers: TierMap<{
        resolution: number;
    }>;
    /** 混合图层的卡片标为 Geometry。要素仍按各自的 geometry.type 解析。 */
    geometry: Geometry["type"] | "Geometry";
    fields: Record<string, Field>;
}
interface RasterDataset extends SpatialDataset {
    kind: "raster";
    bands?: string[];
    times?: string[];
    tiers: TierMap<{
        resolution: number;
        tile_degrees: number;
    }>;
    unit: string;
    vertical_datum?: string;
    dtype: string;
    nodata: number;
    resampling: "nearest" | "bilinear";
    value_type: "continuous" | "categorical";
}
interface TableDataset extends DatasetBase {
    kind: "table";
    related_to: string;
    fields: Record<string, Field>;
    metadata: {
        count: number;
        start: string;
        end: string;
    };
}
type Dataset = VectorDataset | RasterDataset | TableDataset;
type Scalar = string | number;
type Attributes = Record<string, Scalar | null>;
type Comparison = Partial<Record<"eq" | "lt" | "lte" | "gt" | "gte", Scalar>>;
interface Selection extends PageRequest {
    /** 省略表示不限制，显式传入时需要 1 到 200 个不同的稳定要素 ID。 */
    feature_ids?: readonly string[];
    filters?: Record<string, Scalar | Comparison>;
    fields?: readonly string[];
}
type Options = Snapshot & {
    tier?: Tier | "auto";
};
type GeometryMode = "full" | "none" | "clip";
type FeatureRequest = Selection & Options & {
    time?: string;
} & ({
    bbox: Bounds;
    point?: never;
    view?: never;
    geometry?: GeometryMode;
} | {
    view: Viewport;
    point?: never;
    bbox?: never;
    geometry?: GeometryMode;
} | {
    point?: Point;
    bbox?: never;
    view?: never;
    geometry?: "full" | "none";
});
interface GeoFeature {
    type: "Feature";
    id: string;
    properties: Attributes;
    /** geometry: "none" 时保留此键，值为 null。 */
    geometry: Geometry | null;
}
interface FeatureBatch extends Page {
    has_previous?: true;
    dataset_id: string;
    type: "FeatureCollection";
    tier: Tier;
    selection: "native" | "explicit" | "view";
    resolution: number;
    detail_limited?: boolean;
    clipped: boolean;
    geometry_mode: GeometryMode;
    count: number;
    features: GeoFeature[];
}
interface RowRequest extends Selection {
    /** UTC 日历日期，包含 start，不含 end。 */
    start?: string;
    end?: string;
}
interface DataRow {
    feature_id: string;
    time: string;
    values: Attributes;
}
interface RowBatch extends Page {
    has_previous?: true;
    dataset_id: string;
    rows: DataRow[];
}
interface Slice {
    band?: string;
    time?: string;
}
interface SampleRequest extends Options, Slice {
    points: readonly Point[];
}
interface GridRequest extends Options, Slice, Viewport {
    window?: PixelWindow;
}
interface RasterReading extends Slice {
    version: string;
    dataset_id: string;
    tier: Tier;
    resolution: number;
    unit: string;
    vertical_datum?: string;
}
type Sample = {
    status: "OK";
    value: number;
} | {
    status: "NODATA" | "OUT_OF_COVERAGE";
    value: null;
};
interface SampleResponse extends RasterReading {
    status: Sample["status"] | "PARTIAL";
    selection: "finest" | "explicit";
    samples: Sample[];
}
interface GridResponse extends RasterReading {
    status: "OK" | "PARTIAL" | "EMPTY";
    selection: "view" | "explicit";
    detail_limited: boolean;
    resampling: RasterDataset["resampling"];
    view: Viewport;
    window?: PixelWindow;
    valid_count: number;
    values: (number | null)[][];
}

type ObjectMap = Record<string, unknown>;
type Target = {
    op: "datasets";
} | {
    op: "dataset" | DatasetOperation;
    id: string;
};
/** 一个逻辑读取的页面或栅格块。request_id 在同一次自动分块、分页中保持不变。 */
type GeoOperation = Target & {
    request_id: string;
    params: ObjectMap;
};
/** 仅接收宿主本机入口的结果。凭据、临时下载地址和上游协议留在 Runtime。 */
interface GeoRuntime {
    call: (operation: GeoOperation, signal: AbortSignal) => Promise<unknown>;
    signal?: AbortSignal;
}

declare const DTYPE: {
    uint8: Uint8ArrayConstructor;
    uint16: Uint16ArrayConstructor;
    int16: Int16ArrayConstructor;
    int32: Int32ArrayConstructor;
    float32: Float32ArrayConstructor;
    float64: Float64ArrayConstructor;
};
type RasterDType = keyof typeof DTYPE;
type RasterValues = InstanceType<(typeof DTYPE)[RasterDType]>;
declare const RasterMask: {
    readonly OUT_OF_COVERAGE: 0;
    readonly OK: 1;
    readonly NODATA: 2;
};
interface PixelRequest {
    bbox: Bounds;
    tier?: Tier | "auto";
    version?: string;
    band?: string;
    time?: string;
}
interface PixelBlock {
    dataset_id: string;
    version: string;
    tier: Tier;
    band?: string;
    time?: string;
    selection?: "native" | "explicit";
    resolution: number;
    unit: string;
    vertical_datum?: string;
    dtype: RasterDType;
    nodata: number;
    crs: "EPSG:4326";
    requested_bbox: Bounds;
    /** 向外对齐到原生格网后的整幅范围。 */
    bbox: Bounds;
    width: number;
    height: number;
    /** 整幅左上角的仿射变换 [dx,0,west,0,-dy,north]。跨日界线的经度按列连续展开。 */
    transform: readonly [number, number, number, number, number, number];
    window: PixelWindow;
    status: "OK" | "PARTIAL" | "EMPTY";
    valid_count: number;
    /** 北到南逐行，元素下标为块内 row * window.width + col。 */
    values: RasterValues;
    /** 同 values 排列，逐像元取值见 RasterMask。 */
    mask: Uint8Array;
}
/** 全图与单块的结构相同，全图 window 覆盖整个 bbox。 */
type PixelData = PixelBlock;

declare class GeoError extends Error {
    readonly status: string;
    readonly httpStatus?: number | undefined;
    readonly dataVersion?: string | null | undefined;
    readonly platformCode?: number | undefined;
    readonly retryable?: boolean | undefined;
    readonly name = "GeoError";
    constructor(status: string, message: string, httpStatus?: number | undefined, dataVersion?: string | null | undefined, platformCode?: number | undefined, retryable?: boolean | undefined);
}

declare class GeoClient {
    #private;
    constructor(runtime: GeoRuntime);
    /** 返回目录的一页。按需迭代完整目录可用 listDatasetPages。 */
    listDatasets(filter?: DatasetFilter): Promise<DatasetsResponse>;
    listDatasetPages(filter?: DatasetFilter): AsyncGenerator<DatasetsResponse>;
    getDataset(id: string, options?: Snapshot): Promise<DatasetResponse>;
    /** 自动按原生格网分块，无插值。块内窗口坐标相对整幅对齐范围。 */
    readPixelBlocks(id: string, body: PixelRequest): AsyncGenerator<PixelBlock>;
    /** 自动拼接原生窗口。值和掩膜合计超过 128 MiB 时请改用 readPixelBlocks。 */
    readPixels(id: string, body: PixelRequest): Promise<PixelData>;
    /** 统一按要素读取。geometry 为 none 时仍返回 Feature，geometry 字段为 null。 */
    readFeatureBatches(id: string, body?: FeatureRequest): AsyncGenerator<FeatureBatch>;
    readFeatures(id: string, body?: FeatureRequest): Promise<FeatureBatch>;
    readRowBatches(id: string, body?: RowRequest): AsyncGenerator<RowBatch>;
    readRows(id: string, body?: RowRequest): Promise<RowBatch>;
    sample(id: string, body: SampleRequest): Promise<SampleResponse>;
    readGrid(id: string, body: GridRequest): Promise<GridResponse>;
}

type GeoDataClient = Pick<GeoClient, keyof GeoClient>;
/** 仅使用 Flow 项目的身份，signal 取消整个逻辑读取（包括自动翻页和分块）。 */
declare function createGeo({ signal, onProgress }?: RuntimeCallOptions): GeoDataClient;
/** 发现数据集，读取矢量、栅格和关联表。大范围读取请使用对应的批次或分块迭代器。 */
declare const geo: GeoDataClient;

/** Local GeoJSON, Geo grid and optionally Geo rows. Paths are relative to the scene. */
interface AtlasLayer {
    source: string;
    label?: string;
    value?: string;
    rows?: string;
    time?: string;
    domain?: readonly [number, number];
    palette?: readonly string[];
    color?: string;
    stroke?: string;
    lineWidth?: number;
    radius?: number;
    opacity?: number;
    fromMs?: number;
    toMs?: number;
}
interface AtlasKeyframe {
    atMs: number;
    center?: readonly [longitude: number, latitude: number];
    zoom?: number;
    /** Rotation around the centre of a relief grid, in degrees. */
    heading?: number;
}
interface AtlasScene {
    layers: readonly AtlasLayer[];
    view?: 'map' | 'globe' | 'relief';
    title?: string;
    attribution?: string;
    background?: string;
    bbox?: readonly [west: number, south: number, east: number, north: number];
    camera?: readonly AtlasKeyframe[];
    width?: number;
    height?: number;
    durationMs?: number;
    fps?: number;
    /** Freeze the page at this time instead of playing it. */
    stillMs?: number;
}
interface AtlasBuildInput {
    /** JSON scene path, or an inline scene with files under the current working directory. */
    scene: string | AtlasScene;
    /** New HTML file in an existing directory. */
    out: string;
}
interface AtlasBuildResult {
    out: string;
    width: number;
    height: number;
    durationMs: number;
    fps: number;
    version: string | null;
    layers: {
        kind: 'vector' | 'grid';
        count: number;
        valid?: number;
        matched?: number;
    }[];
    bytes: number;
}
declare const messages$1: {
    readonly INVALID_ARGUMENT: readonly ["请检查场景文件、图层和输出路径。", "Check the scene, layers and output path."];
    readonly CLI_UNAVAILABLE: readonly ["找不到 atlas 命令。请在支持 Atlas 的 Flow 沙箱中运行。", "Cannot start atlas. Run in an Atlas-enabled Flow sandbox."];
    readonly ABORTED: readonly ["已取消生成地图页面。", "Map page build cancelled."];
    readonly INVALID_RESPONSE: readonly ["Atlas 返回的页面信息不完整。", "Incomplete Atlas build result."];
    readonly INVALID_DATA: readonly ["请检查本地图层的几何、字段和格网。", "Check local geometry, fields and grids."];
    readonly INCOMPLETE: readonly ["数据不完整，请读完全部分页或窗口。", "Load all pages or windows before rendering."];
    readonly VERSION_MISMATCH: readonly ["请使用同一版 Geo 数据。", "Use a single Geo snapshot."];
    readonly PATH_ERROR: readonly ["请检查文件范围、读写权限和输出文件名。", "Check path boundaries, permissions and output name."];
    readonly LIMIT_EXCEEDED: readonly ["请缩小数据或画布范围。", "Reduce the input size or canvas dimensions."];
    readonly BUILD_FAILED: readonly ["生成地图页面失败。", "Map page build failed."];
};
declare class AtlasError extends Error {
    readonly code: keyof typeof messages$1;
    readonly exitCode?: number | undefined;
    constructor(code: keyof typeof messages$1, exitCode?: number | undefined);
}
/** Local build only. Recording and uploading are separate, explicit calls. */
declare function build(input: AtlasBuildInput, options?: {
    signal?: AbortSignal;
}): Promise<AtlasBuildResult>;
declare const atlas: {
    build: typeof build;
};

interface RuntimeCallOptions {
    signal?: AbortSignal;
    /** 每条命令进度触发一次。回调失败不会改变录制结果。 */
    onProgress?: (message: string) => void;
}
interface HtmlToVideoInput {
    /** HTTP(S) 地址、站点目录或 HTML 文件。开发模式会上传整个站点目录。 */
    target: string;
    width?: number;
    height?: number;
    fps?: number;
    durationMs?: number;
    /** 至多十个非负毫秒数，支持小数。 */
    screenshotsMs?: readonly number[];
    /** 下载到本地。省略时只返回平台结果。 */
    out?: string;
}
interface HtmlToVideoResult {
    video_url: string;
    mp4_url?: string;
    width?: number;
    height?: number;
    fps?: number;
    duration_ms?: number;
    screenshot_urls?: string[];
    blank?: number;
    jank?: number;
    console?: Record<string, string[]>;
    out?: string;
}
declare const messages: {
    readonly INVALID_ARGUMENT: readonly ["请检查录制目标和录制参数。", "Check the recording target and options."];
    readonly CLI_UNAVAILABLE: readonly ["当前环境无法启动 html-to-video。", "Cannot start html-to-video in this environment."];
    readonly NOT_ON_PLATFORM: readonly ["请在花生 Flow 沙箱中录制网页。", "Record HTML inside a Huasheng Flow sandbox."];
    readonly ABORTED: readonly ["录制调用已中断，请先核对结果。", "Recording interrupted. Check the result before retrying."];
    readonly COMMAND_FAILED: readonly ["网页录制命令失败，请先核对任务状态。", "Recording command failed. Check the job status before retrying."];
    readonly DOWNLOAD_FAILED: readonly ["录制成功，下载失败。请用已有地址下载。", "Recording succeeded but the download failed. Use the returned URL."];
    readonly INVALID_RESPONSE: readonly ["未收到有效录制回执，请先核对任务状态。", "Invalid recording response. Check the job status before retrying."];
};
declare class HtmlToVideoError extends Error {
    readonly code: keyof typeof messages;
    readonly exitCode?: number | undefined;
    /** 下载失败时仍可复用已录制的视频，避免重复计费。 */
    readonly result?: HtmlToVideoResult | undefined;
    /** 平台明确返回的错误码，例如 -606 表示余额不足。 */
    readonly platformCode?: number | undefined;
    /** 平台给出的重试建议。缺失表示未知，SDK 不自动重试。 */
    readonly retryable?: boolean | undefined;
    constructor(code: keyof typeof messages, exitCode?: number | undefined, 
    /** 下载失败时仍可复用已录制的视频，避免重复计费。 */
    result?: HtmlToVideoResult | undefined, 
    /** 平台明确返回的错误码，例如 -606 表示余额不足。 */
    platformCode?: number | undefined, 
    /** 平台给出的重试建议。缺失表示未知，SDK 不自动重试。 */
    retryable?: boolean | undefined);
}
/** 按秒计费。调用一次只发起一次录制，结果不明时先核实再重试。 */
declare function htmlToVideo(input: HtmlToVideoInput, options?: RuntimeCallOptions): Promise<HtmlToVideoResult>;

export { AtlasError, GeoError, RasterMask as GeoRasterMask, HtmlToVideoError, atlas, createGeo, geo, htmlToVideo };
export type { AtlasBuildInput, AtlasBuildResult, AtlasKeyframe, AtlasLayer, AtlasScene, GeoDataClient, HtmlToVideoInput, HtmlToVideoResult, RuntimeCallOptions };
