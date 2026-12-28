# ログイン(2段階認証)
2段階認証（二段階認証）を使用して Exment にログインする方法を説明します。Exment を利用するすべてのユーザー向けのページです。  
2段階認証を使用するための設定は、管理者が行います（[2段階認証 システム設定](/ja/login_2factor_setting)）。

<figure class="dg" data-dg="login_2factor" role="group" aria-label="2段階認証でのログインの流れ">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">1</i><i class="dg-i i-key"></i><div class="dg-t"><b>ID・パスワード</b><small>ログイン画面</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">2</i><i class="dg-i i-mail"></i><div class="dg-t"><b>コードを確認</b><small>メール・認証アプリ</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">3</i><i class="dg-i i-phone"></i><div class="dg-t"><b>コードを入力</b><small>2段階認証の画面</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green main"><i class="dg-n corner">4</i><i class="dg-i i-home"></i><div class="dg-t"><b>利用開始</b><small>ダッシュボード</small></div></div>
</div>
<figcaption>ID とパスワードでログインし、メールまたはスマートフォンのアプリで認証コードを確認して入力すると、Exment を利用できる</figcaption>
</figure>

## 2段階認証の方式
現在使用できる 2段階認証の方式は、次の 2 つです。  
初期状態では、管理者が設定した方式（既定の認証方式）が使用されます。自分で変更する場合は、右上のユーザーメニュー →「ログインユーザー設定」の「2段階認証の認証方式」で方式を選択し、保存します。

##### Eメール
ID/パスワードでログインすると、登録しているメールアドレスに認証コードのメールが届きます。  
その認証コードを画面に入力すると、ログインが完了します。認証コードの有効期間は 10 分です。

##### Google認証システム
ID/パスワードでログインしたあと、Google認証システムを使用して 2段階認証を行います。  
あらかじめ、スマートフォンに認証アプリ（Google Authenticator など）をインストールしておいてください。

### 2段階認証手順(Eメール)

1. ログイン画面で ID/パスワードを入力し、［ログイン］ボタンをクリックします。
![システム設定画面](img/login/login_2factor11.png)  

2. 2段階認証の画面に切り替わり、認証コードの入力欄が表示されます。
![システム設定画面](img/login/login_2factor12.png)  

3. ログインしたユーザーのメールアドレスに届いた認証コードを確認します。
![システム設定画面](img/login/login_2factor13.png)  

4. 認証コードを入力欄に入力して送信すると、ログインが完了します。

### 2段階認証手順(Google認証システム)

1. ログイン画面で ID/パスワードを入力し、［ログイン］ボタンをクリックします。
![システム設定画面](img/login/login_2factor11.png)  

2. 2段階認証の画面に切り替わり、認証コードの入力欄が表示されます。
![システム設定画面](img/login/login_2factor15.png)  

3. 初回ログイン時は、先に Google認証システムの設定が必要です。  
［送信］ボタンをクリックすると、登録しているメールアドレスに、Google認証システムの登録用のメールが送信されます。
![システム設定画面](img/login/login_2factor5.png)  

4. ログインしたユーザーのメールアドレスに、Google認証システムの登録用の URL が届きます。その URL をクリックします。  
![システム設定画面](img/login/login_2factor6.png)  

5. URL をクリックすると、２段階認証システムのインストール画面が表示されます。step1～3を行ってください（Google認証システムをスマートフォンにインストールする・画面の QR コードをアプリで読み込む・アプリに表示された 6 桁の認証コードを入力する）。  
認証コードを正しく入力して送信すると、２段階認証でのログインが完了します。

![システム設定画面](img/login/login_2factor7.png)  

6. 2 回目以降は、ID/パスワードを入力したあと、アプリに表示されている認証コードを入力するだけでログインできます。

> ２段階認証で認証コードの入力を 5 回続けて間違えると、そのユーザーは一定時間（初期値は 60 分）ログインできなくなります。すぐに解除したいときは、サーバーで `php artisan exment:login-unlock (ユーザーコードかメールアドレス)` を実行してください。

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| 認証コードのメールが届かない | 迷惑メールフォルダーを確認します。見つからない場合は、メールアドレスの登録内容とメールの設定を管理者に確認してもらいます |
| 「認証に失敗しました」と表示される | コードが間違っているか、有効期限が切れています。メールのコードの有効期間は 10 分です。もう一度ログインし、新しいコードを使用します |
| スマートフォンを機種変更した・アプリを削除した | 管理者に相談してください |
| 入力を何度も間違えてログインできない | しばらく時間をおいてから、もう一度お試しください |

## 次のページ
- [ユーザーごとの言語とタイムゾーン](/ja/user_locale)（ログインユーザー設定のほかの項目）
- 管理者の方は：[2段階認証 システム設定](/ja/login_2factor_setting)
