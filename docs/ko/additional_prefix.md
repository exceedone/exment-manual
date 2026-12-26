# URL에 포함되는 "admin"의 변경·삭제
Exment 화면의 URL 앞에 붙는 값("/admin" 등)은 `.env`의 `ADMIN_ROUTE_PREFIX`로 정합니다.

- **v8.0의 설정 화면에서 새로 설치한 사이트**: 화면은 "app"입니다. 예: http://localhost/app . API는 `/api`입니다(아래의 "설정 화면의 앞부분 3개").
- **v7.2.1~v7.3에서 새로 설치한 사이트**: 기본으로는 아무것도 붙지 않습니다. 예: http://localhost
- **이전 버전으로 설치한 사이트**: "admin"이 붙어 있습니다(`ADMIN_ROUTE_PREFIX=admin`, 또는 설정이 없어 이전 기본값 그대로). 예: http://localhost/admin . 업데이트해도 바뀌지 않습니다.

이 매뉴얼의 URL은 아무것도 붙지 않는 기본 설정으로 적었습니다. "admin" 등이 붙어 있는 사이트에서는 사이트의 URL 뒤에 그 값을 더해서 읽으십시오(예: `(Exment의 URL)/auth/login` → `(Exment의 URL)/admin/auth/login`).

새로 설치할 때는 설정(setup)의 마지막 화면에 있는 "**URL 앞에 붙는 값**"으로 정할 수 있습니다(비워 두면 붙이지 않습니다. "admin"이라고 넣으면 이전 버전과 같습니다). 나중에 바꿀 때는 다음 절차로 `.env`를 고칩니다.

### 변경 절차

- Exment의 루트 디렉터리에서 ".env" 파일을 엽니다.
- 아래 값 중 하나를 적습니다.

~~~
### 1. 아무것도 붙이지 않는다(v7.2.1 이후의 기본)
ADMIN_ROUTE_PREFIX=
# http://localhost 가 Exment의 URL이 된다

### 2. "admin"을 붙인다(이전 버전의 사이트와 같음)
ADMIN_ROUTE_PREFIX=admin
# http://localhost/admin 이 Exment의 URL이 된다

### 3. 다른 이름으로 한다
ADMIN_ROUTE_PREFIX=admin184628
# http://localhost/admin184628 이 Exment의 URL이 된다
~~~

- "admin"이 붙어 있던 사이트를 아무것도 붙이지 않는 설정으로 바꾸면, 이전 URL(`/admin/...`)을 열었을 때 같은 페이지(`/...`)로 이동합니다(GET일 때만. v7.2.1 이후). 북마크나 메일에 적힌 링크도 열 수 있습니다.
- "admin"을 붙이면 "admin"이 붙지 않은 URL([http://localhost](http://localhost))에는 Exment와는 다른 페이지(사용 중인 프레임워크의 기본 페이지)가 나옵니다. 여기에 로그인이 필요 없는 일반 이용자용 사이트를 만들 수도 있습니다([이용자용 사이트](/ko/public_site)).
![Prefix 변경](../img/quickstart/route_prefix1.png)

### 변경·삭제했을 때의 URL
"admin"을 변경·삭제하면 화면의 URL뿐 아니라 **API나 로그인 콜백 등 Exment의 모든 URL**이 바뀝니다.  
다른 시스템에 등록하는 URL(API의 인증·실행, SSO의 콜백 URL, LINE의 Webhook URL, 플러그인의 URL 등)도 함께 바꾸십시오. 이전 `/admin/...`에서 이동하는 것은 화면을 열 때(GET)뿐이므로, API나 Webhook의 URL은 바꾸십시오.

| 용도 | 아무것도 붙이지 않는다(v7.2.1 이후의 기본) | "admin"(이전 버전의 사이트) | "admin184628"로 바꾼 경우 |
| ---- | ---- | ---- | ---- |
| 로그인 화면 | (Exment의 URL)/auth/login | (Exment의 URL)/admin/auth/login | (Exment의 URL)/admin184628/auth/login |
| API의 토큰 받기 | (Exment의 URL)/oauth/token | (Exment의 URL)/admin/oauth/token | (Exment의 URL)/admin184628/oauth/token |
| API의 실행 | (Exment의 URL)/api/data/(테이블 이름) | (Exment의 URL)/admin/api/data/(테이블 이름) | (Exment의 URL)/admin184628/api/data/(테이블 이름) |
| API 앱 설정 | (Exment의 URL)/api_setting | (Exment의 URL)/admin/api_setting | (Exment의 URL)/admin184628/api_setting |
| SSO(OAuth)의 콜백 | (Exment의 URL)/auth/login/(provider 이름)/callback | (Exment의 URL)/admin/auth/login/(provider 이름)/callback | (Exment의 URL)/admin184628/auth/login/(provider 이름)/callback |
| 플러그인(페이지) | (Exment의 URL)/plugins/(URL) | (Exment의 URL)/admin/plugins/(URL) | (Exment의 URL)/admin184628/plugins/(URL) |


### 설정 화면의 앞부분 3개(v8.0.0 이후)
v8.0.0의 설정 화면에는 URL 앞부분 칸이 3개 있습니다.

| 칸 | 처음 값 | `.env` |
| ---- | ---- | ---- |
| 공개 사이트 | (비어 있음) | `EXMENT_PUBLIC_ROUTE_PREFIX` |
| 화면 | `app`(예: `http://localhost/app`) | `ADMIN_ROUTE_PREFIX` |
| 설정 | `admin`(v8.0에서는 "/"를 화면으로 이동할지만 정합니다. 설정 화면은 화면 앞부분 아래 그대로입니다. 예: `/app/system`) | `EXMENT_MANAGE_ROUTE_PREFIX` |

- 이 화면으로 설치한 사이트는 API가 화면과 나뉘어 `/api`·`/oauth`가 됩니다(`EXMENT_API_ROUTE_PREFIX=`가 비어 있음).
- v7.3에서 올린 사이트는 API를 포함해 URL이 모두 지금까지와 같습니다("admin" 사이트는 `/admin/api`). `.env`에 `EXMENT_API_ROUTE_PREFIX`가 없으면, 지금까지처럼 API는 `ADMIN_ROUTE_PREFIX` 아래입니다.
- `app`일 때는 이 매뉴얼의 화면 URL에 `/app`을 붙이십시오(예: `(Exment URL)/app/auth/login`).
- 공개 사이트의 앞부분은 기능 "공개 사이트"가 켜져 있을 때 공개 폼이 씁니다([기능 관리](/ko/feature)).
- Exment가 쓰는 단어(`api`, `oauth`, `publicform`, `forms`, `install`, `files` 등)는 쓸 수 없습니다.

[←추가 설정 목록으로 돌아가기](/ko/quickstart_more)
