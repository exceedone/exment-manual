# 백업/복원(SQL Server)
데이터베이스로 SQL Server를 쓰고 있을 때 Exment의 데이터를 수동으로 백업/복원(원래대로 되돌리는 것)하는 절차입니다.  

## 개요
SQL Server를 쓰고 있을 때는 Exment 화면에서 백업/복원을 할 수 없습니다. 다음 2가지를 수동으로 하십시오.

| 대상 | 방법 |
| ---- | ---- |
| 데이터베이스 | Microsoft SQL Server Management Studio (SSMS)로 백업과 복원을 합니다 |
| 파일(아래 4가지) | 탐색기 등으로 폴더째 다른 곳에 저장합니다. 필요할 때 원래대로 되돌립니다 |

- 플러그인 파일
- 첨부 파일
- 로그 파일
- 설정 파일

<figure class="dg" data-dg="bsql_what" role="group" aria-label="SQL Server일 때 백업할 것">
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-data"></i>1. 데이터베이스</div>
<div class="dg-node c-blue"><i class="dg-i i-window"></i><div class="dg-t"><b>SSMS로 백업한다</b><small>Exment 화면에서는 실행할 수 없다</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>.bak 파일</b><small>만들어졌는지 확인한다</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-folder"></i>2. 파일</div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>폴더째 복사한다</b><small>첨부 파일, 플러그인</small><small>로그, 설정, .env</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-download"></i><div class="dg-t"><b>다른 폴더나 외부 미디어</b><small>탐색기 등으로</small></div></div>
</div>
</div>
<div class="dg-foot box" style="word-break:keep-all">첨부 파일과 플러그인은 데이터베이스의 데이터와 짝을 이룹니다. 두 가지를 같은 시점에 백업하십시오.</div>
<figcaption style="word-break:keep-all">데이터베이스와 파일이 모두 필요합니다</figcaption>
</figure>

## 데이터베이스의 백업
SQL Server의 백업을 받는 절차입니다.  
원하는 때에 실행하십시오.  

- Microsoft SQL Server Management Studio (SSMS)를 시작합니다.  
**※반드시 sysadmin 서버 역할, db_owner 데이터베이스 역할, db_backupoperator 데이터베이스 역할 중 하나를 가진 멤버로 로그인하십시오.**
![백업 화면](../img/backup/sqlserver1.png)  

- 백업할 데이터베이스를 오른쪽 클릭하고 태스크→백업을 고릅니다.  
![백업 화면](../img/backup/sqlserver2.png)  

- 데이터베이스 백업 화면에서 "백업 유형: 전체"를 고르고 백업 대상의 추가를 클릭합니다.  
![백업 화면](../img/backup/sqlserver3.png)  

- 백업 대상 선택 대화 상자가 나오므로 원하는 폴더와 파일 이름을 정하고 확인 버튼을 클릭합니다.  
![백업 화면](../img/backup/sqlserver4.png)  

- 데이터베이스 백업 화면으로 돌아가서 확인 버튼을 클릭하십시오. 백업이 시작됩니다. 끝나면 메시지가 나옵니다.   
![백업 화면](../img/backup/sqlserver5.png)  

- 정한 백업 대상 위치에 백업 파일(.bak)이 만들어졌는지 확인하십시오.

## 각종 파일의 백업
다음 파일은 서버의 정해진 폴더에 있습니다. 탐색기 등으로 다른 폴더나 외부 미디어에 폴더째 저장하십시오.
  
~~~
플러그인 파일: (프로젝트의 루트 디렉터리)/storage/app/plugins
첨부 파일    : (프로젝트의 루트 디렉터리)/storage/app/admin
아카이브 파일: (프로젝트의 루트 디렉터리)/storage/app/data_archive([데이터 아카이브]를 사용하는 경우)
로그 파일    : (프로젝트의 루트 디렉터리)/storage/logs
설정 파일    : (프로젝트의 루트 디렉터리)/config
.env 파일    : (프로젝트의 루트 디렉터리)/.env
~~~
    
**※.env 파일은 Laravel의 중요한 설정이 들어 있는 파일입니다. 백업해 두는 것을 권장합니다. 다만 복원할 때 그대로 바꿔 넣지 마십시오**.

## 데이터베이스의 복원

<figure class="dg" data-dg="bsql_restore" role="group" aria-label="복원 순서">
<div class="dg-row">
<div class="dg-node c-red h main"><i class="dg-n corner">1</i><i class="dg-i i-data"></i><div class="dg-t"><b>지금 상태를 백업한다</b><small>데이터베이스와 파일을 다른 이름으로</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">2</i><i class="dg-i i-check"></i><div class="dg-t"><b>파일의 이름과 날짜를 확인한다</b><small>사용 중인 사람이 없는지도</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-restore"></i><div class="dg-t"><b>데이터베이스를 복원한다</b><small>SSMS로</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-folder"></i><div class="dg-t"><b>파일을 원래 자리로 되돌린다</b><small>같은 시점에 백업한 것</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-update"></i><div class="dg-t"><b>버전이 다르면 업데이트한다</b><small>php artisan exment:update</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>로그 파일은 다른 이름으로 저장한다</b><span class="dg-chips"><span>좋은 예</span></span><small>지금 로그가 남는다</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>.env를 그대로 덮어쓴다</b><span class="dg-chips"><span>나쁜 예</span></span><small>중요한 설정이 들어 있기 때문</small></div></div>
</div>
<figcaption style="word-break:keep-all">복원하면 백업한 뒤에 입력한 데이터는 없어집니다. 반드시 1부터 시작합니다</figcaption>
</figure>

SQL Server의 백업을 원래대로 되돌리는 절차입니다.  
반드시 Exment를 쓰고 있는 사용자가 없는 것을 확인한 다음에 하십시오.  

