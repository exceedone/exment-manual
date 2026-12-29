# SQL Server 설치 절차
Exment의 데이터베이스로 SQL Server를 사용하기 위한 절차입니다.

- <span class="red bold">※ 현재 백업·복원 기능은 지원하지 않습니다.</span>
- 절차는 OS, 버전, 설치한 시기 등에 따라 다른 경우가 있습니다.

## 절차의 흐름
1. **SQL Server를 준비한다**(설치, 데이터베이스와 사용자 생성) … "SQL Server 설정"
2. **연결되는지 확인한다** … "연결 확인"
3. **Exment에서 연결한다**(PHP 드라이버를 설치하고 Exment를 설치한다) … "Exment 설정"

<figure class="dg" data-dg="sql_flow" role="group" aria-label="SQL Server를 사용하기까지의 순서">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>SQL Server 설치</b><small>조작용 도구(SSMS)도 설치한다</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-gear"></i><div class="dg-t"><b>TCP/IP를 사용하게 한다</b><small>Windows의 경우</small><small>서비스를 다시 시작한다</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>데이터베이스와 사용자 생성</b><small>SQL Server 인증도 쓸 수 있게 한다</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h main"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>연결 확인</b><small>만든 사용자로 SSMS에 로그인한다</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">5</i><i class="dg-i i-puzzle"></i><div class="dg-t"><b>PHP 드라이버 설정</b><small>ODBC Driver도 설치한다</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">6</i><i class="dg-i i-box"></i><div class="dg-t"><b>Exment 설치</b><small>데이터베이스 종류는 SQL Server</small></div></div>
</div>
<figcaption style="word-break:keep-all">4에서 연결되는지 확인한 다음 Exment 설정으로 진행합니다</figcaption>
</figure>

## SQL Server 설정

