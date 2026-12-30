# 첨부 파일 일괄 다운로드(ExmentAttachmentExport·공식 플러그인)
데이터 목록에서 표시하고 있는 데이터의 첨부 파일을 하나의 zip으로 다운로드하는 플러그인입니다. 무료입니다.

※공개 준비 중입니다(0.1.0). 공개되면 다른 공식 플러그인과 마찬가지로 "기능 관리"의 "무료 공식 플러그인"과 [GitHub의 Releases](https://github.com/exceedone/exment-plugins/releases)에서 넣을 수 있습니다([공식 플러그인과 팩 목록](/ko/plugin_official)).

- 이름: Exment Plugin Attachment Export(첨부 파일 일괄 다운로드). 내부 이름은 `ExmentAttachmentExport`, 종류는 내보내기입니다.
- 소스 코드: [exceedone/exment-plugins(attachment-export)](https://github.com/exceedone/exment-plugins/tree/main/attachment-export)
- 개발 중입니다(0.1.0).

## 할 수 있는 것
- 목록에서 좁힌 데이터(뷰의 필터와 검색 그대로)의 데이터 첨부 파일과, 파일 열·이미지 열의 파일을 하나의 zip으로 만듭니다.
- zip 안은 데이터별 폴더(`제목_ID/`)입니다. 같은 폴더에 같은 이름의 파일이 있을 때는 번호를 붙입니다(`a (2).pdf`). `_README.txt` 에 파일 수와 크기를 씁니다.
- 그 사람이 볼 수 있는 데이터의 파일만 들어갑니다.

## 이런 회사에 맞습니다
- 영업 기회·계약·신청 등의 데이터에 붙인 서류를 한꺼번에 꺼내거나 넘기고 싶은 곳(감사·인수인계·고객에게 제출).

## 동작 요건
- Exment 7(PHP 8.2 이상, PHP의 zip 확장)

## 넣는 방법과 설정
1. 플러그인을 넣습니다([공식 플러그인과 팩 목록](/ko/plugin_official)). Exment SaaS에서는 마켓에서 넣습니다.
2. "관리자 설정" → "플러그인" → 이 플러그인에서 사용할 테이블(`target_tables`)을 선택합니다.

| 설정 | 초기값 | 내용 |
| --- | --- | --- |
| 1회 zip의 파일 수 상한(`max_files`) | 2000 | 넘으면 그 시점에서 zip을 멈추고 `_README.txt` 에 씁니다 |
| 1회 zip의 크기 상한(MB)(`max_megabytes`) | 1024 | 서버의 임시 장소에서 이 크기까지 zip을 만듭니다 |

## 사용 방법
1. 테이블 목록에서 원하는 데이터로 좁힙니다.
2. "가져오기/내보내기" → [첨부 파일을 zip으로 다운로드]를 누릅니다.
3. zip을 열고 `_README.txt` 에서 수와 크기를 확인합니다.

## 자주 묻는 질문
| 곤란한 점 | 확인할 곳 |
| --- | --- |
| 버튼이 나오지 않는다 | 플러그인 설정에서 그 테이블을 선택했는지 |
| 중간까지만 들어 있다 | 상한에서 멈췄습니다(`_README.txt` 에 쓰여 있습니다). 목록을 좁혀서 나누어 다운로드합니다 |
| 클라우드 저장소(S3)의 파일 | zip을 만드는 동안만 임시 장소에 복사하고, 끝나면 지웁니다 |

## 관련 항목
- [데이터 가져오기/내보내기](/ko/data_import_export)
- [공식 플러그인과 팩 목록](/ko/plugin_official)
