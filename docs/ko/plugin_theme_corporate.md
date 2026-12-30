# 기업 테마(ExmentThemeCorporate·공식 플러그인)
회사 사이트나 사내 포털용 사이트 외관(테마)입니다. 무료입니다.

※공개 준비 중입니다(0.1.0). 공개되면 다른 공식 플러그인과 마찬가지로 "기능 관리"의 "무료 공식 플러그인"과 [GitHub의 Releases](https://github.com/exceedone/exment-plugins/releases)에서 넣을 수 있습니다([공식 플러그인과 팩 목록](/ko/plugin_official)).

- 이름: Exment Plugin Theme Corporate(기업). 내부 이름은 `ExmentThemeCorporate`, 종류는 테마입니다.
- 소스 코드: [exceedone/exment-plugins(theme-corporate)](https://github.com/exceedone/exment-plugins/tree/main/theme-corporate)
- 개발 중입니다(0.1.0).

## 할 수 있는 것
- 진한 파란색, 남색 왼쪽 메뉴, 강조색의 가는 선이 들어간 흰색 헤더.
- 회사 푸터: 사이트 이름·연도·링크(`theme.json` 의 `settings.footer_links`).
- 2단 로그인 화면: 왼쪽에 그림, 오른쪽에 입력. 스마트폰에서는 그림이 위쪽의 띠가 됩니다.
- 다크 모드에서도 테마의 색을 유지합니다.

## 동작 요건
- Exment 7.3.3 이상. 기능 관리에서 "메뉴를 업무와 관리로 나누기"이 켜져 있어야 합니다.

## 넣는 방법
1. 플러그인을 넣습니다([공식 플러그인과 팩 목록](/ko/plugin_official)).
2. "외관"에서 "기업 (Corporate)"을 선택합니다.

## 바꿀 수 있는 것
| 파일 | 내용 |
| --- | --- |
| `theme.json` | 원래 테마(standard), 색(`variables`), 스타일시트(`css`), 푸터 링크(`settings`) |
| `views/admin/partials/footer.blade.php` | 회사 푸터 |
| `assets/corporate.css` | 헤더·왼쪽 메뉴·푸터·로그인 화면 |
| `assets/login.svg` | 로그인 화면의 그림 |

색이나 링크를 회사에 맞출 때는 이것들을 고친 zip을 다시 넣습니다.

## 관련 항목
- [공식 플러그인과 팩 목록](/ko/plugin_official)