<span class="red bold">복원하면 지금의 데이터는 백업했을 때의 데이터로 바뀝니다. 백업한 뒤에 입력하거나 변경한 데이터는 없어집니다.</span>

복원하기 전에 다음 일을 하십시오.

1. **지금 상태를 백업합니다.** 위의 [데이터베이스의 백업](?id=데이터베이스의-백업)과 [각종 파일의 백업](?id=각종-파일의-백업)을 모두 다른 이름으로 저장합니다. 잘되지 않았을 때는 이것을 복원하면 지금 상태로 되돌릴 수 있습니다.
2. **복원할 파일의 이름과 날짜, 복원할 데이터베이스의 이름을 확인합니다.**

- Microsoft SQL Server Management Studio (SSMS)를 시작합니다.  
**※반드시 sysadmin이나 dbcreator 서버 역할을 가진 멤버, 또는 데이터베이스의 소유자(dbo)로 로그인하십시오.**
![백업 화면](../img/backup/sqlserver1.png)  

- 복원할 데이터베이스를 오른쪽 클릭하고 태스크→복원→데이터베이스를 고릅니다.  
![백업 화면](../img/backup/sqlserver6.png)  

- 데이터베이스 복원 화면에서 "원본: 디바이스"를 고르고 "..."을 클릭해서 백업 디바이스 선택 대화 상자를 엽니다.  
![백업 화면](../img/backup/sqlserver7.png)  

- 추가 버튼을 클릭하면 백업 파일 찾기 대화 상자가 나옵니다. 되돌리고 싶은 백업 파일을 고르고 확인을 클릭합니다.  
![백업 화면](../img/backup/sqlserver8.png)  

- 백업 디바이스 선택 대화 상자에 고른 파일이 추가되어 있는 것을 확인하고 다시 확인을 클릭합니다.  
![백업 화면](../img/backup/sqlserver9.png)  

- 데이터베이스 복원 화면으로 돌아갑니다. "페이지 선택: 옵션"을 골라서 옵션 탭을 엽니다. "복원 옵션: 기존 데이터베이스 덮어쓰기"와 "서버 연결: 대상 데이터베이스에 대한 기존 연결 닫기"에 체크하고 확인을 클릭합니다.  
![백업 화면](../img/backup/sqlserver10.png)  

- 복원이 끝나면 메시지가 나옵니다.  
![백업 화면](../img/backup/sqlserver11.png)  


### 복원할 때의 주의
- 백업을 받았을 때의 Exment 버전과 지금 설치되어 있는 Exment 버전이 다를 때는 복원한 뒤에 데이터베이스를 최신으로 만들어야 합니다.  
예: 백업 시점의 버전: v1.1.6 현재 버전: v1.2.0  →데이터베이스의 최신화가 필요  
그때는 복원한 뒤에 다음 명령을 실행하십시오.  

~~~
php artisan exment:update
~~~
    
**※새 버전의 Exment에서 백업한 데이터베이스를 오래된 버전의 Exment에 복원할 수는 없습니다**.


## 각종 파일의 복원
저장해 둔 파일을 탐색기 등으로 폴더째 원래대로 되돌립니다.  

- 플러그인 파일과 첨부 파일은 데이터베이스의 데이터와 이어져 있습니다. 같은 때에 백업한 것을 데이터베이스와 함께 복원하십시오.
- 로그 파일은 그대로 덮어쓰지 말고, 다른 이름을 붙여서 같은 폴더에 저장해 두는 것을 권장합니다.
- 다른 서버로 복원할 때는 그 서버의 `.env` 에 있는 `APP_KEY` 를 이전 `.env` 와 같은 값으로 하십시오. 열 암호화를 사용할 때는 `DATA_ENCRYPTION_KEYS` 도 같은 값으로 합니다. 값이 다르면 암호화한 데이터를 읽을 수 없습니다.
  
~~~
플러그인 파일: (프로젝트의 루트 디렉터리)/storage/app/plugins
첨부 파일    : (프로젝트의 루트 디렉터리)/storage/app/admin
아카이브 파일: (프로젝트의 루트 디렉터리)/storage/app/data_archive([데이터 아카이브]를 사용하는 경우)
로그 파일    : (프로젝트의 루트 디렉터리)/storage/logs
설정 파일    : (프로젝트의 루트 디렉터리)/config
~~~

## 데이터 아카이브를 사용하지 마십시오(SQL Server)
현재 버전에서는 데이터베이스가 SQL Server인 경우, [데이터 아카이브]로 저장한 데이터를 되돌릴 수 없습니다. **수정된 버전이 나올 때까지 아카이브를 사용하지 마십시오.** 데이터는 아카이브 파일에 남아 있습니다. "아카이브 파일이 없습니다."라고 표시되어도 파일은 남아 있습니다. 이후 버전에서 수정할 예정입니다. 수정된 버전으로 업데이트하면 지금 있는 아카이브 파일에서 되돌릴 수 있습니다.

- 모든 대상에서 "자동 아카이브(일보다 오래된)"의 일수를 비우고 [저장]을 눌러 주십시오. 테이블의 데이터는 목록의 [설정 변경]을 열어 일수를 비우고 [저장]을 누릅니다. 일수가 남아 있으면 매일 밤 아카이브합니다.
- 이미 만든 아카이브는 삭제하지 말고 보관해 주십시오. [휴지통으로]도 보내지 마십시오. 휴지통에 있는 것은 "완전 삭제일" 전에 [휴지통에서 되돌리기]를 눌러 주십시오.
- 백업할 때 아카이브 파일의 폴더(`storage/app/data_archive`)도 복사하십시오.
