export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CompareFacesInput {
	/** 기준 사진입니다. 신분증 사진이나 등록된 회원 사진을 보냅니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
	/** 비교 사진입니다. 지금 찍은 셀피를 보냅니다. 여러 장을 비교하려면 아래 번호 붙은 이름을 함께 쓰거나 대신 씁니다. */
	compare_image: Buffer | Uint8Array | Blob | { path: string };
	/** 여러 장 비교의 첫 번째 사진입니다. */
	compare_image1?: Buffer | Uint8Array | Blob | { path: string };
	/** 여러 장 비교의 두 번째 사진입니다. 같은 방식으로 `compare_image10`까지, 비교 사진은 모두 합쳐 최대 10장입니다. */
	compare_image2?: Buffer | Uint8Array | Blob | { path: string };
	/** 같은 사람으로 판정할 기준 점수 `0.2`~`0.8`, 기본값 `0.4`. 높을수록 엄격합니다. */
	threshold?: number;
}
/** 얼굴 유사도 비교 */
export function compareFaces(input: CompareFacesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface DetectFacesInput {
	/** 얼굴을 찾을 이미지 한 장입니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
	/** 얼굴 인식 기준 점수 `0`~`0.9`, 기본값 `0.5`. 범위를 벗어나면 `필수 입력값을 넣어 주세요.`로 중단됩니다. */
	threshold?: number;
	/** `1`이면 얼굴마다 특징 정보를 함께 담습니다. 생략하거나 `0`이면 위치·좌표·점수만 돌려줍니다. */
	use_feature?: string;
}
/** 이미지 얼굴 인식 */
export function detectFaces(input: DetectFacesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface BlurFacesInput {
	/** 얼굴을 가릴 이미지 파일 한 장입니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
	/** 얼굴 인식 민감도 `0`~`0.9`, 기본값 `0.5`. 작을수록 더 많은 얼굴을 가립니다. 범위를 벗어나면 `필수 입력값을 넣어 주세요.`로 중단됩니다. */
	threshold?: number;
}
/** 얼굴 모자이크 처리 */
export function blurFaces(input: BlurFacesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	compareFaces(input: CompareFacesInput, options?: ApickOptions): Promise<ApickResponse>;
	detectFaces(input: DetectFacesInput, options?: ApickOptions): Promise<ApickResponse>;
	blurFaces(input: BlurFacesInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof compareFaces;
export default main;