### SQL Server 설치
1. 다음 사이트에서 SQL Server를 내려받습니다.  
※ 에디션은 용도나 사업 규모 등에 맞게 선택하십시오.  
[SQL Server 다운로드](https://www.microsoft.com/ko-kr/sql-server/sql-server-downloads)  

2. 내려받은 파일을 실행하여 설치를 진행합니다.  
![SQL Server 설치](../img/database/sqlserver1.png)  

3. 설치가 끝납니다.

### SQL Server Management Studio(GUI 도구) 설치
SQL Server Management Studio는 SQL Server를 화면에서 조작하기 위한 도구입니다.

- 다음 사이트를 엽니다.  
"사용 가능한 언어"에서 "한국어"를 클릭하여 도구를 내려받고 설치하십시오.  
https://docs.microsoft.com/ko-kr/sql/ssms/download-sql-server-management-studio-ssms?view=sql-server-ver15#available-languages



### 추가 설정(Windows)
※ 현재 Windows에 SQL Server를 설치한 경우에 아래 설정이 필요한 것을 확인했습니다.

1. Windows 시작 메뉴에서 "SQL Server 구성 관리자"를 엽니다.  
![SQL Server 설치](../img/database/sqlserver5.png)  

2. 왼쪽 메뉴에서 "SQL Server 네트워크 구성" → "(에디션 이름)에 대한 프로토콜"을 클릭합니다. 그런 다음 "TCP/IP"를 마우스 오른쪽 버튼으로 클릭하고 "사용"을 클릭합니다.  
![SQL Server 설치](../img/database/sqlserver6.png)  
![SQL Server 설치](../img/database/sqlserver7.png)  
![SQL Server 설치](../img/database/sqlserver8.png)  

3. 시작 메뉴 버튼을 클릭하고 "서비스"라고 입력하여, 표시된 "서비스" 앱을 실행합니다.  
![SQL Server 설치](../img/database/sqlserver11.png)  

4. 서비스 목록에서 "SQL Server (에디션 이름)"을 선택하고 "서비스 다시 시작"을 클릭합니다.  
![SQL Server 설치](../img/database/sqlserver12.png)  


### 데이터베이스 생성, 사용자 추가
1. "SQL Server Management Studio"를 실행합니다.  
![SQL Server 설치](../img/database/sqlserver13.png)  

2. 로그인합니다.  
![SQL Server 설치](../img/database/sqlserver14.png)  

#### 데이터베이스 생성
1. 왼쪽 메뉴에서 "데이터베이스" 폴더를 마우스 오른쪽 버튼으로 클릭하고 "새 데이터베이스"를 클릭합니다.  
![SQL Server 설치](../img/database/sqlserver15.png)  

2. 원하는 데이터베이스 이름을 입력하고 확인을 클릭합니다.  
![SQL Server 설치](../img/database/sqlserver16.png)  

#### 사용자 추가
1. 왼쪽 메뉴에서 "보안" → "로그인"을 마우스 오른쪽 버튼으로 클릭하고 "새 로그인"을 선택합니다.  
![SQL Server 설치](../img/database/sqlserver17.png)  

2. 로그인 이름과 암호를 입력하고 "SQL Server 인증"을 선택합니다. "암호 정책"은 체크를 해제하는 것을 권장합니다. (소속된 회사·조직 등의 정책에 따르십시오.)  
![SQL Server 설치](../img/database/sqlserver18.png)    

3. 왼쪽 위의 "사용자 매핑"을 선택합니다.  
"이 로그인으로 매핑된 사용자"의 데이터베이스 목록에서 방금 만든 데이터베이스를 선택합니다.  
"데이터베이스 역할 멤버 자격"에서 다음 항목을 선택합니다.
   - db_backupoperator
   - db_ddladmin
   - db_datawriter
   - db_datareader
   - public
   - dbcreator(※ 수동으로 데이터를 백업·복원할 때 사용합니다. 수동으로 데이터를 백업·복원하는 경우에 체크하십시오.)

   ![SQL Server 설치](../img/database/sqlserver19.png)    

4. 모두 끝나면 확인을 클릭합니다.

#### 서버 로그인 설정
1. 왼쪽 메뉴에서 왼쪽 위의 서버를 마우스 오른쪽 버튼으로 클릭하고 "속성"을 선택합니다.  
![SQL Server 설치](../img/database/sqlserver20.png) 

2. "보안" 메뉴에서 "서버 인증"에 "SQL Server 및 Windows 인증 모드"를 선택하고 확인을 클릭합니다.

3. 시작 메뉴 버튼을 클릭하고 "서비스"라고 입력하여, 표시된 "서비스" 앱을 실행합니다.  
![SQL Server 설치](../img/database/sqlserver11.png)  

4. "서비스" 앱에서 다시 "SQL Server (에디션 이름)"을 선택하고 "서비스 다시 시작"을 클릭합니다.  
![SQL Server 설치](../img/database/sqlserver12.png)  

#### 포트 확인
- "SQL Server 구성 관리자"에서 "TCP/IP"를 마우스 오른쪽 버튼으로 클릭하고 "속성"을 클릭합니다.  
그런 다음 "IP 주소" 탭을 열고 맨 아래의 "TCP 동적 포트" 값을 확인합니다. (나중에 Exment의 데이터베이스 설정에서 사용합니다.)  
![SQL Server 설치](../img/database/sqlserver9.png)  
![SQL Server 설치](../img/database/sqlserver_tcpip.png)  


## 연결 확인
SQL Server에 연결되는지 확인합니다.

1. "SQL Server Management Studio"를 실행합니다.  
![SQL Server 설치](../img/database/sqlserver13.png)  

2. 다음 내용으로 로그인합니다.
    - 서버 이름: 기본 서버 이름
    - 인증: SQL Server 인증
    - 사용자 이름: 만든 사용자의 사용자 이름
    - 암호: 만든 사용자의 암호

    ![SQL Server 설치](../img/database/sqlserver22.png)  

3. 정상적으로 로그인되는지 확인합니다.  
설정이 올바르게 끝나지 않았으면 오류가 나옵니다.


## Exment 설정
Exment에서 SQL Server에 연결하기 위한 환경 구성과 설정을 합니다.

### 드라이버 설치
드라이버(PHP에서 SQL Server에 연결하기 위한 부품)를 설치합니다. Exment를 설치한 서버의 OS에 따라 절차가 다릅니다.

#### Windows

<figure class="dg" data-dg="sql_driver" role="group" aria-label="드라이버 파일 이름을 보는 방법">
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-file"></i><div class="dg-t"><b>php_pdo_sqlsrv_<wbr>83_ts_x64.dll</b><small>PHP에 맞춰 세 곳이 바뀐다</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>83</b><span class="dg-chips"><span>php -v</span></span><small>PHP 버전</small><small>8.4이면 84</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>ts</b><span class="dg-chips"><span>php -i</span></span><small>Thread Safety 값을 본다</small><small>enabled이면 ts</small><small>disabled이면 nts</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>x64</b><span class="dg-chips"><span>php -v</span></span><small>첫째 줄에 x64가 있으면 x64</small><small>없으면 x86</small></div></div>
</div>
<figcaption style="word-break:keep-all">아래 절차 3과 5에서 같은 이름의 파일을 사용합니다</figcaption>
</figure>

1. 다음 명령을 실행합니다.  
결과에 파일 경로가 나오므로 메모합니다.

```
php -i | find "extension_dir"
# 결과 예
extension_dir => C:\xampp\php\ext => C:\xampp\php\ext
```


2. 다음 사이트에서 PHP에서 Microsoft SQL Server에 연결하기 위한 드라이버를 내려받습니다.  
https://docs.microsoft.com/ko-kr/sql/connect/php/download-drivers-php-sql-server?view=sql-server-ver15  
PHP 8.3을 사용하는 경우 [버전 5.13.3](https://github.com/microsoft/msphpsql/releases/tag/v5.13.3)의 "Windows_5.13.3RTW.zip"을 내려받으십시오. 5.14부터는 PHP 8.4 이상이 대상입니다.

3. 내려받은 ZIP 파일을 풀고, 사용하는 PHP에 맞는 dll 파일을 절차 1에서 메모한 폴더에 복사합니다.  
dll 파일의 이름은 `php_pdo_sqlsrv_83_ts_x64.dll`과 같은 형태입니다. 어느 것을 고를지는 절차 5의 설명을 보십시오.

4. [Microsoft ODBC Driver for SQL Server](https://learn.microsoft.com/ko-kr/sql/connect/odbc/download-odbc-driver-for-sql-server)를 설치합니다. PHP 드라이버는 이것을 사용해 SQL Server에 연결합니다.

5. php.ini 파일을 열고 파일 끝에 다음 내용을 적습니다.  
※ 파일 이름은 아래 설명에 맞게 바꾸십시오.

```
extension=php_pdo_sqlsrv_83_ts_x64.dll
```

- "83" 부분: 사용하는 PHP 버전. PHP 8.4를 사용하면 84
- "ts" 부분: 명령 `php -i | find "Thread Safety"`를 실행했을 때 "enabled"라고 나오면 "ts"를, "disabled"라고 나오면 "nts"를 적습니다
- "x64" 부분: 명령 `php -v`를 실행했을 때 첫 줄에 "x64"가 들어 있으면 "x64"를, 그렇지 않으면 "x86"을 적습니다

6. PHP를 다시 시작합니다. 이것으로 Windows에서의 설정은 끝입니다.


#### Linux

[여기](https://docs.microsoft.com/ko-kr/sql/connect/php/installation-tutorial-linux-mac?view=sql-server-ver15)의 절차대로 각 OS에 ODBC 드라이버와 PHP 드라이버를 설치하십시오.


### Exment 설정
- [간편 설치의 "zip 다운로드·압축 풀기"](/ko/quickstart_easy?id=zip-다운로드·압축-풀기)부터 차례대로 진행하여 Exment를 설치합니다.

- 데이터베이스 설정 화면에서는 다음 값을 입력하십시오.
    - 데이터베이스 유형 : SQL Server
    - 호스트 이름 : 서버 이름
    - 포트 : TCP/IP 화면에서 확인한 포트 번호
    - 데이터베이스 : 만든 데이터베이스 이름
    - 사용자 이름 : 만든 사용자 이름
    - 비밀번호 : 만든 사용자의 비밀번호
