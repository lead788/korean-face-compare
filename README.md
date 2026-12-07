# korean-face-compare — 얼굴 인식·유사도·모자이크 (Face detection, similarity and blur)

[![npm](https://img.shields.io/npm/v/korean-face-compare.svg)](https://www.npmjs.com/package/korean-face-compare) [![license](https://img.shields.io/npm/l/korean-face-compare.svg)](LICENSE)

**이미지 속 얼굴을 인식하고 두 얼굴의 유사도를 비교하며 모자이크 처리하는 Node.js 라이브러리.** Detect faces, compare two faces and blur faces in images.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare) · [개발가이드](https://apick.app/dev_guide/face_similarity?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-face-compare
```

```js
const { compareFaces } = require('korean-face-compare');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await compareFaces({ image: 'sample-image', compare_image: 'sample-compare_image' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await compareFaces({ image: 'sample-image', compare_image: 'sample-compare_image' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**얼굴 유사도 비교** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/face_similarity/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg \
  -F compare_image=@./sample.jpg
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/face_similarity \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg \
  -F compare_image=@./sample.jpg
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [얼굴 유사도 비교 개발가이드](https://apick.app/dev_guide/face_similarity?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-face-compare` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-face-compare').compareFaces({'image':'sample-image','compare_image':'sample-compare_image'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { compareFaces } = require('korean-face-compare');

const result = await compareFaces({ image: 'sample-image', compare_image: 'sample-compare_image' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `compareFaces()` | 얼굴 유사도 비교 | 10P |
| `detectFaces()` | 이미지 얼굴 인식 | 10P |
| `blurFaces()` | 얼굴 모자이크 처리 | 20P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `compareFaces(input, options?)` — 얼굴 유사도 비교

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 기준 사진입니다. 신분증 사진이나 등록된 회원 사진을 보냅니다. |
| `compare_image` | file | 필수 | 비교 사진입니다. 지금 찍은 셀피를 보냅니다. 여러 장을 비교하려면 아래 번호 붙은 이름을 함께 쓰거나 대신 씁니다. |
| `compare_image1` | file | 선택 | 여러 장 비교의 첫 번째 사진입니다. |
| `compare_image2` | file | 선택 | 여러 장 비교의 두 번째 사진입니다. 같은 방식으로 `compare_image10`까지, 비교 사진은 모두 합쳐 최대 10장입니다. |
| `threshold` | number | 선택 | 같은 사람으로 판정할 기준 점수 `0.2`~`0.8`, 기본값 `0.4`. 높을수록 엄격합니다. |

응답 예시:

```json
{
  "data": {
    "similarity": 0.6213,
    "is_match": true,
    "level": "높음",
    "threshold": 0.4,
    "best_index": 1,
    "base_face": {
      "face_count": 1,
      "face_crop": [
        [
          288.4,
          61.2
        ],
        [
          370.9,
          168.7
        ]
      ],
      "det_score": 0.7762
    },
    "results": [
      {
        "index": 1,
        "face_found": true,
        "similarity": 0.6213,
        "is_match": true,
        "level": "높음",
        "face": {
          "face_count": 1,
          "face_crop": [
            [
              402.1,
              188.6
            ],
            [
              611.5,
              455
            ]
          ],
          "det_score": 0.8921
        }
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 812,
    "pl_id": 108610
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 기준 이미지(image)가 없습니다. |
| 400 | - | 비교 이미지(compare_image)가 없습니다. |
| 400 | - | 비교 이미지는 한 번에 10장까지 보낼 수 있습니다. |
| 400 | - | 이미지 형식의 파일만 보낼 수 있습니다. |
| 400 | - | 판정 기준(threshold)은 0.2 ~ 0.8 사이 숫자여야 합니다. |
| 422 | - | 기준 이미지에서 얼굴을 찾지 못했습니다. … |
| 422 | - | 비교 이미지에서 얼굴을 찾지 못했습니다. … |
| 424 | - | 얼굴을 비교하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### `detectFaces(input, options?)` — 이미지 얼굴 인식

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 얼굴을 찾을 이미지 한 장입니다. |
| `threshold` | number | 선택 | 얼굴 인식 기준 점수 `0`~`0.9`, 기본값 `0.5`. 범위를 벗어나면 `필수 입력값을 넣어 주세요.`로 중단됩니다. |
| `use_feature` | string | 선택 | `1`이면 얼굴마다 특징 정보를 함께 담습니다. 생략하거나 `0`이면 위치·좌표·점수만 돌려줍니다. |

응답 예시:

```json
{
  "data": {
    "result": [
      {
        "landmark": [
          [
            429.3706970214844,
            280.9442138671875
          ],
          [
            458.5393371582031,
            280.26409912109375
          ],
          [
            443.2686462402344,
            295.4951171875
          ],
          [
            433.3480224609375,
            311.8315124511719
          ],
          [
            455.7586669921875,
            311.30450439453125
          ]
        ],
        "height": 472,
        "width": 742,
        "det_score": 0.8643505573272705,
        "face_crop": [
          [
            424.3706970214844,
            275.26409912109375
          ],
          [
            463.5393371582031,
            316.8315124511719
          ]
        ]
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 475,
    "pl_id": 108609
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 필수 입력값을 넣어 주세요. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |

### `blurFaces(input, options?)` — 얼굴 모자이크 처리

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 얼굴을 가릴 이미지 파일 한 장입니다. |
| `threshold` | number | 선택 | 얼굴 인식 민감도 `0`~`0.9`, 기본값 `0.5`. 작을수록 더 많은 얼굴을 가립니다. 범위를 벗어나면 `필수 입력값을 넣어 주세요.`로 중단됩니다. |

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 필수 입력값을 넣어 주세요. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**이미지는 어떻게 넘기나요?**

이미지는 `Buffer`, `Uint8Array`, `Blob` 또는 `{ path }` 형태로 전달합니다. 제한은 개발가이드를 확인하세요.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-id-image-verify | [npm](https://www.npmjs.com/package/korean-id-image-verify) | [GitHub](https://github.com/lead788/korean-id-image-verify) |
| korean-id-masking | [npm](https://www.npmjs.com/package/korean-id-masking) | [GitHub](https://github.com/lead788/korean-id-masking) |

## 링크

- [개발가이드](https://apick.app/dev_guide/face_similarity?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-face-compare)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
