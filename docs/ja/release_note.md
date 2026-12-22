# リリースノート
※パッチ・脆弱性リストは[こちら](/ja/patch_weakness)

## v8.0.0 (2026/12/24)
- <span class="red bold">v7.4 は v8.0 になりました（Laravel 13・PHP 8.3 以上）。</span>v7.3.x からは、「[v8.0 へのアップデート](/ja/update/v8_0_0)」の 3 つの手順で上げてください。`composer update` だけでは v8.0 になりません。
- v7.3 から上げたサイトの API の URL は、`/admin/api` のままです。新しく入れたサイトだけが `/api` です。
- 変わることは、「[v8.0 へのアップデート](/ja/update/v8_0_0)」の「v8.0 で変わること」をご覧ください。
- データベースの更新があります（新しいテーブル・列・メニュー）。`exment:update` を実行し、cron（`php artisan schedule:run`）を動かしたままにしてください。
- <span class="red bold">新しい機能は、すべて初めは使いません。</span>アップデートしても、画面やメニューは変わりません。使う機能は「[機能の管理](/ja/feature)」で使うにしてください。API と、ユーザーの API キー・MCP も、使う設定にしたサイトだけで使えます。
- <span class="red bold">例外は物理列です。</span>8.0 では、新しいテーブルは物理列がはじめの設定です。MySQL・MariaDB では、アップデートのときに、まだ決めていないサイトだけ、機能「物理列（保存方式の変換）」を「使う」にします（「使わない」にしたサイトはそのままです）。今ある JSON のテーブルは JSON のままで、管理者が画面で変換を始めるまで、何も変換しません。新しいテーブルも JSON にしたいときは、アップデートのすぐあと、テーブルを作る前に、[システム設定](/ja/system_setting)の「新しいテーブルの保存方式」で JSON を選んでください（[機能の管理](/ja/feature)）。
- v7.3 の v7.3.20 までに出したすべての直しを含みます。
- 公式プラグインは、それぞれの最新版をお使いください。

### 動く環境が変わります
- **Laravel 13**・**PHP 8.3〜8.5**（8.4 を推奨）。PHP 8.2 では 8.0 に上げられません。先に PHP を上げてください（[#2516](https://github.com/exceedone/exment/pull/2516)）
- **データベース：MySQL 8.0 以上・MariaDB 10.11 以上**（SQL Server 2016 以上は変わりません）。古いデータベースでは、`exment:update`・`exment:install` とダッシュボードの「更新する」ボタンが、何も変えずに止まり、必要な版と今の版を出します（[#2648](https://github.com/exceedone/exment/pull/2648)、[#2657](https://github.com/exceedone/exment/pull/2657)、[#2699](https://github.com/exceedone/exment/pull/2699)）
- **管理画面のライブラリ exceedone/exment-admin-core 3.x**（`^3.0`）（[#2516](https://github.com/exceedone/exment/pull/2516)）
- **PhpSpreadsheet 5**（`^5.13`。1.x は PHP 8.5 で入らないため）。Excel・CSV の読みこみは、開発の止まった spout の代わりに openspout を使います（[#2646](https://github.com/exceedone/exment/pull/2646)、[#2659](https://github.com/exceedone/exment/pull/2659)、[#3097](https://github.com/exceedone/exment/pull/3097)）
- **SAML のログインは `onelogin/php-saml` 4.6 以上**：開発の止まった `aacotroneo/laravel-saml2` を使わなくなりました。v7.3 から上げるときは、`php artisan exment:update` が置きかえます。新しく入れたサイトで SAML を使うときは、[シングルサインオン(SAML)](/ja/login_saml)のコマンドで入れます（`laravel/socialite:5.30.0` を付けます）。設定は変わりません（[#2654](https://github.com/exceedone/exment/pull/2654)、[#2964](https://github.com/exceedone/exment/pull/2964)、[#2980](https://github.com/exceedone/exment/pull/2980)）
- **ファイルの保存場所 Azure は `azure-oss/storage-blob-flysystem`**：今までの `league/flysystem-azure-blob-storage` でも動きますが、入れかえをおすすめします（[#2653](https://github.com/exceedone/exment/pull/2653)）
- 使っていないパッケージを外しました（`webpatser/laravel-uuid`・`kylekatarnls/update-helper`・`lcobucci/jwt`・`fzaninotto/faker`・`intervention/image`）（[#2647](https://github.com/exceedone/exment/pull/2647)、[#2652](https://github.com/exceedone/exment/pull/2652)）
- インストーラー：Linux のサーバーに 1 つのコマンドで入れるインストーラーと、CloudFormation・Azure のテンプレート（Ubuntu 24.04）が 8.0 用になりました。Linux のインストーラーは、データベースの版が古いときに、入れる前に止まります（[#2369](https://github.com/exceedone/exment/pull/2369)、[#2390](https://github.com/exceedone/exment/pull/2390)、[#2801](https://github.com/exceedone/exment/pull/2801)）
- `laravel/framework` は `^13.46.0` 以上です（[#2849](https://github.com/exceedone/exment/pull/2849)）

### 今までと動きが変わる点
- <span class="red bold">同じデータを同時に直したときに止めます（初めから「使う」です）。</span>データを開いて直している間に、ほかの人や、裏で動く処理（ワークフロー・データ連携・業務の自動化・プラグインなど）がそのデータ（またはフォームの子のデータ）を変えると、保存するときに止まり、だれがいつどの列を変えたかを見せます。入力した値は残り、［それでも上書きする］を選べば保存できます。API は、If-Match（ETag）を送ったときだけ確かめます（送らないときは今までどおり保存します）。今までどおり、あとから保存した内容で上書きするには、「システム設定」の詳細設定で「同時に直したときに止める」をオフにします（[#2420](https://github.com/exceedone/exment/pull/2420)）
- <span class="red bold">API のクライアントの Client Secret は、ハッシュにして保存します。</span>`exment:update` が今までの Client Secret もハッシュにするため、アップデートのあとは API 設定の画面で表示できません（今までの Client Secret は、そのまま使えます）。上げる前に控えてください。7.3 に戻すときは、データベースもバックアップから戻してください（[#2516](https://github.com/exceedone/exment/pull/2516)）
- <span class="red bold">API と OAuth の URL：</span>v7.3 から上げたサイトは、今までどおり画面と同じ頭の下です（例：`/admin/api`・`/admin/oauth/token`）。頭のない `/oauth/token` などは 404 になります。v8.0 のセットアップの画面で新しく入れたサイトは、`/api`・`/oauth` です（[#2516](https://github.com/exceedone/exment/pull/2516)、[#2884](https://github.com/exceedone/exment/pull/2884)）
- 通知のメール：同じデータの保存の通知を、同じ人に 5 分以内にもう一度送らない決まりが、正しく効くようになりました（今までは効いていませんでした）。そのため、送るメールが減ることがあります。保存のたびに送るには、`.env` に `EXMENT_NOTIFY_SAVED_SKIP_MINUTES=0` と書きます（[#2516](https://github.com/exceedone/exment/pull/2516)）
- 画像の列：ファイルの名前（拡張子）だけでなく中身も確かめ、画像でないファイルは入れられません（[#2516](https://github.com/exceedone/exment/pull/2516)）
- プラグインのアップロード：今のサーバーの PHP で読めない PHP のファイル、`<?php` を使わず `<?` だけのファイル、NUL の文字を含むファイルがある zip は入れません。古いプラグインを入れなおすときに断られることがあります（[#2741](https://github.com/exceedone/exment/pull/2741)）
- `config` のファイルを 8.0 の boilerplate（Laravel 13 の初期設定）で置きかえると、ログインしている人が全員 1 回ログアウトし、キャッシュにオブジェクトを保存しているプラグインはそのキャッシュを読めなくなります。今の `config` のファイルを残すこともできます（「[v8.0 へのアップデート](/ja/update/v8_0_0)」の「4. v8.0 で変わること」の「サイトの部品・プラグイン・カスタマイズ」）
- <span class="red bold">二要素認証を使っているサイトでは、アップデートの前からログインしている人に、もう一度コードを聞きます（1 回だけ）。</span>二要素認証をオフにしてからオンに戻したときも、前の確認は使えなくなります。画面に［コードを送る］のボタンがあります（60 秒に 1 回）（[#2823](https://github.com/exceedone/exment/pull/2823)、[#2847](https://github.com/exceedone/exment/pull/2847)）
- 管理のメニュー：新しく入れたサイトでは、設定のメニューを「管理：…」の 8 つのグループに分けます。上げたサイトでは、設定の見出しは今までの「設定：データと画面／ユーザーと権限／システム」のままです。「メニュー」の画面で［8.0 の管理のグループに整える］を押すと、新しいサイトと同じ「管理：…」の 8 つのグループになります（Exment が付けた名前のままのものだけ名前が変わり、「元に戻す」で戻せます）。中のメニューが 1 つだけのグループは、そのメニューとして出します（[#2816](https://github.com/exceedone/exment/pull/2816)、[#2817](https://github.com/exceedone/exment/pull/2817)、[#2838](https://github.com/exceedone/exment/pull/2838)、[#2925](https://github.com/exceedone/exment/pull/2925)、[#2943](https://github.com/exceedone/exment/pull/2943)、[#2949](https://github.com/exceedone/exment/pull/2949)、[#3060](https://github.com/exceedone/exment/pull/3060)）
- データをゴミ箱に入れる・戻すときに、データを保存し直さなくなりました。今までは、このときに数値・日付などの値が変わったり、「保存のたびに日付を入れる」列の値が変わったりしていました（[#2834](https://github.com/exceedone/exment/pull/2834)）
- 業務の自動化：キューのワーカーがあるサイト（`QUEUE_CONNECTION` が `sync` 以外）では、保存とワークフローをきっかけにしたフローを、保存のあとにキューで動かします（[#2822](https://github.com/exceedone/exment/pull/2822)）
- <span class="red bold">`php artisan exment:check-connection` の終了コード：</span>つながったときに 0（成功）、つながらないときに 1 を返します（今までは逆でした）。このコマンドの結果を見ているスクリプトは直してください（[コマンド](/ja/command)）（[#3069](https://github.com/exceedone/exment/pull/3069)）
- <span class="red bold">バックアップ・リストア（MariaDB 11.4 以降のクライアント）：</span>Exment のデータベースの設定（PDO）に TLS の設定がないときは、`mysqldump`・`mysql` に `--skip-ssl` を付けます。TLS を my.cnf だけで設定しているサイトは、`EXMENT_DB_DUMP_OPTIONS`・`EXMENT_DB_RESTORE_OPTIONS` に `--ssl` を足してください。PDO で CA を確かめない設定（`MYSQL_ATTR_SSL_VERIFY_SERVER_CERT=false`）のときは、CA を渡さずに TLS でつなぎます（[#3067](https://github.com/exceedone/exment/pull/3067)）
- 設定のキャッシュ：初期設定とチューニングの画面で設定のキャッシュ（`config:cache`）を使うと、あとで `.env` を手で変えたときは `php artisan config:clear` を実行するまで反映されません。画面に、この説明を出します（Exment の画面から `.env` を書いたときは自動で消えます）（[#3072](https://github.com/exceedone/exment/pull/3072)）
- 使っていないアカウントの確かめ（v7.3.13 以前から上げるサイトで、「日時表示書式」を「Y年m月d日 H時i分s秒」などに変えているサイト）：これまで夜の[処理](/ja/account_inactivity)がエラーで終わっていたので、アップデートのあとから動きはじめます。決めた日数ログインしていない人には、先にお知らせが届きます（長くログインしていないという理由では、知らせずに止めることはありません）。<span class="red bold">「退職日の列」を選び、動きを「止める（自動）」にしているサイト</span>では、退職日を過ぎた人のアカウントが、アップデートのあとの最初の夜に、お知らせなしで止まります（1 晩に止めるのは 5 人か全体の 5% までで、それより多いときは止めずに管理者に知らせます）。アップデートの前に、退職日と、使っていないアカウントの確かめの設定を見ておいてください（[#3149](https://github.com/exceedone/exment/pull/3149)）
- <span class="red bold">自分の `config/exment.php` があるサイト：あとの版で足された設定も効くようになりました。</span>前の版で `config/exment.php` を作ったサイトでは、そのファイルにもうある配列（`ai_agent`・`operation_log`・`backup_info` など）の中に、あとの版で足された設定が読まれず、`.env` に書いても効きませんでした（例：BYO AI の接続先に社内のアドレスを使わせない `EXMENT_AI_ALLOW_PRIVATE_BASE_URL=false`）。サイトのファイルにない設定は、Exment の初期値でおぎないます。サイトが書いた値は、そのままです。<span class="red bold">`config:cache` を使うサイトは、アップデートのあとに作り直してください</span>（`php artisan config:cache`。アップデートの `composer update` が設定のキャッシュを消すので、`php artisan exment:update` は作り直しません。アップデートのあとは、設定のキャッシュなしで動きます）。動きが変わるのは、次の 2 つです（[#3135](https://github.com/exceedone/exment/pull/3135)）
    - 操作ログ（`operation_log.mask_columns_by_uri`）：サイトの配列に書いていないパターンも、Exment の決めたとおりに伏せます。あるパターンで伏せるのをやめるときは、`'パターン' => []` と書いてください
    - BYO AI（`ai_agent.allow_private_base_url`）：接続先に社内のアドレス（localhost・プライベートの範囲）を使えるのは、値が `true`・`1`・`on`・`yes` のときだけです。値がないときは、Exment の初期値を使います（`.env` に書いていなければ「使える」です）

### 新しい機能（初めは使いません）
- **業務の自動化**：データの作成・更新、ワークフロー、決まった時刻、データの画面のボタンをきっかけに、値の更新・データの作成・通知・Webhook を順に行います。試しに動かす・動いた記録つき。<span class="red bold">フローは、データを保存した人やボタンを押した人ではなく、フローを作った人（システム管理者）の権限で動きます。</span>データの画面のボタンは、そのデータを編集できる人に出ます（[#2549](https://github.com/exceedone/exment/pull/2549)、[#2551](https://github.com/exceedone/exment/pull/2551)、[#2552](https://github.com/exceedone/exment/pull/2552)、[#2553](https://github.com/exceedone/exment/pull/2553)、[#2555](https://github.com/exceedone/exment/pull/2555)、[#2822](https://github.com/exceedone/exment/pull/2822)、[#2845](https://github.com/exceedone/exment/pull/2845)）
- **添付ファイルの中身の検索**：添付ファイルとファイル列の中身の文字も検索できます。Meilisearch がなくても、データベースで探せます（MySQL は全文検索の索引）。前から付いていたファイルも、少しずつ読みこめます（[#2550](https://github.com/exceedone/exment/pull/2550)、[#2564](https://github.com/exceedone/exment/pull/2564)、[#2807](https://github.com/exceedone/exment/pull/2807)）
- **[Meilisearch](/ja/additional_meilisearch)**：設定の画面に、今の状態と直すところ・入れ方のコマンドが出ます。常駐のワーカーを置けないサーバーでは、cron だけで動かせます。サーバーが決めた Meilisearch のアドレスは、画面に出しません。Windows では NSSM がなくても入れられます。Meilisearch Cloud は、全文検索の設定の画面に URL とキーを貼るだけで使えます（インターネットの先のアドレスは https だけ。キーは画面に出しません。インデックスの名前は、サイトごとに別の名前になります）（[#2561](https://github.com/exceedone/exment/pull/2561)、[#2562](https://github.com/exceedone/exment/pull/2562)、[#2592](https://github.com/exceedone/exment/pull/2592)、[#2610](https://github.com/exceedone/exment/pull/2610)、[#2612](https://github.com/exceedone/exment/pull/2612)、[#3099](https://github.com/exceedone/exment/pull/3099)）
- **[1 対 1 のリレーション](/ja/relation)**：1 対多のリレーションに「子は 1 件まで」の設定（[#2565](https://github.com/exceedone/exment/pull/2565)）
- **パック**
    - [契約管理パック](/ja/pack_contract)：契約と改定・覚書、終了日の前の知らせ、申請 → 法務の確認 → 決裁（[#2567](https://github.com/exceedone/exment/pull/2567)）
    - [総務パック](/ja/pack_general)：施設・備品の予約、許認可・保険・官公庁への届け出の期限、点検の予定（[#2590](https://github.com/exceedone/exment/pull/2590)、[#2594](https://github.com/exceedone/exment/pull/2594)）
    - [資産・人事・申請・契約管理のパック](/ja/pack)も、営業と同じく機能の管理で入れられます。足りない表と列だけを足す［パックを更新］と、データの入っていないものだけ消す［最後の更新を元に戻す］。人が変えたところは変えません。パックは、サイトの言語（`APP_LOCALE`）で作ります（[#2595](https://github.com/exceedone/exment/pull/2595)、[#2596](https://github.com/exceedone/exment/pull/2596)、[#2637](https://github.com/exceedone/exment/pull/2637)）
    - パックの画面：「契約の期限と集計」「営業の見通し」「資産の見通し」「人事の見通し」「経費の見通し」「総務の見通し」。パックの表を 1 つの画面にまとめます。見る人が読めるデータだけを数えます。資産・人事・経費のパックに、この画面のための列を足しました（[#2585](https://github.com/exceedone/exment/pull/2585)〜[#2589](https://github.com/exceedone/exment/pull/2589)、[#2591](https://github.com/exceedone/exment/pull/2591)、[#2593](https://github.com/exceedone/exment/pull/2593)）
    - 明細の表の列の幅（自動・狭い・普通・広い）をフォームで決められます。営業パックの明細と請求の予定の明細は、表の形で入力します（[#2548](https://github.com/exceedone/exment/pull/2548)、[#2607](https://github.com/exceedone/exment/pull/2607)）
- **MCP からアプリを作る**：AI が案（plan_…）を出し、確かめのあと、その案のとおりにテーブル・列・ビュー・メニュー・リレーション・試しのデータ・ワークフロー・通知を作ります。システム管理者のキーで、スコープを付けたときだけ。案の確かめ（plan → confirm）は AI のクライアントが行うもので、人が承認したしるしではありません。使えるのは、機能「テーブルの作成（MCP）」を使うにしたサイトで、システム管理者が、スコープ「テーブルを作る（MCP）」を付けたキーで使うときだけです。今あるものは変えず、何も消しません。MCP で作ったものは、機能の管理で、データの入っていないものだけ元に戻せます（[MCP サーバー](/ja/mcp)）（[#2600](https://github.com/exceedone/exment/pull/2600)〜[#2603](https://github.com/exceedone/exment/pull/2603)、[#2605](https://github.com/exceedone/exment/pull/2605)、[#2606](https://github.com/exceedone/exment/pull/2606)、[#2660](https://github.com/exceedone/exment/pull/2660)、[#2665](https://github.com/exceedone/exment/pull/2665)、[#2675](https://github.com/exceedone/exment/pull/2675)）
- **AI の機能**：MCP など AI にデータを渡す機能は、初めて使うときに AI のデータの方針への同意が要ります（[#2505](https://github.com/exceedone/exment/pull/2505)）
- **設計書の書き出し**：今のサイトの作り（テーブルと列・リレーション・フォーム・ビュー・ワークフロー・通知・権限など）を Excel・PDF・Markdown の設計書に。秘密の値は出しません（[#2597](https://github.com/exceedone/exment/pull/2597)、[#2598](https://github.com/exceedone/exment/pull/2598)）
- **レコードのテンプレート**：親と子のデータを、新しく作る画面の［テンプレートから作る］で写して使えます（[#2599](https://github.com/exceedone/exment/pull/2599)）
- **[テンプレートにプラグインを入れる](/ja/template)**：テンプレートの書き出しにプラグインを含められます。取りこむときは、署名のあるものか、システム管理者が選んだものだけを入れます。プラグインのアップロードを止めているサイトでは入れません（[#2662](https://github.com/exceedone/exment/pull/2662)、[#2731](https://github.com/exceedone/exment/pull/2731)、[#2919](https://github.com/exceedone/exment/pull/2919)、[#2937](https://github.com/exceedone/exment/pull/2937)）
- **[通知](/ja/notify)**：子のテーブルの通知を、親のデータのユーザー・組織の列の人に送れます（[#2664](https://github.com/exceedone/exment/pull/2664)）
- **暗号化の鍵の控え**：列を初めて暗号化するときに鍵の控えを確かめます。パスフレーズで鍵をかけた控えを `exment:data-key export` / `import` で作る・開くことができます（[#2503](https://github.com/exceedone/exment/pull/2503)）
- **[二要素認証](/ja/login_2factor_setting)**：コードの有効な時間、登録までの猶予の日数、ブラウザーを覚える日数をログイン設定の画面で決められます（初めは今までどおり）（[#2727](https://github.com/exceedone/exment/pull/2727)、[#2739](https://github.com/exceedone/exment/pull/2739)）
- **[ログインの失敗の制限](/ja/login_setting)**：続けて失敗できる回数と止める時間を、ログイン設定の画面で決められます（[#2582](https://github.com/exceedone/exment/pull/2582)）
- **[API の上限](/ja/additional_429_too_many)**：サイト全体の上限、書き込みの上限、相手ごとの決まった上限、使った回数のグラフ。SaaS の天井は超えられません（[#2580](https://github.com/exceedone/exment/pull/2580)、[#2581](https://github.com/exceedone/exment/pull/2581)、[#2583](https://github.com/exceedone/exment/pull/2583)）
- **[権限の見直し](/ja/access_review)**：サイト全体の強い権限を持つ人と、使っていない API キーに印を付けます。見直しを CSV で出せます（[#2575](https://github.com/exceedone/exment/pull/2575)）
- **[国別のアクセス制限](/ja/country_filter)**：毎日の確認の記録を画面に出します。「国に関係なく許す IP」が使われていないと知らせます。国は名前で探して選べます。確認の時刻はサイトのタイムゾーンで出します（[#2576](https://github.com/exceedone/exment/pull/2576)、[#3048](https://github.com/exceedone/exment/pull/3048)、[#3055](https://github.com/exceedone/exment/pull/3055)）
- **[ログの管理](/ja/log_management)**：最近 7 日の重要な操作を一覧で出します。改ざんの検知を使っているときは、操作ログを画面から削除できません（[#2577](https://github.com/exceedone/exment/pull/2577)）
- **[セキュリティチェック](/ja/security_check)**：1 年変えていない秘密の値（APP_KEY など）と、入れかえる API キーを知らせます。アプリケーションキーを変えたあと、前のキーの中に既知のキーが残っているときも知らせます。画面はすぐに開き、項目を 1 つずつ確かめます（[#2578](https://github.com/exceedone/exment/pull/2578)、[#2615](https://github.com/exceedone/exment/pull/2615)、[#2627](https://github.com/exceedone/exment/pull/2627)、[#2629](https://github.com/exceedone/exment/pull/2629)、[#2989](https://github.com/exceedone/exment/pull/2989)）
- **性能の提案**：ページの使われ方を数えて（ルート・テーブル・ビューと数だけ）、[チューニング](/ja/tuning)の画面の［性能の提案］に、サイトを速くするための提案を、効く順に出します。件数の多いテーブルには、物理列に変換したときの見こみ（速くなる操作・変換にかかる時間・テーブルの大きさ）を出します。見こみは夜の集計で作る目安で、サイトで計った値ではありません。テーブルの設定の画面にも、ヒントを出します。`php artisan exment:tuning --advice`（`--json` も）で、コマンドからも見られます。見こみが出ないテーブルには、検索のインデックスがある列の並べ替え・絞り込みは（もう速いので）数えないことも書きます。「件数の多いテーブル」とする行数（初期値 10,000）は、`.env` の `EXMENT_TUNING_LARGE_ROWS` で変えられます（試すサイト向け。100 より小さくはなりません）（[#2632](https://github.com/exceedone/exment/pull/2632)、[#2633](https://github.com/exceedone/exment/pull/2633)、[#3100](https://github.com/exceedone/exment/pull/3100)、[#3105](https://github.com/exceedone/exment/pull/3105)、[#3123](https://github.com/exceedone/exment/pull/3123)）
- **ストレージの使用量**：データベース・添付ファイル・バックアップ・ログ・一時ファイルの内訳を出し、残った古い一時ファイルを消せます。機能の管理の「マニュアル」のリンクから、説明のページを開けます（[#2735](https://github.com/exceedone/exment/pull/2735)、[#2778](https://github.com/exceedone/exment/pull/2778)）
- **[左のメニュー](/ja/menu)**：お気に入りの下に「最近使ったもの」を出します。テーブルのアイコンの代わりに絵文字を出せます（[#2579](https://github.com/exceedone/exment/pull/2579)、[#2584](https://github.com/exceedone/exment/pull/2584)）
- **テーマの設定**：テーマの会社名・フッターのリンクなどを、外観の画面で入れられます（[サイトのデザイン](/ja/site_theme)）（[#2571](https://github.com/exceedone/exment/pull/2571)）
- **[データ連携](/ja/sync)**：送る前の試しと送った記録に、項目ごとの前と後の値を出します。秘密の列の値は伏せます（[#2502](https://github.com/exceedone/exment/pull/2502)）
- **[新しい版を知らせるまでの日数](/ja/system_setting)**：新しい版が出てから、決めた日数がたつまでは知らせません（初めは 0 ＝今までどおり）（[#2566](https://github.com/exceedone/exment/pull/2566)）
- **更新とインストール**
    - ダッシュボードの「更新する」ボタンは、先にバックアップを取り、取れないときは更新しません。終わったら、取ったバックアップの名前を出します。ホスティングなどでボタンを出さないときは `EXMENT_PENDING_UPDATE_BUTTON=false`（[#2661](https://github.com/exceedone/exment/pull/2661)、[#2671](https://github.com/exceedone/exment/pull/2671)、[#2678](https://github.com/exceedone/exment/pull/2678)）
    - `php artisan exment:install` が API の鍵を作り、キューの動かし方を出します（[#2663](https://github.com/exceedone/exment/pull/2663)）
    - <span class="red bold">覚えるコマンドは `php artisan exment:update` だけです。</span>v7.3 から上げたあとの composer.json に古いところ（古い SAML の部品、`laravel/pint`、Exment の版の固定、`audit.ignore` の設定など）があれば、直して、バックアップを取り、`composer update` を行って、更新を終えます。composer が失敗したときは、composer.json と composer.lock を元に戻します。確認の質問はしません。SaaS・Docker・自分で composer を動かすスクリプトでは、`--no-composer` か `EXMENT_UPDATE_RUNS_COMPOSER=false` で composer を動かさないようにできます。composer は `--optimize-autoloader` で動かし、クラスの一覧を作ります（[Exment の更新](/ja/update_vs_upgrade)）（[#3074](https://github.com/exceedone/exment/pull/3074)、[#2915](https://github.com/exceedone/exment/pull/2915)、[#2930](https://github.com/exceedone/exment/pull/2930)、[#3005](https://github.com/exceedone/exment/pull/3005)、[#3008](https://github.com/exceedone/exment/pull/3008)、[#3020](https://github.com/exceedone/exment/pull/3020)、[#3024](https://github.com/exceedone/exment/pull/3024)）
    - ダッシュボードとセキュリティチェック：composer.json が Exment の更新を止めているとき（版の固定など）に、管理者にお知らせします。更新の案内は、同じ系の新しい版があるときだけ出します（[#3005](https://github.com/exceedone/exment/pull/3005)、[#3020](https://github.com/exceedone/exment/pull/3020)）
    - インストールのときに、アプリケーションキーが空か、そのサイトのものでないときは、新しいキーを作ります（[#2976](https://github.com/exceedone/exment/pull/2976)）
    - `php artisan exment:update` と `cache:clear` は、プラグインを読まずに動きます。API の鍵がないときは `exment:update` が作ります（[#2691](https://github.com/exceedone/exment/pull/2691)、[#2711](https://github.com/exceedone/exment/pull/2711)）
- **v6.2・v7 のバックアップを 8.0 にリストア**：Exment 6.2 と 7.x のバックアップを 8.0 に戻せます。戻す前にバックアップの中身（版など）を確かめて出し、戻せないときは次にすることを出します。バックアップの APP_KEY を使ってリストアを続けます。リストアの最後に `exment:update` を動かします。サイトのデータベースのオプション（`EXMENT_DB_DUMP_OPTIONS`・`EXMENT_DB_RESTORE_OPTIONS`）はそのまま残します（「[v8.0 へのアップデート](/ja/update/v8_0_0)」の「7. v6・v7 のバックアップを v8.0 にリストアする」）（[#2651](https://github.com/exceedone/exment/pull/2651)、[#2880](https://github.com/exceedone/exment/pull/2880)、[#2932](https://github.com/exceedone/exment/pull/2932)、[#2982](https://github.com/exceedone/exment/pull/2982)、[#2983](https://github.com/exceedone/exment/pull/2983)、[#2995](https://github.com/exceedone/exment/pull/2995)）
- **物理列（保存方式の変換）**（MySQL 8・MariaDB）：テーブルの単一値の列を、JSON の `value` 列だけでなく、データベースの列（物理列）にも持ちます。絞り込み・並べかえ・集計でインデックスを使えます。8.0 から作るテーブルは、新しいサイトでも、上げたサイトでも物理列です（上の「例外は物理列です」）。SQL Server は JSON のままです。今あるテーブルを変換するには、キュー `exment-storage` を受けるワーカーを動かし（`php artisan queue:work --queue=default,exment-storage`）、「テーブル保存方式の変換」の画面で、テーブルを 1 段ずつ変換します（準備・コピー・確認・切り替え・片づけ。どの段からも JSON に戻せます）。<span class="red bold">本番のサイトで変換するときは、変換の前に必ずバックアップを取り、検証の環境で先に試してください。</span>複数の値を持つ列は JSON のままです（[機能の管理](/ja/feature)）（[#2863](https://github.com/exceedone/exment/pull/2863)、[#2907](https://github.com/exceedone/exment/pull/2907)、[#2911](https://github.com/exceedone/exment/pull/2911)、[#2912](https://github.com/exceedone/exment/pull/2912)、[#2914](https://github.com/exceedone/exment/pull/2914)、[#3257](https://github.com/exceedone/exment/pull/3257)、[#3275](https://github.com/exceedone/exment/pull/3275)、[#3285](https://github.com/exceedone/exment/pull/3285)、[#3289](https://github.com/exceedone/exment/pull/3289)）
- **公開サイト**：公開フォームを、公開サイトの URL の頭（`EXMENT_PUBLIC_ROUTE_PREFIX`）の下の `forms` でも開けます。今までの `/publicform/...` もそのまま使えます。新しく入れるサイトでは、セットアップの画面で、公開・アプリ・管理の 3 つの URL の頭を決められます（[URLに含む「admin」の変更・削除](/ja/additional_prefix)、[機能の管理](/ja/feature)）（[#2884](https://github.com/exceedone/exment/pull/2884)、[#2886](https://github.com/exceedone/exment/pull/2886)、[#2921](https://github.com/exceedone/exment/pull/2921)）
- **[機能の管理](/ja/feature)**：機能をグループに分け、それぞれに説明のページへのリンクを付けました。検索すると、見つかった数をタブに出します。見つからないプラグインの機能も一覧に出します（[#2891](https://github.com/exceedone/exment/pull/2891)、[#2909](https://github.com/exceedone/exment/pull/2909)、[#2943](https://github.com/exceedone/exment/pull/2943)）
- **`.env` で決めた設定**：`.env` で決まっている設定（メールの送り方など）は、画面にそのことを出します。メールの設定の画面に、`.env` の SMTP の設定を出します（[#2814](https://github.com/exceedone/exment/pull/2814)、[#2818](https://github.com/exceedone/exment/pull/2818)、[#2830](https://github.com/exceedone/exment/pull/2830)）
- **[コマンド](/ja/command)**
    - `php artisan exment:check-template-views`：テンプレートの取りこみで置きかわったフォームとビューを探して直します（[#2706](https://github.com/exceedone/exment/pull/2706)、[#2708](https://github.com/exceedone/exment/pull/2708)、[#2710](https://github.com/exceedone/exment/pull/2710)）
    - `php artisan exment:login-unlock {ユーザー}`（`--all` で全員）：ログインの失敗の回数を消します。二要素認証の成功とパスワードの変更でも消えます（[#2788](https://github.com/exceedone/exment/pull/2788)）
- **SAML**：ログアウトのときにログインの NameID と SessionIndex を送ります。シングルログアウトの HTTP-POST を受けます。古い SAML のライブラリを警告し、足りないときは入れるコマンドを出します（[シングルサインオン(SAML)](/ja/login_saml)）（[#2676](https://github.com/exceedone/exment/pull/2676)、[#2692](https://github.com/exceedone/exment/pull/2692)、[#2805](https://github.com/exceedone/exment/pull/2805)、[#2861](https://github.com/exceedone/exment/pull/2861)）
- **アイコンと言葉**：メニューのアイコンを Lucide にそろえ、本体のメニューごとに別のアイコンにしました。プラグインの名前・プラグインのメニュー・パックのメニューのグループ・メニューの設定の木を、使う人の言語で出します。ベトナム語で、グループウェアのメニューの名前を訳しました（[#2941](https://github.com/exceedone/exment/pull/2941)、[#2952](https://github.com/exceedone/exment/pull/2952)、[#2957](https://github.com/exceedone/exment/pull/2957)、[#2958](https://github.com/exceedone/exment/pull/2958)、[#2961](https://github.com/exceedone/exment/pull/2961)、[#2972](https://github.com/exceedone/exment/pull/2972)、[#2984](https://github.com/exceedone/exment/pull/2984)）
- **一覧**：固定した列とグループ分けを、ビューごとにブラウザーに覚えます（ブラウザーを閉じても残ります）（[データ一覧の操作ツール](/ja/data_grid_tools)）（[#3029](https://github.com/exceedone/exment/pull/3029)）

### 改善
- 集計のビュー：グループを 1 回だけ読むようにして、件数の多い集計を速くしました（[#2517](https://github.com/exceedone/exment/pull/2517)）
- 一覧：数えるのに時間のかかるテーブルでは、ページ送りの件数を 1 分取っておきます（[#2634](https://github.com/exceedone/exment/pull/2634)）
- 画面を開く速さ：プラグインのクラスを 1 回だけ読み、ファイルを探す回数を減らしました。プラグインの CSS・JS はブラウザーが取っておき、`?ver=` はファイルの中身から作ります（[#2696](https://github.com/exceedone/exment/pull/2696)、[#2840](https://github.com/exceedone/exment/pull/2840)、[#2922](https://github.com/exceedone/exment/pull/2922)、[#2935](https://github.com/exceedone/exment/pull/2935)）
- ダッシュボード：前に開いたときの内容をすぐに出し、そのあと新しい内容に置きかえます。一覧のボックスの件数を 60 秒取っておきます（[#2631](https://github.com/exceedone/exment/pull/2631)、[#2928](https://github.com/exceedone/exment/pull/2928)）
- 業務のボード（パックの画面）：件数と合計をデータベースで数えます（[#2826](https://github.com/exceedone/exment/pull/2826)）
- セキュリティチェック・インサイト・監査のレポート・決まった時刻のジョブ・機能の管理・チューニング：データベースを読む回数を減らしました（[#2617](https://github.com/exceedone/exment/pull/2617)、[#2619](https://github.com/exceedone/exment/pull/2619)、[#2621](https://github.com/exceedone/exment/pull/2621)、[#2622](https://github.com/exceedone/exment/pull/2622)、[#2625](https://github.com/exceedone/exment/pull/2625)、[#2636](https://github.com/exceedone/exment/pull/2636)、[#2639](https://github.com/exceedone/exment/pull/2639)）
- ファイル：ブラウザーが 10 分取っておき、そのあとは ETag で確かめます。アバターは 1 日取っておきます（[#2641](https://github.com/exceedone/exment/pull/2641)、[#2643](https://github.com/exceedone/exment/pull/2643)、[#2719](https://github.com/exceedone/exment/pull/2719)）
- `schedule:run`：することのないジョブを始めません（[#2698](https://github.com/exceedone/exment/pull/2698)）
- データの API などで、テーブルと列があるかの確かめ（スキーマの問い合わせ）を、リクエストのたびに行わないようにしました。ETag のための 2 回目の読みこみもなくしました（[#3076](https://github.com/exceedone/exment/pull/3076)、[#3083](https://github.com/exceedone/exment/pull/3083)、[#3084](https://github.com/exceedone/exment/pull/3084)）
- 管理の画面：断られたときの画面、メニューの設定、テンプレート、ラベル、保存のボタン、言葉をそろえました。日本語の画面では「二要素認証」にそろえました（[#2827](https://github.com/exceedone/exment/pull/2827)、[#2917](https://github.com/exceedone/exment/pull/2917)、[#2939](https://github.com/exceedone/exment/pull/2939)、[#2954](https://github.com/exceedone/exment/pull/2954)）
- 新しい版のお知らせ：Packagist の Composer 2 用のデータを先に読みます。新しい版が出たあと、お知らせが早く出ます（今までは半日ほど遅れることがありました）（[#3091](https://github.com/exceedone/exment/pull/3091)）
- 役割グループ：使わない機能の権限（AI エージェントの管理など）は、役割グループの画面に出しません。保存してある値は残り、機能を使うに戻すと元のとおりに出ます（[#2898](https://github.com/exceedone/exment/pull/2898)）
- 組織：親の組織に、その組織自身か、その下の組織を選ぶと、保存を止めます（フォーム・API・インポート）。前からそうなっている組織は、そのまま保存でき、直せます（[#3109](https://github.com/exceedone/exment/pull/3109)）
- 操作ログ：通知の設定の Webhook URL も、ほかの設定の値と同じように「***」にして残します（残す記録だけが変わり、設定の保存は同じです）（[#3118](https://github.com/exceedone/exment/pull/3118)）
- フォーム：子テーブル（1:N）の行に、入力の候補を出す列がたくさんあるフォームで、保存のあとの画面の切りかえが速くなりました（行の多いデータで試したサイトでは、約 2.0 秒が約 0.65 秒になりました）。候補の出方は変わりません（[#3147](https://github.com/exceedone/exment/pull/3147)）
- CSV のエクスポート：書き出しを速くしました。7.3.19 の約半分の時間です。当社の測定（6 回のうち 1 回目を捨てた 5 回の中央値）では、1 万行で MySQL 5.80 → 2.99 秒・MariaDB 6.03 → 3.15 秒、10 万行で MySQL 56.7 → 28.3 秒・MariaDB 57.1 → 28.7 秒でした。書き出すファイルの中身は同じです。前のしかたで書き出すときは、`.env` に `EXMENT_EXPORT_CSV_NATIVE=false` と書きます（[#3342](https://github.com/exceedone/exment/pull/3342)）
- XLSX のエクスポート：書き出しを速くしました。7.3.19 より約 2 割短い時間です。当社の測定（6 回のうち 1 回目を捨てた 5 回の中央値）では、1 万行で MySQL 13.45 → 10.42 秒・MariaDB 13.38 → 10.26 秒でした。書き出すファイルの中身（セルの値・型・書式・列の幅）は同じです（[#3343](https://github.com/exceedone/exment/pull/3343)）
- XLSX のエクスポート（すべてのデータ）：データが多すぎて PHP のメモリーの中で作れないときは、書き出しを始めずに一覧にもどり、「データが多すぎるため、Excel 形式ではエクスポートできません（約 … 行 × … 列）。CSV 形式でエクスポートするか、ビューや絞り込みで行を減らしてください。Excel の 1 シートに入るのは 1,048,576 行までです。」と出します。今までは、メモリーの上限で止まり、ファイルの代わりにエラーの画面が出ていました。上限は行 × 列のセルの数で、はじめは PHP の `memory_limit` から決めます（1 MB あたり 600 セル。1G で 614,400 セル、たとえば 15,000 行 × 40 列）。`.env` の `EXMENT_EXPORT_XLSX_MAX_CELLS` でセルの数を決められます（0 で上限なし）。1,048,576 行より多いときは、いつも XLSX では書き出しません。CSV は変わりません（[#3250](https://github.com/exceedone/exment/pull/3250)）

### 不具合の修正
- API の鍵（`storage/oauth-*.key`）がないとき、すべての artisan のコマンドが止まっていました。鍵は、使うときに読みます（[#2645](https://github.com/exceedone/exment/pull/2645)）
- ログアウトしたあと、ブラウザーの「戻る」で前の画面が見えていました。ログインしている人の画面は、ブラウザーに残しません（[#2699](https://github.com/exceedone/exment/pull/2699)）
- 止めたアカウントでログインしたとき、理由が出ていませんでした。ログインの画面に理由を出します（ID とパスワード・SAML・OAuth）（[#2699](https://github.com/exceedone/exment/pull/2699)）
- 機能の管理で、「MCP のログ」を使うにできませんでした（[#2699](https://github.com/exceedone/exment/pull/2699)）
- 機能の管理：先に使うにする機能（たとえば「BYO AI：AI エージェント」）がオフのときに、「AI-OCR のモデルを選ぶ」などのボタンが、開けない画面（404）へ進んでいました。ボタンの代わりに「先に［…］を使うにしてください。」と出します（[#3081](https://github.com/exceedone/exment/pull/3081)）
- API：OAuth のクライアントごとの API の上限が、Laravel Passport 13 のトークンで効いていませんでした（[#3077](https://github.com/exceedone/exment/pull/3077)）
- API：データの作成・更新で、`value`・`data` の中身が列のオブジェクトでないとき（文字の一覧など）に 500 になっていました。400（入力エラー）を返します（[#3079](https://github.com/exceedone/exment/pull/3079)）
- 多対多（n:n）のリレーションの親のテーブルで、「今のページ」のエクスポートがエラーになっていました（[#2702](https://github.com/exceedone/exment/pull/2702)）
- テンプレートのプラグインが必要とするテーブルがないとき、そのことを出します（[#2703](https://github.com/exceedone/exment/pull/2703)）
- すべてのデータのビューとフォームで、列が 2 回出ることがありました（[#2701](https://github.com/exceedone/exment/pull/2701)）
- 計算式の列：読み取り専用の計算式の列を、式の結果で保存します。数値の +/- のボタンでも計算し直します。フォームの読み取り専用の列は、フォームが出した値のまま保存します（[#2745](https://github.com/exceedone/exment/pull/2745)、[#2758](https://github.com/exceedone/exment/pull/2758)、[#2798](https://github.com/exceedone/exment/pull/2798)）
- 子テーブルの行をコピーしたとき、コピーした値が消えることがありました（[#3045](https://github.com/exceedone/exment/pull/3045)）
- 選択肢の列：`[` と `]` の両方を含む値が、一覧と詳細の画面で空になっていました（[#2993](https://github.com/exceedone/exment/pull/2993)）
- 列の設定：検索インデックスをオフにして保存した列で、フリーワード検索がオンのまま残っていました。インデックスがオフの列は、フリーワード検索もオフで保存します（7.3.x（v7.3.4）にも入っています）（[#2765](https://github.com/exceedone/exment/pull/2765)）
- インポート：`=` で始まる文字を、そのまま読みこみます（[#2809](https://github.com/exceedone/exment/pull/2809)）
- 同時に直したときの確かめ：フォームにある子テーブルだけを比べます。暗号化した列は、くらべる画面でも伏せます（[#2811](https://github.com/exceedone/exment/pull/2811)、[#2843](https://github.com/exceedone/exment/pull/2843)）
- ログインとログアウトのあと、ロゴの画像が出ないことがありました（[#2689](https://github.com/exceedone/exment/pull/2689)）
- 別の役割グループのメニューのグループで、見てよいテーブルが出ないことがありました（[#2945](https://github.com/exceedone/exment/pull/2945)）
- 言語を切りかえたあと、通知のベルとワークフローのタスクも、すぐに新しい言語で出します（[#2985](https://github.com/exceedone/exment/pull/2985)）
- 日本語の確認のダイアログに `\r\n` が出ていました（[#3041](https://github.com/exceedone/exment/pull/3041)）
- カンバン：数と単位のあいだの空白（ベトナム語など）（[#2902](https://github.com/exceedone/exment/pull/2902)）
- サイトのデザイン：設定のメニューとサイトのメニューのあいだのリンクで、ページ全体を読みなおします（[#2896](https://github.com/exceedone/exment/pull/2896)）
- メールの送信ログ：キューで送ったときも、送った人を作成者・更新者に残します（[#2971](https://github.com/exceedone/exment/pull/2971)）
- 自分のインサイト：ファイルサーバーのファイルの数え方を直しました（[#2970](https://github.com/exceedone/exment/pull/2970)）
- ないプラグインのコードの編集、設定していないログイン画面の画像・ファビコンで、500 でなく 404 を返します（[#2973](https://github.com/exceedone/exment/pull/2973)）
- バックアップ：ファイルを保存できないとき、データベースにつながらないときに失敗として知らせます。止まった実行の作業フォルダーを消します（[#2695](https://github.com/exceedone/exment/pull/2695)、[#3013](https://github.com/exceedone/exment/pull/3013)）
- プラグイン・テンプレートの操作：一時フォルダーを操作ごとに分け、終わったら自分のものだけを消します（[#2666](https://github.com/exceedone/exment/pull/2666)、[#2774](https://github.com/exceedone/exment/pull/2774)）
- データの暗号化：`exment:data-key generate` が、使ったことのある鍵の ID をもう一度使わないようにしました（[#2878](https://github.com/exceedone/exment/pull/2878)）
- MySQL・MariaDB：PDO の TLS のオプションを残します（[#3062](https://github.com/exceedone/exment/pull/3062)）
- SQL Server：ID で並べたビューの一覧・ダッシュボードの一覧のボックス・カンバンが、エラーで開けませんでした（並べかえに ID が 2 回入っていました）（[#3096](https://github.com/exceedone/exment/pull/3096)）
- `php artisan exment:restore`：バックアップが 1 つもないときに、エラーで止まっていました。バックアップがないことを知らせて終わります（[#3096](https://github.com/exceedone/exment/pull/3096)）
- 「1度のみ入力」の列：同じ処理の中で、保存したデータのあとに新しいデータを確かめると、前のデータの値とくらべて断ることがありました。新しいデータには、列の決まり（文字数・文字の種類など）も効いていませんでした（[#3110](https://github.com/exceedone/exment/pull/3110)）
- 帳票のレイアウト：発行元を登録していないとき、プレビューが文字 1 行だけのタブになっていました。プレビュー・発行のボタンの代わりに、案内（システム管理者には発行元の設定へのリンク）を出します。見積書・注文請書・納品書でも、発行元を右に寄せます（作ってあるレイアウトも同じです）。登録番号は、発行元に番号があれば、見積書・注文請書にも出します（新しく作るレイアウトから）（[#3103](https://github.com/exceedone/exment/pull/3103)）
- 帳票のレイアウト：プレビュー・発行を断ったときのメッセージ（発行元がない、明細が多すぎる、など）を、帳票の言語でなく、見ている人の言語で出します。名前が空の発行元は、発行元がないものとして扱います（[#3119](https://github.com/exceedone/exment/pull/3119)）
- キャッシュ：キャッシュのフォルダーが消された直後（`cache:clear`、設定の保存など）にキャッシュを書くと、まれにそのリクエストがエラーになっていました。もう 1 回書き、それでも書けないときはキャッシュに書かずに続けます（データは変わりません）（[#3122](https://github.com/exceedone/exment/pull/3122)）
- カスタムテーブルの設定：「IDをラベルに使用する」のヘルプの「こちら」のリンクが、マニュアルの説明の所を開くようにしました（[#3124](https://github.com/exceedone/exment/pull/3124)）
- エディターの列があるフォームを空のまま開くと（お知らせの新規作成など）、ログに注意（deprecated）が出ていました（[#3124](https://github.com/exceedone/exment/pull/3124)）
- 通知：同じ秒に作られた通知を、新しいものから順に並べます（ベルの一覧と、ダッシュボードの「通知」のボックス）。今までは、同じ秒の通知の順が決まっておらず、出る通知が開くたびに変わることがありました（[#3138](https://github.com/exceedone/exment/pull/3138)）
- ヘルプのリンク：マニュアルへのリンクの一部が、説明の見出しでなく、ページの先頭を開いていました。見出しを開くようにしました。画面の言語がドイツ語・スペイン語・韓国語・ベトナム語・中国語のときは、英語のマニュアルの見出しを開きます（[#3139](https://github.com/exceedone/exment/pull/3139)）
- イベントのあるプラグインの設定を保存すると、ログに注意（deprecated）が出ていました（PHP 8.1 以上）。ワークフローのステータスの名前も、同じように直しました（[#3140](https://github.com/exceedone/exment/pull/3140)）
- プラグイン（エクスポート）：プラグインが作ったファイルを、ファイルの種類（Content-Type）を付けて送ります。今までは種類が付かず、zip も `text/html` として届いていました。zip は `application/zip` になります（[#3142](https://github.com/exceedone/exment/pull/3142)）
- 「日時表示書式」を「ローカル（Y年m月d日 H時i分s秒）」などにしたサイトで、夜の[使っていないアカウント](/ja/account_inactivity)の確かめ（`php artisan exment:account-inactivity`）が、毎晩エラーで終わっていました。「ログの警告」（`log_alerts`）も、2 回めからエラーになっていました。あとから入れたプラグインの機能の初期値と、まだ決めていない機能のあるプラグインがあるときの「機能の管理」の画面も、この書式で正しく動くようにしました（[#3149](https://github.com/exceedone/exment/pull/3149)）
- 7.3.5 と同じ脆弱性の修正を入れました（[パッチ・脆弱性リスト](/ja/patch_weakness)）（[#2684](https://github.com/exceedone/exment/pull/2684)）
- 英語の画面で、左のメニューの長い名前（「Settings: Users & Permissions」など）が、右の矢印の下に重なっていました。長い名前は 2 行に折り返します（[#2782](https://github.com/exceedone/exment/pull/2782)）
- プラグインのアップロード：Windows の PowerShell で作った zip（フォルダーの区切りが `\`）を入れられるようにしました。zip が壊れているとき・`config.json` がないとき・PHP のファイルが壊れているときは、そのとおりに知らせます（[#2733](https://github.com/exceedone/exment/pull/2733)、[#2741](https://github.com/exceedone/exment/pull/2741)、[#2760](https://github.com/exceedone/exment/pull/2760)、[#2762](https://github.com/exceedone/exment/pull/2762)）
- 小数・通貨の列：列の小数のけたより多いけたで保存されている値が、その行を次に保存したとき（ほかの列だけを変えたときも。フォーム・API・インポート）に、列のけたで切られていました。前の版で指数の形（「1.5E-7」「5.0E-5」など）で保存された小さい値は、v7.3.17 から正しく読むようになったため、次の保存で 0 になっていました。変えていない値は、保存されている数字のまま残すようにしました。値を変えたときと新しいデータは、今までどおり列のけたで切ります。画面の表示は、列のけたのままです。指数の形で保存されている値を数字の形に書きなおすコマンド `php artisan exment:fix-decimal-notation {テーブル}` を足しました（`--all` ですべてのテーブル、`--dry-run` で試すだけ）。けたは切りません。更新日時は変えず、ゴミ箱のデータも直します。`--restore-from-revisions` を付けると、v7.3.17〜v7.3.19 の保存で 0 になった値を、データの履歴からもどします。ただし、前の値が列のけたで切ると 0 になる小さい値だったときは、人がわざと 0 にした値も区別できず、前の値にもどします。**まず `--dry-run` で一覧を確かめ、わざと 0 にした行がないかを見てから流してください。**（[#3349](https://github.com/exceedone/exment/pull/3349)）
- `APP_KEY`：設定のキャッシュを使っていないサイト（Windows の XAMPP など）で、いくつかのリクエストが同時に来たときに、`.env` の `APP_KEY` が新しいキーに書きかわることがありました。書きかわると、それまでのキーで暗号化して保存した値が読めなくなり、ログインしている人はログアウトしていました。インストールの済んだサイトでは、`APP_KEY` を新しく作りません。`.env` は 1 つのロックの中で読んで書くので、同時に書いても、ほかの行が消えません（[#3347](https://github.com/exceedone/exment/pull/3347)）

### プラグイン・カスタマイズをお使いの方へ
- 8.0 で変わる点（Laravel 13、キャッシュ・セッションにオブジェクトを保存しないこと）は、「[v8.0 へのアップデート](/ja/update/v8_0_0)」の「サイトの部品・プラグイン・カスタマイズ」をご覧ください。とくに、次のものは 8.0 では使えません。
    - PhpSpreadsheet の `…ByColumnAndRow` の関数（`setCellValueByColumnAndRow()` など。PhpSpreadsheet 2 からありません。v8.0 は 5 です）：`setCellValue([列, 行], …)` のように [列, 行] で指定します
    - `Box\Spout\…`（`exment-git/spout`）：Exment に含まれる `OpenSpout\…`（`openspout/openspout`）を使います
    - `Webpatser\Uuid\Uuid`（`webpatser/laravel-uuid`）：Exment の `make_uuid()` か Laravel の `Str::orderedUuid()` を使います
    - `lcobucci/jwt`：Exment の composer.json からは外しました（`laravel/passport` が入れる版を使います。直接使うときは、プラグインの側で composer に追加します）
    - 画面の JavaScript のライブラリ（admin-core 3.x）：`moment()`・`.datetimepicker()`・`.iCheck()`・`.editable()`・`.slimScroll()` はなくなりました。日付と時刻の入力は flatpickr を使います
- プラグインの種類「列の種類」：プラグインで新しい列の種類を足せます。機能の管理の「列の種類（プラグイン）」を使うにしたときだけ選べます（[#2608](https://github.com/exceedone/exment/pull/2608)）
- `SchemaUpdates`：テーブルと列の更新を、先に見せる・記録する・データのないものだけ元に戻す、1 つのしくみ。プラグインも使えます（ExmentPM のデータ構造の更新など）（[#2604](https://github.com/exceedone/exment/pull/2604)）
- ScreenExtensions の `data_show.tools`：データの画面にボタンを足せます（[#2609](https://github.com/exceedone/exment/pull/2609)）
- `CoreExtensions::addStorageUsageSection()`：ストレージの使用量の画面の上に、欄を足せます（[#2735](https://github.com/exceedone/exment/pull/2735)）
- `CoreExtensions::addScheduleIdleCheck()`：プラグインやアプリが足したスケジュールのジョブに「することがない」を返す確かめを付けると、そのときは `schedule:run` がジョブを始めません（Exment のジョブと同じ。`EXMENT_SCHEDULE_SKIP_IDLE=false` で止められます）（[#2713](https://github.com/exceedone/exment/pull/2713)）

### BYO AI（はじめは使いません）
- **BYO AI：AI エージェント**（[BYO AI：AI エージェント](/ja/byo_ai)）。初期値は「使わない」です。
    - ワークフローの段（またはプラグイン）で、いつもの AI（Claude など）に下書きの作業を任せます。人がいつもの AI から MCP でつなぎ、作業を取り、計画を出します。Exment が確かめて書き、人がデータの画面で確かめて、直して、進めます。元に戻せます。
    - AI エージェントの設定、アクションの「作業者への説明」、API キーのスコープ「AI エージェントの作業をする（BYO AI）」、AI の作業の一覧（システム管理者・監査）。
    - 列の「AI に渡さない」、テーブルの「AI に見せない」、伏せ字。ふだんの MCP の答えにも効きます。
- <span class="red bold">MCP の答えの電話番号・メールアドレスなどが「＊＊＊」になります。</span>伏せ字は初期値で「使う」です（更新したサイトも同じです）。AI に読ませたい形は、「BYO AI：伏せ字」の画面でオフにしてください。
- 「サーバーで自動」の AI エージェントを使うときは、`composer require anthropic-ai/sdk` でパッケージを入れ、キューの `retry_after` を AI の作業の時間より長くしてください（[BYO AI：AI エージェント](/ja/byo_ai)の「サーバーで自動」）。
- BYO AI の AI エージェント・伏せ字・AI に渡さない列は、8.1 で予定していたものを 8.0 に入れました（[#2885](https://github.com/exceedone/exment/pull/2885)）
- **BYO AI：AI-OCR**：新しいデータの画面の［AI-OCR で読む］のボタンで、画像・PDF を読んで列に値を入れます（和暦・数字・時刻・選択肢）。送る前に列の名前と選択肢を伏せます。読んだ値は暗号化して、本人が 1 回受け取ったら消します。送った記録は「BYO AI：守り」の画面に出します。使うモデルは同じ画面の「AI-OCR に使うモデル」で選びます（初めは空＝使わない）。機能の管理の「BYO AI：AI-OCR」を使うにしたときだけ使えます。読みこみが失敗した・断られたときも、「読んでいます」の知らせを消します（[#3053](https://github.com/exceedone/exment/pull/3053)、[#3080](https://github.com/exceedone/exment/pull/3080)、[#3087](https://github.com/exceedone/exment/pull/3087)）
- **BYO AI：チャットボット**：画面の上のボタンから、AI に質問できます。質問と直前の会話（10 往復まで）は伏せ字にして送ります。Exment のデータ（テーブル・データ・ファイル）は送りません。質問も答えも残しません。使うモデルは「BYO AI：守り」の画面で選びます（初めは空＝使わない）。機能の管理の「BYO AI：チャットボット」を使うにしたときだけ使えます（[#3054](https://github.com/exceedone/exment/pull/3054)）
- BYO AI：`anthropic-ai/sdk` 1.20 で、Anthropic の AI に届いていませんでした（タイムアウトの渡し方）（[#3065](https://github.com/exceedone/exment/pull/3065)）
- **BYO AI：AI の接続先**：Anthropic（Claude）のほかに、**OpenAI 互換**（ChatGPT と、同じ形の API。Ollama・vLLM・LM Studio などのローカル LLM、Azure も）と **Gemini（Google）** を使えます。AI-OCR・チャットボット・AI エージェントのどれも同じです。モデルごとに「画像を読む」「PDF を読む」「ツール」を決めます。接続先は「BYO AI：守り」の画面で決めます（キーは暗号化して保存。決まり方は 画面 ＞ `.env` ＞ 既定）。プロバイダーが送ったデータを学習に使うかどうかの説明を、確かめた日といっしょに出します。接続先の URL は https だけです（社内のアドレスは http も可）。SaaS など社内のアドレスにつながせたくないサーバーは `EXMENT_AI_ALLOW_PRIVATE_BASE_URL=false` にします。どの接続先でも、リダイレクトには従いません。使っている URL が断られているときは、画面に理由を出します。キーは、エラーの記録にも残しません（[#3057](https://github.com/exceedone/exment/pull/3057)、[#3086](https://github.com/exceedone/exment/pull/3086)、[#3087](https://github.com/exceedone/exment/pull/3087)、[#3115](https://github.com/exceedone/exment/pull/3115)、[#3116](https://github.com/exceedone/exment/pull/3116)）
- <span class="red bold">**BYO AI：利用の上限（料金・回数・トークン）**</span>：「BYO AI：守り」の画面で、サイト全体と 1 人ずつの月の上限（USD・回数・トークン）、1 回の依頼の上限を決められます。AI エージェント・AI-OCR・チャットボットの合計で数えます。新しいサイトは、決めないときは**月 30 USD** が上限です（0 は上限なし）。AI エージェントを使っていたサイトを上げたときは上限なしのままにし、画面の上の帯で知らせます。80％と 100％で、ベルとメールで知らせます。100％になると、新しい依頼を止めます。単価のないモデル（ローカル LLM など）も、回数とトークンの上限で止まります（[#3063](https://github.com/exceedone/exment/pull/3063)、[#3082](https://github.com/exceedone/exment/pull/3082)）
- <span class="red bold">BYO AI：OpenAI 互換・Gemini を使うときは、モデルの単価を入れてください。</span>はじめから単価が入っているのは Anthropic（Claude）のモデルだけです。単価のないモデルは 0 USD として数えるので、料金の上限（既定の月 30 USD と「1 回の依頼の上限（USD）」）では止まりません。「BYO AI：守り」の画面の「単価のないモデルの料金」に単価を入れるか、回数かトークンの上限を決めてください。単価のないモデルを使う設定のときは、画面に注意が出ます（[#3114](https://github.com/exceedone/exment/pull/3114)）
- **BYO AI：守り**（[#3064](https://github.com/exceedone/exment/pull/3064)、[#3085](https://github.com/exceedone/exment/pull/3085)、[#3121](https://github.com/exceedone/exment/pull/3121)）
    - AI-OCR は、画像と PDF を伏せ字にせずにそのまま送ります。はじめて使うときに確かめ（同意）、人ごとに残します。同意は、ファイルが確かめ（種類・大きさなど）を通ったあとに残します。ファイルで断られたときは残さず、次にもう一度確かめます
    - 伏せ字（メールアドレス・電話番号・マイナンバー・カード番号・口座番号）は、はじめからオンで、AI-OCR（列の名前・選択肢）とチャットボット（質問・前の会話）にも効きます
    - だれが使えるかを、機能ごとに役割グループで決められます
    - 列の「AI に渡さない」とテーブルの「AI に見せない」は、AI-OCR にも効きます（見せないテーブルでは AI-OCR のボタンが出ません）
    - 「BYO AI：AI の呼び出しの記録」の画面：だれが・いつ・どの機能で・どのモデルで・どれだけ使ったか（送った中身は残しません）。CSV でダウンロードできます（「BYO AI：AI に渡したデータ」も同じ）
- **BYO AI：伏せ字**：AI に渡す前に「＊＊＊」にする形を増やしました。API キー・トークン、秘密鍵、パスワード・シークレット（「パスワード:」のあとの値、URL の中のパスワード、ランダムな長い文字列）、IP アドレス、生年月日（「生年月日」「誕生日」のあとの日付）、免許証・パスポート・保険証などの番号（項目名のあとの番号）、住所（番地から先と、その郵便番号。都道府県・市区町村は残します）です。「BYO AI：伏せ字」の画面（MCP か AI エージェントを使うときに出ます）に、「伏せる言葉」（会社名など。書いた言葉を、どこにあっても伏せます）と「伏せる項目名」（「項目名: 値」「項目名は値」の値を伏せます）を足しました。正規表現の「足す形」は今までどおりです（[#3337](https://github.com/exceedone/exment/pull/3337)）
    - 効くところ：MCP の答え、AI エージェントに渡すデータ（添付ファイルの名前と、ファイルから読んだ文字も）、AI-OCR（列の名前・選択肢）、チャットボット（質問・前の会話）
    - 伏せたところは「＊＊＊」のままです。AI の答えに、元の値は戻しません
    - 伏せないもの：人の名前・会社名（「伏せる言葉」に書けば伏せます）。AI-OCR が送る画像・PDF
    - 確かめられない文（文字のコードが正しくないなど）は、全体を伏せます
    - サーバーの管理者は、`.env` の `EXMENT_AI_MASKING_TERMS`・`EXMENT_AI_MASKING_LABELS`・`EXMENT_AI_MASKING_PATTERNS` で、画面の設定に足せます。画面の「伏せる言葉」「伏せる項目名」「足す形」は、操作ログに残しません
- <span class="red bold">伏せ字の新しい 7 つの形は、はじめから「使う」です。</span>伏せ字の設定を保存したことのあるサイト（8.0 の rc を使ったサイトなど）でも、「使う」になります。前に「使わない」にした形は、そのままです。ランダムな長い文字列や IP アドレスなどを AI に読ませたいときは、「BYO AI：伏せ字」の画面で、その形のチェックを外してください（[#3337](https://github.com/exceedone/exment/pull/3337)）

## v7.3.20 (2026/12/24)
<span class="red bold">v7.3.17〜v7.3.19 で、小数・通貨の列のとても小さい値が 0 になっていることがあります。更新のあと、下の「更新のときの注意」のコマンドで確かめてください。</span>

<span class="red bold">アップデートの手順</span>：バックアップを取り、`php artisan down --render="errors::503"` のあと、いつもの `composer update`、`php artisan exment:update`、`php artisan up` を実行します。zip で入れたサイトは、7.3.20 の zip `exment_v7_3_20.zip`（[ダウンロードのページ](https://exment.net/download/)の 7.3 の行）をほかの場所で展開し、今の `storage` と `.env` をコピーしてから、フォルダーを入れかえます。`exment.zip` はいつも最新の版の zip で、ほかの系の版になることもあるので、この更新には使いません。公式の zip で入れたサイトは、composer.json で版が固定されているので、`composer update` では 7.3.20 になりません。zip の手順で更新してください。Composer 2.9 以上で、`composer update` が tecnickcom/tcpdf のセキュリティの情報で止まるときは、先に 1 回 `composer config audit.ignore PKSA-2q83-1815-s24b` を実行してください（Exment はその機能を使っていません。ほかの番号をもう書いているサイトは、composer.json の `config.audit.ignore` に書き足してください）。止まっても、サイトは前の版のままです。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません（migration はありません）。
1. 更新のときの注意
    - <span class="red bold">v7.3.17〜v7.3.19 の保存で 0 になった値</span>：前の版が指数の形（「5.0E-5」など）で保存した小さい値は、そのデータを v7.3.17〜v7.3.19 で保存したとき（ほかの列だけを変えたときも）、列のけたで切られて 0 になっていました。更新のあと、`php artisan exment:fix-decimal-notation --all --restore-from-revisions --dry-run` で、もどす値の一覧を確かめ、わざと 0 にした行がないかを見てから、`--dry-run` を外して流してください。もどせるのは、データの履歴が残っている値だけです。履歴のないサイトでは、0 になった値はこのコマンドではもどせません。バックアップからもどしてください。v7.3.19 までの版の保存で、0 にならずに列のけたで切られた値（例：0.123456789 → 0.12）は、このコマンドではもどりません。バックアップからもどしてください（[#3348](https://github.com/exceedone/exment/pull/3348)）
    - <span class="red bold">v7.3.17 のリリースノートの訂正</span>：「そのデータを次に保存したときに、数字の形で保存します」と書きましたが、正しくありませんでした。列のけたより小さい値は 0 になりました（[#3348](https://github.com/exceedone/exment/pull/3348)）
    - <span class="red bold">今の値で計算し直された計算の列</span>：v7.3.7〜v7.3.19 を使っていたサイトでは、古いデータを保存したとき（メモだけを変えたときも、子のデータも）、結果が今の値で計算し直されていることがあります。確かめるには、そのデータの履歴を開いてください。保存のたびに、前と後の値が出ます。（[#3366](https://github.com/exceedone/exment/pull/3366)）
    - <span class="red bold">暗号化のキー（APP_KEY）がすでに置きかわったサイト</span>：アップデートでは直りません。前のキーを `.env` のバックアップからもどしてください。もどすと、置きかわったあと新しいキーで保存した値が、こんどは読めなくなります。先に今の `.env` の写しを取っておき、その値はもう一度入れてください。`.env` のバックアップを取っておくことをおすすめします（下の「不具合の修正」の設定のファイル）（[#3346](https://github.com/exceedone/exment/pull/3346)）
1. 不具合の修正
    - 小数・通貨の列：列の小数のけたより多いけたで保存されている値が、そのデータを次に保存したときに切られていました（編集の画面・API・インポート。ほかの列だけを変えたときも）。保存で変わらない値は、保存されているまま、すべてのけたを数字の形で残すようにしました（「5.0E-5」→「0.00005」）。変えた値と新しいデータは、今までどおり列のけたで切ります。表示は今までどおり列のけたです（[#3348](https://github.com/exceedone/exment/pull/3348)）
    - 読み取り専用の計算の列：保存のたびに式を計算し直していました。式がほかのテーブルの値（値段など）を読んでいて、その値があとで変わっていると、古いデータをメモだけ変えて保存しても、前の結果が今の値で計算した結果に、知らせなしで置きかわっていました（子のデータでも）。式が読むそのデータの値が変わったとき、列が空のとき、新しいデータのときだけ計算し直し、それ以外は保存されている結果を残すようにしました（[#3366](https://github.com/exceedone/exment/pull/3366)）
    - 設定のファイル（`.env`）：いくつかの処理やリクエストが同時に `.env` を書いたり読んだりすると、ファイルがこわれる（行がなくなる、空になる）ことがありました。`php artisan config:cache` をしていないサイトでは（Windows で報告がありました）、暗号化のキー（`APP_KEY`）が新しいキーに置きかわることもあり、そうなると前に暗号化した値が読めなくなります。同時に書くときにだけ起きます。`.env` を 1 つのロックの中で読み書きし、インストール済みのサイトでキーをひとりでに新しくしないようにしました（[#3346](https://github.com/exceedone/exment/pull/3346)）
1. 新しいコマンド
    - `php artisan exment:fix-decimal-notation {table?} [--all] [--dry-run] [--show=20] [--restore-from-revisions]`：指数の形で保存されている小数・通貨の値を、数字の形に書きかえます（計算も切りもしません）。`table` はテーブルの名前か id、`--all` ですべてのテーブルです。`--restore-from-revisions` で、v7.3.17〜v7.3.19 の保存で 0 になった値を、データの履歴からもどします。前の値が列のけたで 0 になる小さい値だったときは、人がわざと 0 にした値も区別できず、前の値にもどします。まず `--dry-run` で一覧を確かめ、わざと 0 にした行がないかを見てから流してください。`--dry-run` は数えて一覧を出すだけです。データは静かに保存し（新しい履歴なし、`updated_at` は変えません）、ゴミ箱のデータも含みます。もう一度流しても何も変わりません（[#3348](https://github.com/exceedone/exment/pull/3348)）

## v7.3.19 (2026/12/21)
<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは、7.3 のいちばん新しい zip `exment_v7_3_<番号>.zip` で差しかえ。[ダウンロードのページ](https://exment.net/download/)の 7.3 の行にあります。`exment.zip` は 8.0 なので使いません）のあと、`php artisan exment:update` を実行します。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません（migration はありません）。
1. 不具合の修正
    - API でのデータの更新（一部の列だけを送る `PUT api/data/{table}/{id}`）：小数・通貨の列にとても小さい値（0.00005 など）があるデータで、更新が 400 のエラーになっていました。送らなかった列の値が、指数の形（5.0E-5）で入力チェックにかけられ、「数値を指定してください」で通らなかったためです。送らなかった列は、保存されている数字のまま確かめるようにしました。値は変わりません（[#3323](https://github.com/exceedone/exment/pull/3323)）
1. 改善
    - ログインしたあとの各ページの処理：1 回のリクエストの中で、同じ処理をくり返さないようにしました。機能の一覧は 1 回だけ作ります（これまでは 1 回のリクエストで何十回も作りなおしていました）。プラグインのクラスは、プラグインと種類ごとに 1 回だけ作ります。左のメニューも 1 回だけ作ります。見た目と動きは変わりません（[#3332](https://github.com/exceedone/exment/pull/3332)）

## v7.3.18 (2026/12/19)
<span class="red bold">セキュリティを高める修正を含みます。早めの更新をおすすめします。</span>

<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは、7.3 のいちばん新しい zip `exment_v7_3_<番号>.zip` で差しかえ。[ダウンロードのページ](https://exment.net/download/)の 7.3 の行にあります。`exment.zip` は 8.0 なので使いません）のあと、`php artisan exment:update` を実行します。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません（migration はありません）。
1. 改善
    - データのエクスポート（CSV・XLSX。ビューのエクスポート、子テーブルつきの zip も）：v7.3.17 で、エクスポートが約 1 割遅くなっていたのを直しました（文字の列の値を 2 回書いていました）。値は 1 回だけ書き、列の設定もセルごとでなく列ごとに 1 回だけ読むようにしました。書き出すファイルの中身は前と同じです。当社の測定（10,089 行、3 回の中央値）で v7.3.16 とくらべて、CSV は MySQL で 47%（11.10 → 5.90 秒）、MariaDB で 54%（13.50 → 6.19 秒）、XLSX は MySQL で 27%（18.14 → 13.31 秒）、MariaDB で 37%（20.70 → 13.00 秒）短くなりました（[#3305](https://github.com/exceedone/exment/pull/3305)）
    - MariaDB の集計ビュー・ダッシュボード：集計の SQL で、MariaDB が遅い道を選ぶことのある削除の列の索引を使わないようにしました。結果は同じです。当社の測定（MariaDB、5 回の中央値）では、集計ビュー・ダッシュボード・ログインが約 2〜5% 速くなりました。MySQL などほかのデータベースでは何も変わりません（[#3308](https://github.com/exceedone/exment/pull/3308)）
    - `/oauth/token`：API の IP・国の制限、メンテナンス、回数の制限が、`<admin>/oauth/token` と同じく、この URL にも効くようにしました（[#3310](https://github.com/exceedone/exment/pull/3310)）

## v7.3.17 (2026/12/19)
<span class="red bold">訂正（v7.3.20）</span>：この版の「すでに「5.0E-5」の形で保存されている値は、そのデータを次に保存したときに、数字の形で保存します」は正しくありませんでした。列のけたより小さい値は、その保存で 0 になりました。v7.3.20 で直しました。0 になった値をもどす方法は、v7.3.20 をご覧ください。

<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは、7.3 のいちばん新しい zip `exment_v7_3_<番号>.zip` で差しかえ。[ダウンロードのページ](https://exment.net/download/)の 7.3 の行にあります。`exment.zip` は 8.0 なので使いません）のあと、`php artisan exment:update` を実行します。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません（migration はありません）。
1. 更新のときの注意
    - <span class="red bold">すでに「5.0E-5」の形で保存されている値</span>（前の版で保存したもの）：一覧・詳細の画面・API・編集の画面・CSV／XLSX のエクスポートでは、数字のまま出します。保存されているデータそのものは変えません。そのデータを次に保存したときに、数字の形で保存します（[#3288](https://github.com/exceedone/exment/pull/3288)）
    - <span class="red bold">この直しの前に、別の数に変わって保存された値</span>（小数のけたが 2 の列で、0.00005 が 5 になったものなど）は、自動では元に戻りません。気になるときは、その列の値を確かめて直してください（[#3288](https://github.com/exceedone/exment/pull/3288)）
1. 不具合の修正
    - 小数・通貨の列：0.00005 のような小さい値が指数の形（「5.0E-5」）で保存され、小数のけたが少ない列では 5 になることがありました。入れた数字のまま（フォーム・インポート・API）、決めたけたで切って保存するようにしました。計算した値も、指数の形にせずに書きます。小数・通貨の値の文字（一覧・詳細の画面・パーセントの書式・数値の書式なしの通貨）も、数字のまま出します。CSV のエクスポートは小さい小数を数字（「0.00005」）で書き、XLSX のエクスポートは、その数字のとおりの書式の数で書きます（[#3288](https://github.com/exceedone/exment/pull/3288)）
    - 小数のけたを決めていない小数・通貨の列：値を切らなくなりました（前は、けた 0 として切られることがありました。1.5 → 1）。列の設定で初期値の 2 けたを入れるのは、新しい列のときだけです。けたを決めていない今の列は、設定の画面でけたの欄が空のまま出て、設定を保存しなおしても、けたは空のままです（[#3288](https://github.com/exceedone/exment/pull/3288)）
    - データのアーカイブ（`/admin/data_archive?tab=search`）：MariaDB でも、検索で日本語などの文字が見つかります。すでに作ったアーカイブも検索できます。アーカイブのファイルと、元に戻す処理は変わりません（[#3279](https://github.com/exceedone/exment/pull/3279)）
    - CSV の取りこみ：文字の列の「12E3」「1e5」のような値が数として読まれ、別の値で保存されていました。文字のまま取りこむようにしました。数・日付の列は今までどおりです（[#3295](https://github.com/exceedone/exment/pull/3295)）
    - 書き出しと取りこみなおし：文字の列の「-0」「+5」のような値が書き出しで数になり、そのファイルで取りこみなおすと「0」「5」に変わっていました。文字の列は文字のまま書き出すようにしました。Exment で書き出した XLSX に小さい小数（0.00005 など）があっても、取りこみなおせるようにしました（[#3302](https://github.com/exceedone/exment/pull/3302)）

## v7.3.16 (2026/12/17)
<span class="red bold">セキュリティを高める修正を含みます。早めの更新をおすすめします。</span>

<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは、7.3 のいちばん新しい zip `exment_v7_3_<番号>.zip` で差しかえ。[ダウンロードのページ](https://exment.net/download/)の 7.3 の行にあります。`exment.zip` は 8.0 なので使いません）のあと、`php artisan exment:update` を実行します。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません（migration はありません）。
1. 今までと動きが変わる点
    - <span class="red bold">パスワードでの API のトークン（パスワードのグラント）：</span>2段階認証を求められる利用者（サイト全体の2段階認証がオンのときは全員、ゲストの決まりで求めているゲスト）は、パスワードのグラントでトークンを取れなくなりました。返事は `401` で、2段階認証が要るという文が付きます。そうした利用者には、API キーか認可コード（ブラウザーでのログイン）を使ってください。API キーと認可コードは今までどおりです（[API](/ja/api)）（[#3241](https://github.com/exceedone/exment/pull/3241)）
    - <span class="red bold">SAML とメールアドレス：</span>IdP が `email_verified` を false で送ってきたときは、「ログインしたサービスで、メールアドレスが確認されていません」と出してログインを断ります。この属性が送られないときは変わりません（[#3239](https://github.com/exceedone/exment/pull/3239)）
    - `php artisan exment:install`・`php artisan exment:update`（コマンド）：データベースがログインを断るとき（`DB_PASSWORD` がちがうなど）は、どちらも最初に止まり、何も変えずに終了コード 1 で終わります。理由を 1 行と、`.env` の `DB_*` を確かめるよう出します。まだないデータベースは、今までどおり `exment:install` が作ります。アップデートを動かすスクリプトでは、終了コードを見てください（[#3226](https://github.com/exceedone/exment/pull/3226)）
    - エクスポート（CSV、XLSX のセル）と帳票（Excel）：指数のついた数のように書いた文字（`12e3`・`1e5` など）は、書いたとおりの文字のまま出します。数、数値の列、ほかの文字は今までどおりです（[#3232](https://github.com/exceedone/exment/pull/3232)）
1. 不具合の修正
    - ファイルの共有リンク：ファイルやフォルダーの共有リンクは、ファイルが承認待ちでなく、差しもどされていないときに、そのファイルを出します。ファイルが承認されると、リンクはまた開き、承認された版を出します（[#3235](https://github.com/exceedone/exment/pull/3235)）
    - 公開フォーム：選ぶ欄のデータの検索は、フォームがその欄で選べるようにしているデータ（その欄に設定したビュー）で答えます（[#3243](https://github.com/exceedone/exment/pull/3243)）
    - データのフォームの子テーブル（1:N）：読み取り専用で出している列は、どの行でもフォームの設定どおりにします。新しい行は列の初期値（コピーのときは、コピー元の行の値）、計算の列は行の値から計算、ファイル・画像の列は行のファイルのままです（[#3245](https://github.com/exceedone/exment/pull/3245)）。読み取り専用の YES/NO のスイッチはキーボードで変わらず、すでにある行の読み取り専用の列は、保存しても保存されていた値のままです（[#3217](https://github.com/exceedone/exment/pull/3217)）
    - `php artisan exment:data-key generate`：新しい鍵には、保存されている暗号化した値が使っていない番号（`k1`・`k2` …）を付けます。飛ばした番号も出します（[#3229](https://github.com/exceedone/exment/pull/3229)）
    - データの API：答えに、数値のインデックスの列のキー `column_<suuid>_n`（7.3.15 で入ったもの）を出さないようにしました。列の値は今までどおりです（[#3223](https://github.com/exceedone/exment/pull/3223)）
    - ユーザー設定（`/auth/setting`）：「本人情報の閲覧・編集」で編集できるようにしたユーザーテーブルのカスタム列を保存します。ユーザーのほかの値はそのままです（[#3218](https://github.com/exceedone/exment/pull/3218)）
    - データの一覧の検索ボックス：検索の対象の列（「検索インデックス」と「フリーワード検索対象」が YES の列）がないテーブルで言葉を検索したとき、ボックスのとなりに 1 行でそのことを出します。テーブルを変えられる人には、列の設定へのリンクも出します。ほかのテーブルを入力しながら検索する選ぶ欄でも、欄の下に同じ 1 行を出します。この確かめはページの中でテーブルごとに 1 回なので、子テーブルの行が多いフォームも今までどおりの速さで開きます（[#3247](https://github.com/exceedone/exment/pull/3247)・[#3256](https://github.com/exceedone/exment/pull/3256)）
    - データの一覧：スマホや狭い画面でも、「新規」のボタンに「＋」と文字を出します（[#3246](https://github.com/exceedone/exment/pull/3246)）
    - ヘルプのリンク（「？」とマニュアルへのリンク）：どの言語でも、マニュアルの正しい見出しを開きます。見出しの誤り 3 つも直しました（[#3231](https://github.com/exceedone/exment/pull/3231)）
    - メニューの設定（`/admin/auth/menu`）：ツリー表示で、左のメニューと同じく、利用者の言語のメニューの名前を出します。保存されている名前とちがうときは、それを小さく添えます（[#3230](https://github.com/exceedone/exment/pull/3230)）
    - ベトナム語：グループウェアのメニューのグループが、設定の画面でも「Phần mềm nhóm」と出ます。`php artisan exment:import`：ファイルの番号を 1 から付け、行の範囲はシートの最後の行までを出します（[#3215](https://github.com/exceedone/exment/pull/3215)）
    - ファイルのキャッシュ：キャッシュのフォルダーが同時に空にされた（`cache:clear` や設定の保存）ときのキャッシュの書き込みは、もう 1 回やり直し、画面はそのまま続きます（[#3132](https://github.com/exceedone/exment/pull/3132)）

## v7.3.15 (2026/12/17)
<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは、7.3 のいちばん新しい zip `exment_v7_3_<番号>.zip` で差しかえ。[ダウンロードのページ](https://exment.net/download/)の 7.3 の行にあります。`exment.zip` は 8.0 なので使いません）のあと、`php artisan exment:update` を実行します。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません（migration はなく、`exment:update` は新しい列を作りません）。数値の列の並べかえを速くするには、まず `php artisan exment:index-numeric --all --dry-run` を動かし、都合のよいときに `php artisan exment:index-numeric --all` を動かします（1 つのテーブルだけなら `php artisan exment:index-numeric <テーブル名>`）（下の「改善」と[コマンド](/ja/command)）。
1. 今までと動きが変わる点
    - <span class="red bold">メールアドレスのないゲスト：</span>ゲストの決まりで「ゲストには二段階認証を必須にする」がオンのとき、ゲストには、パスワードのあとにメールで届く認証コードを入れてもらいます（サイト全体の二段階認証が「使わない」でも同じです。メールテンプレートは「verify_2factor」）。メールアドレスのないゲストはログインできず、管理者に連絡するよう案内が出ます。<span class="red bold">アップデートの前に、そのようなゲストにメールアドレスを入れてください</span>（[ゲスト](/ja/guest)）（[#3193](https://github.com/exceedone/exment/pull/3193)）
    - <span class="red bold">REST API で数値の列を並べかえ・絞りこみしている方：</span>数値の列に「数値のインデックスの列」があるサイト（この版から新しく付けた検索インデックス、または `php artisan exment:index-numeric --all` のあと）では、API がその列を数として並べ、`gt`・`gte`・`lt`・`lte` も数としてくらべます。今までは文字としてでした（`orderby=<整数の列> asc` が `10, 100, 89, 9` の順になるなど）。文字の順に合わせて作ったクライアントでは、返る行が変わります。`desc` のとき、同じ値の行は `id` の大きい順です。一覧の画面は前から数として並べていました。`EXMENT_SORT_NUMBER_CAST=true`（または `exment:index-numeric --drop`）で前の動きにもどります（[#3188](https://github.com/exceedone/exment/pull/3188)）
    - 一覧（数値のインデックスの列があるとき）：保存されている値が数でない文字（SQL などで書いた空の文字や英字）の行は、0 としてでなく、値のない行といっしょに並びます（[#3188](https://github.com/exceedone/exment/pull/3188)）
    - 日付・日時・時刻の列での並べかえ（MySQL・MariaDB）：保存されている文字のまま並べ、インデックスを使います。Exment（画面・インポート・API）で書いた値の順は変わりません。ほかの方法でちがう形（`2024/1/5` など）で書いた値だけが動くことがあります。`EXMENT_SORT_DATE_CAST=true` で前の並べ方にもどります（[#3171](https://github.com/exceedone/exment/pull/3171)）
    - `php artisan exment:install`（コマンド）：データベースを作るとき（zip から初めて入れる、いつもの手順）にも、アプリケーションキーを新しくします。入れ終わったサイトのキーは変えません。ほかの理由でデータベースにつながらないとき（つながらない、パスワードがちがうなど）は、何も変えずに終了コード 1 で止まり、`.env` の `DB_*` を確かめるよう出します。インストールを動かすスクリプトでは、終了コードを見てください（[#3190](https://github.com/exceedone/exment/pull/3190)）
    - プラグインのアップロード：`config.json` の `exment_requires` で新しい Exment を求めるプラグイン（たとえば `">=8.0.0"`）や、この Exment の知らない種類のプラグインは、必要な版などを書いたメッセージで断ります。今までは、一般的なメッセージで断るか、入ってからエラーになっていました（[#3196](https://github.com/exceedone/exment/pull/3196)）
    - すべてのデータ・選んだ行のエクスポート：一覧を列で並べているとき、同じ値の行は id の順になります（一覧のページと同じ）。ほかはファイルは同じです。`EXMENT_EXPORT_BATCH_SIZE=0` で前のやり方にもどります。とても大きな XLSX は、今もメモリーをたくさん使うので、大きなテーブルは CSV で出してください（[#3173](https://github.com/exceedone/exment/pull/3173)）
    - `$(document).off('change')`・`off('submit')` を名前空間なしで呼ぶカスタムスクリプト・プラグイン：Exment の数値の書式のハンドラは 1 回だけ付けるようになったので、次のページでは付け直されません（[#3152](https://github.com/exceedone/exment/pull/3152)）
1. 改善
    - 新しいコマンド `php artisan exment:index-numeric`：検索インデックスのある数値の列（整数・小数・通貨）に、数値の列とそのインデックスを足し、並べかえと範囲の絞りこみでインデックスを使えるようにします。<span class="red bold">まず `php artisan exment:index-numeric --all --dry-run` で</span>、列ごとの行の数と、かかる時間の見こみを確かめてください（何も変えません）。そのあと `php artisan exment:index-numeric --all` を動かします（1 つのテーブルだけなら `php artisan exment:index-numeric <テーブル名>`）。インデックスは保存を止めずに作り、混んでいるテーブルは飛ばします（あとでもう一度動かします）。`--drop` で外せます。MySQL 8.0 以上・MariaDB 10.11 以上で使えます（それより前の版と SQL Server では動かず、並べかえは今までどおりです）。この版から、検索インデックスを新しく付けた数値の列には、すぐに数値の列ができます。今ある列は、コマンドを動かしたときだけです（[コマンド](/ja/command)）（[#3188](https://github.com/exceedone/exment/pull/3188)）
    - 大きなテーブルを速くしました（当社の試しの環境、同じデータで 7.3.14 → 7.3.15）
        - 子テーブル（1:N）のあるフォーム：選ぶ欄 60・ファイルの欄 30・候補つきの欄 31 のフォームが、約 2.4〜2.6 秒から約 0.9〜1.1 秒で開きます（[#3163](https://github.com/exceedone/exment/pull/3163)、[#3177](https://github.com/exceedone/exment/pull/3177)）
        - YES/NO のスイッチ：600 個（120 行）が、約 17.6〜19.0 秒から約 1.25〜1.32 秒で開きます。隠れたスイッチのタイマーは、ページを変えると止まります（[#3160](https://github.com/exceedone/exment/pull/3160)）
        - 日付の欄：カレンダーは、その欄を最初に使ったときに作ります。一覧とフォームを行き来しても、カレンダーが残らず、遅くなりません（[#3152](https://github.com/exceedone/exment/pull/3152)、[#3154](https://github.com/exceedone/exment/pull/3154)）
        - 列を固定した一覧：固定の処理が約 0.21 秒から約 0.06 秒（20 列、3 列固定）（[#3158](https://github.com/exceedone/exment/pull/3158)、[#3175](https://github.com/exceedone/exment/pull/3175)）
        - 50 万行：検索インデックスのある日付の列での並べかえが約 1 秒から約 0.2 秒（[#3171](https://github.com/exceedone/exment/pull/3171)）。`php artisan exment:index-numeric --all` のあと、数値の列での並べかえが約 1.3〜1.6 秒から約 0.19〜0.4 秒（[#3188](https://github.com/exceedone/exment/pull/3188)）。すべてのデータの CSV のエクスポート（50 万行 × 20 列）が、メモリー約 123 MB で終わります（7.3.14 はメモリーのエラーで止まっていました）（[#3173](https://github.com/exceedone/exment/pull/3173)）
1. 不具合の修正
    - データのフォームの日付の欄：クリックすると、カレンダーが 2 つ重なって開いていました（7.3.0 から）。7.2 と同じく、1 つだけ開きます（[#3167](https://github.com/exceedone/exment/pull/3167)）
    - 新しいサイトの Web のインストーラー：`.env` に書けないとき、「次へ」で何も出ずに同じ画面にもどっていました。インストーラーのどの画面でも、そのことと、どうすればよいかを出します（Exment のフォルダーの `.env` に書けるようにします。[ファイルパーミッション設定](/ja/server)）。最初の画面で作ったキーは、最後まで変えません（[#3198](https://github.com/exceedone/exment/pull/3198)）
    - エクスポートした zip のファイルでの `php artisan exment:import`：設定のファイル `##setting##.csv` で止まり、何もインポートされませんでした。画面からのインポートと同じく、インポートの設定として読みます（[#3184](https://github.com/exceedone/exment/pull/3184)）
    - `php artisan exment:import`：コメント付きのエクスポートの `comment.csv` を、全部の行がエラーと出していました。画面からのインポートと同じく、読まずに飛ばします（[#3186](https://github.com/exceedone/exment/pull/3186)）
    - データの一覧：列でない名前で並べかえる URL（あとで消した列など）で、エラーの画面になっていました。その並べかえは使わず、いつもの順で出します（[#3194](https://github.com/exceedone/exment/pull/3194)）
1. そのほか
    - CI：7.3 のテストを、サイトと同じ、公開されている exment-admin-core 2.1.x で動かします（[#3166](https://github.com/exceedone/exment/pull/3166)）
    - セキュリティチェック：知られているアプリケーションキーの一覧が、exment.net のすべてのダウンロードの zip を含むようにしました（[#3200](https://github.com/exceedone/exment/pull/3200)）

## v7.3.14 (2026/12/16)
<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは、7.3 のいちばん新しい zip `exment_v7_3_<番号>.zip` で差しかえ。[ダウンロードのページ](https://exment.net/download/)の 7.3 の行にあります。`exment.zip` は 8.0 なので使いません）のあと、`php artisan exment:update` を実行します。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません。
1. 今までと動きが変わる点
    - 使っていないアカウントの確かめ（「日時表示書式」を「Y年m月d日 H時i分s秒」などに変えているサイト）：これまで夜の[処理](/ja/account_inactivity)がエラーで終わっていたので、アップデートのあとから動きはじめます。決めた日数ログインしていない人には、先にお知らせが届きます（長くログインしていないという理由では、知らせずに止めることはありません）。<span class="red bold">「退職日の列」を選び、動きを「止める（自動）」にしているサイト</span>では、退職日を過ぎた人のアカウントが、アップデートのあとの最初の夜に、お知らせなしで止まります（1 晩に止めるのは 5 人か全体の 5% までで、それより多いときは止めずに管理者に知らせます）。アップデートの前に、退職日と、使っていないアカウントの確かめの設定を見ておいてください（[#3150](https://github.com/exceedone/exment/pull/3150)）
1. 改善
    - 操作ログ：通知の設定の Webhook の URL（`webhook_url`）と、プラグインが使う LINE の設定 2 つ（`line_channel_secret`・`line_channel_access_token`）の値を、ほかの設定の値と同じく `***` で残します。ログに残す値だけが変わり、設定の保存は今までどおりです（[#3117](https://github.com/exceedone/exment/pull/3117)）
    - 帳票のレイアウト：帳票を表示・発行できないときの理由を、帳票の言語でなく、画面を見ている人の言語で出します。名前が空の発行元は、発行元がないものとして扱い、データの画面で「プレビュー」「発行」のかわりに案内を出します（[#3120](https://github.com/exceedone/exment/pull/3120)）
    - フォーム：子テーブル（1:N）の行に、入力の候補を出す列がたくさんあるフォームで、保存のあとの画面の切りかえが速くなりました（行の多いデータで試したサイトでは、約 2.0 秒が約 0.65 秒になりました）。候補の出方は変わりません（[#3148](https://github.com/exceedone/exment/pull/3148)）
1. 不具合の修正
    - カスタムテーブル：「IDをラベルに使用する」のヘルプのリンクが、マニュアルにないページを指していました。[カスタムテーブル設定](/ja/table)の説明を開きます（[#3125](https://github.com/exceedone/exment/pull/3125)）
    - エディターの列があり、値が空のフォーム（新しいお知らせなど）を開くと、ログに注意（deprecation）が出ていました（[#3125](https://github.com/exceedone/exment/pull/3125)）
    - 通知：同じ秒に作られた通知を、新しいものから順に並べます（ベルの一覧と、ダッシュボードの「通知」のボックス）。今までは、同じ秒の通知の順が決まっておらず、出る通知が開くたびに変わることがありました（[#3137](https://github.com/exceedone/exment/pull/3137)）
    - イベントのあるプラグインの設定を保存すると、ログに注意（deprecation）が出ていました（PHP 8.1 以上）。ワークフローのステータスの名前も、同じように直しました（[#3141](https://github.com/exceedone/exment/pull/3141)）
    - プラグイン（エクスポート）：プラグインが作ったファイルを、ファイルの種類（Content-Type）を付けて送ります。今までは種類が付かず、zip も `text/html` として届いていました。zip は `application/zip` になります（[#3143](https://github.com/exceedone/exment/pull/3143)）
    - 「日時表示書式」を「ローカル（Y年m月d日 H時i分s秒）」などにしたサイトで、夜の[使っていないアカウント](/ja/account_inactivity)の確かめ（`php artisan exment:account-inactivity`）が、毎晩エラーで終わっていました。「ログの警告」（`log_alerts`）も、2 回めからエラーになっていました。あとから入れたプラグインの機能の初期値と、まだ決めていない機能のあるプラグインがあるときの「機能の管理」の画面も、この書式で正しく動くようにしました（[#3150](https://github.com/exceedone/exment/pull/3150)）

## v7.3.13 (2026/12/16)
<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは、7.3 のいちばん新しい zip `exment_v7_3_<番号>.zip` で差しかえ。[ダウンロードのページ](https://exment.net/download/)の 7.3 の行にあります。`exment.zip` は 8.0 なので使いません）のあと、`php artisan exment:update` を実行します。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません。
1. 今までと動きが変わる点
    - <span class="red bold">`php artisan exment:check-connection` の終了コード：</span>つながったときに 0（成功）、つながらないときに 1 を返します（今までは逆でした）。このコマンドの結果を見ているスクリプトは直してください（[コマンド](/ja/command)）（[#3070](https://github.com/exceedone/exment/pull/3070)）
    - <span class="red bold">バックアップ・リストア（MariaDB 11.4 以降のクライアント）：</span>Exment のデータベースの設定（PDO）に TLS の設定がないときは、`mysqldump`・`mysql` に `--skip-ssl` を付けます。TLS を my.cnf だけで設定しているサイトは、`EXMENT_DB_DUMP_OPTIONS`・`EXMENT_DB_RESTORE_OPTIONS` に `--ssl` を足してください。`--ssl-cipher` も渡します。PDO で CA を確かめない設定（`MYSQL_ATTR_SSL_VERIFY_SERVER_CERT=false`）のときは、PDO と同じく `--ssl-ca`・`--ssl-capath` を渡さず、TLS のままでつなぎます（[#3068](https://github.com/exceedone/exment/pull/3068)）
    - データの API：`value`・`data` の中の行がオブジェクトでない本文（`{"value": ["abc"]}` など）は、500 でなく 400（入力のまちがい）を返します（[#3078](https://github.com/exceedone/exment/pull/3078)）
1. 改善
    - データの一覧：列の固定と、グループ化の列を、ビューごとにブラウザーに保存します。グループ化は、ブラウザーを閉じても残ります。1 つのビューで変えても、同じテーブルのほかのビューは変わりません。前の版で固定した列は、その列があるビューで引きつぎます（[#3030](https://github.com/exceedone/exment/pull/3030)、issue [#3022](https://github.com/exceedone/exment/issues/3022)）
    - [国別のアクセス制限](/ja/country_filter)：国を名前で探して選べます。ボタンは入力欄の上に出します。確認の時刻はサイトのタイムゾーンで出します（[#3049](https://github.com/exceedone/exment/pull/3049)、[#3051](https://github.com/exceedone/exment/pull/3051)、[#3056](https://github.com/exceedone/exment/pull/3056)）
    - 左のメニュー：見えるメニューが 1 つだけのグループは、そのメニューとして出します（[#3059](https://github.com/exceedone/exment/pull/3059)）
    - 設定のキャッシュ：初期設定とチューニングの画面で設定のキャッシュ（`config:cache`）を使うときに、「あとで `.env` を手で変えたら `php artisan config:clear` を実行する」と説明を出します（Exment の画面から `.env` を書いたときは自動で消えます）（[#3073](https://github.com/exceedone/exment/pull/3073)）
    - `php artisan exment:update` が中で動かす `composer update` に `--optimize-autoloader` を付けます。クラスの一覧が作られ、API などが速くなります（[#3075](https://github.com/exceedone/exment/pull/3075)）
    - 帳票のレイアウト：発行元が登録されていないときは、データの画面で「プレビュー」「発行」のかわりに案内を出します（システム管理者には発行元の設定へのリンクも出します）。プレビューを開けないときは、理由と、データに戻るリンクを出します。発行元は、どの帳票でも右寄せにします（作ってあるレイアウトも同じです）。見積書・注文請書のひな形にも、発行元の登録番号を出します（番号があるときだけ。作ってあるレイアウトは、発行元のブロックの `show` に `registration_number` を足します）（[#3104](https://github.com/exceedone/exment/pull/3104)）
    - 新しい版のお知らせ：Packagist の新しい形の情報（Composer 2 のメタデータ）から版を読みます。読めないときは、今までの方法で読みます（[#3107](https://github.com/exceedone/exment/pull/3107)）
    - ログ：PhpSpreadsheet 1.x が 1 回だけ出す「この系列は古い」という注意（deprecation）を、ログに出さないようにしました。Excel の入出力の動きは変わりません（[#3098](https://github.com/exceedone/exment/pull/3098)）
1. 8.0 への準備（`php artisan exment:prepare-80`）
    - `--write` を付けたとき、`phpoffice/phpspreadsheet` は `^5.13` を書きます（今までは `^2.4.10` を書き、次の `composer update -W` が通りませんでした）（[#3106](https://github.com/exceedone/exment/pull/3106)）
1. 不具合の修正
    - MySQL・MariaDB：`config/database.php` に書いた PDO の TLS の設定（`SSL_CAPATH`・`SSL_CERT`・`SSL_KEY`・`SSL_CIPHER`・`SSL_VERIFY_SERVER_CERT`）が消えていました。`DB_CONNECTION=mariadb` の接続の TLS の設定も残します（[#3061](https://github.com/exceedone/exment/pull/3061)）。issue [#3058](https://github.com/exceedone/exment/issues/3058) で知らせていただき、直し方も示していただきました。ありがとうございます。
    - 日本語の確認のダイアログに `\r\n` が出ていました（[#3040](https://github.com/exceedone/exment/pull/3040)）
    - 子テーブルの行をコピーしたとき、コピーした値が消えることがありました。連動（関連の連動・選択肢の絞り込み）の値と選択肢も、コピーしたまま残します（[#3044](https://github.com/exceedone/exment/pull/3044)）
    - SQL Server：ID で並べかえたビューで、一覧（データの一覧・ダッシュボード・カンバン）がエラーになっていました（[#3095](https://github.com/exceedone/exment/pull/3095)）
    - `php artisan exment:restore`：バックアップが 1 つもないとき、エラーで止まっていました。メッセージを出して、終了コード 1 で終わります（[#3095](https://github.com/exceedone/exment/pull/3095)）
    - エクスポート：n:n のリレーションがあるテーブルで「現在のページ」をエクスポートすると、リレーションのシートが空でした（[#3107](https://github.com/exceedone/exment/pull/3107)）
    - プラグインのアップロード：Windows の PowerShell（`Compress-Archive`）で作った zip が、エラーの画面になっていました。PHP のファイルがこわれているとき、zip がこわれているとき、zip に config.json がないときは、それぞれのメッセージを出します（[#3107](https://github.com/exceedone/exment/pull/3107)）
    - 組織：親組織に、その組織自身か、その下の組織を選んだときは、保存できないようにしました（画面・API・インポート）。前からそうなっている組織は、そのまま保存でき、いつでも直せます（[#3108](https://github.com/exceedone/exment/pull/3108)）
    - 「1度のみ入力」の列：同じテーブルのほかのデータを保存したすぐあとに、新しいデータを保存すると、「変更できません」と出て保存できないことがありました（[#3111](https://github.com/exceedone/exment/pull/3111)）
1. そのほか
    - CI：更新のテストが、いつも次の版を確かめるようにしました（[#3031](https://github.com/exceedone/exment/pull/3031)）

## v7.3.12 (2026/12/14)
> <span class="red bold">アップデート用のファイル（ExmentUpdateLinux.sh など）を自動で動かしている方へ</span>：2026 年 12 月 14 日より前にダウンロードしたファイルは、データベースの更新の手前で止まることがあります。新しいファイルに置きかえてください（[自動で更新している方へ](/ja/update_auto_force)）。

この版は、取り下げた 7.3.11 に代わる版です。7.3.11 を入れた方も、いつもどおり更新してください。

<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは、7.3 のいちばん新しい zip `exment_v7_3_<番号>.zip` で差しかえ。[ダウンロードのページ](https://exment.net/download/)の 7.3 の行にあります。`exment.zip` は 8.0 なので使いません）のあと、`php artisan exment:update` を実行します。7.3.10 以前から上げるときや、版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません。
1. アップデート
    - 覚えるコマンドは `php artisan exment:update` だけです。composer.json に古いところ（古い SAML の部品、`laravel/pint`、Exment の版の固定、`audit.ignore` の設定）があれば、直して、バックアップを取り、`composer update` を行って、更新を終えます。composer が失敗したときは、composer.json と composer.lock を元に戻します。確認の質問はしないので、`--force` は要りません（付けても動きます）（[#3021](https://github.com/exceedone/exment/pull/3021)）
    - 切りかえ：SaaS・Docker・自分で composer を動かすスクリプトでは、`--no-composer` か `EXMENT_UPDATE_RUNS_COMPOSER=false` で composer を動かさないようにできます。画面の更新ボタンとリストアは composer を動かしません（[#3021](https://github.com/exceedone/exment/pull/3021)）
    - composer.json に古い SAML の部品が残っていても、`composer update` で新しい版に上がるようにしました。入れかえるまでは SAML ログインを止め、管理者に実行するコマンドをお知らせします。パスワードでのログインは使えます（[#3010](https://github.com/exceedone/exment/pull/3010)）
    - ダッシュボードとセキュリティチェック：composer.json で Exment の版が 1 つに固定されているときにお知らせします。`laravel/pint` と `audit.ignore` の設定は注意として出します（[#3004](https://github.com/exceedone/exment/pull/3004)）。更新の案内は、同じ系の新しい版があるときだけ出し、SAML のお知らせには要る版（php-saml 4.6・xmlseclibs 4.0.2）を書きます（[#3018](https://github.com/exceedone/exment/pull/3018)）
    - SAML：SAML のライブラリを入れるコマンドの案内で、`laravel/socialite` を 5.30.0 にそろえます（[#2981](https://github.com/exceedone/exment/pull/2981)）
1. セキュリティチェック
    - アプリケーションキーを変えたあと、前のキーの中に既知のキーが残っているあいだは警告し、残りの手順を出します（[#2988](https://github.com/exceedone/exment/pull/2988)）
    - インストール：キーが空か、そのサイトのものでないときは、新しいアプリケーションキーを作ります。インストール済みのサイトは変えません（[#2975](https://github.com/exceedone/exment/pull/2975)）
1. 不具合の修正
    - 選択肢の列：`[` と `]` の両方を含む値（たとえば `AAA[BBB]CCC`）が、一覧と詳細の画面で空になっていました（[#2994](https://github.com/exceedone/exment/pull/2994)）
    - 言語：言語を切りかえたあと、通知のベルとワークフローのタスクも、すぐに新しい言語で出します（[#2986](https://github.com/exceedone/exment/pull/2986)）
    - ないプラグインのコードの編集、設定していないログイン画面の画像・ファビコンで、エラー（500）でなく「見つかりません」（404）を返します（[#2974](https://github.com/exceedone/exment/pull/2974)）
    - バックアップ：`php artisan exment:backup` は、ファイルを保存できないとき、データベースにつながらないときに、わかるメッセージを出して失敗します（[#3012](https://github.com/exceedone/exment/pull/3012)）
    - リストア：サイトの `EXMENT_DB_DUMP_OPTIONS` と `EXMENT_DB_RESTORE_OPTIONS` をそのまま残します（[#2996](https://github.com/exceedone/exment/pull/2996)）
1. そのほか
    - テスト：前にコードを壊したことのある 3 種類のまちがいを見つけるチェックを足しました（[#2991](https://github.com/exceedone/exment/pull/2991)）

## v7.3.10 (2026/12/13)
> <span class="red bold">アップデート用のファイル（ExmentUpdateLinux.sh など）を自動で動かしている方へ</span>：2026 年 12 月 14 日より前にダウンロードしたファイルは、データベースの更新の手前で止まることがあります。新しいファイルに置きかえてください（[自動で更新している方へ](/ja/update_auto_force)）。

<span class="red bold">アップデートの手順</span>：いまは 7.3.12 に上げてください。7.3.9 以前のサイトは、いつもの `composer update` だけでは、エラーが出ずに前の版のままになることがあります。手順は[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- SAML のライブラリの更新を含みます。データベースの更新（メニューのアイコン）があります（`php artisan exment:update` で行います）。
1. セキュリティ
    - SAML：上流のセキュリティ情報に合わせて、SAML のライブラリを `onelogin/php-saml` 4.6・`robrichards/xmlseclibs` 4.0.2 にしました。`aacotroneo/laravel-saml2` は使わなくなりました（[#2962](https://github.com/exceedone/exment/pull/2962)）
    - SAML：SAML の応答を処理する前に確かめます。ログインに失敗したときは、利用者には一般的なメッセージを出します（理由はログと、ログイン設定のログインテストで見られます）。応答の大きさの上限は `EXMENT_SAML_RESPONSE_MAX_BYTES`（初期値 512 KB）です（[#2859](https://github.com/exceedone/exment/pull/2859)）
1. 更新のときの注意
    - 手順は[Exment の更新](/ja/update_vs_upgrade)をご覧ください。SAML ログインで、IdP がアサーションを RSA-1.5 で暗号化している場合は、先に IdP の設定を RSA-OAEP に切り替えてください。
    - `laravel/framework` の最低の版は ^12.76.0 になりました（[#2851](https://github.com/exceedone/exment/pull/2851)）
1. 8.0 への準備（`php artisan exment:prepare-80`）
    - `"exceedone/exment": "^8.0"` を書きます（7.3.9 は `^7.4` を書いていました。もう一度実行すると `^8.0` になります）。`exment:prepare-74` もそのまま使えます（[#2913](https://github.com/exceedone/exment/pull/2913)）
    - `onelogin/php-saml` は ^4.6 を書き（[#2962](https://github.com/exceedone/exment/pull/2962)）、composer.json の `config.audit.ignore` に `PKSA-2q83-1815-s24b` を足します（[#2960](https://github.com/exceedone/exment/pull/2960)）
1. 不具合の修正
    - 自分のインサイト：ファイルを開いたことがあると SQL エラーになっていました。ゴミ箱のファイルは出しません（[#2968](https://github.com/exceedone/exment/pull/2968)）
    - メール：非同期のメールキューを使うとき、送信履歴の作成・更新ユーザーに送った人を入れます（[#2969](https://github.com/exceedone/exment/pull/2969)）
    - メニュー：一部の役割グループだけに見せるグループで、ほかの利用者にも見てよいテーブルを出します（[#2947](https://github.com/exceedone/exment/pull/2947)）。Exment のメニューどうしで同じアイコンを使いません（管理者が選んだアイコンはそのまま）（[#2951](https://github.com/exceedone/exment/pull/2951)）
    - サイトのデザイン：設定のメニューとサイトのメニューのあいだを移っても、F5 なしで正しいメニューが出ます（[#2895](https://github.com/exceedone/exment/pull/2895)）
    - 機能の管理：検索で見つかったプラグインの機能を出し、タブに見つかった行の数を出します（[#2893](https://github.com/exceedone/exment/pull/2893)、[#2908](https://github.com/exceedone/exment/pull/2908)、[#2948](https://github.com/exceedone/exment/pull/2948)）
    - リストア：古い系列のバックアップは、利用者の言語の「お知らせ」を出して戻します（[#2934](https://github.com/exceedone/exment/pull/2934)）
    - カンバン：数と単位のあいだに空白を入れます（[#2901](https://github.com/exceedone/exment/pull/2901)）。文言の誤字を直しました（[#2956](https://github.com/exceedone/exment/pull/2956)）
1. 改善
    - プラグインの JS と CSS は、ファイルが変わるまでブラウザーが持っておきます（[#2924](https://github.com/exceedone/exment/pull/2924)）
    - ダッシュボード：各ボックスは、ブラウザーのタブが持っていた写しをすぐに出し、新しい内容が届いたら置きかえます（[#2929](https://github.com/exceedone/exment/pull/2929)）

## v7.3.9 (2026/12/10)
- `composer update`（zip で入れたサイトは差しかえ）のあと、`php artisan exment:update` を実行してください。データベースの更新はありません。
- 新しい機能は増えません。7.3.8 の上に不具合の修正を足した版です。
- <span class="red bold">【重要】データをごみ箱に削除して元に戻すとき、データを保存し直さなくなりました。値はそのまま残ります（これまでは、20 けたの整数が丸められたり、空の値が 0 になったりすることがありました）。</span>
- **不具合の修正**
    - ごみ箱への削除と元に戻すで、データの値が変わらないようにしました。データを保存し直しません（[#2831](https://github.com/exceedone/exment/pull/2831)）
    - `EXMENT_MAIL_SETTING_ENV_FORCE=true` のとき、システム設定を保存すると、保存してあるメールサーバーの値が空になっていました（[#2842](https://github.com/exceedone/exment/pull/2842)）。この設定がオンのあいだメールは送れていましたが、あとでオフにするとメールサーバーの設定が残っていませんでした。

## v7.3.8 (2026/12/10)
- `composer update`（zip で入れたサイトは差しかえ）のあと、`php artisan exment:update` を実行してください。データベースの更新はありません。
- 新しい機能は増えません。7.3.5 からのフォームの読み取り専用の列の不具合と、ログインのロックを直した版です。同じ日に、7.2 の保守の版 v7.2.13 も公開します。
- <span class="red bold">【重要】7.3.5〜7.3.7 で、フォームで読み取り専用にしたファイル・画像の列があるテーブルは、新規も編集も保存できませんでした（画面には何も出ません）。早めに更新してください。</span>
- <span class="red bold">7.3.5〜7.3.7 で、読み取り専用の列が空のまま（または前の値のまま）保存されたかたへ</span>
    - 「空欄を0として計算」や %・^・関数を使った計算式の列、複製・「…からコピー」で作ったデータ、URL の値を使う公開フォームから作ったデータが対象です。7.3.8 に上げたあと、そのデータを開いてもう一度保存してください。
- **不具合の修正**
    - フォーム：読み取り専用の計算式の列が、「空欄を0として計算」に従います。サーバーで計算できない式（%・^・関数）は、画面で計算した値を保存します（[#2784](https://github.com/exceedone/exment/pull/2784)）
    - フォーム：読み取り専用のファイル・画像・複数ファイルの列があるデータを、また保存できるようにしました（[#2791](https://github.com/exceedone/exment/pull/2791)）
    - フォーム：読み取り専用の日時の列が、個人のタイムゾーンがサイトと違うとき、保存のたびにずれていました（[#2791](https://github.com/exceedone/exment/pull/2791)）
    - フォーム：一覧の「複製」・「…からコピー」・URL の値を使う公開フォームで、読み取り専用の列の値が消えていました。元のデータや URL の値から、サーバーで値を作り直します（[#2793](https://github.com/exceedone/exment/pull/2793)）
    - ログイン：2 段階認証に成功したとき、パスワードを変更・再設定したときに、失敗の回数を消します。管理者がロックを外す `php artisan exment:login-unlock {ユーザーコードかメール}`（`--all` で全員）を足しました（[#2786](https://github.com/exceedone/exment/pull/2786)）
- **ご注意**
    - 7.3.5 から、ログインに 5 回続けて失敗したときのロックの時間は `EXMENT_DECAY_MINUTES` の「分」です（初期値 60 分。以前は誤って秒として扱っていたので 1 分でした）。短くしたいときは値を小さくしてください。
    - 7.3.5 から、フォームのスクリプトやスクリプトのプラグインが読み取り専用の列に入れた値は保存されません（計算式とデータ連動は別）。そのような値は、読み取り専用でない列に入れてください。

## v7.3.7 (2026/12/10)
- `composer update`（zip で入れたサイトは差しかえ）のあと、`php artisan exment:update` を実行してください。データベースの更新はありません。
- 新しい機能は増えません。不具合の修正と、ページを開くときの負担を減らす直しの版です。同じ日に、7.2 の保守の版 v7.2.12 も公開します。
- <span class="red bold">7.3.5・7.3.6 で、読み取り専用の計算式の列が空のまま（または前の値のまま）保存されたかたへ</span>
    - 7.3.7 に上げたあと、そのデータを開いてもう一度保存すると（または計算式が使う列の値を直すと）、計算の結果が保存されます。
- **不具合の修正**
    - フォーム：読み取り専用で表示している計算式の列が、計算の結果で保存されていませんでした（新しいデータでは空、編集では前の値のまま。7.3.5 からの不具合）。保存のとき、サーバーで、送られた値から計算します。この列に送られた値はそのまま使わないので、読み取り専用の列を手で変えることはできません。計算に使う値が空で計算できないときは、今の値のままです（[#2743](https://github.com/exceedone/exment/pull/2743)）
    - フォーム：数値の列の +/- ボタンを押しても、その列を使う計算式の列が計算し直されていませんでした（値を入力したときは計算されていました）。子テーブルの行（あとで足した行も）でも計算します（[#2756](https://github.com/exceedone/exment/pull/2756)）
    - 列の設定：検索インデックスをオフにして保存した列で、フリーワード検索がオンのまま残っていました。インデックスがオフの列は、フリーワード検索もオフで保存します。列の一覧でも、インデックスがオンの列だけにフリーワード検索の印を出します（[#2755](https://github.com/exceedone/exment/issues/2755)、[#2763](https://github.com/exceedone/exment/pull/2763)）
    - プラグインとテンプレート：インストールや取り込みの一時フォルダーの名前が、時刻（秒）だけでした。同じ秒に 2 つの操作をすると（プラグインのインストールとテンプレートの取り込みなど）、先に終わった操作が、もう一方のファイルを消していました。名前を操作ごとに違うものにし、終わったあとは空のフォルダーも消します（[#2667](https://github.com/exceedone/exment/pull/2667)、[#2772](https://github.com/exceedone/exment/pull/2772)）
- **改善**
    - ページを開くたびの読みこみを減らしました。プラグインのクラスは起動のときに 1 回だけ作り、言語のフォルダー・メニューの名前・プラグインのファイルは 1 回だけ調べます（[#2716](https://github.com/exceedone/exment/pull/2716)）
    - `php artisan exment:update` と `php artisan cache:clear` は、プラグインのビューとルートを読まずに始まります。PHP を止めてしまうプラグインがあっても、サイトを戻すためのコマンドは止まりません（[#2716](https://github.com/exceedone/exment/pull/2716)）
    - アバター：ブラウザーが、ユーザーのアバターを 1 日取っておきます（前は 10 分）。ほかの人とは共有せず、もう一度読むときもログインを確かめます。ほかのファイルは 10 分のままです（[#2718](https://github.com/exceedone/exment/pull/2718)）
    - Exment の上に作るアプリケーション向け：`CoreExtensions::addScheduleIdleCheck()` で、`CoreExtensions::addSchedule()` で足した処理に「することがない」ことを伝えられます。することがないときは、スケジュール処理が起動しません（`EXMENT_SCHEDULE_SKIP_IDLE`）（[#2712](https://github.com/exceedone/exment/pull/2712)）

## v7.3.6 (2026/12/09)
- `composer update`（zip で入れたサイトは差しかえ）のあと、`php artisan exment:update` を実行してください。データベースの更新があります（「全データ」ビューで重なった列を消します）。コマンドを実行できないときは、システム管理者でログインして、ダッシュボードの「更新する」ボタンからも更新できます。
- 新しい機能は増えません。不具合の修正と、サーバーの負担を減らす直しの版です。
- <span class="red bold">7.3.5 までに、同じテンプレートを（テーブル名を変えて）もう一度取り込んだサイトのかたへ</span>
    - 前のテーブルのフォームやビューが新しいテーブルに移り、列が 2 回、3 回と並んでいることがあります。7.3.6 に上げたあとで、`php artisan exment:check-template-views` を実行して確かめてください。何も変えずに、問題のある行とテーブルを出します。`--fix` で、安全に直せるものだけを直します（先にバックアップを取ってください）。詳しくは[コマンド一覧](/ja/command)の「テンプレートの取り込みで崩れたフォームとビューを確かめる」をご覧ください（[#2705](https://github.com/exceedone/exment/pull/2705)、[#2707](https://github.com/exceedone/exment/pull/2707)、[#2709](https://github.com/exceedone/exment/pull/2709)）
- **セキュリティ**
    - SAML のサインアウト：IdP からの答え（LogoutResponse）を POST（HTTP-POST バインディング）でも受けます（今までは 405 のエラーでした）。受けた答えは、発行者・あて先・状態・署名と、こちらが送った要求への答えであることを確かめます。確かめられないときも、このサイトのセッションは終わり、ログインの画面に「IdP でのサインアウトを確かめられませんでした」と出します（[#2693](https://github.com/exceedone/exment/pull/2693)）
- **改善**
    - スケジュール処理：することのない処理は、起動しません（メンテナンスの確認、ログの封印、データ同期、することがないと答えるバッチのプラグイン）。小さいサーバーで、5 分ごとの CPU の負担が減ります。今までどおりにするときは、.env に `EXMENT_SCHEDULE_SKIP_IDLE=false` と書きます（[#2700](https://github.com/exceedone/exment/pull/2700)）
- **不具合の修正**
    - バックアップ：時間やメモリーの上限などで止まった・失敗したバックアップの作業用のフォルダーが残り、ディスクを使い続けていました。残ったフォルダーを消します（[#2694](https://github.com/exceedone/exment/pull/2694)）
    - テンプレートの取り込み：ほかのテーブルのフォームやビューを、取り込んだテーブルが取ってしまうことがありました。取り込むフォームとビューは、新しく作ります（[#2704](https://github.com/exceedone/exment/pull/2704)）
    - 新しいテーブルの「全データ」ビューやフォームで、同じ列が 2 回出ることがありました。今ある重なった列は、`exment:update` で消します（[#2704](https://github.com/exceedone/exment/pull/2704)）
    - キューのワーカー：前のジョブで読んだデータを、あとのジョブがそのまま使うことがありました。ジョブごとに読み直します（[#2704](https://github.com/exceedone/exment/pull/2704)）

## v7.3.5 (2026/12/08)
- `composer update`（zip で入れたサイトは差しかえ）のあと、`php artisan exment:update` を実行してください。
- v7.3.4 に、セキュリティの修正を加えた版です。
- **セキュリティ**
    - Webhook の送り先：ホストの確かめを厳しくしました。
    - ログイン：ログインの失敗のあとのロックが、設定したとおりの時間続くようにしました。
    - フォーム：読み取り専用の列を、サーバーの側でも変えないようにしました。
- **不具合の修正**
    - API の鍵のファイルがないサイト（API を使っていた v6 のバックアップをリストアしたサイトなど）で、すべてのページが 500 のエラーになっていました。`exment:install` と `exment:update`（リストアのあとの更新も）が、ないときに鍵を作ります（[#2685](https://github.com/exceedone/exment/pull/2685)）
    - ログアウトして、もう一度ログインしたあと、ロゴ・小さいロゴ・ファビコンが表示されなくなっていました（[#2686](https://github.com/exceedone/exment/pull/2686)、[#2688](https://github.com/exceedone/exment/pull/2688)）
    - SAML のサインアウト：IdP へ送る要求に、ユーザーとセッションを、ふたたび入れるようにしました（[#2677](https://github.com/exceedone/exment/pull/2677)）

## v7.3.4 (2026/12/08)
- `composer update`（zip で入れたサイトは差しかえ）のあと、`php artisan exment:update` を実行してください。データベースの更新があります（同梱パックの明細を表の形にします）。コマンドを実行できないときは、システム管理者でログインして、ダッシュボードの「更新する」ボタンからも更新できます（7.3.4 から。下の「更新とリストア」）。
- 新しい機能は増えません。画面を速くする直しと、不具合の修正の版です。
- **セキュリティ**
    - SAML でサインインするサイト：サインインの処理を直しました。SAML を使っているサイトは、7.3.4 への更新をおすすめします。
- **更新とリストア（コマンドがいらなくなります）**
    - 古い版のバックアップ（v6 など）をリストアしたあと、`php artisan exment:update` と同じ処理を自動で行います。終わると、リストアの進み具合とログに「リストアのあとの更新（php artisan exment:update と同じ処理）も済みました。」と出ます。自動の更新が失敗したときだけ、サーバーでの実行を案内します（[#2649](https://github.com/exceedone/exment/pull/2649)）
    - リストアしたバックアップのテーブル（v6 の `failed_jobs` など）に行があっても、リストアが途中で止まらないようにしました。行はそのまま残ります（[#2649](https://github.com/exceedone/exment/pull/2649)）
    - ファイルを新しい版に入れかえて、データベースの更新がまだのときは、システム管理者のダッシュボードに「更新が残っています」と「更新する」ボタンを出します。押すと、メンテナンス中にしてから `php artisan exment:update` と同じ処理を行います。ほかの利用者には出ません（[#2650](https://github.com/exceedone/exment/pull/2650)）
- <span class="red bold">人事パックを入れているかたへ：権限の見直しのお願い</span>
    - 同梱のテンプレート「人事パック」の役割グループ「社員」は、これまで社員名簿のすべての行とすべての項目（社員番号・雇用形態・入社日・状態・備考など）を見られる設定でした。7.3.4 から、新しく入れる人事パックでは、社員名簿などのテーブルを見られるのは役割グループ「人事・総務」だけになります（[#2543](https://github.com/exceedone/exment/pull/2543)）
    - すでに人事パックを入れているサイトの権限は、自動では変わりません。次のどちらかで見直してください。
        1. 管理者設定 → 役割グループ →「社員」を開き、「社員名簿」の「全データの閲覧」を外す。
        2. 社員どうしで名前・所属・内線などを見られるようにしたいときは、公式プラグイン「Exment Plugin HR（人事）」の名簿を使う（名前・所属・役職・内線・勤務地だけを出します）。
    - 社員名簿のテーブルを、ほかの役割グループにも見せている場合は、その設定も確かめてください。
- **初めから動きが変わること**
    - 同梱パックの明細（見積・受注・納品書・請求書の明細、顧客の担当者、経費の明細、棚卸の明細、人事の手続きのやること）を、表の形（1 行に 1 つの明細）で入力します。前からパックを入れているサイトも、`exment:update` のときに表の形にします。フォームの「フォームをテーブル形式にする」を人が設定したブロックは、そのままです（[#2544](https://github.com/exceedone/exment/pull/2544)、[#2569](https://github.com/exceedone/exment/pull/2569)）
    - 画面の日本語を、ふだんの IT・仕事の言葉にそろえました。一部の画面の名前が変わります（「決まった時間の処理」→「スケジュール処理」、「版の間引き」→「バージョンの間引き」など）（[#2528](https://github.com/exceedone/exment/pull/2528)）
    - 画面に日本語のまま出ていた字（操作ログの削除の曜日、LDAP の設定、外部データベースのプラグインの設定、ダッシュボードのガイドライン、LINE のテーブルなど）を、使う人の言語で出します（[#2541](https://github.com/exceedone/exment/pull/2541)）
- **改善（速さ）**
    - 添付ファイルとアバターの画像：ブラウザーが 10 分取っておき、そのあとは変わったかだけを確かめます（変わっていなければ、ストレージを読みません）。S3 などのクラウドのストレージを使うサイトでは、ページを開くたびに同じ画像を読みに行かなくなります。S3 へ送る返事（302）も、しばらく取っておきます（[#2640](https://github.com/exceedone/exment/pull/2640)、[#2642](https://github.com/exceedone/exment/pull/2642)）
    - 添付ファイルの返事に、段ごとの時間（データベース・権限・ストレージなど）を付けます。ブラウザーの開発ツール（Network の Timing）で、どこで時間がかかっているかを見られます（[#2642](https://github.com/exceedone/exment/pull/2642)）
    - ダッシュボード：一覧のボックスのページ送りの件数を 60 秒取っておきます。表示する行は毎回読みます（[#2630](https://github.com/exceedone/exment/pull/2630)）
    - セキュリティチェックとインサイト：ページをすぐに出し、項目を 1 つずつ、進み具合といっしょに出します。結果は 10 分取っておき、「もう一度確かめる」で確かめ直せます（[#2614](https://github.com/exceedone/exment/pull/2614)）
    - セキュリティチェック：サイトが自分を確かめるときの待ち時間を短くし（2〜3 秒）、答えないときは 1 回だけにしました。.env の `APP_URL` が空のときや、`http://localhost` のまま別のアドレスで開いているときは、確かめずにその旨を出します。管理者のパスワードの確かめの結果を取っておきます（パスワードを変えると確かめ直します）（[#2626](https://github.com/exceedone/exment/pull/2626)、[#2628](https://github.com/exceedone/exment/pull/2628)）
    - 次のページを速くしました（読むのを 1 回にまとめた）：パフォーマンスの調整、インサイト、IT 監査のレポート、スケジュール処理、機能の管理、自分のインサイト、機能の管理のパック（[#2616](https://github.com/exceedone/exment/pull/2616)、[#2618](https://github.com/exceedone/exment/pull/2618)、[#2620](https://github.com/exceedone/exment/pull/2620)、[#2623](https://github.com/exceedone/exment/pull/2623)、[#2624](https://github.com/exceedone/exment/pull/2624)）
    - パフォーマンスの調整のページで、`LOG_LEVEL` が `debug`・`info` のままになっていないかと、PHP-FPM の子の数が CPU の数にくらべて多すぎないかも確かめます（[#2638](https://github.com/exceedone/exment/pull/2638)）
- **改善（そのほか）**
    - バックアップの画面で、最後のバックアップが最後まで書けたかを出します。書けていないときは、そのバックアップを使わないよう知らせます（7.3.2 より前のバックアップは「確かめていません」）（[#2504](https://github.com/exceedone/exment/pull/2504)）
    - Meilisearch のかんたん導入：Windows Server で NSSM がいらなくなりました（Windows のタスクスケジューラーで動かします）。`php artisan exment:meili-setup` は、データベースが起きるのを待ちます（`--wait-db`）（[#2611](https://github.com/exceedone/exment/pull/2611)、[#2613](https://github.com/exceedone/exment/pull/2613)）
- **不具合の修正**
    - インサイト：期間のボタン（「直近 30 日」など）を押すと、グラフが空になっていました。自分の API キーの画面も同じでした（[#2635](https://github.com/exceedone/exment/pull/2635)）
    - 通知の一覧と絞りこみ、OAuth の設定の注意で、言葉の代わりにキー（`exment::exment.…`）が出ていました。分割ボタンの読み上げの字が英語でした（[#2554](https://github.com/exceedone/exment/pull/2554)）
    - Office のファイルを初めてプレビューしたあと、その処理の時間の上限が戻っていませんでした（[#2546](https://github.com/exceedone/exment/pull/2546)）
    - ファイル：ストレージから読めないファイルは 404 にします（前はエラー）。ストレージから消せなかったときも、データの削除を続けます（[#2542](https://github.com/exceedone/exment/pull/2542)）
    - 個人の設定で言語を変えて保存したとき、メニューと上の帯が前の言語のまま残っていました（[#2542](https://github.com/exceedone/exment/pull/2542)）
    - 1 つのサーバーに複数のサイトがあるとき、API の回数の上限がサイトをまたいで数えられていました（[#2542](https://github.com/exceedone/exment/pull/2542)）
    - 一覧と画面のスイッチが、ふつうのチェックボックスで一瞬見えていました。文書のリンクの字を、本当のファイル名にしました（[#2542](https://github.com/exceedone/exment/pull/2542)）
    - リストア：日本語のテーブル定義のあるバックアップで、列や、コマンドのリストアのログの行が、文字の途中で切れることがありました（[#2563](https://github.com/exceedone/exment/pull/2563)）
    - 開発用の入れ方（ブランチ）のサイトで、`composer update` で届かない版のお知らせが出ていました（[#2560](https://github.com/exceedone/exment/pull/2560)）
    - Meilisearch を入れるスクリプト：ダウンロードしたファイルを sha256 で確かめます。SELinux の有効なサーバー（RHEL・Rocky など）で、Meilisearch が起動しないことがありました（[#2556](https://github.com/exceedone/exment/pull/2556)、[#2572](https://github.com/exceedone/exment/pull/2572)）

## v7.3.3 (2026/12/07)
- <span class="red bold">v7.3.2 は単独では公開していません。</span>v7.3.3 に、下の v7.3.2 の内容をすべて含みます。7.3.1 から上げるときも、`composer update` のあと `php artisan exment:update` を実行してください。
- `composer update`（zip で入れたサイトは差しかえ）のあと、`php artisan exment:update` を実行してください。データベースの更新があります。
- 動く環境：PHP 8.3・8.4 で動作を確認しています。<span class="red bold">PHP 8.5 には Exment 7.4 から対応します（7.3.x は PHP 8.5 ではインストールできません）。</span>PHP 8.2 のセキュリティサポートは 2026 年 12 月 31 日に終了します（[動作環境](/ja/server)）。
- Docker（[docker-exment](https://github.com/exceedone/docker-exment)）：MariaDB のコンテナを 10.4 から 10.11 に、PHP のイメージを Debian 13 にしました。nginx・redis・phpMyAdmin のイメージは版を決めました（[Dockerによる環境構築](/ja/install_docker)）。MariaDB の今のデータは、10.11 が初めて動くときに更新されます。前にバックアップを取ってください
- <span class="red bold">新しい機能は、初めは使いません。</span>「[機能の管理](/ja/feature)」で使うようにしてください。
- **新しい機能**
    - [サイトのデザイン（テーマ）](/ja/site_theme)：［外観］でテーマを選び、色やロゴを設定します。左のメニューは「設定」と「日々の業務」に分かれます。最初のテーマとして公式プラグイン「企業（Corporate）」を用意しました。初めは使いません
    - [添付ファイルの前のバージョンの自動の間引き](/ja/version_thinning)：添付ファイルとファイル共有の古いバージョンを、決めたルールで毎晩ごみ箱へ移します。初めは使いません
    - 機能の管理を「基本」「連携」「AI」「プラグイン」のタブに分けました
    - API のアクセス回数の上限を、システム設定の画面で決められます。空か 0 のときは 60 です。.env の `EXMENT_API_MAX_RATE_LIMIT` があれば、そちらが優先です（[#2533](https://github.com/exceedone/exment/pull/2533)、[APIで429エラーが発生時](/ja/additional_429_too_many)）
    - Teams のチャンネルへの通知で、Power Automate のワークフローの URL も使えます。今までの Webhook の URL もそのまま使えます
- **改善**
    - MySQL・MariaDB で、Exment のビューを「SQL SECURITY INVOKER」で作ります。サーバーの移行などで、ビューを作ったデータベースのユーザーがいなくなっても、ワークフローの画面やバックアップが止まりません。`php artisan exment:update` でビューを作り直します
    - 読めないビューがあるときは、バックアップの前に警告を出します（バックアップは続けます）
    - リストアがエラーで終わったときは、何が起きたかと実行の記録を表示します。リストアのログに、実行したマイグレーションを記録します。v6 のバックアップをリストアしたあとも、実行の履歴を表示します（[#2531](https://github.com/exceedone/exment/pull/2531)）
    - データベースの更新の案内を「php artisan exment:update」にそろえました（[#2538](https://github.com/exceedone/exment/pull/2538)）
    - 一覧の並びかえを速くしました。テーマの名前と説明を、画面の言語で表示します（[#2536](https://github.com/exceedone/exment/pull/2536)）
- **不具合の修正**
    - バックアップの実行の記録：ログのファイルをサーバーが読めないとき、実行の詳細の画面がエラーになっていました。「ログのファイルを読めません」と表示するようにしました（[#2535](https://github.com/exceedone/exment/pull/2535)）
    - 2 次元バーコードのレイアウトの設定の表示を直しました
- **公式プラグイン**：企業テーマの名前を画面の言語で表示します。ExmentPM のキャッシュを、7.4 に向けて直しました（7.3.x での動きは変わりません）
- **設定の追加**：`EXMENT_SITE_THEME`（テーマをサーバーで決める）、`EXMENT_AI_ENABLE`（false で AI の機能を機能の管理に出さない）、`EXMENT_API_MAX_RATE_LIMIT_SETTING`（false で API の上限をシステム設定に出さない）（[Exment設定値一覧](/ja/config)）
- PhpSpreadsheet は 1.30.9 以上が必要です（1.29 系は、セキュリティの勧告のため composer で入りません）

## v7.3.2（単独では公開せず、v7.3.3 に含めて公開）
- <span class="red bold">v7.3.1 までの内容をすべて含みます。</span>更新方法：`composer update` のあと `php artisan exment:update` を実行します（zip のサイトは入れかえます）。新しいテーブルと、決まった時間に動く処理が増えます。`exment:update` を実行し、cron（`php artisan schedule:run`）を動かしたままにしてください。
- <span class="red bold">脆弱性の対応を含みます。</span>`composer update` のあと、`php artisan exment:update` を動かしてください（zip で入れたサイトは差しかえ）。
- <span class="red bold">新しい機能は、すべて初めは使いません。</span>「機能の管理」で使うようにしてください（下のそれぞれの後ろに、キーを書きました）。詳細は[こちら](/ja/feature)
- **初めから動きが変わること**
    - <span class="red bold">バックアップに `.env` の秘密を入れなくなりました。</span>「設定ファイル」を選んだときも、`EXMENT_` の鍵・パスワード・トークン（名前の終わりが `_KEYS`・`_SECRET`・`_PASSWORD`・`_TOKEN` など）は入れません。鍵の名前（`_KEY` だけで終わるもの）と APP_KEY は入れます。バックアップには、入れなかった秘密の名前だけを書きます（値は書きません）。ほかのサーバーへ復元するときは、そのサーバーの `.env` に書いてください。復元のときに、足りない秘密の名前と、APP_KEY がバックアップのものと違うことを知らせます。APP_KEY はバックアップに入っているので、バックアップはデータベースと同じように大切に扱ってください（[#2468](https://github.com/exceedone/exment/pull/2468)）
    - バックアップと復元で、MySQL のパスワードを `mysqldump`・`mysql` のコマンドの行に書かなくなりました。PHP のユーザーだけが読めるファイルで渡し、すぐに消します（[#2468](https://github.com/exceedone/exment/pull/2468)）
    - <span class="red bold">バックアップで、データベースの書き出し（`mysqldump`）が途中で止まったら、バックアップを失敗にします。</span>今までは、途中までのファイルのまま「成功」になり、あとで復元できないことがありました。失敗の画面の文に、その回のログの場所を出します（[#2493](https://github.com/exceedone/exment/pull/2493)）
    - テーブルや列の説明、列の選択肢を変えると、ほかの言語の前の訳を消します。どの言語でも新しい文が出ます（[#2455](https://github.com/exceedone/exment/pull/2455)）
    - APP_KEY で守る値（2 段階認証の鍵・SSO と LDAP の秘密・パスワードの列・パスワードの設定など）を、1 か所で読み書きするようにしました。暗号の鍵をサービス（AWS KMS・Secrets Manager・Vault）から取るサイトでは、サービスにつながらないあいだは、APP_KEY で代わりに保存せず、保存できないようにしました（[#2470](https://github.com/exceedone/exment/pull/2470)）
1. セキュリティの強化
    - Laravel の脆弱性（CVE-2026-142612、[GHSA-8h64-cpq2-9h2g](https://github.com/advisories/GHSA-8h64-cpq2-9h2g)）の対応：細工した JSON の本文で、サーバーの CPU を長く使わせられるものです。Exment が使う Laravel を 12.74.0 以上にしました。<span class="red bold">`composer update` をして、Laravel を 12.74.0 以上にしてください。</span>（[#2518](https://github.com/exceedone/exment/pull/2518)）
1. 新しい機能
    - **[ゲスト](/ja/guest)**（お客様・取引先など社外の人）：ログインして、名前で渡されたものだけを見ます。「全員」に渡したものは見えません。メールでの招待（1 回だけ使えるリンク）、ユーザーとゲストの切りかえ、決まり（メールのドメイン・いられる期間など）、延長と戻すこと、終わる 1 週間前のメール、ゲストの仕事のひきつぎ。機能の管理 → `guest`（初めは使わない）（[#2430](https://github.com/exceedone/exment/pull/2430)・[#2439](https://github.com/exceedone/exment/pull/2439)・[#2447](https://github.com/exceedone/exment/pull/2447)・[#2448](https://github.com/exceedone/exment/pull/2448)・[#2450](https://github.com/exceedone/exment/pull/2450)・[#2454](https://github.com/exceedone/exment/pull/2454)）
    - **[ファイル共有を WebDAV で](/ja/file_server_webdav)**：ファイル共有のフォルダーを、エクスプローラー・Finder・WebDAV のアプリから、アプリのパスワードで開けます。読む・書く（アップロード・新しいフォルダー・移動・コピー・削除）・ロック・ファイルの一部。https だけです。機能の管理 → `file_server_dav`（初めは使わない）（[#2442](https://github.com/exceedone/exment/pull/2442)・[#2444](https://github.com/exceedone/exment/pull/2444)・[#2445](https://github.com/exceedone/exment/pull/2445)・[#2446](https://github.com/exceedone/exment/pull/2446)・[#2479](https://github.com/exceedone/exment/pull/2479)）
    - **ユーザーと権限の見直し**
        - [使っていないアカウント](/ja/account_inactivity)：90 日ログインしていない人にメールで知らせ、そのあと 30 日使わなければアカウントを止めます（日数は変えられます）。手で止めること・理由をつけて戻すこと。退職日：ユーザーの日付の列で、アカウントを止めるか一覧に出します。機能の管理 → `account_inactivity`（初めは使わない）（[#2457](https://github.com/exceedone/exment/pull/2457)・[#2459](https://github.com/exceedone/exment/pull/2459)）
        - [権限の定期の見直し](/ja/access_review)：組織ごとに決めた人が、担当のユーザーの役割グループと組織を見直します（そのまま・外す・変える）。機能の管理 → `access_review`（初めは使わない）（[#2458](https://github.com/exceedone/exment/pull/2458)）
    - **[国別のアクセス制限](/ja/country_filter)**：IP アドレスの国で、選んだ国だけが使えるようにします（画面・ログイン・API。地域のレジストリが公開している表を、毎日とりこみます）。Apache の `.htaccess` にも書けます。自分を締め出さないように、保存の前に自分のアドレスをたしかめます。`php artisan exment:country-filter --disable` と `EXMENT_COUNTRY_FILTER_DISABLED=true` でも止められます。機能の管理 → `country_filter`（初めは使わない）（[#2466](https://github.com/exceedone/exment/pull/2466)・[#2467](https://github.com/exceedone/exment/pull/2467)）
    - **[ログを見張る](/ja/log_watch)**
        - ログの警告：1 時間ごとに、多いエクスポートや閲覧、夜のログインやエクスポート、システムの権限の変更、ログインの失敗やロックの続きを、システム管理者にベルとメールで知らせます。機能の管理 → `log_alerts`（初めは使わない）（[#2461](https://github.com/exceedone/exment/pull/2461)）
        - ログの改ざんの検知：ログを鍵つきのハッシュでつなぎ、変えた行・消した行を見つけます。syslog やファイルへの写しも送れます。機能の管理 → `log_integrity`（初めは使わない）（[#2462](https://github.com/exceedone/exment/pull/2462)）
        - データの読み書きを、「ログの管理」で文の一覧として見られます（[#2464](https://github.com/exceedone/exment/pull/2464)）
        - 操作の記録と変更の履歴に、AI（MCP など）を通したものの印をつけます（[#2484](https://github.com/exceedone/exment/pull/2484)）
        - システムパフォーマンスログを、「ログの管理」で決めた日数のあとに消せます（決めるまでは今までどおり残します）（[#2485](https://github.com/exceedone/exment/pull/2485)）
    - **[サーバーの秘密](/ja/secrets)**
        - データベースのパスワード・メールのパスワード・暗号の鍵などのサーバーの秘密を、Exment が動き出すときに AWS Secrets Manager や HashiCorp Vault から取れます（`EXMENT_SECRETS_PROVIDER`）（[#2469](https://github.com/exceedone/exment/pull/2469)）
        - `php artisan exment:app-key`：`status`・`migrate`・`rotate`・`forget-previous`・`rollback`。APP_KEY を、それで守る値（プラグインの秘密も）といっしょに変えます（[#2471](https://github.com/exceedone/exment/pull/2471)・[#2472](https://github.com/exceedone/exment/pull/2472)）
    - **[営業の帳票](/ja/sales_documents_send)**（営業パックと帳票のレイアウトといっしょに）
        - 発行した帳票を、受け取りのリンクをつけてメールで送ります。機能の管理 → `document_delivery`（初めは使わない）（[#2449](https://github.com/exceedone/exment/pull/2449)）
        - 予定から、毎月の請求書を作ります。機能の管理 → `invoice_schedule`（初めは使わない）（[#2451](https://github.com/exceedone/exment/pull/2451)）
        - 帳票を次の帳票にコピーします（見積から受注、請求から領収など）（[#2452](https://github.com/exceedone/exment/pull/2452)）
        - 見積の明細・レイアウト・古いパックの名前を、サイトとそれぞれの人の言語で出します。古い形のパックで、テーブルや列が足りないときに知らせます（[#2475](https://github.com/exceedone/exment/pull/2475)）
    - **[データ連携](/ja/sync)**：OAuth 2.0 でつなぐコネクター（Misoca・freee など）を、データ連携の画面で設定します。人が決めるまで待つ項目、ためしてから相手のサービスへ送る機能もあります（[#2435](https://github.com/exceedone/exment/pull/2435)・[#2437](https://github.com/exceedone/exment/pull/2437)・[#2438](https://github.com/exceedone/exment/pull/2438)）
    - **モダンなデザイン**
        - メニューのお気に入り：左のメニューの項目に星、メニューの検索、開いたグループを覚える。機能の管理 → `menu_favorites`（初めは使わない）（[#2456](https://github.com/exceedone/exment/pull/2456)）
        - [ダークモード](/ja/dark_mode)：それぞれの人が、明るい・暗い・OS に合わせる、から選びます。機能の管理 → `dark_mode`（初めは使わない）（[#2460](https://github.com/exceedone/exment/pull/2460)）
        - サイト全体で 1 つの[アイコンのセット](/ja/icon_set)。機能の管理 → `icon_set`（初めは使わない）（[#2478](https://github.com/exceedone/exment/pull/2478)）
        - [スマホ・タブレット](/ja/mobile)：左のメニューを画面の上に出し、項目を大きく。機能の管理 → `mobile_layout`（初めは使わない）（[#2465](https://github.com/exceedone/exment/pull/2465)）
    - コピーのボタンの名前を、テーブルや列の名前と同じく、使う人の言語で出します（[#2453](https://github.com/exceedone/exment/pull/2453)）
    - 帳票のレイアウトと発行元が、機能を使っているあいだ、左のメニュー（設定：システム）に出ます（[#2474](https://github.com/exceedone/exment/pull/2474)）
    - 1 台のサーバーに多くのサイトがあるとき（SaaS など）、毎日・毎時の処理を数分ずつずらして始められます（`EXMENT_SCHEDULE_SPREAD_MINUTES`。初めは 0）（[#2463](https://github.com/exceedone/exment/pull/2463)）
    - インストーラーが、PHP のセキュリティサポートの終わりを知らせます（PHP 8.2：2026-12-31）（[#2486](https://github.com/exceedone/exment/pull/2486)）
1. 不具合修正
    - ベトナム語などの帳票で、一部の文字が四角になっていました。言語ごとにフォントを使います（[#2476](https://github.com/exceedone/exment/pull/2476)・[#2441](https://github.com/exceedone/exment/pull/2441)）
    - 確認のダイアログの文に引用符があると、画面のスクリプトが止まっていました。新しいテーブルの「全データ」のビューの名前を、言語ごとにつけます。帳票を、その帳票の言語で印刷します（[#2443](https://github.com/exceedone/exment/pull/2443)）
    - 確認のダイアログ（バックアップ・メンテナンス・決まった時間の処理・ゲストなど）の取り消しのボタンが、どの言語でも「Cancel」でした（[#2473](https://github.com/exceedone/exment/pull/2473)）
    - ダッシュボードのシステムのボックス（お知らせ・ガイドラインなど）で、同じブラウザーでほかの人やほかの言語の中身が、1 分ほど出ることがありました（[#2477](https://github.com/exceedone/exment/pull/2477)）
    - `exment:restore` が、復元のあと、画面と同じ注意（設定ファイルを飛ばしたこと・テーブルの定義が途中で切れていること）を出します（[#2483](https://github.com/exceedone/exment/pull/2483)）
    - テーブルの定義が途中で切れた古いバックアップ（v7.2.9 より前）を、テーブルの設定から足りないテーブルを作り直して復元できるようにしました。確かめたことと変えたことは、復元のログに残ります（[#2490](https://github.com/exceedone/exment/pull/2490)）
    - クラウドのストレージ（S3 など）の添付を、画面のスクリプトから読めませんでした（プレビューなど）。`?stream=1` で頼まれた小さいファイル（`EXMENT_FILE_STREAM_MAX_BYTES`、初めは 20MB）は、サーバーを通して送ります（[#2494](https://github.com/exceedone/exment/pull/2494)）
    - 列の暗号化：鍵をなくすと暗号化したデータを読めないことと、鍵の写しをサーバーの外に取っておくことを、画面で知らせます（[#2491](https://github.com/exceedone/exment/pull/2491)）
    - 機能の管理のページを短くして、検索できるようにしました（[#2489](https://github.com/exceedone/exment/pull/2489)）

## v7.3.1 (2026/12/02)
- 不具合の直し 1 件だけの版です。`composer update`（zip で入れたサイトは差しかえ）のあと、`php artisan exment:update` を動かしてください。
- **不具合の修正**
    - 真偽値（boolean）の列で、真・偽の値が文字（例「確認済」「未確認」）のとき、条件の「合致する」がいつも一致し、「合致しない」が一致しなかった。データ更新のボタン、ワークフローの分岐、通知など、データ 1 件ずつに見る条件に出ていました。6.2 と同じく文字として比べるように戻しました。2 値（Yes/No）の列と、値が数字の真偽値の列は変わりません（[#2436](https://github.com/exceedone/exment/issues/2436)、[#2487](https://github.com/exceedone/exment/pull/2487)）

## v7.3.0 (2026/12/01)
- <span class="red bold">7.3 の最初の版です。v7.2.10 までの内容をすべて含みます。</span>
- 更新方法：<span class="red bold">7.2 から上げるときは、`composer update` だけでは上がりません。</span>composer で入れたサイトは、`composer require "exceedone/exment:^7.3" "exceedone/exment-admin-core:^2.1" -W` のあと `php artisan exment:update` を実行します（使わなくなった simplesoftwareio/simple-qrcode は自動で外れます）。zip のサイトは入れかえます。くわしくは「[v7.3 へのアップデート](/ja/update/v7_3_0)」をご覧ください。PHP 8.2 以上、Laravel 12 です。
- 新しいテーブルと、決まった時間に動く処理が増えます。`exment:update`（マイグレーション）を実行し、cron（`php artisan schedule:run`）を動かしたままにしてください。
- <span class="red bold">新しい機能は、すべて初めは使いません。</span>「機能の管理」で使うようにしてください（下に「初めは使わない」と書いたもの）。アップデートのあと、管理者のベルに「新しい機能が使えます」のお知らせが 1 回届きます。詳細は[こちら](/ja/feature)
- 動く環境：PHP 8.2〜8.4、MySQL 5.7.8 以上（おすすめ 8.0）・MariaDB 10.2.7 以上（おすすめ 10.11）・SQL Server 2016 以上。
- 同梱の公式プラグイン（パッケージ exceedone/exment-plugins-release）は、7.2 と同じものが届きます（公式プラグインは 7.2 と 7.3 の両方で動きます）。使っているプラグインは自動では切りかわりません。「機能の管理」で「このバージョンに更新する」を押してください。詳細は[こちら](/ja/update?id=アップデートと同梱の公式プラグイン)
- **初めから動きが変わること**
    - <span class="red bold">並べかえを決めていない一覧は、新しい順（ID の大きい順）になります。</span>どの並べかえでも、最後に ID で並べます（ページをまたいで同じ行が出たり、出なかったりしないように）。前と同じ（古い順）にするときは、システムの設定の「並び順を決めていない一覧」で「古い順」にしてください（[#2414](https://github.com/exceedone/exment/pull/2414)）
    - <span class="red bold">保存したときの通知は、画面の答えを返したあとか、キューで作ります。</span>保存が通知を待たなくなります。`.env` の `EXMENT_NOTIFY_MODE` の初めは `auto` です（`QUEUE_CONNECTION` が `sync` でなければキュー、`sync` なら画面の答えのあと）。前と同じにするときは `EXMENT_NOTIFY_MODE=sync` にしてください。キューを使っているサイトでは、キューのワーカーを動かしてください。詳細は[こちら](/ja/additional_queue)（[#2239](https://github.com/exceedone/exment/pull/2239)・[#2240](https://github.com/exceedone/exment/pull/2240)）
    - <span class="red bold">ログには個人の情報をなるべく残しません。</span>操作の記録には入力の値を残さず（キーだけ、値は `***`）、アプリのログではメールアドレスと SQL の値を伏せます。新しいログのファイルは 0640 で作ります（`EXMENT_LOG_FILE_PERMISSION`）。今までどおり値を残すときは、「ログの管理」で「ログに入力の値を残す」をオンにしてください。詳細は[こちら](/ja/log_management)（[#2142](https://github.com/exceedone/exment/pull/2142)）
    - ログの記録（操作の記録・ログイン・API キーの最後に使った日時）は、画面の答えを返したあとに書きます（`EXMENT_LOG_WRITE_MODE=after_response`。前と同じは `sync`）（[#2228](https://github.com/exceedone/exment/pull/2228)）
    - ログインの記録は 365 日、日ごとのアプリのログのファイルは 90 日で消します（「ログの管理」で変えられます。0 は消さない）（[#2128](https://github.com/exceedone/exment/pull/2128)）
    - API と画面の回数の上限・ログインのロックは、IPv6 を /64 のまとまりで数えます（`EXMENT_IPV6_LIMIT_PREFIX`。前と同じは 128）（[#2243](https://github.com/exceedone/exment/pull/2243)）
    - システムの IP フィルターで、改行（LF）やカンマで区切った行も効くようになります。正しくない行は保存できません。今の設定をたしかめてください（[#2242](https://github.com/exceedone/exment/pull/2242)）
    - パスワードの長さの上限を 64 文字にしました（前は 32 文字。`EXMENT_PASSWORD_RULE_MAX` など）（[#2201](https://github.com/exceedone/exment/pull/2201)）
    - ダッシュボードのグラフが Chart.js 4 になります（下の「プラグイン・カスタムスクリプトをお使いの方へ」）（[#2213](https://github.com/exceedone/exment/pull/2213)）
    - 一覧のビューのグラフは、初めは 5000 行までを描きます（`EXMENT_CHART_LIST_MAX_ROWS`。v7.2.10 は制限なし）。大きなテーブルでもグラフが重くならないようにするためです。今までどおり全部の行を描くときは、`.env` に `EXMENT_CHART_LIST_MAX_ROWS=0` を書いてください
    - <span class="red bold">左のメニューで、下にメニューがある項目は、横に出します。</span>マウスを乗せるか押すと、メニューの右に出ます（たたんだメニューでも同じ。キーボードでも使えます）。スマホなど指で操作する画面では、今までどおり下に開きます。「システム設定」の「メニューの開き方（初めの値）」と、ログインユーザー設定の「メニューの開き方」で、「下に開く（今まで）」にもどせます（[#2310](https://github.com/exceedone/exment/pull/2310)）
    - 画面やコマンドで取ったバックアップは、初めは「保存世代数」に数えません（自動のバックアップだけを数えます）。前と同じにするときは、バックアップの設定の「手で取ったバックアップも世代数に入れる」をオンにしてください（[#2304](https://github.com/exceedone/exment/pull/2304)）
    - フォームのトークンの期限が切れて保存できなかったときは、エラーの画面でなく、もとの画面にもどって「ページの有効期限が切れました」と出し、入力した値をもどします（パスワードなどはもどしません）。スクリプトからの呼び出しには 419 を返しますメッセージは、使う人の言語で出します（[#2308](https://github.com/exceedone/exment/pull/2308)・[#2311](https://github.com/exceedone/exment/pull/2311)・[#2328](https://github.com/exceedone/exment/pull/2328)）
    - 古いメニューの項目「通知」（「設定：データと画面」の下）は、アップデートで消えます（`remove_old_notify_menu`）。通知の設定の画面（/notify）は、今までどおり開けます（[#2294](https://github.com/exceedone/exment/pull/2294)）
    - メニューのグループ「ITサポート」の名前を「サポートデスク」にしました（同梱のプラグインも ExmentSupportDesk になりました。新しいサイト。今のサイトは、プラグインが 1 回だけ名前を変えます）（[#2299](https://github.com/exceedone/exment/pull/2299)・[#2322](https://github.com/exceedone/exment/pull/2322)）
    - `${file:列名}` は、ファイルと画像の列だけに使えます。ほかの種類の列を書くと空になります。
- **プラグイン・カスタムスクリプトをお使いの方へ**
    - 画面の土台（exment-admin-core）が 2.x（2.1.1 以上）になり、古い JavaScript のライブラリが無くなりました。公式のプラグインは対応ずみです。ご自分で作ったプラグイン・カスタムスクリプトは、次をたしかめてください。
    - **メッセージは文字として出ます**：`admin_info()`・`admin_success()`・`admin_warning()`・`admin_error()`（`*_once()` も）・`admin_toastr()` のメッセージは、HTML ではなく文字として出ます。HTML（`<br>`・リンクなど）を使うときは `admin_html_message()` で包み、中の値は `e()` で囲んでください。包まないと、タグがそのまま文字で出ます。詳細は「[v7.3 へのアップデート](/ja/update/v7_3_0)」（[#2337](https://github.com/exceedone/exment/pull/2337)・[#2339](https://github.com/exceedone/exment/pull/2339)）
    - **Chart.js 2 → 4**：グローバルの `Chart` を Chart.js 2 の書き方で使っているときは、Chart.js 4 の書き方に変えてください（`Chart.defaults.global`・`scales.xAxes` / `yAxes`・`scaleLabel`・`tooltips`・`chart.chart`・`getElementAtEvent`・`_model` / `_index` など。Chart.js 3・4 の移行ガイドを見てください）（[#2213](https://github.com/exceedone/exment/pull/2213)）
    - **iCheck**：読み込まなくなりました。チェックボックスはふつうの `change` のイベントで受けてください（`ifChanged`・`ifToggled`・`.iCheck(...)` は使えません）（[#2216](https://github.com/exceedone/exment/pull/2216)・[#2251](https://github.com/exceedone/exment/pull/2251)）
    - **日付の入力**：Exment の日付の入力は flatpickr になりました。eonasdan の datetimepicker と moment は無くなりました（`moment(...)` は、ご自分で読み込まないと使えません）（[#2216](https://github.com/exceedone/exment/pull/2216)・[#2251](https://github.com/exceedone/exment/pull/2251)）
    - **x-editable**：使わなくなりました。一覧のその場の編集は admin-core 2.0 の仕組み（`_edit_inline`）です（[#2262](https://github.com/exceedone/exment/pull/2262)・[#2263](https://github.com/exceedone/exment/pull/2263)）
    - **slimScroll・Bootstrap 3 の残り**：無くなりました。`.slimScrollDiv` に向けた CSS は効きません（[#2214](https://github.com/exceedone/exment/pull/2214)・[#2259](https://github.com/exceedone/exment/pull/2259)）
    - 通知のイベント：あとで作る通知のベルは、Laravel の `NotificationSending`・`NotificationSent` を通りません（[#2240](https://github.com/exceedone/exment/pull/2240)）
1. 機能追加
    - **ログの管理**
        - 「ログの管理」の画面：ログの種類ごとの残す期間、ログインの記録（絞りこみ・CSV）、アプリのログの重さと日ごとのファイル、ログのダウンロード。詳細は[こちら](/ja/log_management)（[#2128](https://github.com/exceedone/exment/pull/2128)・[#2138](https://github.com/exceedone/exment/pull/2138)）
        - 役割グループのシステムの権限に「監査」（ログと IT 監査のレポートを見る）を足しました（[#2128](https://github.com/exceedone/exment/pull/2128)）
        - 古いログを、月と種類ごとに 1 つの gzip にまとめて残せます（このサーバーか、バックアップのディスク・S3）（初めは使わない）（[#2139](https://github.com/exceedone/exment/pull/2139)）
        - データを読んだ・変えた記録と、日ごとの数（[#2234](https://github.com/exceedone/exment/pull/2234)・[#2238](https://github.com/exceedone/exment/pull/2238)）
        - 役割グループの権限とメンバーの変更の記録（5 年残す）（[#2219](https://github.com/exceedone/exment/pull/2219)・[#2241](https://github.com/exceedone/exment/pull/2241)）
        - ブラウザーのログ：画面のエラー・失敗した通信・開いた画面（選んだとき）。「機能の管理」の `browser_log` で使います（初めは使わない）（[#2231](https://github.com/exceedone/exment/pull/2231)）
        - MCP の呼び出しのログ。「機能の管理」の `mcp_log` で使います（初めは使わない）（[#2254](https://github.com/exceedone/exment/pull/2254)）
        - ログのテーブルを別のデータベースに置けます（`EXMENT_LOG_DB_CONNECTION`・`php artisan exment:log-db --copy`）。ログが大きくなると、「ログの管理」とセキュリティチェックで知らせます（`EXMENT_LOG_SIZE_WARN_MB`、初めは 1024 MB）（[#2246](https://github.com/exceedone/exment/pull/2246)）
    - **IT 監査のレポート**：アカウント・使っていないアカウント・管理者・ログイン・API キー・外への共有・公開フォーム・ログの残す期間・役割グループの権限とメンバー・テーブルごとの権限・データを読んだ人と変えた人・MCP の呼び出し・セキュリティの状態を、1 つのレポートにします（CSV・PDF）。毎月か四半期ごとに作って知らせることもでき（初めは使わない）、PDF ごとの SHA-256 でたしかめられます（[#2215](https://github.com/exceedone/exment/pull/2215)・[#2219](https://github.com/exceedone/exment/pull/2219)・[#2220](https://github.com/exceedone/exment/pull/2220)・[#2238](https://github.com/exceedone/exment/pull/2238)・[#2250](https://github.com/exceedone/exment/pull/2250)）
    - **セキュリティ**
        - **列の暗号化**：テキスト・複数行テキスト・メール・URL の列を、暗号にして保存できます。画面・変更履歴・API・MCP・エクスポートでは伏せて出し（****1234）、「暗号化した値を見る」権限があれば見られます（見たことは記録します）。全文検索には送りません。鍵は `DATA_ENCRYPTION_KEYS`（APP_KEY とは別。`php artisan exment:data-key generate` で作り、バックアップとは別に保管してください）。「機能の管理」の `encrypted_columns` で使います（初めは使わない）。詳細は[こちら](/ja/column)（[#2264](https://github.com/exceedone/exment/pull/2264)・[#2265](https://github.com/exceedone/exment/pull/2265)・[#2266](https://github.com/exceedone/exment/pull/2266)）
        - 暗号化の鍵を、AWS KMS・AWS Secrets Manager・HashiCorp Vault から取れます（`EXMENT_DATA_KEY_PROVIDER`。AWS には `aws/aws-sdk-php` を入れてください）。メールの OAuth・LINE WORKS の秘密の値も、この鍵で守ります。詳細は[こちら](/ja/data_key_provider)（[#2287](https://github.com/exceedone/exment/pull/2287)・[#2288](https://github.com/exceedone/exment/pull/2288)）
        - **IPv6**：システムの IP フィルター・API キーの IP・メンテナンスモードで、IPv6 のアドレスと範囲を使えます。ログの IP の「短くする」は、IPv6 の /64 を残します（[#2242](https://github.com/exceedone/exment/pull/2242)・[#2243](https://github.com/exceedone/exment/pull/2243)・[#2244](https://github.com/exceedone/exment/pull/2244)・[#2260](https://github.com/exceedone/exment/pull/2260)）
        - **IP フィルターの例外**：決めたユーザー・組織・役割グループは、許可した IP の外からも使えます（[#2255](https://github.com/exceedone/exment/pull/2255)）
        - **API を使える人**：API・OAuth のトークン・API キー・MCP・プラグインの API を使える人を決められます（決めないときは全員）（[#2256](https://github.com/exceedone/exment/pull/2256)）
        - **API の上限を重さで数える**：たくさん読む呼び出しや検索を多めに数えるか、上限を超えた呼び出しをログに書くだけにできます（`EXMENT_API_RATE_COST`、初めは使わない）（[#2249](https://github.com/exceedone/exment/pull/2249)・[#2252](https://github.com/exceedone/exment/pull/2252)）
        - **API の Content-Type を厳しくたしかめる**：`application/json` 以外の POST・PUT・PATCH を 415 で断ります（`EXMENT_API_STRICT_CONTENT_TYPE`、初めは使わない）（[#2257](https://github.com/exceedone/exment/pull/2257)）
        - ログイン：自分のログインの記録（最近の 20 回）を見られます。新しい IP からのログインを、ベル（とメール）で知らせられます（初めは使わない）（[#2202](https://github.com/exceedone/exment/pull/2202)）
        - パスワードのルールを `.env` で決められます。新しいサイトを、おすすめのログインのルールで始められます（`EXMENT_PASSWORD_POLICY_NEW_SITE`、初めは使わない）（[#2201](https://github.com/exceedone/exment/pull/2201)）
        - サーバーの管理者が、root だけが書けるファイル（`/etc/exment/exment.php` など）で設定を決められます。`.env` より強く、サイトからは変えられません（[#2140](https://github.com/exceedone/exment/pull/2140)）
        - ログインの設定「IdP からアバターを取る」。オフにすると、SSO で Exment のアバターを上書きしません（[#2286](https://github.com/exceedone/exment/pull/2286)）
    - **通知**
        - **Webhook（JSON）**：選んだ列を、決めた URL に JSON で送ります（署名・やりなおし・送れなかったときのベル。サーバーの内側のアドレスには送りません）。「機能の管理」の `webhook_notify` で使います（初めは使わない）。詳細は[こちら](/ja/notify_webhook)（[#2247](https://github.com/exceedone/exment/pull/2247)）
        - **LINE WORKS**：LINE WORKS（API 2.0 のボット）のチャンネルか、一人ひとりに通知できます。「機能の管理」の `lineworks_notify` で使います（初めは使わない）。詳細は[こちら](/ja/notify_lineworks)（[#2267](https://github.com/exceedone/exment/pull/2267)）
        - **メールの OAuth 2.0**：Microsoft 365・Google のメールを、OAuth 2.0 で送れます（Microsoft 365 の SMTP の基本認証の終わりに向けて）。「機能の管理」の `mail_oauth` で使います（初めは使わない）。詳細は[こちら](/ja/mailsend_setting)（[#2248](https://github.com/exceedone/exment/pull/2248)）
        - キューのメールは、失敗すると 3 回までやりなおします。2 段階認証とパスワードの再設定のメールは、すぐ送ります。送れなかったメールは記録して、管理者と送った人に知らせます（[#2212](https://github.com/exceedone/exment/pull/2212)）
    - **データ同期**：外のサービスのデータを、テーブルに取り込みます（7.3 は取り込みだけ）。「データ同期」の画面で、接続・対応づけ・ためしの実行・実行の記録を扱います。つなぐ先（コネクタ）はプラグインが足します。「機能の管理」の `data_sync` で使います（初めは使わない）（[#2280](https://github.com/exceedone/exment/pull/2280)・[#2283](https://github.com/exceedone/exment/pull/2283)）
    - **ゴミ箱**：すべてのテーブルの削除したデータを 1 つの画面で見て、もどすか、完全に消せます。「機能の管理」の `trash` で使います（初めは使わない）。テーブルごとに「削除したデータを残す日数」を決めると、古いものをアーカイブしてから消します（初めは消さない）。詳細は[こちら](/ja/trash)（[#2222](https://github.com/exceedone/exment/pull/2222)・[#2226](https://github.com/exceedone/exment/pull/2226)・[#2230](https://github.com/exceedone/exment/pull/2230)）
    - **言語ごとの名前**：テーブル・列・ビュー・メニュー・フォーム・フォームのブロック・ダッシュボード・ボックスに、言語ごとの名前をつけられます。ユーザーには、その人の言語の名前で出します。詳細は[こちら](/ja/name_locales)（[#2137](https://github.com/exceedone/exment/pull/2137)・[#2172](https://github.com/exceedone/exment/pull/2172)）
    - **データの一覧・フォーム**
        - 一覧のその場の編集を、システム全体かビューごとに止められます。Yes/No の列も、その場とまとめて編集できます（[#2199](https://github.com/exceedone/exment/pull/2199)）
        - データのフォームで、子のテーブルの行をコピーできます。フォームの 1:n のブロックで「並び順の列」を選ぶと、上下に動かせます（[#2207](https://github.com/exceedone/exment/pull/2207)、[#1595](https://github.com/exceedone/exment/issues/1595)）
        - 詳細画面の「関連データ検索」に出すテーブルと、その順番を選べます（[#2208](https://github.com/exceedone/exment/pull/2208)、[#1570](https://github.com/exceedone/exment/issues/1570)）
        - カンバン：列ごとに読むボードで、絞りこみと検索をサーバーで行い、まだ読んでいないカードも見つけます（[#2203](https://github.com/exceedone/exment/pull/2203)、[#2185](https://github.com/exceedone/exment/issues/2185)）。「自分のものだけ」に作成ユーザーを使えます（[#2194](https://github.com/exceedone/exment/pull/2194)、[#2188](https://github.com/exceedone/exment/issues/2188)）
        - 表示プリセットの色の入力に、色を選ぶ部品をつけました（[#2195](https://github.com/exceedone/exment/pull/2195)、[#2158](https://github.com/exceedone/exment/issues/2158)）。複数の値の列を、区切りの文字なしのバッジで出します（カンバンも）（[#2198](https://github.com/exceedone/exment/pull/2198)、[#2159](https://github.com/exceedone/exment/issues/2159)）
        - 安否確認を受ける人を、組織・ユーザーのビュー・除く人で決められます（[#2204](https://github.com/exceedone/exment/pull/2204)、[#2180](https://github.com/exceedone/exment/issues/2180)）
        - 安否確認と全文検索の設定を、それぞれの画面にしました（前のリンクからも移ります）（[#2200](https://github.com/exceedone/exment/pull/2200)、[#2157](https://github.com/exceedone/exment/issues/2157)）
    - **Studio・デザイン**：1 件だけのテーブルの印、カンバン・グラフの項目の検索用の索引、値と表示名を選ぶ部品（[#2284](https://github.com/exceedone/exment/pull/2284)）。Studio の画面の題名、ファイル共有のメンバーの選び方とリンクのコピー（[#2281](https://github.com/exceedone/exment/pull/2281)・[#2282](https://github.com/exceedone/exment/pull/2282)）。モダンのデザインで、ダッシュボードの一覧の操作を左に出します（[#2285](https://github.com/exceedone/exment/pull/2285)）
    - スマホでも通知のベルを出します（[#2292](https://github.com/exceedone/exment/pull/2292)）
    - Exment を使うアプリケーションが、決まった時間の処理と、もどさない設定を足せます（`CoreExtensions::addSchedule`・`addRestoreRule`）（[#2104](https://github.com/exceedone/exment/pull/2104)・[#2107](https://github.com/exceedone/exment/pull/2107)）
    - **Web フォームをかんたんに作る**
        - データの一覧とテーブルの設定のメニューに「Web フォームを作る」を足しました。1 つの画面の 3 つの手順（入れてもらう項目・知らせる人と送ったあとの文・公開する）で、公開フォームを作って公開します（[#2305](https://github.com/exceedone/exment/pull/2305)）
        - 公開すると、フォームの URL と、Web サイトに貼るコード（1 行の script。高さはフォームに合わせて変わる）を、コピーのボタンと貼ったときの見え方つきで出します。貼ったフォームには、ヘッダーとフッターを出しません（[#2300](https://github.com/exceedone/exment/pull/2300)・[#2305](https://github.com/exceedone/exment/pull/2305)）
        - プラグインなどが、コードから公開フォームを作れます（`PublicFormService`。決まった値・1 時間に送れる数・項目ごとの必須）（[#2300](https://github.com/exceedone/exment/pull/2300)）
    - **バックアップ・リストアの進み具合と履歴**
        - バックアップとリストアの、段階ごとの進み具合（％・残りのおおよその時間）、実行の履歴、くわしいログ（ダウンロードもできる。パスワードなどは伏せる）を画面で見られます。終わったら、システム管理者にベル（とメール）で知らせます。同時に 1 つしか動きません（[#2301](https://github.com/exceedone/exment/pull/2301)・[#2302](https://github.com/exceedone/exment/pull/2302)）
        - リストアの前に、今のデータを「beforerestore＋日時」の名前でバックアップします（初めはオン。`exment:restore --backup-first`）。バックアップのファイルが壊れていないか（sha256 と中身）を、データベースを置きかえる前に確かめます。置きかわるもの（テーブルの数・フォルダーごとのファイル・作ったときの版）を先に出します（[#2303](https://github.com/exceedone/exment/pull/2303)）
        - バックアップの数と合わせた大きさ、ディスクの空きを出し、空きが少ないと知らせます。速くしました（大きなテーブルの読み方・すでに圧縮されたファイル・同じファイルを書かない）（[#2303](https://github.com/exceedone/exment/pull/2303)・[#2304](https://github.com/exceedone/exment/pull/2304)・[#2306](https://github.com/exceedone/exment/pull/2306)）
    - **左のメニューを横に出す**：上の「初めから動きが変わること」をご覧ください（[#2310](https://github.com/exceedone/exment/pull/2310)）
    - **ガントチャート**：親データ（1:n の親）でまとめられます。スマホの幅では、週ごとのリストで見られます（[#2298](https://github.com/exceedone/exment/pull/2298)）
    - **営業（CRM・SFA）**：「機能の管理」で「営業」を使うにすると、顧客・顧客の担当者・商談・見積・見積の明細・契約と、新しいテーブル「活動」（訪問・電話・メール・次の一手）、商談を段階ごとに並べるカンバン（見込みの金額の合計つき）、営業のダッシュボードをまとめて入れます（初めは使わない）。途中で止まった入れ方は、もう一度使うにすると続きから終わらせます（[#2341](https://github.com/exceedone/exment/pull/2341)・[#2342](https://github.com/exceedone/exment/pull/2342)・[#2348](https://github.com/exceedone/exment/pull/2348)）
        - 営業の帳票：品目・受注・納品書・請求書・領収書と、受注・納品書・請求書の明細の 8 つのテーブルを足しました。見積から受注・納品書・請求書を作れます。番号（月ごとの連番）・支払期日（顧客の締め日と支払いの条件から）・明細の金額・小計・消費税・合計（税込）は、保存したときにサーバーが計算します。消費税は税率ごとに 1 回だけ端数を処理します（[#2394](https://github.com/exceedone/exment/pull/2394)・[#2422](https://github.com/exceedone/exment/pull/2422)・[#2429](https://github.com/exceedone/exment/pull/2429)）
        - <span class="red bold">見積の「合計」は税込になりました。</span>前の見積は、次に保存したときに計算しなおします。見積の合計の計算式（`${sum:sales_quote_detail.amount}`）は、変えていなければ外します。サイトで変えていたときは残して、ダッシュボードで知らせます（[#2429](https://github.com/exceedone/exment/pull/2429)）
        - <span class="red bold">7.2 で、テンプレートから営業のテーブルを入れたサイト：</span>アップデートだけでは、新しいテーブル（上の帳票の 8 つと「活動」）は入りません。「機能の管理」で「営業」を使うにしたときに、1 回だけ入ります（今のテーブルとデータはそのまま）。
    - **帳票のレイアウト**：見積書・請求書・納品書・領収書などを、Excel や PDF のひな形も外のサービスも使わずに、画面で決めたレイアウトから PDF にします。営業の帳票の 5 つのひな形から始められます。発行元（会社名・住所・登録番号・ロゴ・印影）を 1 つの画面で決め、印影はシステム管理者だけが変えられます。データの画面に「プレビュー」「発行」のボタンを出し、発行した PDF は添付ファイルとして SHA-256 とともに残します。保存の前の値でもプレビューできます。「機能の管理」の `document_layout` で使います（初めは使わない）（[#2395](https://github.com/exceedone/exment/pull/2395)・[#2404](https://github.com/exceedone/exment/pull/2404)・[#2423](https://github.com/exceedone/exment/pull/2423)〜[#2428](https://github.com/exceedone/exment/pull/2428)）
    - **かんたんインストール（レンタルサーバー）**：Xserver・さくらなどに、ファイルを 1 つ上げてブラウザーで開くだけで入れられます。サーバーの確認、exment.net からのダウンロードと sha256 の確認、公開しないフォルダーへの配置、データベースの案内のあと、Exment のインストール画面に渡します。詳細は[こちら](/ja/install_rental_easy)（[#2345](https://github.com/exceedone/exment/pull/2345)）
    - **API キーと MCP の画面**：ユーザー設定のボタンを「API キー・MCP」にしました。キーを作る画面は「AI（MCP）からつなぐ」「ほかのシステムから API でつなぐ」「読むだけ」から選び、できることをやさしい言葉で選べます。作ったキーは、コピーのボタンと、キーの入った Claude Desktop・Claude Code などの設定とともに 1 回だけ出します（[#2324](https://github.com/exceedone/exment/pull/2324)・[#2329](https://github.com/exceedone/exment/pull/2329)）
    - **ファイル共有**：フォルダーとファイルの詳細に「権限」のボタンを足し、権限の欄（ワークスペースの一番上はメンバー）にすぐ移れます（[#2331](https://github.com/exceedone/exment/pull/2331)）
    - **インサイト**：ログから、サイトの使われ方を 1 つの画面にまとめます（使った人の数・よく開くテーブル・ファイル・API と MCP・メール・遅い画面など。期間を選べて、CSV でも取れます）。管理者と「監査」の役割グループが見られます。毎晩 `exment:insights` で数えます。「機能の管理」の `insights` で使います（初めは使わない）（[#2336](https://github.com/exceedone/exment/pull/2336)）
        - 「セキュリティ」の欄：セキュリティチェックの信号、ログインの失敗とロック・はじめての場所からのログイン、管理者とその権限の変更、2 段階認証とパスワード、API キー（期限が長い・どの IP からでも使える・使っていない）と MCP の断った呼び出し、バックアップ（最後の成功・データベースが入っているか）、署名を確かめていないプラグイン、暗号化の鍵の状態。それぞれ直す画面へのリンクつきで、鍵やパスワードは出しません（[#2336](https://github.com/exceedone/exment/pull/2336)）
        - **自分のインサイト**：一人ひとりが、自分の使い方（よく開くテーブル・ログインの時間・自分の API キーとその注意・ログイン中のブラウザーなど）を見られます。プラグインがカードを足せます（`myInsightsCard`）。「機能の管理」の `my_insights` で使います（初めは使わない）（[#2338](https://github.com/exceedone/exment/pull/2338)）
    - **住所・会社・インボイスの入力を助ける**：テキストの列に、次の 3 つを付けられます。それぞれ「機能の管理」で使います（初めは使わない）。設定は「住所・法人番号・インボイス」の画面です（[#2366](https://github.com/exceedone/exment/pull/2366)）
        - **郵便番号から住所**（`postal_lookup`）：7 けたを入れると、選んだ列に都道府県・市区町村・町域を入れます。住所から郵便番号も探せます。日本郵便の郵便番号データをサーバーに取り込んで使い（`php artisan exment:postal-import`、毎月の自動更新もできる）、外には問い合わせません。日本郵便の API も選べます（日本郵便の郵便番号 API への接続は、本物のサービスではまだ試していません）
        - **法人番号で会社を探す**（`corporate_lookup`）：名前の一部か法人番号で国税庁の法人番号公表サイトを探し、選んだ会社の名前・ふりがな・法人番号・住所を列に入れます（国税庁のアプリケーション ID が要ります。このサービスは国税庁の Web-API を使いますが、内容を国税庁が保証するものではありません）
        - **インボイスの登録番号を確かめる**（`invoice_check`）：保存のときに、T＋13 けたの番号が今登録されているか（と、名前が合うか）を確かめ、注意を出すか保存を止めます。確かめられないときは保存を止めません
    - **Chatwork に通知**：通知の送り先に Chatwork のルームを選べます。メンションの相手は、ユーザーの列にある Chatwork のアカウント ID から決めます。API トークンは暗号にして保存します。「機能の管理」の `chatwork_notify` で使います（初めは使わない）（[#2372](https://github.com/exceedone/exment/pull/2372)）
    - **送れなかったメールとキュー**：送れなかったメールの一覧（絞りこみ）から、1 通ずつかまとめて送り直せます。キューの状態と失敗したジョブ（やりなおし・消す）も見られます。「機能の管理」の `mail_queue` で使います（初めは使わない。システム管理者だけ）（[#2375](https://github.com/exceedone/exment/pull/2375)）
    - **データのアーカイブ**：大きくなりやすいシステムのテーブル（変更履歴・通知・メールの送信の記録・操作・API・データの閲覧・MCP・ログイン・ブラウザーの記録など）の古い行を圧縮したファイルにし、置いた場所（サーバーか S3）から読み直して確かめてから、データベースから消します。先に件数と大きさを見積もり、画面から元に戻せます（列がなくなっていれば戻しません）。消したアーカイブはゴミ箱に入り、決めた日数のあとに消えます（消す前に知らせ、「消さない（リーガルホールド）」の印があるものは消しません）。どの操作も記録します。「機能の管理」の `data_archive` で使います（初めは使わない）（[#2354](https://github.com/exceedone/exment/pull/2354)）
        - **ふつうのテーブルのデータ**：テーブルごとに、日付（作成・更新・日付の列）とビューの絞りこみで古いデータをアーカイブできます。添付ファイル・ドキュメント・コメントもいっしょにアーカイブし、いっしょに戻ります。「検索」でアーカイブの中を読み、選んだデータだけを戻せます。子のデータ（1:n）や n:n のリレーションのあるデータ、削除したデータはアーカイブしません（[#2410](https://github.com/exceedone/exment/pull/2410)）
        - **使っていないテーブルを丸ごと**：テーブルの定義・フォーム・ビュー（一人ひとりのビューも）・データ・添付ファイル・変更履歴・メニューを 1 つのアーカイブにして、テーブルを削除します。戻すとテーブルを作り直します。ほかのテーブルが頼っているとき（リレーション・選ぶ列・ワークフロー・複写など）は断ります。インサイトの「使われていないテーブル」からも開けます（[#2411](https://github.com/exceedone/exment/pull/2411)）
        - インサイトの「大きいテーブル」からアーカイブの設定へ、「遅いページ」からチューニングの索引の提案へ移れます（[#2413](https://github.com/exceedone/exment/pull/2413)）
    - **データベースの手入れ**：チューニングの画面に、テーブルの大きさと空き・統計を取った日・使われていない検索の索引を出し、統計の取り直し（ANALYZE）と圧縮（OPTIMIZE。SQL Server は再構成）を動かせます。圧縮は押したときか決めた時間だけで、前に時間と要る空きを見せ、空きが足りないときや 7 日以内のバックアップがないときは止めます。「機能の管理」の `db_maintenance` で使います（初めは使わない）（[#2415](https://github.com/exceedone/exment/pull/2415)）
1. 機能改善
    - **チューニング・速さ**
        - チューニングの画面に、データの量・変更履歴・削除したデータ・添付ファイル・InnoDB のバッファの項目を足しました（毎晩数えます）。詳細は[こちら](/ja/tuning)（[#2279](https://github.com/exceedone/exment/pull/2279)）
        - キューのワーカー：キャッシュを消しても、ワーカーの再起動の合図を残します。ワーカーが動いているかを 5 分ごとにたしかめ、セキュリティチェックに出します（キューを使うときだけ）。詳細は[こちら](/ja/additional_queue)（[#2291](https://github.com/exceedone/exment/pull/2291)・[#2293](https://github.com/exceedone/exment/pull/2293)）
        - 通知を受ける人が多いときの読み込みをまとめ、保存を速くしました（[#2237](https://github.com/exceedone/exment/pull/2237)）
        - ビューのデータの API（`api/viewdata`）を、セルごとでなく列ごとに読んで速くしました（[#2217](https://github.com/exceedone/exment/pull/2217)）。API の一覧で `total=0` を付けると、件数を数えません（[#2210](https://github.com/exceedone/exment/pull/2210)）
        - MCP の `search_data` に続き（`next_cursor`）と時間の上限（`EXMENT_MCP_SEARCH_SECONDS`、初めは使わない）（[#2211](https://github.com/exceedone/exment/pull/2211)）
        - 変更履歴に索引を足しました（[#2292](https://github.com/exceedone/exment/pull/2292)）
    - チューニングの画面に、検索の索引がない列と、重いビューを出し、索引を足せるようにしました（[#2297](https://github.com/exceedone/exment/pull/2297)）
    - サイトの前のファイアウォール（WAF など）に保存などを止められたときは、そのことを画面で知らせます（Exment の権限のエラーではないこと、URL・IP アドレス・パスなどが原因のことが多いこと）（[#2296](https://github.com/exceedone/exment/pull/2296)）
    - API キーの「最後に使った日時」の書き込みを、まとめて書けます（`EXMENT_API_KEY_TOUCH_SECONDS`。初めは使わない。キャッシュが Redis・Memcached で呼び出しがとても多いとき向け）（[#2209](https://github.com/exceedone/exment/pull/2209)・[#2218](https://github.com/exceedone/exment/pull/2218)）
    - **Web のインストーラー**：インストール（テーブルを作るなど）を何回かに分けて、進み具合を出しながら進めます。nginx などの前で 504 にならず、止まっても同じブラウザーで続きから進みます（[#2320](https://github.com/exceedone/exment/pull/2320)）
    - PHP 8.4 で、引数の書き方の「非推奨」の警告が出ないようにしました（[#2321](https://github.com/exceedone/exment/pull/2321)）
    - **Web のインストーラー**：データベースのパスワードを、画面にもう出しません（入れた値も、失敗したときも）。`.env` に `EXMENT_SETUP_TOKEN_SHA256` を書くと、インストールが終わるまで、1 回だけのトークンを入れた人しか進めません。このトークンは最初の設定の画面（/admin/initialize）でも聞きます。保存したデータベースのパスワードは、ホスト・ポート・データベース・ユーザーが変わらないときだけ使います（[#2371](https://github.com/exceedone/exment/pull/2371)・[#2379](https://github.com/exceedone/exment/pull/2379)）
    - リリース前の版（rc など）を使っているときは、システムの画面で「リリース前の版を使っています（最新の正式版：…）」と出し、古い版への更新をすすめません（[#2370](https://github.com/exceedone/exment/pull/2370)）
    - スマホの幅で、「機能の管理」と通知の一覧を、1 行ずつカードで出します（横にスクロールしません）（[#2370](https://github.com/exceedone/exment/pull/2370)）
    - サイトの前のファイアウォールやプロキシが答えたとき（JSON のかわりにページが返ったときも）、Exment のエラーではなく、そのことを 1 回だけ知らせます（[#2370](https://github.com/exceedone/exment/pull/2370)）
    - 新しい版に上げるのにマニュアルの手順が要るときは、そのことを知らせます。バックアップとリストアの前に、mysql のコマンドがあるかを確かめます（[#2353](https://github.com/exceedone/exment/pull/2353)）
    - **営業**：営業のパックを入れたサイトに、営業のアプリで使う列を足します（[#2365](https://github.com/exceedone/exment/pull/2365)）
    - **システムの画面**：字を読みやすく・フォーカスを見えるように、表の字の折り返し、保存のボタンを同じ場所に、「よろしいですか？」をほかの画面と同じダイアログに、保存のあとに何を保存したかを知らせる、絞りこみを 1 行に、スマホでもマニュアルを開ける・新しい画面の「?」（[#2396](https://github.com/exceedone/exment/pull/2396)・[#2397](https://github.com/exceedone/exment/pull/2397)・[#2401](https://github.com/exceedone/exment/pull/2401)・[#2402](https://github.com/exceedone/exment/pull/2402)・[#2403](https://github.com/exceedone/exment/pull/2403)・[#2405](https://github.com/exceedone/exment/pull/2405)・[#2408](https://github.com/exceedone/exment/pull/2408)）
    - **機能の管理**：まだ保存していない変更に印と数を出し、どこからでも保存できます（[#2406](https://github.com/exceedone/exment/pull/2406)）。役割グループの権限の表で長い名前が重ならず、チェックを押しやすくしました（[#2407](https://github.com/exceedone/exment/pull/2407)）。メニューの木でボタンが名前に重ならず、スマホで押しやすくしました（[#2409](https://github.com/exceedone/exment/pull/2409)）
    - API が使えない設定のとき、API アプリの設定の画面で「権限がありません」でなく、その理由を出します（[#2400](https://github.com/exceedone/exment/pull/2400)）
1. 不具合修正
    - グラフの凡例が「undefined」になる・折れ線の凡例が灰色になるのを直しました（[#2227](https://github.com/exceedone/exment/pull/2227)・[#2261](https://github.com/exceedone/exment/pull/2261)）
    - ログインの記録のロックが、ロックしたアカウントのものになるようにしました（[#2236](https://github.com/exceedone/exment/pull/2236)）
    - 新しいサイトの「設定：データと画面」に、使えない「通知」を作らないようにしました。今のサイトでも、その項目がそのままなら消します（[#2294](https://github.com/exceedone/exment/pull/2294)、[#2289](https://github.com/exceedone/exment/issues/2289)）
    - ファイル共有で、名前が .png・.js などで終わるファイルの画面を開きなおすと、デザインが崩れたのを直しました（前のリンクも使えます）（[#2294](https://github.com/exceedone/exment/pull/2294)、[#2290](https://github.com/exceedone/exment/issues/2290)）
    - チューニングの画面がすすめる nginx の静的ファイルのキャッシュの決まりに `try_files` を足しました。ファイルでないもの（プラグインのファイルなど）は Exment に回します。この決まりを入れたサイトは、書きなおしてください（[#2295](https://github.com/exceedone/exment/pull/2295)）
    - 保存した人が見られないユーザー・組織を、通知の宛先の列に入れたとき、通知が届かなかったのを直しました（[#2334](https://github.com/exceedone/exment/pull/2334)）
    - カンバンの「列ごとの読み込み件数」の説明を、今の動きに合わせました。管理者の「ユーザーの API キー・MCP」の画面に、正しい題名を出します（[#2347](https://github.com/exceedone/exment/pull/2347)）
    - プラグインを削除しても、ファイルが残ることがあったのを直しました（クラウドのディスクのサイトなど）（[#2370](https://github.com/exceedone/exment/pull/2370)）
    - ユーザーのメニューの名前が、明るい背景に白い文字で読めないことがあったのを直しました。読めないプラグインのファイルは、ログに 1 回だけ出します（[#2370](https://github.com/exceedone/exment/pull/2370)）
    - バックアップ・リストア：空のバックアップは使わず、変える前に `local_infile` を確かめます（[#2356](https://github.com/exceedone/exment/pull/2356)）。PDO の TLS のファイルを mysqldump・mysql にも渡します（[#2361](https://github.com/exceedone/exment/pull/2361)・[#2363](https://github.com/exceedone/exment/pull/2363)）。バックアップはテーブルだけを取り、ビューはリストアのあとに作りなおします（[#2368](https://github.com/exceedone/exment/pull/2368)）。テーブルの定義が途中で切れたバックアップでも、テーブルを残します（[#2374](https://github.com/exceedone/exment/pull/2374)）
    - 「機能の管理」のメンバーの API が、`webapi/user/*`・`webapi/organization/*` まで止めていたのを直しました（[#2377](https://github.com/exceedone/exment/pull/2377)）
    - 使えない同梱のプラグインの警告を、毎回でなく 1 日に 1 回だけログに出し、システム管理者のベルで知らせます。exment.net につながらないときの「お知らせ」の箱も、ログを汚さないようにしました（[#2317](https://github.com/exceedone/exment/pull/2317)）
    - 機能の管理で「保存」が続けて 2 回送られると、パック（営業など）のメニューが 2 つずつできることがあったのを直しました。保存は 1 回ずつ動き、すでに 2 つになったメニューは、アップデートで 1 つにまとめます（[#2419](https://github.com/exceedone/exment/pull/2419)）
    - リストアの途中に、ワークフローのバッジ（件数）が 500 になることがあったのを直しました（[#2412](https://github.com/exceedone/exment/pull/2412)）
    - 新しい版の Exment で取ったバックアップは、リストアしないようにしました（[#2399](https://github.com/exceedone/exment/pull/2399)）
    - 古い通知の設定の画面で、リンクのタグが文字のまま出ていたのを直しました（[#2398](https://github.com/exceedone/exment/pull/2398)）
1. セキュリティの強化
    - セキュリティの強化
    - プラグインのメッセージや、エラーのメッセージに入る名前などを、文字として出すようにしました（[#2332](https://github.com/exceedone/exment/pull/2332)・[#2337](https://github.com/exceedone/exment/pull/2337)）

## v7.2.18 (2026/12/17)
<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは 7.2.18 の zip で差しかえ）のあと、`php artisan exment:update` を実行します。7.2 のままで、7.3 にはなりません。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- 7.2 の保守の版です。データベースの更新はありません。
1. 今までと動きが変わる点
    - `php artisan exment:install`（コマンド）：「まだない」以外の理由でデータベースにつながらないとき（つながらない、パスワードがちがうなど）は、何も変えずに終了コード 1 で止まり、`.env` の `DB_*` を確かめるよう出します。インストールを動かすスクリプトでは、終了コードを見てください（[#3191](https://github.com/exceedone/exment/pull/3191)）
    - インストールのコマンドのメッセージと、セキュリティチェックの「アプリケーションキー」の直し方の文：バックアップを取り、7.3 に上げて、`php artisan exment:app-key`（`rotate`・`migrate`・`forget-previous`）でキーを変える（保存した値は読めるまま）、をすすめます。`key:generate` のあとで暗号化した設定を入れなおすやり方は、最後の手として書いています。7.2 には `exment:app-key` のコマンドはありません（[#3191](https://github.com/exceedone/exment/pull/3191)）
1. 改善
    - `exment:install`（コマンド）：データベースを作るとき（zip から初めて入れる、いつもの手順）にも、アプリケーションキーを新しくします。入れ終わったサイトのキーは変えません。ダウンロードの zip のキーのままのときは、ダッシュボードのセキュリティチェックを見るよう出します（[#3191](https://github.com/exceedone/exment/pull/3191)）
    - 新しいサイトの Web のインストーラー：最初の画面で作ったキーを、最後まで変えません。`.env` に書けないときは、インストーラーのどの画面でも、そのことと `.env` の場所、どうすればよいかを出します（[#3199](https://github.com/exceedone/exment/pull/3199)）
1. そのほか
    - セキュリティチェック：知られているアプリケーションキーの一覧が、exment.net のすべてのダウンロードの zip を含むようにしました（[#3202](https://github.com/exceedone/exment/pull/3202)）

## v7.2.17 (2026/12/16)
<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは 7.2.17 の zip で差しかえ）のあと、`php artisan exment:update` を実行します。7.2 のままで、7.3 にはなりません。版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- 7.2 の保守の版です。データベースの更新はありません。
1. セキュリティ
    - インストール：`php artisan exment:install` は、アプリケーションキーが空か、ほかと同じキーのときに、インストールの画面と同じように新しいキーを作ります。インストール済みのサイトは変えません（[#3035](https://github.com/exceedone/exment/pull/3035)）
1. そのほか
    - CI：更新のテストが、いつも次の版を確かめるようにしました（[#3032](https://github.com/exceedone/exment/pull/3032)）

## v7.2.16 (2026/12/14)
> <span class="red bold">アップデート用のファイル（ExmentUpdateLinux.sh など）を自動で動かしている方へ</span>：2026 年 12 月 14 日より前にダウンロードしたファイルは、データベースの更新の手前で止まることがあります。新しいファイルに置きかえてください（[自動で更新している方へ](/ja/update_auto_force)）。

この版は、取り下げた 7.2.15 に代わる版です。7.2.15 を入れた方も、いつもどおり更新してください。

<span class="red bold">アップデートの手順</span>：バックアップを取り、いつもの `composer update`（zip で入れたサイトは 7.2.16 の zip で差しかえ）のあと、`php artisan exment:update` を実行します。7.2 のままで、7.3 にはなりません。7.2.14 以前から上げるときや、版が上がらないときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- データベースの更新はありません。
1. アップデート
    - 覚えるコマンドは `php artisan exment:update` だけです。composer.json に古いところ（古い SAML の部品、`laravel/pint`、Exment の版の固定、`audit.ignore` の設定）があれば、直して、バックアップを取り、`composer update` を行って、更新を終えます。7.2 のままです。composer が失敗したときは、composer.json と composer.lock を元に戻します。確認の質問はしないので、`--force` は要りません（付けても動きます）（[#3023](https://github.com/exceedone/exment/pull/3023)）
    - 切りかえ：SaaS・Docker・自分で composer を動かすスクリプトでは、`--no-composer` か `EXMENT_UPDATE_RUNS_COMPOSER=false` で composer を動かさないようにできます。画面の更新ボタンは composer を動かしません（[#3023](https://github.com/exceedone/exment/pull/3023)）
    - composer.json に古い SAML の部品が残っていても、`composer update` で新しい版に上がるようにしました。入れかえるまでは SAML ログインを止め、管理者に実行するコマンドをお知らせします。パスワードでのログインは使えます（[#3014](https://github.com/exceedone/exment/pull/3014)）
    - ダッシュボードとセキュリティチェック：composer.json で Exment の版が 1 つに固定されているときにお知らせします。`laravel/pint` と `audit.ignore` の設定は注意として出します（[#3014](https://github.com/exceedone/exment/pull/3014)）。更新の案内は、新しい 7.2 の版があるときだけ出し、SAML のお知らせには要る版（php-saml 4.6・xmlseclibs 4.0.2）を書きます（[#3019](https://github.com/exceedone/exment/pull/3019)）
    - SAML：SAML のライブラリを入れるコマンドの案内で、`laravel/socialite` を 5.30.0 にそろえます（[#3014](https://github.com/exceedone/exment/pull/3014)）
1. 不具合の修正
    - SAML のシングルログアウト：IdP が HTTP-POST で戻ってきたときのエラー（405）を直しました。7.2 では、今までどおり HTTP-Redirect をおすすめします（[#2977](https://github.com/exceedone/exment/pull/2977)）
    - バックアップ：`php artisan exment:backup` は、バックアップのフォルダーにファイルを保存できないときに、わかるメッセージを出して失敗します（[#3015](https://github.com/exceedone/exment/pull/3015)）
    - リストア：サイトの `EXMENT_DB_DUMP_OPTIONS` と `EXMENT_DB_RESTORE_OPTIONS` をそのまま残します（[#2998](https://github.com/exceedone/exment/pull/2998)）

## v7.2.14 (2026/12/13)
> <span class="red bold">アップデート用のファイル（ExmentUpdateLinux.sh など）を自動で動かしている方へ</span>：2026 年 12 月 14 日より前にダウンロードしたファイルは、データベースの更新の手前で止まることがあります。新しいファイルに置きかえてください（[自動で更新している方へ](/ja/update_auto_force)）。

<span class="red bold">アップデートの手順</span>：いまは 7.2.16 に上げてください（7.2 のままです）。7.2.13 以前のサイトは、いつもの `composer update` だけでは、エラーが出ずに前の版のままになることがあります。手順は[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

- 7.2 の保守の版です。SAML のライブラリの更新を含みます。データベースの更新はありません。
1. セキュリティ
    - SAML：上流のセキュリティ情報に合わせて、SAML のライブラリを `onelogin/php-saml` 4.6・`robrichards/xmlseclibs` 4.0.2 にしました。`aacotroneo/laravel-saml2` は使わなくなりました（[#2963](https://github.com/exceedone/exment/pull/2963)）
    - SAML：SAML の応答を処理する前に確かめます。ログインに失敗したときは、利用者には一般的なメッセージを出します（理由はログと、ログイン設定のログインテストで見られます）。応答の大きさの上限は `EXMENT_SAML_RESPONSE_MAX_BYTES`（初期値 512 KB）です（[#2860](https://github.com/exceedone/exment/pull/2860)）
1. 更新のときの注意
    - 手順は[Exment の更新](/ja/update_vs_upgrade)をご覧ください。SAML ログインで、IdP がアサーションを RSA-1.5 で暗号化している場合は、先に IdP の設定を RSA-OAEP に切り替えてください。
    - `laravel/framework` の最低の版は ^12.76.0 になりました（[#2852](https://github.com/exceedone/exment/pull/2852)）
1. 不具合の修正（v7.3.9 と同じ直しです）
    - ごみ箱への削除と元に戻すで、データを保存し直さないので、値はそのままです（これまでは、20 けたの整数が丸められたり、空の値が 0 になったりすることがありました）（[#2836](https://github.com/exceedone/exment/pull/2836)）。ごみ箱に入れるときに、プラグインのイベント「保存前」「保存後」とデータの操作「更新時」は動かなくなりました。「削除後」のイベントと削除の通知は今までどおりです。

## v7.2.13 (2026/12/10)
- 7.2 の保守の版です。`composer update` のあと、`php artisan exment:update` を動かしてください（zip で入れたサイトは差しかえ）。データベースの更新はありません。
- <span class="red bold">【重要】7.2.11・7.2.12 で、フォームで読み取り専用にしたファイル・画像の列があると、データのほかの値が保存されませんでした（画面は進み、ファイルは残ります）。早めに更新してください。</span>
- <span class="red bold">7.2.11・7.2.12 で、読み取り専用の列が空のまま（または前の値のまま）保存されたかたへ</span>：7.2.13 に上げたあと、そのデータを開いてもう一度保存してください。
1. 不具合の修正（v7.3.8 と同じ直しです）
    - フォーム：読み取り専用の計算式の列が、「空欄を0として計算」に従います。サーバーで計算できない式（%・^・関数）は、画面で計算した値を保存します（[#2785](https://github.com/exceedone/exment/pull/2785)）
    - フォーム：読み取り専用のファイル・画像の列があるデータの、ほかの値も保存します（[#2792](https://github.com/exceedone/exment/pull/2792)）
    - フォーム：読み取り専用の日時の列が、個人のタイムゾーンがサイトと違うとき、保存でずれていました（前の 7.2 でも最初の保存でずれていました）（[#2792](https://github.com/exceedone/exment/pull/2792)）
    - フォーム：一覧の「複製」・「…からコピー」・URL の値を使う公開フォームで、読み取り専用の列の値が消えていました（[#2794](https://github.com/exceedone/exment/pull/2794)）
    - ログイン：2 段階認証に成功したとき、パスワードを変更・再設定したときに、失敗の回数を消します。`php artisan exment:login-unlock` を足しました（[#2787](https://github.com/exceedone/exment/pull/2787)）
1. ご注意
    - 7.2.11 から、ログインのロックの時間は `EXMENT_DECAY_MINUTES` の「分」です（初期値 60 分、以前は 1 分）。
    - 7.2.11 から、フォームのスクリプトやスクリプトのプラグインが読み取り専用の列に入れた値は保存されません（計算式とデータ連動は別）。

## v7.2.12 (2026/12/10)
- 7.2 の保守の版です。`composer update` のあと、`php artisan exment:update` を動かしてください（zip で入れたサイトは差しかえ）。データベースの更新はありません。
- <span class="red bold">7.2.11 で、読み取り専用の計算式の列が空のまま（または前の値のまま）保存されたかたへ</span>：7.2.12 に上げたあと、そのデータを開いてもう一度保存すると（または計算式が使う列の値を直すと）、計算の結果が保存されます。
1. 不具合の修正（v7.3.7 と同じ直しです）
    - フォーム：読み取り専用で表示している計算式の列が、計算の結果で保存されていませんでした（7.2.11 からの不具合）。保存のとき、サーバーで、送られた値から計算します（[#2744](https://github.com/exceedone/exment/pull/2744)）
    - フォーム：数値の列の +/- ボタンを押したとき、その列を使う計算式の列を計算し直します。子テーブルの行でも同じです（[#2757](https://github.com/exceedone/exment/pull/2757)）
    - 列の設定：検索インデックスをオフにした列は、フリーワード検索もオフで保存します。列の一覧でも、インデックスがオンの列だけにフリーワード検索の印を出します（[#2755](https://github.com/exceedone/exment/issues/2755)、[#2767](https://github.com/exceedone/exment/pull/2767)）
    - プラグインとテンプレート：インストールや取り込みの一時フォルダーの名前を操作ごとに違うものにし、同じ秒の 2 つの操作が、おたがいのファイルを消さないようにしました。終わったあとは空のフォルダーも消します（[#2769](https://github.com/exceedone/exment/pull/2769)、[#2773](https://github.com/exceedone/exment/pull/2773)）

## v7.2.11 (2026/12/08)
- <span class="red bold">脆弱性の対応の版です。</span>`composer update` のあと、`php artisan exment:update` を動かしてください（zip で入れたサイトは差しかえ）。
1. セキュリティの強化
    - Laravel の脆弱性（CVE-2026-142612、[GHSA-8h64-cpq2-9h2g](https://github.com/advisories/GHSA-8h64-cpq2-9h2g)）の対応：細工した JSON の本文で、サーバーの CPU を長く使わせられるものです。Exment が使う Laravel を 12.74.0 以上にしました。<span class="red bold">`composer update` をして、Laravel を 12.74.0 以上にしてください。</span>（[#2520](https://github.com/exceedone/exment/pull/2520)）
    - SAML でサインインするサイト：サインインの処理を直しました。
    - Webhook の送り先：ホストの確かめを厳しくしました。
    - ログイン：ログインの失敗のあとのロックが、設定したとおりの時間続くようにしました。
    - フォーム：読み取り専用の列を、サーバーの側でも変えないようにしました。
2. 不具合の修正
    - メンバーの API の機能が、`webapi/user/*` と `webapi/organization/*` を取らないようにしました。
    - ログアウトして、もう一度ログインしたあと、ロゴ・小さいロゴ・ファビコンが表示されなくなっていました（[#2686](https://github.com/exceedone/exment/pull/2686)、[#2687](https://github.com/exceedone/exment/pull/2687)）

## v7.2.10 (2026/11/29)
- 更新方法：ふつうのアップデートです（`composer update` と `php artisan exment:update`）。そのあと、バックアップを取り直して、zip の中の `table_definition.sql` が空でないことを確かめてください。詳細は[こちら](/ja/backup?id=check_backup_db)
1. バックアップ・リストア
    - ビューを読めない（`SHOW VIEW` がない）データベースのユーザーでも、バックアップできるようにしました。レンタルサーバーなどに多い形です。ビューはバックアップに入れず、リストアのあとに作りなおします（[#2367](https://github.com/exceedone/exment/pull/2367)）
    - 途中までしか書けていない古いバックアップ（7.2.9 より前に、ビューのところで止まったもの）をリストアしても、入っていないテーブルを消さないようにしました。テーブルは残してデータを入れます。データが合わないときは、データベースを変えずに止まります（[#2373](https://github.com/exceedone/exment/pull/2373)）
    - ビューの定義に `DEFINER` の入った古いバックアップも、`SET_USER_ID` のないユーザーでリストアできます（[#2367](https://github.com/exceedone/exment/pull/2367)）
    - 接続に CA のファイル（`MYSQL_ATTR_SSL_CA`）を使っているとき、mysqldump と mysql にも `--ssl-ca` で渡します（[#2362](https://github.com/exceedone/exment/pull/2362)）
    - 証明書のエラー（TLS の設定が合わないとき）のヒントを、まず CA を指定する形にしました。証明書の確かめをやめるのは、最後の手として書いています（[#2364](https://github.com/exceedone/exment/pull/2364)）

## v7.2.9 (2026/11/29)
- **重要：バックアップを確かめてください。** mysqldump のクライアントとデータベースの組み合わせによっては（たとえば、MariaDB 11.4 以降のクライアントのツールと、自己署名の証明書を使う MySQL 8、または TLS のない MariaDB）、バックアップが「成功」と出ても、データベースが入っていないことがありました（`.sql` のファイルが 0 バイト）。このバックアップでリストアすると、データベースが空になります。バックアップの zip の `table_definition.sql` が 0 バイトなら、そのバックアップでリストアしないでください。7.2.9 にアップデートして、バックアップを取り直し、確かめてください。MySQL 8 で local_infile が OFF の環境では、7.2.8 までのリストアは使わず、7.2.9 に上げてから行ってください。詳細は[こちら](/ja/backup?id=check_backup_db)
- 更新方法：ふつうのアップデートです（`composer update` と `php artisan exment:update`）。そのあと、バックアップを取り直してください。詳細は[こちら](/ja/update)
1. バックアップ・リストア（[#2352](https://github.com/exceedone/exment/pull/2352)）
    - mysqldump が失敗したとき、または空のファイルしかできないとき、バックアップを失敗にして、理由（クライアントの出力。パスワードは伏せます）を出すようにしました。クライアントとサーバーの TLS の設定が合わないときは、ヒントも出します
    - リストアは、データベースを変える前に、すべての `.sql` のファイルと、mysql のクライアントがつながるかを確かめます。だめなときは「リストアはしていません。データベースは変わっていません。」と出して止まります。取りこみが途中で失敗したときは、途中で止まったことを出します
    - 空（0 バイト）のバックアップの zip でリストアしたとき、同じお知らせを出して止まるようにしました。前は「成功」と出て、何も戻していませんでした
    - MySQL 8 で local_infile が OFF のとき（MySQL の初期値）、7.2.8 までのリストアでは、テーブルを入れかえたあとで `LOAD DATA LOCAL INFILE` が失敗し、途中でテーブルが空になることがありました。7.2.9 では、データベースを変える前にこれを確かめて、ヒントを出します（サーバーの my.cnf に `local_infile=1`、または `.env` の `EXMENT_DB_RESTORE_OPTIONS`）
    - 自動のバックアップが失敗したときは、ログに出して、次の回にもう一度取ります
    - `.env` に `EXMENT_DB_DUMP_OPTIONS`（mysqldump に足すオプション）と `EXMENT_DB_RESTORE_OPTIONS`（mysql に足すオプション）を足しました
    - `exment:backup`・`exment:restore`・`exment:total-update` は、失敗したとき終了コード 1 で終わります
    - docker-exment：PHP のイメージの MariaDB のクライアントが、スタックの MySQL・MariaDB につながるようにしました（[docker-exment #25](https://github.com/exceedone/docker-exment/pull/25)）
1. アップデート（[#2352](https://github.com/exceedone/exment/pull/2352)）
    - いちばん新しい版（たとえば 7.3。exment-admin-core 2.x が要ります）が `composer update` だけでは入らないとき、ダッシュボード・システムの画面・`exment:update` でお知らせし、マニュアルの手順へのリンクを出すようにしました
    - 動かなくなっていた、画面からの更新（`system/call_update`）をなくしました
1. 不具合修正
    - カンバン（列ごとに読みこむボード）：絞りこみとキーワードの検索をサーバーで行い、件数・合計と「もっと読む」が、当てはまるデータ全部になるようにしました。ヘルプの文も直しました（[#2344](https://github.com/exceedone/exment/pull/2344)・[#2346](https://github.com/exceedone/exment/pull/2346)、GitHub [#2185](https://github.com/exceedone/exment/issues/2185)）
    - グラフの凡例に「undefined」と出ていたのを、Y 軸の項目の名前が出るように直しました（[#2344](https://github.com/exceedone/exment/pull/2344)）
    - 保存する人から見えないユーザー・組織が入った列にも、通知が届くようにしました（[#2344](https://github.com/exceedone/exment/pull/2344)）
    - プラグインのメッセージで、プラグインの名前を文字のまま出すようにしました（[#2344](https://github.com/exceedone/exment/pull/2344)）
    - PHP 8.4 の非推奨の警告（暗黙の nullable の型）を直しました。OAuth のクライアントのエラーは warning でログに出します（[#2344](https://github.com/exceedone/exment/pull/2344)）
    - ログインユーザーのボタンと画面の名前を「API キー・MCP」にしました（[#2325](https://github.com/exceedone/exment/pull/2325)）。サイトの API キーの画面（/api_keys）に、その画面の見出しを出すようにしました（[#2346](https://github.com/exceedone/exment/pull/2346)）
    - CI：PHP 8.4 での構文の確かめ、composer・phpstan・phpunit の設定が変わったときのテスト（[#2344](https://github.com/exceedone/exment/pull/2344)・[#2351](https://github.com/exceedone/exment/pull/2351)）

## v7.2.8 (2026/11/28)
- 更新方法：ふつうのアップデートです（`composer update` と `php artisan exment:update`）。詳細は[こちら](/ja/update)
1. 不具合修正
    - プラグインが 1 つ読みこめなくても、全部の画面（と artisan）が止まらないようにしました。そのプラグインだけ飛ばして、ログに 1 回出します。保存されたプラグインの種類が古いときは、そのヒントも出します（[#2335](https://github.com/exceedone/exment/pull/2335)）
    - フォームの期限が切れたとき（419）、入力した内容を残してお知らせを出すようにしました。Ajax の通信には 419 を返します。お知らせは利用者の言語で出て、うしろの通信で消えません（[#2330](https://github.com/exceedone/exment/pull/2330)：[#2308](https://github.com/exceedone/exment/pull/2308)・[#2311](https://github.com/exceedone/exment/pull/2311)・[#2328](https://github.com/exceedone/exment/pull/2328)）
    - `exment:restore` でバックアップのファイルがないとき、お知らせを出して終了コード 1 で止まり、メンテナンスにしないようにしました。復元中のバックアップの画面も直しました（[#2330](https://github.com/exceedone/exment/pull/2330)）
    - ファイル共有：名前が .png・.jpg などで終わるファイルの詳細画面が Exment の CSS・JavaScript で開くように、メンバーの選択欄が文字を入れなくても使えるように、http のサイトでも共有リンクをコピーできるように（できないときはダイアログを出します）しました（[#2323](https://github.com/exceedone/exment/pull/2323)、GitHub [#2290](https://github.com/exceedone/exment/issues/2290)・[#2276](https://github.com/exceedone/exment/issues/2276)・[#2277](https://github.com/exceedone/exment/issues/2277)・[#2278](https://github.com/exceedone/exment/issues/2278)）
    - 新しいサイトに、「移動しました」とだけ出る中身のない「通知」のメニューが作られないようにしました。更新のときに、空のものは消します（[#2323](https://github.com/exceedone/exment/pull/2323)、GitHub [#2289](https://github.com/exceedone/exment/issues/2289)）

## v7.2.7 (2026/11/28)
- 更新方法：ふつうのアップデートです（`composer update` と `php artisan exment:update`）。v7.2.6 で、`Controller.php` を `Illuminate\Routing\Controller` を継承するように直していた場合は、そのままでかまいません。詳細は[こちら](/ja/update)
1. 不具合修正
    - v7.2.6 に上げると、`app/Http/Controllers/Controller.php` が Laravel 11/12 の空のクラスのサイト（zip から入れたサイトなど）で、ダッシュボードなど管理の画面が「Call to undefined method …Controller::callAction()」になる不具合を直しました（[#2313](https://github.com/exceedone/exment/pull/2313)、GitHub [#2309](https://github.com/exceedone/exment/issues/2309)）
    - ブラウザーから入れる・更新する（インストーラー・更新の画面・チューニングの「部品を入れ直す」）と、画面の部品（CSS・JavaScript・ログインのロゴなどの画像）が新しくならない不具合を直しました（v7.2.4 から、[#2316](https://github.com/exceedone/exment/pull/2316)）

## v7.2.6 (2026/11/27)
- 更新方法：ふつうのアップデートです。`php artisan exment:update` を実行して、新しい CSS・JS と TinyMCE を公開してください。exment-admin-core は 1.0.6 以上（`^1.0.6`）が要りますが、ふつうのアップデートで入ります。詳細は[こちら](/ja/update)
1. 機能追加
    - **「← 戻る」ボタン**：全部の画面に出します。データの一覧に戻ると、前の状態に戻ります（[#2141](https://github.com/exceedone/exment/pull/2141)）
    - **左のメニューとシステムのテーブルのメニューを、ユーザーの言語で**出します（[#2079](https://github.com/exceedone/exment/pull/2079)・[#2099](https://github.com/exceedone/exment/pull/2099)・[#2110](https://github.com/exceedone/exment/pull/2110)）
    - **Teams の個人のチャットに通知**：Teams のワークフローを通して、通知を一人ひとりの Teams のチャットに送れます。詳細は[こちら](/ja/notify_teams)（[#2126](https://github.com/exceedone/exment/pull/2126)）
    - **通知のベル**：読んだ通知も灰色で残します。ベルから「すべて既読にする」ができます（[#2116](https://github.com/exceedone/exment/pull/2116)）
    - **ガントチャート**：すべての階層を親の下に字下げして出し、たためます（[#2124](https://github.com/exceedone/exment/pull/2124)・[#2175](https://github.com/exceedone/exment/pull/2175)）
    - **API・MCP**
        - API で、組織と役割グループのメンバーを読み書きできます（[#2135](https://github.com/exceedone/exment/pull/2135)）
        - MCP に、メンバーを読むツールを足しました（[#2150](https://github.com/exceedone/exment/pull/2150)）
        - API キーの画面に MCP の案内を出します。詳細は[こちら](/ja/mcp)（[#2129](https://github.com/exceedone/exment/pull/2129)）
        - API の 1 分の上限を、一時的に引き上げられます（[#2108](https://github.com/exceedone/exment/pull/2108)）
    - **データコピーで計算式の列を計算**します（[#2146](https://github.com/exceedone/exment/pull/2146)）
    - **SSO のアバター**：SSO でログインしたとき、IdP からアバターを取ります（[#2145](https://github.com/exceedone/exment/pull/2145)）
    - フォームで、そのフォームに出していない必須の列も確かめられます（[#2122](https://github.com/exceedone/exment/pull/2122)）
    - 2 段階認証のメールに、どこからのログインかを出します
    - 7.3 の機能の一部：テンプレートとパックの通知、テンプレートのパック 3 つ、データメンテナンス、Yes/No の条件（[#2091](https://github.com/exceedone/exment/pull/2091)）
    - 開発者向け：`CoreExtensions::addSchedule` と `addRestoreRule`（[#2103](https://github.com/exceedone/exment/pull/2103)・[#2106](https://github.com/exceedone/exment/pull/2106)）
1. 機能改善
    - **API と MCP を速く**しました（権限の計算・`route:cache`）（[#2147](https://github.com/exceedone/exment/pull/2147)）
    - ダッシュボード：画面に近いボックスから、3 つずつ読みます（[#2114](https://github.com/exceedone/exment/pull/2114)）
1. 不具合修正
    - **GitHub で報告された不具合**（#2151〜#2188）（[#2176](https://github.com/exceedone/exment/pull/2176)・[#2192](https://github.com/exceedone/exment/pull/2192)）
        - 「LINE連携」とフロー デザイナーの「?」で、それぞれのマニュアルを開きます（[#2156](https://github.com/exceedone/exment/issues/2156)）
        - 安否確認と LINE連携が作る列を、システムの列にしました（削除できません）（[#2160](https://github.com/exceedone/exment/issues/2160)）
        - フロー デザイナーの新規作成の説明から「ステップ3」を外しました（[#2161](https://github.com/exceedone/exment/issues/2161)）
        - 「絞り込み中」のチップで、作成ユーザー・更新ユーザー・作業ユーザー・ステータスを名前で出します（[#2162](https://github.com/exceedone/exment/issues/2162)）
        - カンバンの色付きラベルに、複数選択の列のすべての値を出します（[#2164](https://github.com/exceedone/exment/issues/2164)）
        - ガントチャートの ◆（期限）の列を、列名か列表示名で選びます（[#2165](https://github.com/exceedone/exment/issues/2165)）
        - ダッシュボードとチャートの絞り込みで、ファイル・画像の列を選べないようにしました（[#2166](https://github.com/exceedone/exment/issues/2166)）
        - セルを少しゆっくりダブルクリックしたとき、インライン編集を開かないようにしました（[#2167](https://github.com/exceedone/exment/issues/2167)）
        - データ一覧の「グループ化」と「このページ内で絞り込み」で、画像の列を使えないようにしました（[#2168](https://github.com/exceedone/exment/issues/2168)）
        - テーブルの「画面からの変更不可」で編集を止めても、データ詳細画面の「データ更新設定」のボタンを出し、押せば動くようにしました（[#2171](https://github.com/exceedone/exment/issues/2171)）
        - そのほかのご報告（[#2178](https://github.com/exceedone/exment/issues/2178)・[#2179](https://github.com/exceedone/exment/issues/2179)・[#2181](https://github.com/exceedone/exment/issues/2181)・[#2182](https://github.com/exceedone/exment/issues/2182)・[#2184](https://github.com/exceedone/exment/issues/2184)・[#2186](https://github.com/exceedone/exment/issues/2186)・[#2187](https://github.com/exceedone/exment/issues/2187)）
    - **カンバン・プリセット・プレビュー・アバター・セルの枠**（[#2169](https://github.com/exceedone/exment/pull/2169)）
        - カンバンの「この条件でビューを保存」で、ユーザービューが使えないテーブルではシステムビューを作ります（[#2151](https://github.com/exceedone/exment/issues/2151)）
        - システムの列（ID・作成ユーザーなど）に付けたセルの書式のプリセットを、一覧でも使います（[#2152](https://github.com/exceedone/exment/issues/2152)）
        - 「プレーン」のプリセットのプレビューを、一覧と同じにしました（[#2153](https://github.com/exceedone/exment/issues/2153)）
        - アバターの色を、値ごとの色の設定どおりにしました（[#2154](https://github.com/exceedone/exment/issues/2154)）
        - 「セル全体を塗る」の枠が、固定した列の上に出ないようにしました（[#2155](https://github.com/exceedone/exment/issues/2155)）
    - ガントチャートの字下げ・MCP の画面・API クライアントの日付・TinyMCE の空の文字（[#2175](https://github.com/exceedone/exment/pull/2175)）
    - データ API のキーワード検索：ページの並びがいつも同じになり、`keyword_search_count` で止まらないようにしました（[#2235](https://github.com/exceedone/exment/pull/2235)・[#2258](https://github.com/exceedone/exment/pull/2258)）。MCP の `search_data` で、言葉で探せるようにしました（[#2225](https://github.com/exceedone/exment/pull/2225)）
    - ピボットで絞るビューの viewdata が 500 になるのを直しました（[#2223](https://github.com/exceedone/exment/pull/2223)）
    - 送れなかったメールを、また保存するようにしました（[#2224](https://github.com/exceedone/exment/pull/2224)）
    - セッションに残した一覧の状態が、あとで終わったリクエストで消えないようにしました（[#2205](https://github.com/exceedone/exment/pull/2205)）
    - `map('intval')` がキーを基数にしていたのを直しました（[#2131](https://github.com/exceedone/exment/pull/2131)）。RevisionableTrait が Event のファサードを使います（[#2096](https://github.com/exceedone/exment/pull/2096)）
    - 無いプラグインのページは、Exment の 404 の画面にしました。テーブルの画面の見出しを、ユーザーの言語で出します（[#2101](https://github.com/exceedone/exment/pull/2101)）。ログインとインストールの画面の `<html>` に `lang` を付けました（[#2097](https://github.com/exceedone/exment/pull/2097)）
1. セキュリティの強化
    - セキュリティチェック：PHP とデータベースがサポートされている版か（[#2118](https://github.com/exceedone/exment/pull/2118)）、ダウンロードの zip に入っていた APP_KEY のままでないか（[#2112](https://github.com/exceedone/exment/pull/2112)）を確かめます
    - メンバーの API：システム管理者のグループに入っている組織は、管理者だけが変えられます（[#2196](https://github.com/exceedone/exment/pull/2196)）
    - フォームのメッセージで、列の名前をエスケープします。Teams への送信で、リダイレクトをたどりません（[#2190](https://github.com/exceedone/exment/pull/2190)）
    - TinyMCE を 5.10.9 から 8.10.2 にしました（[#2133](https://github.com/exceedone/exment/pull/2133)）。exment-admin-core を `^1.0.6` にしました（[#2120](https://github.com/exceedone/exment/pull/2120)）

## v7.2.5 (2026/11/25)
- 更新方法：ふつうのアップデートです。詳細は[こちら](/ja/update)
1. 不具合修正
    - 同じ並び順のメニューが、作った順に並ぶようにしました（ページを開くたびに並びが変わることがありました）
    - プラグインの URL（uri）を変えたときに、小文字で確かめ、まちがった値はわかるメッセージで返すようにしました
    - `exment:checklang` が、Exment 自身の日本語の言葉のファイルを元に確かめるようにしました
1. セキュリティの強化
    - アップデートの処理で、composer の場所を、いつも 1 つの引数として扱うようにしました
    - Webhook とアバターの URL のチェックで、マルチキャストのアドレスもことわるようにしました

## v7.2.4 (2026/11/23)
- <span class="red bold">ユーザーがまだ言語を選んでいないとき、この版から、ブラウザーの言語で表示します。</span>全員をサイトの言語のままにしたいときは、「システム設定」→「詳細設定」の「ユーザーが言語を選んでいないときは、ブラウザーの言語を使う」をオフにしてください。
- 更新方法：`composer update exceedone/exment` のあとに `php artisan exment:update` を実行してください（画面のないところでは `php artisan exment:update --force`）。詳細は[こちら](/ja/update)
1. 機能追加
    - **ユーザーごとの言語とタイムゾーン**：ユーザーが、言語（右上のユーザーのメニュー・ユーザー設定・ログインの画面）と、タイムゾーン（ユーザー設定）を選べます。決まる順は、ユーザーの設定 → ログインの画面で選んだ言語 → ブラウザーの言語 → サイトの言語です。管理者は、選べる言語をしぼれます。メールと通知は、受け取る人の言語とタイムゾーンで送ります。詳細は[こちら](/ja/user_locale)
    - 日時は、ユーザーのタイムゾーンで出し、入力します（一覧・詳細・フォーム・「今日」などの絞り込み・カレンダー・ガントチャート・カンバン・コメント・履歴・通知・操作ログ）。データベースには、サイトのタイムゾーンで残します。日付だけの値は変えません。API は、サイトのタイムゾーンのままです
    - **画面の言語を追加**：ベトナム語・中国語（簡体字）・韓国語・ドイツ語・スペイン語（機械翻訳です。直しを歓迎します）
1. 機能改善
    - ダッシュボード・カンバン・左のメニューを速くしました
    - 追加の機能（プラグインや SaaS など）が、Exment のファイルを変えずに広げられるところを足しました（システム設定・メニュー・テーブルの画面・フォーム・一覧のツール・ヘルプのリンク・権限）
1. 不具合修正
    - バックアップからの復元（マイグレーション・読むだけのフォルダー・.env のキー・終わりのコード）
    - クラウドのディスクに置いたプラグイン。プラグインのアップロードを止める `EXMENT_PLUGIN_UPLOAD_ENABLED` を追加
    - MySQL の TLS（CA）、URL の前の部分が空のときのルートのキャッシュ、そのほかの小さな直し
1. セキュリティの強化
    - API・ファイルの表示・ごみ箱からの復元・テンプレートの削除・アバターの URL・コマンドの場所の確かめを足しました

## v7.2.3 (2026/11/23)
- 更新方法：`composer update exceedone/exment` のあとに `php artisan exment:update` を実行してください。詳細は[こちら](/ja/update)
1. 機能改善
    - 組織が多いサイトで、フォームとカンバンを速くしました。組織のツリーを 1 回だけ読みます（組織が 250 のとき、新規・編集のフォームが約 1.0 秒 → 0.6 秒、SQL が約 300 → 50〜60）
    - Exment のキャッシュ（`EXMENT_USE_CACHE`）を、サーバーが何台あっても使えるようにしました。キャッシュを消すときは、Exment のものだけを消します（ログインの試みの回数やキューの合図は残します）
    - 新しいコマンド `php artisan exment:cache-clear`（Exment の外からデータベースを変えたときだけ要ります）
- キャッシュを使っていない（初期値の）サイトは、キャッシュの変更による違いはありません。systems のテーブルに `cache_generation` の行が増えます

## v7.2.2 (2026/11/23)
- <span class="red bold">脆弱性の修正が入っています。アップデートを強くおすすめします。</span>
- 更新方法：`composer update exceedone/exment exceedone/exment-admin-core` のあとに `php artisan exment:update` を実行してください。詳細は[こちら](/ja/update)
1. 脆弱性の修正
    - GHSA-2gm6-xjf3-cqmm：インストールずみのサイトが、データベースにつながらないあいだ、Web のインストーラーを開けました
1. セキュリティの強化
    - ファイル共有：共有リンクの鍵を、ハッシュにして保存します。共有リンクは、作った人のダウンロードの権限を毎回確かめます。新しい共有リンクは、初めは 30 日で切れます（最長 90 日）
    - ファイル共有：法的な保全と保存の期間は、システム管理者だけが付けたり外したりできます
    - 「チューニング」の設定のキャッシュのボタンと `exment:update` は、設定のキャッシュを、ほかの人が読めない権限（0640）で作ります
    - セキュリティチェックの項目を足しました（PHP の display_errors、ほかの人が読めるログ・セッション・キャッシュ）
1. 機能改善
    - カンバンを速くしました。一覧のセルごとの処理を減らしました
    - アップデートのたびに JS と CSS の URL が変わるので、Ctrl+F5 が要らなくなりました
    - `exment:update --force`（スクリプトや cron 向け）。設定のキャッシュがあったサイトでは、アップデートのあとに作りなおします
    - インストーラー：本番の設定や、空の APP_KEY でも動きます。終わりに APP_ENV=production と .env の 0640 にします
    - 「機能の管理」：ダウンロードした公式プラグインを、署名を確かめてから入れられます
    - 新規のフォームで、ほかのデータの値をコピーできます（#1828）
    - `php artisan exment:meili-setup`：Meilisearch を 1 つのコマンドで用意します
- インストールずみかどうかは、.env の `EXMENT_INITIALIZE` か、`storage/app/.exment_installed` のファイルで決めます。アップデートのあと、することはありません
- すぐにアップデートできないときは、Web サーバーでインストーラーを止めてください：nginx `location ~ ^/(admin/)?install(/|$) { return 404; }`、Apache `RedirectMatch 404 ^/(admin/)?install(/|$)`

## v7.2.1 (2026/11/23)
- <span class="red bold">v7.2.1 が 7.2 の最初の公開版です。下の v7.2.0 の内容も含みます（v7.2.0 は公開を取り下げました）。</span>
- <span class="red bold">左のメニューが、仕事の分類ごとの並びになります（「管理者設定」は「設定：データと画面」「設定：ユーザーと権限」「設定：システム」の 3 つに）。更新したサイトでは、Exment が置いたままのメニューだけが動き、ご自身で動かしたメニューはそのままです。</span>詳細は[こちら](/ja/menu?id=v7-2-1-からのメニューの並び)
- 更新方法：`composer update` のあとに `php artisan exment:update` を実行し、ブラウザで Ctrl+F5（スーパーリロード）を押してください。詳細は[こちら](/ja/update)
1. 機能追加
    - 左のメニューを、仕事の分類（親階層）ごとの並びにしました。[機能マップ](https://exment.net/feature-map/)と同じ並びです：ダッシュボード・グループウェア（ファイル共有・メール）・申請・承認・プロジェクト・ITサポート・マスタ・設定：データと画面・設定：ユーザーと権限・設定：システム。詳細は[こちら](/ja/menu?id=v7-2-1-からのメニューの並び)
        - 公式プラグインのメニューは、それぞれの分類の下に入ります（プロジェクト管理 → プロジェクト、IT サポート → ITサポート、Groupware のメール → グループウェア）。
        - 中に表示できるメニューがない分類は表示しません（機能の管理でオフにした機能のメニューは出ません）。
        - 並べ替えたサイトなどで並びが変わらなかったときは、「メニュー」の画面の［標準の並びに整える］で整えられます（元に戻せます）。詳細は[こちら](/ja/menu?id=標準の並びに整える)
    - メニューの親階層に「見せる役割グループ」を付けられます。選んだ役割グループの人（とシステム管理者）にだけ、分類ごと表示します。詳細は[こちら](/ja/menu?id=見せる役割グループ)
    - 同梱テンプレート「申請パック」：稟議・経費精算・出張申請・支払い申請・休暇申請と、申請 → 承認・差し戻しのワークフロー、申請者・承認者の役割グループ、「申請・承認」のメニュー。承認する人は申請のときに選びます。詳細は[こちら](/ja/template?id=同梱テンプレート「申請パック」)
    - ユーザーごとの **API キー**：ユーザーが自分で API キーを作り、OAuth のトークンの代わりに `Authorization: Bearer exk_...` で使えます。キーはそのユーザーの権限を超えません。読むだけなどの範囲・テーブル・許可する IP・期限（初めは 90 日、最長 1 年）を決められ、キーは作ったときに 1 回だけ表示されます。「機能の管理」の「API キー」で使う役割グループを選びます（初めは使わない）。システム管理者は、すべてのキーを見て止められます（[#1888](https://github.com/exceedone/exment/pull/1888)・[#1889](https://github.com/exceedone/exment/pull/1889)）
    - **MCP サーバー**：Claude などの AI から、ユーザーの権限のまま Exment のデータを読めます（`POST {admin}/api/mcp`。テーブルの一覧・データの検索と取得・添付ファイルの一覧・ワークフローの状態。読むだけ）。API と同じく IP の制限と、OAuth のトークンか API キーでのログインが効きます。「機能の管理」の「MCP」で使う役割グループを選びます（初めは使わない）（[#1892](https://github.com/exceedone/exment/pull/1892)）
    - **セキュリティチェック**：「設定：システム」→「セキュリティチェック」で、ファイルの権限・デバッグモード・APP_KEY・https・安全のためのヘッダー・外から見えてはいけないもの・管理者のパスワード・2 段階の認証などを確かめ、直し方を出します。インストールの「システム要件の確認」にも出ます。詳細は[こちら](/ja/security_check)（[#1959](https://github.com/exceedone/exment/pull/1959)・[#1964](https://github.com/exceedone/exment/pull/1964)・[#1968](https://github.com/exceedone/exment/pull/1968)・[#1974](https://github.com/exceedone/exment/pull/1974)）
    - **おすすめの設定**：Exment が安全に変えられる設定（Exment のキャッシュ・Redis・設定のキャッシュ・ファイルの権限など）を、インストールのあとの初期設定の画面と「チューニング」から、チェックを付けて入れられます。詳細は[こちら](/ja/tuning)（[#1956](https://github.com/exceedone/exment/pull/1956)）
    - **新しいインストールでは、URL に「/admin」が付きません**（例 `http://localhost/data/...`。exment-boilerplate の `ADMIN_ROUTE_PREFIX` の既定が空に）。前の版で入れたサイトは「/admin」のままで、更新してもリンクは変わりません。「/admin」をやめたサイト（`ADMIN_ROUTE_PREFIX=`）では、古い `/admin/...` を開くと同じページへ移ります（GET だけ）。詳しくは[URLに含む「admin」の変更・削除](/ja/additional_prefix)（[#1944](https://github.com/exceedone/exment/pull/1944)）
    - **メンテナンスモード**：システム管理者が「設定：システム」→「メンテナンス」で切り替えます。メンテナンス中は、システム管理者・始めた人・許可した IP のほかは、メンテナンスの画面になります。始まりと終わりの予定・API・外向けのページ・スケジュールの扱いを選べ、変えるたびに操作ログに残ります。コマンド `php artisan exment:maintenance` もあります（[#1894](https://github.com/exceedone/exment/pull/1894)・[#1896](https://github.com/exceedone/exment/pull/1896)）
    - ファイル共有：画面の URL を、番号でなくフォルダーの道筋（`/admin/file_server/<ワークスペース>/<フォルダー>/…`）にしました。名前を変えたり動かしたりしても、古いリンクは新しい URL へ移ります。［リンクをコピー］のボタンもあります（[#1906](https://github.com/exceedone/exment/pull/1906)）
    - ファイル共有：新規作成で、テキスト・Markdown・CSV のファイルを作り、ブラウザーで編集できます。Word・Excel・PowerPoint の空のファイルも作れます（[#1933](https://github.com/exceedone/exment/pull/1933)）。Office のファイルの PDF は、LibreOffice のほか、変換のコンテナ（Gotenberg）でも作れます
    - 通知を開くと、通知の画面でなく、対象のデータを開きます（既読になります）。プラグインがそのテーブルを自分の画面で見せるときは、その画面を開きます。メールの `${value_url}` と LINE の「詳細を見る」も同じです（[#1905](https://github.com/exceedone/exment/pull/1905)）
    - 「機能の管理」の機能の行に、その機能を使う前に要る作業のボタンを出せるようになりました（プラグインから。例：Groupware の「ibisOffice を入れる」）（[#1931](https://github.com/exceedone/exment/pull/1931)）
    - ヘッダーの「？」と「機能の管理」から、その機能のマニュアルを開けます（[#1910](https://github.com/exceedone/exment/pull/1910)）
1. 機能改善
    - 画面の上のお知らせ（ベル・ワークフローのタスク）の確認を、ブラウザーのタブで 1 つにまとめ、見ていないタブでは止めました。サーバーの負荷が下がります。ベルの間隔は `.env` の `EXMENT_NOTIFY_NAVBAR_INTERVAL` で決められます（初期値 60 秒、30 秒以上）（[#1921](https://github.com/exceedone/exment/pull/1921)・[#1924](https://github.com/exceedone/exment/pull/1924)）
    - 「チューニング」で調べる項目を足しました：スケジュール（cron）が動いているか・重いタスク、PHP-FPM の設定、ルートのキャッシュ（ないのが正しい）、`.env` などのファイルの権限、OPcache の使われ方、redis の拡張、画面のファイル、データベース（[#1916](https://github.com/exceedone/exment/pull/1916)）
    - 安否確認を「機能の管理」で使う・使わないを選べるようにしました。地震の見張りの間隔を設定で決められます（初めは 5 分）（[#1900](https://github.com/exceedone/exment/pull/1900)・[#1919](https://github.com/exceedone/exment/pull/1919)）
    - システム設定の詳細を項目ごとの箱に分け、移動のボタンを上に残すようにしました
    - データの詳細・編集の「一覧に戻る」を、ページのタイトルの左にしました
    - チューニングの検索インデックスの確認と、カンバンのビューを速くしました（カードのない列は問い合わせない）（[#1966](https://github.com/exceedone/exment/pull/1966)・[#1970](https://github.com/exceedone/exment/pull/1970)）
    - ファイル共有：コピー・新しい版・元に戻したあとも、プレビューの状態を引き継ぎます（[#1972](https://github.com/exceedone/exment/pull/1972)）
1. 不具合修正
    - 新しいテーブルを、一覧より先に新規・詳細の画面で開くと、一覧に ID と日付しか出なくなるのを直しました（テンプレートで入れたテーブルなど）。すでにそうなった一覧は、ビューの設定で列を足してください（[#1918](https://github.com/exceedone/exment/pull/1918)）
    - ファイル共有のセキュリティの修正（重要度：低）（[#1884](https://github.com/exceedone/exment/pull/1884)）
    - 機能の管理とメニューの直し：ルートのキャッシュがあるとき・使わない機能のメニュー など（[#1890](https://github.com/exceedone/exment/pull/1890)）
    - OAuth の許可の画面の［キャンセル］が、「/admin」のないサイト（Exment SaaS など）で動かなかったのを直しました（[#1944](https://github.com/exceedone/exment/pull/1944)）
    - ファイル共有のダウンロードのリンクが、画面の切り替え（pjax）で開いてしまうのを直しました（[#1927](https://github.com/exceedone/exment/pull/1927)）
    - 機能の管理の表で、名前の列の説明を折り返し、ほかの列が見えるようにしました
    - システム管理者だけのお知らせに「システム管理者にだけ出ています」と書くようにしました

## v7.2.0
- <span class="red bold">v7.2.0 は公開を取り下げました。この版の内容は v7.2.1 に含まれます。v7.2.1 をお使いください。</span>
- <span class="red bold">更新すると、「管理者設定」に「機能の管理」と「チューニング」のメニューが増えます。</span>
- <span class="red bold">スタジオは、一度も使っていないサイトでは「使わない」になります。</span>
    - 更新の前に、だれかがスタジオの画面かスマホのアプリ（`/app`）を開いたことがあるサイトでは、「使う」のままで、今までどおり使えます。
    - 一度も開いていないサイトでは「使わない」になります。v7.1.2 で足された「スタジオ」のメニューは出なくなり、URL を開くと「この機能は、このサイトでは使っていません。」と出ます。
    - 使うときは、「管理者設定」→「機能の管理」で「使う」にしてください。だれが使えるか（役割グループ）も選べます。詳細は[こちら](/ja/feature)
    - 新しくインストールしたサイトでは、はじめは「使わない」です。
- プラグインの有効・無効と、役割グループの権限は変わりません。
- 動作要件：PHP 8.2以上、Laravel `^12.68.0`、「exceedone/exment-admin-core」`^1.0.5`（v7.1.2 と同じ）。同梱の公式プラグインのパッケージ「exceedone/exment-plugins-release」`~7.2.0` が足されます（`composer update` で入ります）
- 更新方法：`composer update` のあとに `php artisan exment:update` を実行し、ブラウザで Ctrl+F5（スーパーリロード）を押してください。詳細は[こちら](/ja/update)
1. 機能追加
    - 「管理者設定」→「機能の管理」：新しい機能とプラグインを、使うかどうか・使える役割グループ・メニューに出すかを、1 つの画面で決めます。新しい機能は、はじめは「使わない」です（[#1861](https://github.com/exceedone/exment/pull/1861)）　詳細は[こちら](/ja/feature)
        - 「使わない」にした機能は、メニューから消え、URL を開いても使えません。データは消えないので、「使う」に戻せば元どおりです。
        - `.env` の `EXMENT_FEATURES_LOCKED` で、サーバー側から機能を「使わない」に固定できます。詳細は[こちら](/ja/feature?id=サーバーの設定で固定する)
        - プラグインは `Features::register()` で、プラグインの中の機能をこの画面に出せます。
    - 「管理者設定」→「チューニング」：OPcache・PHP の版・APP_DEBUG・設定のキャッシュ・キャッシュやセッションの置き場所・キュー・大きなテーブルの検索インデックスなどを調べ、直し方を表示します（[#1852](https://github.com/exceedone/exment/pull/1852)）
        - インストールの画面と `php artisan exment:checkrequire` にも出ます（OK か注意だけで、インストールは止めません）。
        - 画面のボタンは、元に戻せる操作だけです（設定のキャッシュを作る・消す、システムパフォーマンスログを OFF にする）。
        - 1 つのサーバーで複数のサイトがコードを共有しているときは、`.env` に `EXMENT_TUNING_SERVER_ACTIONS=false` を書くと、サーバー全体を変えるボタンを出しません。
    - スタジオ：作った入力の画面を、作ったときと同じビルダーで直せます（[#1862](https://github.com/exceedone/exment/pull/1862)）
        - 項目を動かす・外す、表示の条件を付ける・外す、画面の名前を変える、ボタンを足す、新しい項目を足す（テーブルの列もできます）。
        - 画面から外した項目も、テーブルの列とデータは残ります。
        - スタジオの一覧で、画面の名前を押すとビルダーで開きます。今までのフォーム設定の画面は、歯車のアイコンから開けます。
    - スタジオ：ボタンで項目の値を変えられます（例：「完了にする」を押すと、状態が「完了」に）。ボタンは、テーブルの「データ更新設定」として作られます（[#1858](https://github.com/exceedone/exment/pull/1858)）　詳細は[こちら](/ja/operation)
    - 無料の公式プラグインを Exment に同梱しました：プロジェクト管理（ExmentPM）1.7.1・IT サポート（ExmentITSupport）1.0.6・Groupware（ExmentGroupware）0.4.2。「管理者設定」→「機能の管理」の「無料の公式プラグイン（Exment に同梱）」の欄で「使う（インストールする）」を押すと入ります。押すまでは、インストールも読み込みもしません（[#1867](https://github.com/exceedone/exment/pull/1867)・[#1876](https://github.com/exceedone/exment/pull/1876)）　詳細は[こちら](/ja/plugin_official)
        - パッケージ「exceedone/exment-plugins-release」（7.2.1）で届きます。エクシード・ワンの署名を確かめてから入れます。
        - 新しいバージョンは、お知らせだけします。「このバージョンに更新する」で更新し、「前のバージョンに戻す」で戻せます。
        - セキュリティの修正が入ったバージョンがあるときは、システム管理者に、ホーム・ベル・メールで知らせます。
        - Groupware は、入れたときに左のメニューに「メール」を作ります。
        - SaaS など運営者がバージョンを管理するサイトでは、`.env` の `EXMENT_BUNDLED_PLUGINS_UPDATES=false` で、バージョンを切り替えるボタンを出しません。
    - 新しい機能のお知らせ：Exment を更新して新しい機能が増えたときは、システム管理者のホームとベルで知らせます（はじめは「使わない」です）（[#1867](https://github.com/exceedone/exment/pull/1867)）
    - データの添付ファイルを差し替えられます。前のファイルは「前の版」として残り、「版 n」を押すと出る一覧から開けます（1 つの添付ファイルに 10 個まで、`.env` の `EXMENT_DOCUMENT_VERSION_LIMIT` で変更）（[#1866](https://github.com/exceedone/exment/pull/1866)）　詳細は[こちら](/ja/data_details?id=差し替えと前の版-v7-2-0以降)
    - ダッシュボードの集計のキャッシュ：`.env` の `EXMENT_DASHBOARD_CACHE_SECONDS` に秒数を書くと、集計ビューのグラフの結果を、見る人ごとに残します（初期値 `0` = 使わない）。データを保存・削除すると集計しなおします（[#1852](https://github.com/exceedone/exment/pull/1852)）
    - 一覧ビューのグラフが読む行の上限を、`.env` の `EXMENT_CHART_LIST_MAX_ROWS` で決められるようになりました（初期値 `0`：上限なし。今までと同じ）。上限を超えたときは「集計ビューのチャートにしてください」と出ます（[#1852](https://github.com/exceedone/exment/pull/1852)・[#1877](https://github.com/exceedone/exment/pull/1877)）　詳細は[こちら](/ja/tuning?id=一覧ビューのグラフ（exment_chart_list_max_rows）)
1. 機能改善
    - 画面の表示を速くしました（[#1852](https://github.com/exceedone/exment/pull/1852)）
        - テーブルのクラスを、使うときにだけ作るようにしました（62 テーブルのサイトで、1 回の表示で作る数が 62 → 2〜5。当社の検証環境）。
        - ダッシュボードの一覧のボックスで、参照先のデータとファイルをまとめて読むようにしました（20 行のとき、SQL が 119 回 → 28 回）。
        - グラフの軸・グループがユーザー・組織などのとき、名前をまとめて読むようにしました。
    - 通知の一覧で、送らない Webhook（サーバー自身・内部のアドレス）に注意の印を出し、送るときの設定（`.env` の `EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS`）を表示します。ログにも同じことを書きます（[#1855](https://github.com/exceedone/exment/pull/1855)）
    - インストール・リストアで Exment が `.env` を書いたときは、設定のキャッシュを消して、次の表示から読み直します（[#1852](https://github.com/exceedone/exment/pull/1852)）
1. 不具合修正
    - v7.1.2 で変えた Windows の 7-Zip のコマンドで、パスに `%` や `!` があるとバックアップ・リストアが動かないことがある問題を直しました（元のコマンドに戻し、パスワードが英数字だけかを確かめてから使います）（[#1855](https://github.com/exceedone/exment/pull/1855)）

## v7.1.5 (2026/12/13)
- <span class="red bold">セキュリティの直しだけの版です。</span>7.1 系は 2027-03-31 まで、セキュリティの直しだけを出します。7.3 か 8.0 への移行をおすすめします。
- 下の「更新のときの注意」の手順のあと、`composer update` と `php artisan exment:update` を実行してください（zip で入れたサイトは差しかえ）。データベースの更新はありません。
1. セキュリティ
    - SAML：上流のセキュリティ情報に合わせて、SAML のライブラリを `onelogin/php-saml` 4.6・`robrichards/xmlseclibs` 4.0.2 にしました。`aacotroneo/laravel-saml2` は使わなくなりました。古い版が入っているときは、ログイン設定の画面に注意と composer のコマンドを出します（[#2965](https://github.com/exceedone/exment/pull/2965)）
    - SAML：SAML の応答を処理する前に確かめます。ログインに失敗したときは、利用者には一般的なメッセージを出します（理由はログと、ログイン設定のログインテストで見られます）。応答の大きさの上限は `EXMENT_SAML_RESPONSE_MAX_BYTES`（初期値 512 KB）です（[#2965](https://github.com/exceedone/exment/pull/2965)）
1. 更新のときの注意
    - <span class="red bold">SAML を使うサイトと、exment-boilerplate から作ったすべてのサイト（SAML を使っていなくても）は、`composer update` の前に composer.json を変えてください。</span>Exment のフォルダーで `composer remove --no-update aacotroneo/laravel-saml2` と `composer require -W onelogin/php-saml:^4.6 robrichards/xmlseclibs:^4.0.2` を実行します。composer.json が古いライブラリを求めているあいだは、`composer update` でこの版は入りません。`laravel/socialite` 5.31 以降が入っているサイトは、`laravel/socialite:5.30.0` も並べて書いてください（[アップデート](/ja/update?id=ふつうのアップデート)）。
    - IdP がアサーションを RSA-1.5 で暗号化している場合は、更新の前に RSA-OAEP に切り替えてください（onelogin/php-saml 4.6 は、初期設定で RSA-1.5 を受け付けません）。
    - Composer 2.9 以降では、`composer update` の前に `composer config audit.ignore PKSA-2q83-1815-s24b` を 1 回だけ実行してください（PDF のライブラリのセキュリティ情報で止まるためです。Exment はその機能を使っていません）。

## v7.1.4 (2026/12/08)
- <span class="red bold">セキュリティの直しの版です。</span>7.1 系は 2027-03-31 まで、セキュリティの直しだけを出します。
- 更新方法：`composer update` のあとに `php artisan exment:update` を実行してください。
1. セキュリティの強化
    - SAML でログインするサイト：ログインの処理を直しました。
    - Webhook の送り先：ホストの確かめを強くしました。
    - ログイン：ログインに失敗したあとのロックが、設定どおりの時間続くようにしました。
    - フォーム：読み取り専用の列を、サーバーでも守るようにしました。

## v7.1.3 (2026/11/23)
- <span class="red bold">脆弱性の修正を含みます。すぐに更新することを強くおすすめします。</span>7.0 系は v7.0.6、6.2 系は v6.2.19 で、同じ問題を直しています。
- 更新方法：`composer update exceedone/exment` のあとに `php artisan exment:update` を実行してください。
1. 脆弱性の修正
    - インストール済みのサイトで、データベースにつながらないあいだ、Web のインストーラーを開けた（[GHSA-2gm6-xjf3-cqmm](https://github.com/exceedone/exment/security/advisories/GHSA-2gm6-xjf3-cqmm)）
- 注意
    - インストール済みかどうかは、`.env` の `EXMENT_INITIALIZE` か、サイトが自分で書くファイル `storage/app/.exment_installed` で決めます。更新のあとにすることはありません。
    - インストール済みのサイトがデータベースにつながらないあいだは、どの画面も（インストーラーも）503 を返します。
    - わざと Web のインストーラーをもう一度使うときは、`storage/app/.exment_installed` と、`.env` の `EXMENT_INITIALIZE` の行を消してください。

## v7.1.2 (2026/11/21)
- <span class="red bold">脆弱性の修正を含みます。すぐに更新することを強くおすすめします。</span>7.0 系は v7.0.4、6.2 系は v6.2.17 で、同じ問題を直しています。
- 動作要件：管理画面ライブラリ「exceedone/exment-admin-core」`^1.0.5`（`composer update` で入ります）
- 更新方法：`composer update exceedone/exment exceedone/exment-admin-core` のあとに `php artisan exment:update` を実行し、ブラウザで Ctrl+F5（スーパーリロード）を押してください。
1. 脆弱性の修正
    - Web の API で、2 段階認証とパスワードの変更の強制を飛ばせた（[GHSA-8pmx-4cm4-9gww](https://github.com/exceedone/exment/security/advisories/GHSA-8pmx-4cm4-9gww)）
    - 2 段階認証のコードを、回数の制限なく試せた（[GHSA-w2jf-2q2w-mrq2](https://github.com/exceedone/exment/security/advisories/GHSA-w2jf-2q2w-mrq2)）
    - 公開フォームを開いた人が、フォームが選ぶテーブルのデータを読めた（[GHSA-vxx2-94gw-6422](https://github.com/exceedone/exment/security/advisories/GHSA-vxx2-94gw-6422)）
    - 1 つのプラグインを設定できるユーザーが、プラグインをアップロードできた（[GHSA-9qw4-mj73-r2rm](https://github.com/exceedone/exment/security/advisories/GHSA-9qw4-mj73-r2rm)）
    - 権限なしで、ビューなどのテーブルの設定を変えたり消したりできた（[GHSA-qvhx-427q-cjw2](https://github.com/exceedone/exment/security/advisories/GHSA-qvhx-427q-cjw2)）
    - 役割グループのメンバーを設定できるユーザーが、役割グループを取り込んだり消したりできた（[GHSA-v49m-8xmq-m4jc](https://github.com/exceedone/exment/security/advisories/GHSA-v49m-8xmq-m4jc)）
    - ダッシュボードの「通知」のボックスの XSS（[GHSA-24h8-cx9v-4m6g](https://github.com/exceedone/exment/security/advisories/GHSA-24h8-cx9v-4m6g)）
    - exment-admin-core の 2 件（exment-admin-core v1.0.5 で修正）
1. セキュリティの強化
    - データの複製・添付ファイル・コメント・プラグインのボタン・ワークフローのユーザー・ファイルの削除で、権限を確かめるようにしました。
    - メール送信のダイアログは、テンプレートの文言だけを入れ、そのデータのファイルだけを添付します。
    - ヘッダーのユーザー情報と、公開フォームで選んだデータを、エスケープして表示します。
    - oauth/token のパスワードの誤りに回数の制限を付けました。API キーは、そのクライアントのものでなければ使えません。
    - SSO のログインで、メールアドレスが確かめられていないと提供元が答えたときは、ログインさせません。
    - Webhook を、サーバー自身や内部のアドレスには送りません（`.env` の `EXMENT_NOTIFY_WEBHOOK_DENY_PRIVATE=true` で、プライベートのアドレスも止められます）。
    - 管理画面とログイン画面に X-Frame-Options と X-Content-Type-Options を付けました（`EXMENT_X_FRAME_OPTIONS`）。
    - 公開フォームの reCAPTCHA を保存のときにも確かめます。テーブル名・列名を確かめます。
1. 機能改善
    - JavaScript のライブラリを更新しました（jQuery UI・jQuery Validation・Chart.js・CodeMirror・jstree）（[#1848](https://github.com/exceedone/exment/pull/1848)）
    - スタジオのスマホのアプリで、写真・ファイルの添付と、カメラでの QR コード・バーコードの読み取り（[#1849](https://github.com/exceedone/exment/pull/1849)・[#1851](https://github.com/exceedone/exment/pull/1851)）
- 注意
    - この版から、サーバー自身や内部のアドレス（localhost・169.254.x.x など）への Webhook は送りません。
    - ほかのサイトのフレームの中に Exment を出している場合は、`.env` に `EXMENT_X_FRAME_OPTIONS` を設定してください。

## v7.1.1 (2026/11/21)
- 不具合の修正だけの版です。v7.1.0 を日本語で新しくインストールしたサイトは、更新をおすすめします。
1. 不具合修正
    - 日本語で v7.1.0 を新しくインストールすると、「管理者設定」の下のメニューがずれ、「ログイン設定」が左のメニューに出ず(API を ON にすると、押すと API 設定の画面が開く)、「API設定」のメニューがない（[#1833](https://github.com/exceedone/exment/pull/1833)）
        - v7.1.1 に更新すると、この 2 つのメニューが直ります。v7.0.x から更新したサイトと、英語でインストールしたサイトは影響がなく、変わりません。

## v7.1.0 (2026/11/20)
- <span class="red bold">更新すると、画面のデザインが「モダン」に変わります。</span>これまでの見た目に戻すには、「管理者設定」→「システム設定」の「画面のデザイン」で「クラシック」を選んで保存してください。詳細は[こちら](/ja/system_setting?id=画面のデザイン)
- 動作要件：PHP 8.2以上(`^8.2.0`)、Laravel `^12.68.0`、管理画面ライブラリ「exceedone/exment-admin-core」`^1.0.4`
- 更新方法：`composer update` のあとに `php artisan exment:update` を実行し、ブラウザで Ctrl+F5（スーパーリロード）を押してください。詳細は[こちら](/ja/update)
1. 機能追加
    - 画面のデザイン「モダン」(初期値)と「クラシック」の切り替え（[#1773](https://github.com/exceedone/exment/pull/1773)）　詳細は[こちら](/ja/system_setting?id=画面のデザイン)
        - 「モダン」では、サイトスキンの色がアクセント色(ボタン・リンク・選択中のメニューなど)になります（[#1808](https://github.com/exceedone/exment/pull/1808)）
        - `.env` の `EXMENT_UI_DESIGN` で、サーバー側からデザインを固定できます。詳細は[こちら](/ja/config?id=画面のデザイン)
    - 新しい Exment のロゴ（[#1750](https://github.com/exceedone/exment/pull/1750)・[#1751](https://github.com/exceedone/exment/pull/1751)）
    - データ一覧に、Excel 風のキーボード操作モード（[#1776](https://github.com/exceedone/exment/pull/1776)）　詳細は[こちら](/ja/data_grid_tools?id=excel風に編集)
    - データ一覧で、チェックしたデータのワークフローをまとめて実行（[#1793](https://github.com/exceedone/exment/pull/1793)）　詳細は[こちら](/ja/data_grid_tools?id=ワークフローを実行)
    - コメントを Markdown で表示し、本文(エディター列)とコメントに添付した画像を表示（[#1814](https://github.com/exceedone/exment/pull/1814)）　詳細は[こちら](/ja/data_details?id=コメント)
        - 更新する前に書かれたコメントは、これまでどおりの表示のままです。
    - データのコメントの一覧・追加・削除の API（[#1813](https://github.com/exceedone/exment/pull/1813)）　詳細は[APIリファレンス](https://exment.net/reference/ja/webapi.html)
    - データの詳細・編集の画面の見出しの右に「← 一覧に戻る」ボタン（[#1825](https://github.com/exceedone/exment/pull/1825)）　詳細は[こちら](/ja/data_details?id=一覧に戻る)
    - テーブル設定「一覧表示を最適化する」と、フォームのブロック設定「子テーブルデータの読み込みを最適化する」（どちらも初期値はOFF）（[#1801](https://github.com/exceedone/exment/pull/1801)・[#1817](https://github.com/exceedone/exment/pull/1817)）　詳細は[こちら](/ja/table?id=一覧表示を最適化する)・[こちら](/ja/form?id=子テーブルデータの読み込みを最適化する)
    - デモモード(`.env` の `EXMENT_DEMO_MODE`)（[#1777](https://github.com/exceedone/exment/pull/1777)・[#1778](https://github.com/exceedone/exment/pull/1778)）　詳細は[こちら](/ja/config?id=デモモード)
    - データのエクスポートで「全件(コメント付き)」を追加（[#1647](https://github.com/exceedone/exment/issues/1647)）　詳細は[こちら](/ja/data_import_export)
    - ダッシュボードの行ごとに、アイテムの最大の高さを設定（[#1473](https://github.com/exceedone/exment/issues/1473)）　詳細は[こちら](/ja/dashboard)
    - データ更新設定に「ワークフローで編集不可のデータにもボタンを表示する」を追加（[#1623](https://github.com/exceedone/exment/issues/1623)）　詳細は[こちら](/ja/operation)
    - 通知テンプレートで、選択肢(他のテーブルの値一覧から選択)で選んだデータのファイルを添付（[#1717](https://github.com/exceedone/exment/issues/1717)）　詳細は[こちら](/ja/mail)
    - S3 で、アクセスキーを設定しない場合に IAM ロールで接続（[#1553](https://github.com/exceedone/exment/issues/1553)）　詳細は[こちら](/ja/additional_file_saveplace)
    - システム設定(詳細設定)の画面に、設定項目へ移動するナビゲーション（[#1771](https://github.com/exceedone/exment/pull/1771)）
    - カスタム列「画像」のリンクに、クラス「image-link」を追加（[#1548](https://github.com/exceedone/exment/issues/1548)）
1. 機能改善
    - メニューの場所を変更
        - 「LINE連携」を、左のメニューから右上のユーザーメニューへ移動（LINE公式アカウントを設定しているときだけ表示）（[#1822](https://github.com/exceedone/exment/pull/1822)）　詳細は[こちら](/ja/line?id=連携する)
        - 「安否確認管理」を「管理者設定」の中へ移動（[#1805](https://github.com/exceedone/exment/pull/1805)）
        - 「ログイン設定」「APIアプリ設定」を「管理者設定」のメニューに追加（[#1826](https://github.com/exceedone/exment/pull/1826)）
        - 更新時は、メニューがいちばん上にあるときだけ移動します。ご自身で移動したメニューはそのままです。
    - システムパフォーマンスログを、遅い画面・遅いSQLのときだけ、SQLの値を含めずに記録するように変更。メニューは「管理者設定」の中（[#1787](https://github.com/exceedone/exment/pull/1787)・[#1803](https://github.com/exceedone/exment/pull/1803)）　詳細は[こちら](/ja/system_setting?id=システムパフォーマンスログを有効にする)
    - システム設定でサイトスキン・画面のデザインを変えたとき、再読込(F5)しなくても反映（[#1823](https://github.com/exceedone/exment/pull/1823)）
    - 管理画面の下のフッターを削除。左のメニューを畳んだ状態を覚えるように変更
    - 右上のユーザーメニューの下の部分を灰色にし、ボタンを見やすく変更（[#1824](https://github.com/exceedone/exment/pull/1824)）
    - ダッシュボードの「Exmentからのお知らせ」を、exment.net/api/posts.json から読むように変更（[#1783](https://github.com/exceedone/exment/pull/1783)）
    - 定義・組織などのキャッシュの検索を索引で行い、画面の表示を高速化（[#1786](https://github.com/exceedone/exment/pull/1786)・[#1801](https://github.com/exceedone/exment/pull/1801)・[#1346](https://github.com/exceedone/exment/issues/1346)）
        - 組織が多いとき（例：組織 253 件・3 階層、組織管理 ON）、データの一覧・詳細・編集、ユーザーの一覧、組織の一覧、ダッシュボードの表示が約 3〜4 倍速くなりました（一覧 1.45 秒 → 0.46 秒、編集 4.0 秒 → 0.76 秒。当社の検証環境）。
    - アクセスできるユーザー・組織の一覧のキャッシュを改善（[#1801](https://github.com/exceedone/exment/pull/1801)）
1. 不具合修正
    - 公開フォームで、イベント「exment:form_loaded」が動かない（exment-admin-core v1.0.4）（[#1815](https://github.com/exceedone/exment/pull/1815)・[#1816](https://github.com/exceedone/exment/pull/1816)）
    - プラグインがない「プラグインの公開ファイル」のURLを開くと、500エラーになる（404にしました）（[#1809](https://github.com/exceedone/exment/pull/1809)・[#1811](https://github.com/exceedone/exment/pull/1811)）
    - せまい画面で左のメニューを畳むと、上のロゴの部分が空になる（[#1824](https://github.com/exceedone/exment/pull/1824)）
    - 本文に Markdown の画像の書き方があると、保存で500エラーになることがある（[#1789](https://github.com/exceedone/exment/pull/1789)・[#1791](https://github.com/exceedone/exment/pull/1791)）
    - システム設定画面でメールのホストを設定しても、SMTPで送信されない（[#1748](https://github.com/exceedone/exment/issues/1748)）
    - スイッチのチェックボックスを変えても、送信される値が変わらない（[#1716](https://github.com/exceedone/exment/issues/1716)）
    - 同じメールアドレスのユーザーが複数いると、システムアラートが一部のユーザーに届かない（[#1668](https://github.com/exceedone/exment/issues/1668)）
    - データコピー設定のコピー先テーブル名が、テンプレートに出力されない（[#1689](https://github.com/exceedone/exment/issues/1689)）
    - 子テーブルのビューで、入力欄の最小幅が子テーブル以外にも効いてしまう（[#1698](https://github.com/exceedone/exment/issues/1698)）
    - 実行トリガーをカンマ区切りの文字列で持つイベントプラグインが動かない（[#1712](https://github.com/exceedone/exment/issues/1712)）
    - 子テーブルの既存の行の入力チェックが、正しいデータで行われない（[#1720](https://github.com/exceedone/exment/issues/1720)）
    - リレーションの一覧で、子テーブルの絞り込みの列が正しくない（[#1733](https://github.com/exceedone/exment/issues/1733)）
    - ページングの副問い合わせで、文字列の値が正しく扱われない（[#1718](https://github.com/exceedone/exment/issues/1718)）
    - モーダルを閉じても、選択肢の一覧が画面に残る（[#1678](https://github.com/exceedone/exment/issues/1678)）
1. セキュリティ
    - データ API とデータ更新の操作で、データごとの権限を確認（v7.0.1 と同じ修正）（[#1782](https://github.com/exceedone/exment/pull/1782)）

## v7.0.8 (2026/12/13)
- <span class="red bold">セキュリティの直しだけの版です。</span>7.0 系は 2027-03-31 まで、セキュリティの直しだけを出します。7.3 か 8.0 への移行をおすすめします。
- 下の「更新のときの注意」の手順のあと、`composer update` と `php artisan exment:update` を実行してください（zip で入れたサイトは差しかえ）。データベースの更新はありません。
1. セキュリティ
    - SAML：上流のセキュリティ情報に合わせて、SAML のライブラリを `onelogin/php-saml` 4.6・`robrichards/xmlseclibs` 4.0.2 にしました。`aacotroneo/laravel-saml2` は使わなくなりました。古い版が入っているときは、ログイン設定の画面に注意と composer のコマンドを出します（[#2966](https://github.com/exceedone/exment/pull/2966)）
    - SAML：SAML の応答を処理する前に確かめます。ログインに失敗したときは、利用者には一般的なメッセージを出します（理由はログと、ログイン設定のログインテストで見られます）。応答の大きさの上限は `EXMENT_SAML_RESPONSE_MAX_BYTES`（初期値 512 KB）です（[#2966](https://github.com/exceedone/exment/pull/2966)）
1. 更新のときの注意
    - <span class="red bold">SAML を使うサイトと、exment-boilerplate から作ったすべてのサイト（SAML を使っていなくても）は、`composer update` の前に composer.json を変えてください。</span>Exment のフォルダーで `composer remove --no-update aacotroneo/laravel-saml2` と `composer require -W onelogin/php-saml:^4.6 robrichards/xmlseclibs:^4.0.2` を実行します。composer.json が古いライブラリを求めているあいだは、`composer update` でこの版は入りません。`laravel/socialite` 5.31 以降が入っているサイトは、`laravel/socialite:5.30.0` も並べて書いてください（[アップデート](/ja/update?id=ふつうのアップデート)）。
    - IdP がアサーションを RSA-1.5 で暗号化している場合は、更新の前に RSA-OAEP に切り替えてください（onelogin/php-saml 4.6 は、初期設定で RSA-1.5 を受け付けません）。
    - Composer 2.9 以降では、`composer update` の前に `composer config audit.ignore PKSA-2q83-1815-s24b` を 1 回だけ実行してください（PDF のライブラリのセキュリティ情報で止まるためです。Exment はその機能を使っていません）。

## v7.0.7 (2026/12/08)
- <span class="red bold">セキュリティの直しの版です。</span>7.0 系は 2027-03-31 まで、セキュリティの直しだけを出します。
- 更新方法：`composer update` のあとに `php artisan exment:update` を実行してください。
1. セキュリティの強化
    - SAML でログインするサイト：ログインの処理を直しました。
    - Webhook の送り先：ホストの確かめを強くしました。
    - ログイン：ログインに失敗したあとのロックが、設定どおりの時間続くようにしました。
    - フォーム：読み取り専用の列を、サーバーでも守るようにしました。

## v7.0.6 (2026/11/23)
- <span class="red bold">脆弱性の修正を含みます。すぐに更新することを強くおすすめします。</span>v7.1.3 と同じ問題を直しています。
- 更新方法：`composer update exceedone/exment` のあとに `php artisan exment:update` を実行してください。
1. 脆弱性の修正
    - インストール済みのサイトで、データベースにつながらないあいだ、Web のインストーラーを開けた（[GHSA-2gm6-xjf3-cqmm](https://github.com/exceedone/exment/security/advisories/GHSA-2gm6-xjf3-cqmm)）
- 注意
    - インストール済みかどうかは、`.env` の `EXMENT_INITIALIZE` か、サイトが自分で書くファイル `storage/app/.exment_installed` で決めます。更新のあとにすることはありません。
    - わざと Web のインストーラーをもう一度使うときは、`storage/app/.exment_installed` と、`.env` の `EXMENT_INITIALIZE` の行を消してください。

## v7.0.5 (2026/11/22)
- 脆弱性の修正の版 v7.0.4 のあとの、小さな直しの版です。
- 更新方法：`composer update exceedone/exment` のあとに `php artisan exment:update` を実行し、ブラウザで Ctrl+F5（スーパーリロード）を押してください。
1. 機能改善
    - 通知の一覧で、v7.0.4 から送らなくなった Webhook（サーバー自身・リンクローカルのアドレス）に印を出します。印とログに、送るときの設定（`.env` の `EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS`）を出します。
1. 不具合修正
    - Windows：メールの添付ファイルのパスワード付き zip を、v7.0.4 より前と同じ 7-Zip のコマンドで作ります（パスに `%` や `!` があると失敗することがありました）。パスワードが英数字だけかを確かめます。

## v7.0.4 (2026/11/21)
- <span class="red bold">脆弱性の修正を含みます。すぐに更新することを強くおすすめします。</span>v7.1.2 と同じ問題を直しています。
- 動作要件：管理画面ライブラリ「exceedone/exment-admin-core」`^1.0.5`（`composer update` で入ります）
- 更新方法：`composer update exceedone/exment exceedone/exment-admin-core` のあとに `php artisan exment:update` を実行し、ブラウザで Ctrl+F5（スーパーリロード）を押してください。
1. 脆弱性の修正
    - Web の API で、2 段階認証とパスワードの変更の強制を飛ばせた（[GHSA-8pmx-4cm4-9gww](https://github.com/exceedone/exment/security/advisories/GHSA-8pmx-4cm4-9gww)）
    - 2 段階認証のコードを、回数の制限なく試せた（[GHSA-w2jf-2q2w-mrq2](https://github.com/exceedone/exment/security/advisories/GHSA-w2jf-2q2w-mrq2)）
    - 公開フォームを開いた人が、フォームが選ぶテーブルのデータを読めた（[GHSA-vxx2-94gw-6422](https://github.com/exceedone/exment/security/advisories/GHSA-vxx2-94gw-6422)）
    - 1 つのプラグインを設定できるユーザーが、プラグインをアップロードできた（[GHSA-9qw4-mj73-r2rm](https://github.com/exceedone/exment/security/advisories/GHSA-9qw4-mj73-r2rm)）
    - 権限なしで、ビューなどのテーブルの設定を変えたり消したりできた（[GHSA-qvhx-427q-cjw2](https://github.com/exceedone/exment/security/advisories/GHSA-qvhx-427q-cjw2)）
    - 役割グループのメンバーを設定できるユーザーが、役割グループを取り込んだり消したりできた（[GHSA-v49m-8xmq-m4jc](https://github.com/exceedone/exment/security/advisories/GHSA-v49m-8xmq-m4jc)）
    - ダッシュボードの「通知」のボックスの XSS（[GHSA-24h8-cx9v-4m6g](https://github.com/exceedone/exment/security/advisories/GHSA-24h8-cx9v-4m6g)）
    - exment-admin-core の 2 件（exment-admin-core v1.0.5 で修正）
1. セキュリティの強化
    - データの複製・添付ファイル・コメント・プラグインのボタン・ワークフローのユーザー・ファイルの削除で、権限を確かめるようにしました。
    - メール送信のダイアログは、テンプレートの文言だけを入れ、そのデータのファイルだけを添付します。
    - ヘッダーのユーザー情報と、公開フォームで選んだデータを、エスケープして表示します。
    - oauth/token のパスワードの誤りに回数の制限を付けました。API キーは、そのクライアントのものでなければ使えません。
    - SSO のログインで、メールアドレスが確かめられていないと提供元が答えたときは、ログインさせません。
    - Webhook を、サーバー自身や内部のアドレスには送りません（`.env` の `EXMENT_NOTIFY_WEBHOOK_DENY_PRIVATE=true` で、プライベートのアドレスも止められます）。
    - 管理画面とログイン画面に X-Frame-Options と X-Content-Type-Options を付けました（`EXMENT_X_FRAME_OPTIONS`）。
    - 公開フォームの reCAPTCHA を保存のときにも確かめます。テーブル名・列名を確かめます。
- 注意
    - この版から、サーバー自身や内部のアドレス（localhost・169.254.x.x など）への Webhook は送りません。同じサーバーのチャットに送るときは、`.env` の `EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS` にホスト名を書いてください（カンマ区切り）。
    - ほかのサイトのフレームの中に Exment を出している場合は、`.env` に `EXMENT_X_FRAME_OPTIONS` を設定してください（空にするとヘッダーを付けません）。公開フォームは変わりません。

## v7.0.3 (2026/11/19)
- 不具合の修正だけの版です。v7.0.2 以下をお使いの方は、更新をおすすめします。
1. 不具合修正
    - v7.0.1 以降に更新すると、システムパフォーマンスログを使っていなくても、メニューのいちばん上に空の「システムパフォーマンスログ」が出る（[#1802](https://github.com/exceedone/exment/pull/1802)）
        - v7.0.3 に更新すると、ログが OFF・データが 0 件・メニューがいちばん上のままのときは、このメニューを消します（テーブルは残します）。
        - ログを使っている環境では、メニューを「管理者設定」の下へ移します。
        - システム設定でログを ON にすると、テーブルとメニュー（「管理者設定」の下）を作ります。
    - 新しくインストールした環境（かんたんインストール zip など）で、システムパフォーマンスログを ON にしても記録されない（[#1802](https://github.com/exceedone/exment/pull/1802)）

## v7.0.2 (2026/11/18)
- 不具合の修正だけの版です。v7.0.1 以下をお使いの方は、更新をおすすめします。
- 管理画面ライブラリ「exceedone/exment-admin-core」を v1.0.2 に更新しています。
1. 不具合修正
    - フォームで、読み取り専用の選択欄が変更できる（[exment-admin-core#2](https://github.com/exceedone/exment-admin-core/pull/2)）
    - Surface などのタッチ画面で、チェックボックス・ラジオボタンをタップしても選択できない（[#1563](https://github.com/exceedone/exment/issues/1563)）

## v7.0.1 (2026/11/17)
- 脆弱性の修正だけの版です。v7.0.0 をお使いの方は、更新をおすすめします。
1. 脆弱性対応
    - アクセス制限不備: 閲覧できないデータに付いたコメント・ドキュメントを、データ API で取得・更新・削除できる（[GHSA-3gg5-vgv3-924j](https://github.com/exceedone/exment/security/advisories/GHSA-3gg5-vgv3-924j)）
    - 認可不備: 編集できないデータを、データ更新の操作（ボタン・一括）で更新できる（[GHSA-9583-2rq4-5mv4](https://github.com/exceedone/exment/security/advisories/GHSA-9583-2rq4-5mv4)）
    - パスワードを変更しても、「ログイン状態を記憶」でログインできる（[#1734](https://github.com/exceedone/exment/issues/1734)）
    - 依存ライブラリ phpoffice/phpspreadsheet の脆弱性（CVE-2025-22131）に対応し、^1.29.9 に更新（[#1564](https://github.com/exceedone/exment/issues/1564)）

## v7.0.0 (2026/10/27)

- <span class="red bold">v6.X.X以下から、v7.0.0以上へのアップデートは、手動でのアップデートが必要です。[こちら](/ja/update/v7_0_0)の内容を一度ご確認の上、更新を行ってください。</span>

1. 全般
    - 使用フレームワークを、Laravel10からLaravel12に変更
    - PHPの対応バージョンを、PHP8.2以上(`^8.2.0`)に変更
    - 管理画面ライブラリを、「exceedone/laravel-admin」から「exceedone/exment-admin-core」に変更
        - <span class="red bold">名前空間が「Encore\Admin」から「ExmentAdminCore\Admin」に変更となります。</span>プラグイン、「config/admin.php」、「app/Admin」、ならびに独自カスタマイズしたソースコードの修正が必要です。詳細は[こちら](/ja/update/v7_0_0)
        - 「exceedone/exment-admin-core」は、Exmentの依存ライブラリとして自動的にインストールされるため、composer.jsonへの追加は不要です。詳細は[こちら](/ja/update/v7_0_0)
1. 機能追加
    - カンバンビュー　詳細は[こちら](/ja/view_kanban)
    - ガントチャートビュー　詳細は[こちら](/ja/view_gantt)
    - ワークフローのフロー デザイナー　詳細は[こちら](/ja/workflow_design)
    - 表示プリセット(データ一覧・カンバンのセルの表示設定)　詳細は[こちら](/ja/cell_style_preset)
    - データ一覧の操作ツール(列の表示切替、列固定、グループ化、インライン編集、クイックプレビュー、一括操作など)　詳細は[こちら](/ja/data_grid_tools)
1. 機能改善
    - 操作ログに記録する値のマスキング対象を、設定ファイルで変更できるように改善　詳細は[こちら](/ja/logs)
    - 公開フォームのGoogle reCAPTCHA v3で、スコアのしきい値を設定できるように改善　詳細は[こちら](/ja/config?id=google-recaptcha-v3のスコアのしきい値)
    - ワークフロー設定に「Step3.通知設定」を追加し、Step1～4の構成に変更　詳細は[こちら](/ja/workflow_setting?id=step3-通知設定)
1. 仕様変更
    - <span class="red bold">Google reCAPTCHAのライブラリを、「arcanedev/no-captcha」から「google/recaptcha」に変更。公開フォームでreCAPTCHAを使用している場合、「composer require google/recaptcha」の実行が必要です。</span>詳細は[こちら](/ja/update/v7_0_0)
    - Laravel12環境でも、APIの回数制限(throttle)が適用されるように変更
    - パスワードのハッシュ化コストが現在の設定と異なるパスワードを、ログイン時に自動的に再ハッシュ化するように変更　詳細は[こちら](/ja/update/v7_0_0)
    - データ一覧の「再読込」を「自動更新」(オフ・30秒・1分・5分)に変更　詳細は[こちら](/ja/data_grid_tools?id=自動更新)
    - 管理画面ライブラリのアセット(CSS・JavaScriptなど)の配置先を、「public/vendor/laravel-admin」から「public/vendor/open-admin」に変更　詳細は[こちら](/ja/update/v7_0_0)

## v6.2.22 (2026/12/13)
- <span class="red bold">セキュリティの直しだけの版です。</span>6.2 系は 2027-03-31 まで、セキュリティの直しだけを出します。7.3 か 8.0 への移行をおすすめします。
- 下の「更新のときの注意」の手順のあと、`composer update` と `php artisan exment:update` を実行してください（zip で入れたサイトは差しかえ）。データベースの更新はありません。
1. セキュリティ
    - SAML：上流のセキュリティ情報に合わせて、SAML のライブラリを `onelogin/php-saml` 4.6・`robrichards/xmlseclibs` 4.0.2 にしました。`aacotroneo/laravel-saml2` は使わなくなりました。古い版が入っているときは、ログイン設定の画面に注意と composer のコマンドを出します（[#2967](https://github.com/exceedone/exment/pull/2967)）
    - SAML：SAML の応答を処理する前に確かめます。ログインに失敗したときは、利用者には一般的なメッセージを出します（理由はログと、ログイン設定のログインテストで見られます）。応答の大きさの上限は `EXMENT_SAML_RESPONSE_MAX_BYTES`（初期値 512 KB）です（[#2967](https://github.com/exceedone/exment/pull/2967)）
    - SFTP のストレージ：Exment 7 と同じ `league/flysystem-sftp-v3`（phpseclib 3）を使うようにしました。SAML と SFTP の両方を使うサイトも更新できます（[#2967](https://github.com/exceedone/exment/pull/2967)）
1. 更新のときの注意
    - <span class="red bold">SAML を使うサイトと、exment-boilerplate から作ったすべてのサイト（SAML を使っていなくても）は、`composer update` の前に composer.json を変えてください。</span>Exment のフォルダーで `composer remove --no-update aacotroneo/laravel-saml2` と `composer require -W onelogin/php-saml:^4.6 robrichards/xmlseclibs:^4.0.2` を実行します。composer.json が古いライブラリを求めているあいだは、`composer update` でこの版は入りません。`laravel/socialite` 5.31 以降が入っているサイトは、`laravel/socialite:5.30.0` も並べて書いてください（[アップデート](/ja/update?id=ふつうのアップデート)）。
    - IdP がアサーションを RSA-1.5 で暗号化している場合は、更新の前に RSA-OAEP に切り替えてください（onelogin/php-saml 4.6 は、初期設定で RSA-1.5 を受け付けません）。
    - Composer 2.9 以降では、`composer update` の前に `composer config audit.ignore PKSA-2q83-1815-s24b` を 1 回だけ実行してください（PDF のライブラリのセキュリティ情報で止まるためです。Exment はその機能を使っていません）。
    - <span class="red bold">SFTP のストレージを使うサイトは、`composer update` の前に `composer remove --no-update league/flysystem-sftp` と `composer require -W league/flysystem-sftp-v3:~3.0` を実行してください。</span>入れかえないと、この更新のあと SFTP のストレージは動きません。

## v6.2.21 (2026/12/08)
- <span class="red bold">脆弱性の対応の版です。</span>`composer update` のあと、`php artisan exment:update` を動かしてください（zip で入れたサイトは差しかえ）。
1. セキュリティの強化
    - SAML でログインするサイト：ログインの処理を直しました。
    - Webhook の送り先：ホストの確かめを強くしました。
    - ログイン：ログインに失敗したあとのロックが、設定どおりの時間続くようにしました。
    - フォーム：読み取り専用の列を、サーバーでも守るようにしました。
    - Laravel の脆弱性（CVE-2026-142612、[GHSA-8h64-cpq2-9h2g](https://github.com/advisories/GHSA-8h64-cpq2-9h2g)）の対応：細工した JSON の本文で、サーバーの CPU を長く使わせられるものです。v6 が使う Laravel 10 はサポートが終わっていて直りません。そこで Exment が、入力を読むほかの処理より先に、入力のキーの長さ（入れ子の接頭辞を含む）を合計し、20 MB を超える要求を 413（大きすぎる）で断るようにしました（`LimitInputKeyBytes`）。ふつうの画面・API・ファイルのアップロードには関わりません。4 MB の要求で CPU を 2.5 秒使っていたものが、6 ms で断られるようになります（[#2521](https://github.com/exceedone/exment/pull/2521)）
    - あわせて、`composer update` もしてください（Laravel 10 の最新の 10.48 系にします）。<span class="red bold">v6 は 2027-03-31 まで脆弱性の対応だけを続けます。</span>v7 へのアップデートをおすすめします。
1. 不具合の修正
    - バックアップ：ビューを除いて、テーブルだけをバックアップします（作った人がいなくなったビューがあると、バックアップが止まっていました）。読めないビューは知らせて、バックアップを続けます。リストアのあとは、Exment のビューを作り直します。

## v6.2.20 (2026/12/02)
- 6.2 系の保守の版です。6.2 でバックアップを取っているサイトは、更新して、バックアップを取り直すことをおすすめします。
1. 機能改善
    - バックアップ：データベースのダンプが最後まで終わったかを確かめます。`mysqldump` が失敗した・何も書かなかった・途中で止まったときは、バックアップを失敗にして zip を残しません（これまでは成功として保存され、リストアのときに失敗することがありました）。
    - バックアップごとにログ（`storage/logs/backup-<日付>.log`）を書きます（版・時刻・ダンプの終了コードとエラー出力・テーブルと行の数・大きさ・結果。パスワードとデータの値は書きません）。新しい 30 件を残します。
    - バックアップが失敗したときは、画面とコマンドにログの場所を出します。バックアップの画面にログの一覧を出し、システム管理者がダウンロードできます。
1. 不具合修正
    - データベースの名前と接続情報を安全に `mysqldump` に渡すようにしました（空白や引用符を含むパスワードでも動きます）。
- SQL Server のサイトは影響がありません（`mysqldump` を使いません）。

## v6.2.19 (2026/11/23)
- <span class="red bold">脆弱性の修正を含みます。すぐに更新することを強くおすすめします。</span>v7.1.3 と同じ問題を直しています。
- 更新方法：`composer update exceedone/exment` のあとに `php artisan exment:update` を実行してください。
1. 脆弱性の修正
    - インストール済みのサイトで、データベースにつながらないあいだ、Web のインストーラーを開けた（[GHSA-2gm6-xjf3-cqmm](https://github.com/exceedone/exment/security/advisories/GHSA-2gm6-xjf3-cqmm)）
- 注意
    - インストール済みかどうかは、`.env` の `EXMENT_INITIALIZE` か、サイトが自分で書くファイル `storage/app/.exment_installed` で決めます。更新のあとにすることはありません。
    - わざと Web のインストーラーをもう一度使うときは、`storage/app/.exment_installed` と、`.env` の `EXMENT_INITIALIZE` の行を消してください。

## v6.2.18 (2026/11/22)
- 脆弱性の修正の版 v6.2.17 のあとの、小さな直しの版です。
- 更新方法：`composer update exceedone/exment` のあとに `php artisan exment:update` を実行し、ブラウザで Ctrl+F5（スーパーリロード）を押してください。
1. 機能改善
    - 通知の一覧で、v6.2.17 から送らなくなった Webhook（サーバー自身・リンクローカルのアドレス）に印を出します。印とログに、送るときの設定（`.env` の `EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS`）を出します。
1. 不具合修正
    - Windows：メールの添付ファイルのパスワード付き zip を、v6.2.17 より前と同じ 7-Zip のコマンドで作ります（パスに `%` や `!` があると失敗することがありました）。パスワードが英数字だけかを確かめます。

## v6.2.17 (2026/11/21)
- <span class="red bold">脆弱性の修正を含みます。すぐに更新することを強くおすすめします。</span>v7.1.2 と同じ問題を直しています。
- 動作要件：管理画面ライブラリ「exceedone/laravel-admin」`^4.2.3`（`composer update` で入ります）
- 更新方法：`composer update exceedone/exment exceedone/laravel-admin` のあとに `php artisan exment:update` を実行し、ブラウザで Ctrl+F5（スーパーリロード）を押してください。
1. 脆弱性の修正
    - Web の API で、2 段階認証とパスワードの変更の強制を飛ばせた（[GHSA-8pmx-4cm4-9gww](https://github.com/exceedone/exment/security/advisories/GHSA-8pmx-4cm4-9gww)）
    - 2 段階認証のコードを、回数の制限なく試せた（[GHSA-w2jf-2q2w-mrq2](https://github.com/exceedone/exment/security/advisories/GHSA-w2jf-2q2w-mrq2)）
    - 公開フォームを開いた人が、フォームが選ぶテーブルのデータを読めた（[GHSA-vxx2-94gw-6422](https://github.com/exceedone/exment/security/advisories/GHSA-vxx2-94gw-6422)）
    - 1 つのプラグインを設定できるユーザーが、プラグインをアップロードできた（[GHSA-9qw4-mj73-r2rm](https://github.com/exceedone/exment/security/advisories/GHSA-9qw4-mj73-r2rm)）
    - 権限なしで、ビューなどのテーブルの設定を変えたり消したりできた（[GHSA-qvhx-427q-cjw2](https://github.com/exceedone/exment/security/advisories/GHSA-qvhx-427q-cjw2)）
    - 役割グループのメンバーを設定できるユーザーが、役割グループを取り込んだり消したりできた（[GHSA-v49m-8xmq-m4jc](https://github.com/exceedone/exment/security/advisories/GHSA-v49m-8xmq-m4jc)）
    - ダッシュボードの「通知」のボックスの XSS（[GHSA-24h8-cx9v-4m6g](https://github.com/exceedone/exment/security/advisories/GHSA-24h8-cx9v-4m6g)）
    - laravel-admin の 2 件（laravel-admin v4.2.3 で修正）
1. セキュリティの強化
    - データの複製・添付ファイル・コメント・プラグインのボタン・ワークフローのユーザー・ファイルの削除で、権限を確かめるようにしました。
    - メール送信のダイアログは、テンプレートの文言だけを入れ、そのデータのファイルだけを添付します。
    - ヘッダーのユーザー情報と、公開フォームで選んだデータを、エスケープして表示します。
    - oauth/token のパスワードの誤りに回数の制限を付けました。API キーは、そのクライアントのものでなければ使えません。
    - SSO のログインで、メールアドレスが確かめられていないと提供元が答えたときは、ログインさせません。
    - Webhook を、サーバー自身や内部のアドレスには送りません（`.env` の `EXMENT_NOTIFY_WEBHOOK_DENY_PRIVATE=true` で、プライベートのアドレスも止められます）。
    - 管理画面とログイン画面に X-Frame-Options と X-Content-Type-Options を付けました（`EXMENT_X_FRAME_OPTIONS`）。
    - 公開フォームの reCAPTCHA を保存のときにも確かめます。テーブル名・列名を確かめます。
- 注意
    - この版から、サーバー自身や内部のアドレス（localhost・169.254.x.x など）への Webhook は送りません。同じサーバーのチャットに送るときは、`.env` の `EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS` にホスト名を書いてください（カンマ区切り）。
    - ほかのサイトのフレームの中に Exment を出している場合は、`.env` に `EXMENT_X_FRAME_OPTIONS` を設定してください（空にするとヘッダーを付けません）。公開フォームは変わりません。

## v6.2.16 (2026/11/17)
- 脆弱性の修正の版です。v6.2.15 以下をお使いの方は、更新をおすすめします。
1. 脆弱性対応
    - アクセス制限不備: 閲覧できないデータに付いたコメント・ドキュメントを、データ API で取得・更新・削除できる（[GHSA-3gg5-vgv3-924j](https://github.com/exceedone/exment/security/advisories/GHSA-3gg5-vgv3-924j)）
    - 認可不備: 編集できないデータを、データ更新の操作（ボタン・一括）で更新できる（[GHSA-9583-2rq4-5mv4](https://github.com/exceedone/exment/security/advisories/GHSA-9583-2rq4-5mv4)）
    - ログイン・パスワード再設定に失敗したとき、入力したパスワードがセッションに残り、画面に出力される（[#1735](https://github.com/exceedone/exment/issues/1735)）
    - パスワードを変更しても、「ログイン状態を記憶」でログインできる（[#1734](https://github.com/exceedone/exment/issues/1734)）
1. 不具合修正
    - モーダルを閉じても、選択肢の一覧が画面に残る（[#1678](https://github.com/exceedone/exment/issues/1678)）

## v6.2.15 (2026/10/09)
1. 脆弱性対応
    - JVN#05318392（親番号）　クロスサイトスクリプティングの脆弱性
    - JVN#47030116　認証不備の脆弱性
    - JVN#98252843　ディレクトリトラバーサルの脆弱性
    - JVN#58391472　クロスサイトスクリプティングの脆弱性
    - JVN#17048635　ディレクトリトラバーサルの脆弱性
    - JVN#92835104　クロスサイトスクリプティングの脆弱性
    - JVN#32787855　SQLインジェクションの脆弱性
    - JVN#20312919　アクセス制限不備の脆弱性
1. 不具合修正
    - カスタムビュー作成時のデータ表示条件の表示不具合

## v6.2.14 (2026/09/30)
1. 不具合修正
    - 未処理一覧機能(v6.2.13)の不具合対応　詳細は[こちら](https://exment.net/docs/#/ja/workflow_task)

## v6.2.13 (2026/09/11)
1. 機能追加
    - ワークフローの一覧の改善（未アクションのワークフローを表示する）

## v6.2.12 (2026/07/03)
1. 不具合修正
    - v6.2.10 リリース後、ワークフロー不具合の修正


## v6.2.11 (2026/06/19)
1. 不具合修正
    - v6.2.10 リリース後、バージョン表示不具合の修正
    - テーブルコピー時にバーコード関連の設定がコピーされてしまう不具合修正
    - テンプレートをエクスポート⇒別の環境にインポートすると列やフォームの設定が正しく反映されない不具合修正
    - サムネイル付きのテンプレートを読み込むとExceptionになる不具合修正
    - テンプレートは全設定をエクスポート->インポートできるように修正
    - インストール後の初期設定画面でユーザーテンプレートを削除するとダイアログが閉じない不具合修正
    
## v6.2.10 (2026/06/11)
1. 機能追加
    - ログ自動削除　詳細は[こちら](/ja/logs)


## v6.2.9 (2026/04/17)
1. 機能修正
    - MySQL 8.4対応
1. 不具合対応  
    - 「見出し表示方法」に「縦並び」を選択すると 編集画面で子テーブルの入力欄に見出しが表示される不具合修正  
    - フォーム設定のフィールド種類が「表示専用」の場合に、値が「初期値」に置き換わる不具合修正  


## v6.2.8 (2026/01/22)
1. 機能修正
    - 親子テーブルにおいて、親テーブルに閲覧権限のみを持つ場合でも、子テーブルに編集権限があれば編集できるように不具合を修正しました。
    - カスタムデータ取得APIに、親データ取得オプションを追加しました。
1. 不具合修正
    - サマリー表示でグルーピングや日付データでソートした際に順序が正しくならない不具合を修正しました。
    - 通知設定で設定したアクションがメールの場合にエラーが発生する不具合を修正しました。
    - レコード表示画面からデータ一覧画面に戻った際、元のレコード位置に戻らない不具合を修正しました。

## v6.2.7 (2025/10/08)
1. 機能修正
    - Laravel.log にパフォーマンス調査向けのログ出力を追加  詳細は[こちら](/ja/system_setting?id=システムパフォーマンスログを有効にする)
    - 集計ビューにフィルタ機能を追加
1. 不具合修正
    - ワークフローに関する不具合修正
    - 事象発生手順：
        1. WF実行ボタンが表示された詳細画面を表示
        2. 別画面でWFを進める
        3. 未更新の画面ですでに実行済のWFボタン押下  
        ⇒ 特にチェックもなく実行できてしまう


## v6.2.6 (2025/07/24)
1. 機能修正
    - Microsoft Entra のSAMLでSSO認証(Authenticator)できるように修正
    - カスタムテーブルの複製時にビューやフォーム複製できるように修正


## v6.2.5 (2025/06/19)
1. 機能修正
    - フィルタにコメントの検索を追加
    - 複合ユニークキーのキー列にparent_idを追加
    - 子テーブルに閲覧権限を引き継ぐオプションの追加
1. 不具合修正
    - 子テーブルに閲覧権限が引き継がれない不具合の修正
    - フォームの削除ができない不具合の修正


## v6.2.4 (2025/05/21)
1. 機能修正
    - APIの上限数のパラメータをenvファイルから参照できるように修正
    - 操作ログのフィルタに作成日時を追加
    - カレンダーオブジェクト(Fullcalendar)を、スクリプトプラグインでカスタマイズできるよう改修
    - PHPStan Level 6対応
    - ユニットテストからSQL Serverを除外する対応
1. 不具合修正
    - 集計ビューに関する不具合の修正


## v6.2.3 (2025/03/18)
1. 機能修正
    - フィルタ検索時に、「更新ユーザ名」と「作成ユーザ名」の項目を表示し検索できるように修正
1. 不具合修正
    - カスタムフォーム設定の「初期値」設定が機能しない不具合の修正
    - カスタムテーブル削除時にテーブルに紐づく通知が一緒に削除されないケースがある不具合の修正
    - カレンダービューを含むテーブルをテンプレートに出力すると「終了日」がIDのまま出力される不具合の修正
    - カスタムバリューの関数「setValueStrictly」からの呼び出しの時のみ、カスタムテーブルの関数「validatorUnnecessaryColumn」が正しく機能しない不具合の修正


## v6.2.2 (2025/02/27)
1. 機能修正
    - ログイン設定でシングルサインアウト(Single Logout)を指定できるように設定項目を追加
    - SSOログイン後にログアウトする際、シングルサインアウトの指定がある場合、Exmentログイン画面にリダイレクトするように修正
　　　 ※Oktaは対象外です


## v6.2.1 (2025/02/12)
1. 機能修正
    - 役割グループ設定のインポート/エクスポートができるように修正
    - データ更新設定で、空欄や未選択に更新できるように修正
    - カスタムテーブル別の「行クリック時に編集画面遷移」ができるように修正
    - カスタムフォームに子テーブルを表示する場合に表示順を指定できるように修正
1. 不具合修正
    - フリーワード検索時のエラーの不具合修正 (laravel-admin)
    - ページあたり行数を変更すると特定の条件でエラーの不具合修正 (laravel-admin)
    - エクスポートのエラー（テーブル表示名に特定文字の場合）について不具合の修正
    - 複数選択可の画像orファイルのインポートでエラーになる不具合の修正
1. その他
    - JANバーコード対応で、JSバージョンを v0.21.2 → v0.21.3 へアップデート、一部テキスト誤字修正
    - カレンダーのJSバージョンをアップデートおよびアップデートに合わせた修正


## v6.2.0 (2024/12/24)
1. 機能追加
    - JANバーコード機能の追加
    - 請求書PDFメール送信プラグイン(標準プラグイン)  詳細は[こちら](https://github.com/exment-git/plugin-product/tree/main/document/PluginInvoiceDocument)
1. 不具合対応
    - CRUDプラグインでフリーワード検索を追加しても検索の対象にならない不具合の修正
    - 詳細画面での「custom_value_(テーブル名)」クラスの位置について不具合の修正


## v6.1.8 (2024/12/04)
1. 不具合対応
    - ワークフローのステータスを対象とした集計ビューにてSQLエラー発生する不具合の修正
    - ダッシュボードのエディタにアップロードしたファイルが翌日になると表示されない不具合の修正
    - 親テーブルの詳細画面で複数の子テーブルをページングするとエラーが発生する不具合の修正 (laravel-admin)
1. その他
    - API設定で、Composerエラーのときの注意コメントを追加　詳細は[こちら](/ja/system_setting?id=api%e3%82%92%e4%bd%bf%e7%94%a8%e3%81%99%e3%82%8b)


## v6.1.7 (2024/11/12)
1. 不具合対応
    - 対象テーブルを参照している他テーブルの列が検索インデックスでない場合に集計ビューで他テーブルの列を選べないようにするように修正
    - 公開フォームからファイル列にアップロードできない不具合の修正
    - 値が複数ある場合の「存在しない」という不具合の修正
    - ログイン関連フォームのinput要素の属性指定の入力タイプをテキストに修正
    - パスワードリセットを行おうとすると505エラーになる不具合の修正
    - 通知アクション設定で送信先の組織が保存されない不具合の修正
    

## v6.1.6 (2024/10/11)
1. 不具合対応
    - v6.1.5アップデート後、ファイル列にファイルがアップロードできなくなった不具合の修正


## v6.1.5 (2024/10/10)
- <span class="red bold">本件で、脆弱性対応を行っています。必ずアップデートを行っていただきますよう、よろしくお願いします。</span>

- <span class="red bold">v5.0.X以下から、v6.0.0以上へのアップデートは、手動でのアップデートが必要です。[こちら](/ja/update/v6_0_php8)の内容を一度ご確認の上、更新を行ってください。</span>

- v5.0.12 もリリースしています。[こちら](/ja/release_note?id=v5-0-12-2024-10-10)

1. 脆弱性対応
    - クロスサイトスクリプティングの脆弱性対応。詳細は[こちら](/ja/weakness/20241010)
    - 権限のないカスタムテーブルの設定変更できてしまう脆弱性対応。詳細は[こちら](/ja/weakness/20241010_2)


## v6.1.4 (2024/10/02)

1. 機能修正
    - laravel-admin PHPStan Level 5 & 6対応 (laravel-admin)
    - システム詳細設定の「ユーザービューを使用する」がYESの場合でも、特定のテーブルでユーザービューを使用できなくする設定値の追加

1. 不具合修正
    - composerのLDAPモジュールのインストールでエラーが発生する不具合の修正
    - 集計ビューで「集計データの明細を表示する」を選択するとエラーになる不具合の修正


## v6.1.3 (2024/09/12)

1. 不具合修正
    - v5.0.8 からv6.0.4へ移行したテーブルでフォームの編集が出来ない不具合の修正 (laravel-admin)
    - 通知設定編集画面の送信先ユーザーの表示不具合の修正
    - フォームの子テーブルを「テーブル形式にする」にした際の列種類「選択肢」の入力欄の幅が行を増やすたびに増えていく不具合の修正
    - プラグインの実施トリガーの日本語名称が「ワークフロース」になっている不具合の修正


## v6.1.2 (2024/08/20)

1. 機能改修
    - パフォーマンス向上のための修正（Workflow, View関連）詳細は[こちら](/ja/additional_queue)


## v6.1.1 (2024/07/24)

1. 不具合修正
    - LDAPでPHP8.2に対応できていなかった不具合の修正
    - 集計ビューに関する不具合の修正


## v6.1.0 (2024/07/02)

1. 機能追加
    - 二次元バーコード機能の追加　詳細は[こちら](/ja/2d_barcode)

1. 不具合修正
    - SSO設定後に「サイトロゴ」と「SSOログインボタンのアイコン」が表示されない不具合の修正


## v6.0.4 (2024/06/05)

1. 不具合修正
    - アップグレード後、パスワードが変更できなくなった不具合の修正 (laravel-admin)
    - 集計ビューの合計の計算に「削除済みデータ」が含まれている不具合の修正
    - ビューの編集画面に表示順が表示される場合、表示列選択の上下移動ボタンの上に表示列の表示順入力欄が表示されてしまう不具合の修正


## v6.0.3 (2024/05/09)

1. 機能修正
    - ビュー切替時のビューの一覧の表示順の対応
 
1. 不具合修正
    - 画像カラム(複数選択OK)を持つデータに対し、API(put-value)で画像以外のカラムを更新しようとすると500エラーになる不具合の修正 (laravel-admin)
    - API経由での画像削除における動作不良の修正
    - 条件値が設定済のビュー設定等を開いて、条件項目を変更しても条件値がクリアされない不具合の修正
    - テキストエディタ列のデータ連動がきかない不具合の修正


## v6.0.2 (2024/04/10)

1. 全般
    - Maria DB 10.11 対応　詳細は[こちら](/ja/update/v6_0_2)
    - PHP Stan Level.4 対応
1. 機能追加
    - プラグイン(イベント)での削除関連イベント機能を追加
1. 機能修正
    - フリーワード検索時にビューを維持できるように対応
    - ビューなどのデータ表示条件で、逆に条件に含まれる物を表示しないように対応
1. 不具合修正
    - 「すべてのテーブルの管理権限」を持つユーザーがカスタムフォームを登録・編集できない不具合の修正
    - 「ログインユーザーの役割グループ」を判定する際にシステム設定の「組織階層設定(役割グループ)」に準拠しないことがある不具合の修正
    - 1:n関係のn側テーブルに対してExcelインポートで新規データ登録を試みるとサーバ側でエラー発生するがUI側に何も表示されない不具合の修正
    - 集計ビューのグループ列で日付項目を選択し、列タイプ：曜日毎を指定する対象の日付項目にnullのデータがあるとExceptionになる不具合の修正
    - 「ラジオボタン・チェックボックス形式で表示」にすると「フィールド種類 読み取り専用」にならない不具合の修正
    - SQLServerでexment:inittestを流すとエラーになる不具合の修正


## v6.0.1 (2024/03/21)

1. 不具合修正
    - AWS RDSのGTIDのエクスポートをオフにしないとリストアエラーになる不具合の修正


## v6.0.0 (2024/02/15)

- <span class="red bold">v5.0.X以下から、v6.0.0以上へのアップデートは、手動でのアップデートが必要です。[こちら](/ja/update/v6_0_php8)の内容を一度ご確認の上、更新を行ってください。</span>

1. 全般
    - 使用フレームワークを、Laravel9からLaravel10に変更
    - PHPの最低バージョンを、PHP8.0から8.2以上へ変更(推奨：PHP8.2)
    - MySQLの最低バージョンを、MySQL5.7から8.0以上へ変更(推奨：MySQL8.0)


## v5.0.13 (2024/10/11)
1. 不具合対応
    - v5.0.12アップデート後、ファイル列にファイルがアップロードできなくなった不具合の修正


## v5.0.12 (2024/10/10)
- <span class="red bold">本件で、脆弱性対応を行っています。必ずアップデートを行っていただきますよう、よろしくお願いします。</span>

1. 脆弱性対応
    - クロスサイトスクリプティングの脆弱性対応。詳細は[こちら](/ja/weakness/20241010)
    - 権限のないカスタムテーブルの設定変更できてしまう脆弱性対応。詳細は[こちら](/ja/weakness/20241010_2)


## v5.0.11 (2023/12/14)

1. 不具合修正
    - ダッシュボード設定変更画面で保存するとシステムダッシュボードが強制的にユーザーダッシュボードになる不具合の修正
    - 子テーブルを持つ親テーブルで｢エクスポート(現在のページ)｣を実行すると子テーブルのシートが空で出力される不具合の修正

1. 機能修正
    - カスタムテーブルの複写ができるように修正
    - カスタムテーブル別の｢データ保存後の既定リダイレクト先｣について修正   

## v5.0.10 (2023/10/30)

1. 不具合修正
    - カスタム列で複数選択を許可している場合にインポートでエラーとなる不具合の修正
    - 選択肢項目がデータ連動しない不具合の修正

1. 機能修正
    - カスタムフォームの子テーブル表示の不具合について追加修正
    
1. 機能追加
    - データ複製機能の追加
    - データ更新設定に有効フラグを追加
    - 通知テンプレート等で使用できるパラメータ変数に${login_user:ユーザーテーブルのカスタム列}を追加

## v5.0.9 (2023/09/29)

1. 不具合修正
    - LDAP認証でExmentをバージョンアップしたときの不具合の再修正
    - 集計ビューで日付をまとめると明細が表示されない不具合の修正
    - 計算式で未入力の項目を0として扱うように修正した影響による不具合の修正

## v5.0.8 (2023/08/30)

1. 機能修正
    - 計算式で未入力の項目を0として扱うように修正
    - データ一覧表示時の複数行テキスト表示時の省略表示文字数について修正
    - ConditionModalを追加するときのワークフロー404エラーを修正

1. 不具合修正
    - 子テーブルにアップロードしたファイルが正しく表示されない不具合の修正
    - カレンダービューにプラグインのボタンが表示されない不具合の修正
    - LDAP認証でExmentをバージョンアップしたときの不具合の修正

## v5.0.7 (2023/07/14)

1. 機能修正
    - テーブル権限設定の横スクロールバーの修正
    - 計算時の切り捨てについて修正

1. 不具合修正
    - ビューのソートアイコンによるソートが効かない不具合の修正
    - テーブルの列種類 YES/NO指定でチェックボックス形式で表示 YESにしたときNOに変更できない不具合の修正
    - 担当データ編集権限での新規レコード作成の際に自動採番がされない不具合の修正

## v5.0.6 (2023/02/21)

1. 機能追加
    - LDAP認証に、openLDAPを追加。(openLDAP 2.4.44) [こちら](/ja/login_ldap?id=ldap設定)

1. 機能修正
    - モーダルフォームの表示の修正

1. 不具合修正
    - カレンダービューに表示されているアイテムの吹き出し上部が見切れてしまう（月表示のみ）の修正

## v5.0.5 (2023/02/08)

1. 不具合修正
    - ログインユーザー情報の一括インポートが14件までしかできない不具合の修正
    - 入力ダイアログでエラーが発生する場合がある不具合の修正

## v5.0.4 (2022/12/07)

1. 機能修正
    - 組織および役割グループを既定のビューのソート順を反映できるように修正
    - プラグイン編集画面(ソースコード表示)の縦幅を、画面に合わせるように修正

## v5.0.3 (2022/08/17)
- <span class="red bold">本件で、脆弱性対応を行っています。必ずアップデートを行っていただきますよう、よろしくお願いします。</span>詳細は[こちら](/ja/weakness/20220817)

- <span class="red bold">v4.4.X以下から、v5.0.0以上へのアップデートは、手動でのアップデートが必要です。[こちら](/ja/update/v5_0_php8)の内容を一度ご確認の上、更新を行ってください。</span>

1. 脆弱性対応
    - 特定の画面で発生する、クロスサイトスクリプティング・SQLインジェクション対応。詳細は[こちら](/ja/weakness/20220817)

1. 機能修正
    - パスワードリセットコマンドで、ログイン設定を行っていないユーザーでもリセットを実施できるように修正
    - パスワード(バッチ)で、Pluginのexecute関数の戻り値を、コマンドの戻り値とするように修正

1. 不具合修正
    - カレンダービューで、月表示を行う場合に、ツールチップがはみ出る場合がある不具合の修正
    - 多対多のリレーションを行っている場合で、かつ選択肢(他のテーブル)をそのテーブル間で設定している場合に、親データの詳細画面を表示した場合にエラーとなる不具合修正


## v5.0.2 (2022/08/01)

1. その他
    - php-cs-fixerのソース整形実施(※php-cs-fixerのバージョンアップを行ったことによる、ルール変更に伴う大幅な修正実施に伴うもの。バージョンを分けて実施致しました)

## v5.0.1 (2022/08/01)

1. 機能修正
    - プラグイン(ドキュメント)で、汎用パラメータだけでなく、独自処理でExcelに値をセットする処理の追加
    - APIで、データ取得時、パラメータchildren=1を追加することで、リレーションの子データを一括で取得できる処理の追加

1. 不具合修正
    - プラグイン編集画面で、ファイル等が選択・編集できない不具合修正
    - カスタム列種類「日付」で、「実行日時を登録する」を「YES」にしていた場合、データの更新時に、新規作成時の日付がクリアされてしまう不具合の修正
    - その他、細かい修正

## v5.0.0 (2022/07/22)

- <span class="red bold">v4.4.X以下から、v5.0.0以上へのアップデートは、手動でのアップデートが必要です。[こちら](/ja/update/v5_0_php8)の内容を一度ご確認の上、更新を行ってください。</span>

1. 全般
    - 使用フレームワークを、Laravel8からLaravel9に変更
    - PHPの最低バージョンを、PHP7.3から8.0以上へ変更(推奨：PHP8.0)
1. 機能追加
    - プラグイン(スクリプト)で、カレンダーの表示内容を書き換えるスクリプトに対応

1. 不具合修正
    - 通知設定の送信先メールアドレスに複数登録するとメールが送信されない不具合の修正
    - 通知で、データ共有、データ削除時に正常に動作しない場合がある不具合の修正


## v4.4.3 (2022/08/17)
- <span class="red bold">本件で、脆弱性対応を行っています。必ずアップデートを行っていただきますよう、よろしくお願いします。</span>

1. 脆弱性対応
    - 特定の画面で発生する、クロスサイトスクリプティング・SQLインジェクション対応。詳細は[こちら](/ja/weakness/20220817)


## v4.4.2 (2022/06/17)
1. 機能追加
    - プラグイン(CRUDページ)にて、バリデーションの開発方法を明確化
1. 不具合修正
    - カスタム列「ユーザー」「組織」を新規作成時、「インポート時のキー列」「エクスポート時のキー列」が正常に動作しない不具合の修正
    - 複数選択を許可したファイル列がある場合、編集時にファイルが指定されているにもかかわらず、「ファイルを選択してください」と出て保存できない不具合の修正
    - フォームの見出し表示方法を横表示以外にすると、選択肢（他テーブル）の選択ができない不具合の修正



## v4.4.1 (2022/05/10)
1. 機能追加
    - ファイル列のプレースホルダーと、ドラッグ＆ドロップ項目の表示文言を変更できる機能の追加
1. 不具合修正
    - v4.4.0未満からv4.4.0以上にアップデート時、メール送信が正常にできない場合がある不具合修正


## v4.4.0 (2022/04/25)

- <span class="red bold">v4.3.X以下から、v4.4.0以上へのアップデートは、手動でのアップデートが必要です。[こちら](/ja/update/v4_4)の内容を一度ご確認の上、更新を行ってください。</span>

1. 全般
    - 使用フレームワークを、Laravel6からLaravel8に変更
    - PHPの最低バージョンを、PHP7.2から7.3へ変更
1. 機能追加
    - プラグイン種類に、CRUDページを追加。詳細は[こちら](/ja/plugin_quickstart_crud)
    - ビュー設定画面で、ビューの列名の位置を、左寄せ・中央・右寄せで選択できる機能の追加
1. 不具合修正
    - パラメータ設定で、N:Nリレーションが行われている場合の親データの取得時に、エラーが発生する不具合の修正
    - 1:nリレーションで、1つのテーブルについて、N側のリレーションを同時に複数登録できてしまう不具合の修正
    - プラグイン(ドキュメント)で画像出力時、画像を複数出力しようとした場合に、出力されない場合がある不具合の修正
    - サイト名(略)が使われない場合がある不具合の修正


## v4.3.5 (2022/04/05)
1. 不具合修正
    - インストール後にサイトファビコン(ico)の登録ができない不具合修正
    - 子テーブルの項目をサーチボタンから選択した場合に、全レコードに反映される不具合修正
    - フォーム設定画面で、関連絞り込みの選択肢に表示されるべき項目が表示されない不具合修正
    - 通知設定で、通知条件設定の実施トリガーが「データ新規作成・更新・共有・コメント」をしている時に、対象ビューを設定するとエラーになる場合がある不具合修正 
    - 一部のカスタム列で、ビューの条件の結合で「いずれかの条件に一致」が「すべての条件に一致」と同じ結果になる不具合修正

## v4.3.4 (2022/03/18)
1. 機能追加
    - カスタムデータで、「ID」「作成者」などを表示する方法を、「ページ上部」「ページ下部」「非表示」から選択できる機能の追加。システム設定（詳細）から選択できます
1. 不具合修正
    - Exment実行に必要なファイル・フォルダの、所有者・パーミッション設定を行うコマンドで、権限の不足が存在するフォルダがある不具合の修正

## v4.3.3 (2022/03/11)
1. 機能追加
    - [プラグイン(ボタン)](/ja/plugin_quickstart_button)で、ファイルのダウンロードに対応
1. 不具合修正
    - 公開フォームの削除時に、通知の削除が行われない不具合の修正
    - メールテンプレートを削除時、すでにそのメールテンプレートで通知が行われていた場合に、関連データエラーで削除できない不具合の修正
1. その他
    - SQL Serverの自動テストの修正
    - 整数・小数の最大値・最小値のロジック修正

## v4.3.2 (2022/02/25)
1. 機能追加
    - 主にLinux環境で、Exment実行に必要なファイル・フォルダの、所有者・パーミッション設定を行うコマンドの追加
1. 不具合修正
    - カスタムテーブルの通知で、複製が正常に行えない不具合の修正
    - 英語VerでExmentをインストール時、カスタムビューの編集画面が正常に動作しない不具合修正。その他、英語版の各種不備の修正
1. その他
    - フォルダ作成時のパーミッション設定修正
    - php-cs-fixerの範囲拡張
    - TypeScriptでの構文エラーの修正
    - テスト実行時の説明文Test.mdの更新

## v4.3.1 (2022/01/27)
1. 機能追加
    - ワークフローの通知で、通知条件に「実行後ステータス」「実施アクション」を追加
1. 不具合修正
    - ワークフローの通知で、ワークフロー種類「汎用」の場合にエラーが発生する不具合の修正
    - その他、ワークフローアクション条件の一部表示不具合の修正

## v4.3.0 (2022/01/26)
1. 機能追加
    - ワークフローのアクション実行可能ユーザーに、「実行ユーザーから取得」を追加。「ユーザーAの上長Xを対象にアクション実行」「ユーザーBの上長Yを対象にアクション実行」など、実行先を動的に設定できます。詳細は[ワークフロー設定](/ja/workflow_setting)をご確認ください
    - ワークフローの削除に対応
    - 「ユーザー」テーブルのカスタム列設定に、「本人情報の閲覧・編集」オプションの追加。ログインユーザーが、自身の情報を閲覧・編集を行うことができるようになります
1. その他
    - 各データの「サーチ」ボタンのレイアウトのズレ修正
    - ワークフローの細かい修正


## v4.2.8 (2022/01/21)
1. 機能追加
    - 通知先に、「指定のユーザー」「指定の組織」追加。ならびに、ワークフローの通知先に、特定のカスタム列を指定できるよう修正
1. 不具合修正
    - カスタムデータ一覧取得(ビュー使用)APIにおいて、全件ビュー以外のビューを使用したデータ一覧が取得できない場合がある不具合の修正
    - データベースがMySQL(MariaDBでない)時に、複数選択を許可している列で、該当の値が日本語を検索した場合に、ヒットしない不具合修正
    - プラグイン(ビュー)で、役割グループの権限一覧に表示されない不具合の修正
    - システムで自動インストールするテーブル・列を、テンプレートエクスポートし、別の環境で再度インポートした時に、フォームが二重になる不具合の修正(本バージョン以降に新規インストールした場合のみ、解消されます)
1. その他
    - データの保存先をS3とした場合に、エンドポイントを変更できるよう修正

## v4.2.7 (2022/01/13)
1. 機能追加
    - APIに、アバター取得機能を追加。詳細は[こちら](https://exment.net/reference/ja/webapi.html#operation/get-avatar)
    - [パラメータ変数](/ja/params)に、「テーブル名(英数字)」「テーブル表示名」を追加
    - 通知の実施時、以下のファイルを、メールで送信する機能の追加、詳細は[こちら](/ja/mail#添付ファイル・カスタム添付ファイル)
        - カスタム列「ファイル」「画像」
        - 「ドキュメント一覧」にアップロードされているファイル
1. 不具合修正
    - APIの「カスタムデータ検索(列指定)」で、日時を指定して検索を行った場合、時間が指定できずに削除される不具合の修正


## v4.2.6 (2021/12/23)
1. 不具合修正
    - MySQLで、カスタム列が「選択肢」の場合で、複数選択を許可していない列で日本語を検索した場合に、ヒットしない不具合修正
1. その他
    - プラグインに関する細かい修正

## v4.2.5 (2021/12/21)
1. 機能追加
    - 一覧画面に表示時、表示位置を左寄せ・真ん中寄せ・右寄せで設定できる機能追加。カスタム列設定から追加してください
    - カスタムビューのデータ表示条件で、ワークフローの「現在のステータス」に「検索値を含む」の複数選択を追加
    - 通知の実施時、固定の添付ファイルを通知テンプレートに追加出来る機能の追加
    - ダッシュボードに、システム通知の未読一覧を表示する機能の追加。ダッシュボード種類「システム」より追加してください
    - ワークフローの通知に、作業実施者を追加
1. 不具合修正
    - データコピー設定のボタンのHTML classが反映されない不具合の修正
    - 「リビジョンを復元」が正しく動作しないことがある不具合の修正
    - MySQLで、カスタム列が「選択肢」の場合で、複数選択を許可した列で日本語を検索した場合に、ヒットしない不具合修正
1. その他
    - リレーション設定で、一度保存後、リレーションの種類を変更できないように修正
    - SQLServerに関するいくつかの不具合修正
    - その他、細かい修正



## v4.2.4 (2021/11/30)
1. 不具合修正
    - 通知の種類「時間の経過」で、ビュー条件によって正常に動作しない場合がある不具合の修正
    - データ入力画面での「サーチ」ボタンで、1:nのフォームで複数の子フォームが合った場合、正常に動作しない場合がある不具合の修正
    - データのエクスポートで、n:nのデータのエクスポート時に、子のデータが正常に動作しない場合がある不具合の修正
    - ワークフローのアクション設定画面で、行を削除時に、バリデーションの対象になって保存できない場合がある不具合の修正
    - 子組織の数が非常に多い組織を構成時に、役割権限が正常に動作しない場合がある不具合の修正 
    - 役割グループの権限が「担当データの閲覧」のデータ一覧画面で、一覧のチェックを行いアクションを起こした後、そのまま再度アクションを起こすと、前回のチェックが残ってしまう不具合の修正


## v4.2.3 (2021/10/28)
1. 機能追加
    - カスタム列のカスタム列種類「選択肢(他のテーブルから選択)」「ユーザー」「組織」について、「初期値設定」を、カンマ区切りのIDを設定することで、複数の初期値を設定できるよう修正
    - ページ右上のユーザーアイコンをクリック時、表示される内容の設定できる機能の追加。システム設定の詳細画面から登録できます
    - カスタムデータ一覧画面の表示件数を、.envから設定できる機能の追加。設定を変更したい場合、[こちら](/ja/config?id=カスタムデータの一覧画面での、表示件数の選択肢の設定)より設定変更してください
    - プラグイン(イベント)で、削除しているかどうかを判定する変数"isDelete"追加
1. 不具合修正
    - 役割テーブルの権限で、カスタムテーブルの権限「テーブル管理」を追加時、他のテーブルも管理出来てしまう不具合の修正
    - データ更新設定で登録した一覧画面のボタンのラベルが「処理の名前」で表示される不具合の修正
    - カレンダービューで翌月に表示を変えると表示が消える不具合の修正
    - アクセストークンが、関数LoginService::getAccessToken()で取得できない不具合の修正
    - メールテンプレートの送信元表示名が、インストール時にフォームに追加されていなかった不具合の修正。すでにインストール済みのユーザーは、メールテンプレートのフォームから手動で追加してください
    - カスタム列が「画像」で、アップロードしたファイルの拡張子が大文字だった場合に、アップロードできない不具合の修正
1. その他
    - 一部のプラグイン種類で、プラグインの記述に誤りがあった場合に、システムエラーとなっていたものを、メッセージを記載し、システムエラーとならないよう修正
    - その他、細かい修正

## v4.2.2 (2021/08/19)
1. 機能追加
    - データ更新設定で、データの更新値をダイアログで入力できる機能の追加
    - データ更新設定で、ユーザー列の更新値に、「作成者」の追加
    - データ更新設定で、複数列を有効にしている場合に、複数列を更新値に設定できるように修正
    - 役割グループ設定の権限設定にて、「データのエクスポート」「データのインポート」を独立しました

1. 不具合修正
    - API設定にアクセス時、エラーが発生する不具合の修正
    - 役割グループ設定を削除できない不具合の修正
    - SQL Serverで、リレーションがあり、データの並べ替え設定を行っている場合に、データのエクスポートを行った場合にエラーが発生する不具合の修正
    - SQL Serverで、共有ダイアログ時に、エラーになる場合がある不具合の修正
    - プラグイン「ドキュメント」で、子データに対するデータ出力で、フォーマットが有効にならない不具合の修正
    - ダイアログ内で、項目をヘルプを表示時に、一部リンク切れになる不具合の修正
    - 4.2.1へのアップデート時、データビューの設定・削除状況によって、稀にエラーになる不具合の修正
    - その他、累積の細かい修正



## v4.2.1 (2021/07/01)
1. 不具合修正
    - RelationTableクラスの構文エラーを修正

## v4.2.0 (2021/07/01)
1. 機能追加
    - ビューの各種機能追加
        - 通常ビュー・集計ビューの「データ表示条件」で、リレーションの親テーブル・関連先のテーブルの列を指定して絞り込みできるように修正(ただし、多対多リレーションは除く)
        - 全件ビュー・通常ビューの「データ並べ替え」で、リレーションの親テーブル・関連先のテーブルの列を指定して並べ替えできるように修正(ただし、多対多リレーションは除く)
        - 全件ビュー・通常ビューで、「ビューの「フィルタ」項目指定」の追加。ビューの上部に表示されるフィルタを、指定の列を表示できるようになります。また、リレーションの親テーブル・関連先のテーブルの列でも、絞り込みができるようになります。

    - 公開フォームの「初期値をURLから設定」で、カスタム列「選択肢(他のテーブルから選択)」「ユーザー」「組織」で、suuid(20桁のランダム文字列)でのみ初期値をセットできるようにする設定の追加。設定方法は[こちら](/ja/publicform)の「カスタム列「選択肢(他のテーブルから選択)」「ユーザー」「組織」で、suuid(20桁のランダム文字列)でのみ初期値をセットできるようにしたい場合」をご確認ください
    - 通知の「時間の経過」で、リレーションの親テーブル・関連先のテーブルの、「日付」「日時」列を指定できるように修正
    - 通知の「実施アクション」で、「Eメール」の列を選択時、親テーブル・関連先のテーブルの「Eメール」列を指定できるように修正
1. 不具合修正
    - リビジョン機能で、指定したリビジョン数を超えた場合に、過去のリビジョンが削除されない不具合の修正
    - カスタム列「エディタ」で、画像を複数挿入した場合に、過去の画像が削除されてしまう場合がある不具合の修正
    - その他、細かい修正
1. その他
    - カスタム列「複数行テキスト」「エディタ」で、システムとしての最大文字列制御の追加。既定値は63999文字になります。変更したい場合は[こちら](/ja/config)の「カスタム列「複数行テキスト」「エディタ」の最大文字数」をご確認ください
    - データ一覧の取得について、内部の大幅なリファクタリング・修正を行っています。テストには入念な時間を掛けていますが、万が一問題ありましたら、GitHubのissueにてご連絡ください。

## v4.1.5 (2021/05/29)
1. 機能追加
    - カスタムデータの詳細画面で、列項目の設定が「読み取り専用」「表示専用」となっている列を、表示しなくするオプションの追加。設定方法は[こちら](/ja/config)の「カスタムデータの詳細画面で、「読み取り専用」フィールドを表示しないようにする」「カスタムデータの詳細画面で、「表示専用」フィールドを表示しないようにする」をご確認ください
    - インストール時、ならびにシステム設定画面の「システム要件確認」で、「１度にPOSTできる上限数」設定を追加。詳細は[こちら](/ja/server#システム要件確認)
1. 不具合修正
    - データ更新時の通知で、更新前の値で通知が行われる不具合の修正
    - フォーム設定で表示列名を変更していたとき、公開フォームのデータ入力確認画面で、元々の列名で表示される不具合の修正
    - ログイン有効期限や、トークンの有効期限が切れた後に、ブラウザの一部操作を実施した場合に、アラートで「エラー CSRF token mismatch.」と表示される不具合の修正
    - カスタムデータ入力画面で、親側の列の初期値が設定されていた場合に、子側の列の選択肢が絞り込まれない不具合の修正
    - ビュー設定画面で、ビュー種類が「条件ビュー」であっても、「このビューでデータ一覧表示」ボタンが表示される不具合の修正
    - プラグインのインストール時、プラグイン内にサブディレクトリがあり、その中にPHPファイルが含まれていた場合に、正常にインストールされない不具合の修正
1. その他
    - カスタムフォーム設定で、カスタム列「エディター」の「初期値」項目設定で、画像挿入を非対応に修正


## v4.1.4 (2021/04/29)
1. 機能追加
    - プラグイン(ドキュメント出力)で、画像の出力に対応。詳細は[こちら](/ja/params)の「プラグイン(ドキュメント出力)」を参照
    - 操作ログのエクスポートに対応。操作ログについては[こちら](/ja/logs)
1. 不具合修正
    - フォームの列設定「表示専用」でエラーとなる不具合の修正
    - カスタム列「ファイル」「画像」について、「複数選択を許可する」をNOで登録したデータを、「複数選択を許可する」をYESに変更後に編集表示時に、エラーになる不具合の修正
    - かんたんインストール時、データベースのパスワード等に「#」やスペースが含まれていた場合にエラーとなる不具合の修正
    - その他、細かい修正


## v4.1.3 (2021/04/25)
1. 不具合修正
    - カスタム列「エディタ」で、管理者以外で、画像のアップデートが正常に完了しない不具合の修正

## v4.1.2 (2021/04/23)
1. 不具合修正
    - カスタム列「ファイル」「画像」を「フリーワード検索対象」にしていた場合に、全データ検索が正常に動作しない不具合の修正
    - カスタム列「選択肢(他のテーブルから選択)」で、APIなどからデータの登録時に、int型で登録される場合がある不具合の修正。今後は常にstring型で登録されます。※すでに登録されているデータの変換方法は、[こちら](/ja/patch/select_table_integer)をご確認ください
    - その他、細かい修正

## v4.1.1 (2021/04/22)
1. 不具合修正
    - LDAPログインで、正常に動作しない場合がある不具合の修正
    - カスタム列「エディタ」で、画像をアップロードできない不具合の修正
    - その他、細かい修正

## v4.1.0 (2021/04/19)
1. 機能追加
    - 公開フォームに対応。一般ユーザー（ログインしていないユーザー）がデータを入力できます。公開フォームでは、ID・パスワードによるログインを行う必要なく、URLを共有して、公開することが出来ます。 詳細は[こちら](/ja/publicform)
    - フォーム設定画面の更新。主な対応内容
        - フォームの列について、「1列・2列・1列」とような、行ごとに列の数を設定可能
        - 列を4列まで設定可能
        - 列の幅を変更可能
        - 見出しの表示位置を、横・縦・非表示に設定可能。フォーム全体でも、列毎でも設定可能
        - カスタム列設定とは別に、フォーム表示名・初期値・ヘルプの設定が可能
        - フォームに、画像・罫線の設定が可能
        - フォームの編集中に入力画面を確認できる、プレビュー機能の追加
        - その他、フォーム設定画面のレイアウト変更
    - カスタム列の更新。主な対応内容
        - カスタム列「画像」「ファイル」で、複数ファイルのアップロードに対応
        - カスタム列「ファイル」で、アップロード出来る拡張子を設定する機能の追加
        - カスタム列「選択肢」で、選択項目を、入力ユーザーが自由に入力可能にできる設定の追加
        - カスタム列「YES/NO」で、チェックボックス形式で表示する設定の追加
        - カスタム列「選択肢」「選択肢（値と見出し）」で、ラジオボタン(複数選択可がNOの場合)、チェックボックス(複数選択がYESの場合)形式で表示する設定の追加
        - カスタム列「選択肢（値と見出し）」で、値と見出しの設定ルールを、より厳格化するように修正。値と見出しの記載がどちらか片方しか無い場合、エラーとなるようにしました
        - 各カスタム列設定で、初期値を、列種類に応じた記入方法に対応
    - プラグインの更新。主な対応内容
        - プラグイン(ビュー)追加。詳細は[こちら](/ja/plugin_quickstart_view)
        - プラグインのインストール時に、必須コンポーネントチェック機能の追加。プラグイン利用時に必須となる機能が、サーバーに含まれていない場合、インストール時にエラーを出すことができます。詳細は[こちら](/ja/plugin_quickstart?id=インストール時に必須ライブラリチェックを行う)
        - プラグインのインストール時に、テンプレートのインポート機能の追加。プラグイン利用時に必須となるテンプレートを、インストール時に追加することができます。詳細は[こちら](/ja/plugin_quickstart?id=インストール時にテンプレートをインストールする)
    - 通知アクションで、通知先の選択肢に、「指定のメールアドレス」「システム管理者」の追加。詳細は[こちら](/ja/notify#eメール)
    - ビュー設定に、「ビューの情報ボックス」を追加。入力することで、ビューの上部にメッセージなどを表示する事ができます
1. その他
    - 通知設定を、カスタムデータに関するものは「テーブル詳細設定」ボタンに、ワークフローに関するものは「ワークフロー」内に移動
    - リストア実施時に、メンテナンスモードに切り替えるよう修正
    - エラーの表示方法を、Laravelの設定値「app.debug」によって、表示するエラー内容の挙動を修正
    - その他、非常に多数の細かい修正、不具合修正


## v4.0.10 (2021/04/12)
1. 不具合修正
    - データの保存時に、フォーム設定の「表示専用」列が、バリデーションが実施され保存できない場合がある不具合の修正
    - 1:nのリレーション設定がされているテーブルで、検索バーにテキストを入力している状態で、データのエクスポートを実施するとエラーが発生する不具合の修正
    - フォーム表示条件で、「現在の作業ユーザー」を設定していた場合に、エラーになる場合がある不具合の修正


## v4.0.9 (2021/03/25)
1. 不具合修正
    - カスタムデータのコピーダイアログで、対象が「選択肢」「選択肢 (値・見出しを登録)」「選択肢 (他のテーブルの値一覧から選択)」「ユーザー」「組織」列の場合に、選択肢が絞り込めない不具合の修正
    - ユーザー・組織が100件以上の場合、役割グループの「ユーザー・組織設定」で、選択肢が含まれない不具合の修正
1. その他
    - [テンプレートインポート(Excel)](/ja/template)で、カスタム列「選択肢 (他のテーブルの値一覧から選択)」、対象テーブルを「ユーザー」「組織」として登録していた場合に、正常なカスタム列に戻すパッチを追加。詳細は[こちら](/ja/patch/select_table_user_org)


## v4.0.8 (2021/03/19)
1. 不具合修正
    - フォーム優先度設定で、「ワークフローステータス」「含む」の設定で、ワークフロー開始時のステータス以外のステータスが、正常にフォーム表示されない不具合の修正
    - インストール時に、初期の役割グループがインストールされない不具合の修正

## v4.0.7 (2021/03/12)
1. 機能追加
    - カスタムデータでの削除時、常に物理削除にするオプションを追加。設定方法は[こちら](/ja/config)の「論理削除を利用せず、常に物理削除を行う」をご確認ください
    - APIで、カスタムデータの物理削除オプションの追加。詳細は[こちら](https://exment.net/reference/ja/webapi.html#operation/delete-value)
1. 機能修正
    - カスタムデータの物理削除時に、紐付くファイル（ここでは、「添付ファイル」、カスタム列の「ファイル」「画像」を指す）を削除する処理の追加
1. 不具合修正
    - バックアップ実施中に、添付ファイルが削除など行われた場合に、エラーとなりバックアップが終了する不具合の修正
1. その他
    - v4.0.6以下で、すでに物理削除を実施しており、どのデータにも紐付かなくなったファイルを削除するコマンドを追加。詳細は[こちら](/ja/patch/file_deleting)
    - その他、細かい修正


## v4.0.6 (2021/03/08)
1. 機能追加
    - スケジューリング時の、デバッグログを出力する機能の追加。詳細は[こちら](/ja/additional_task_schedule)の「うまく動作しない場合の検証(v4.0.6以降)」を参照


## v4.0.5 (2021/03/02)
1. 機能修正
    - データ一覧画面、ならびにビューのフィルター機能で、カスタム列「選択肢」「選択肢 (値・見出しを登録)」「選択肢 (他のテーブルの値一覧から選択)」「ユーザー」「組織」列の場合、条件の選択肢を複数選択できるよう修正。その場合、「選択した値のいずれかが合致するか」の判定になります
1. 不具合修正
    - ダッシュボードのチャートで、集計ビューを選択時、集計列が表示されない不具合の修正
    - その他、細かい修正


## v4.0.4 (2021/02/22)
1. 機能追加
    - 添付ファイルの一括コマンドインポート機能の追加。詳細は[こちら](/ja/data_cmd_import_export#import_file) もしくは [こちら](/ja/data_cmd_import_export#import_document)
    - Exmentのバージョンを取得するコマンドの追加。詳細は[こちら](/ja/command?id=exmentバージョン)
1. 不具合修正
    - 1つのプラグインに、複数のプラグインの種類を含めていて、かつ種類「ページ」があった場合に、メニューに該当のプラグインが表示されない不具合の修正
    - Windows環境からLinux環境へのリストアで、プラグインなどの一部ファイルが正常にリストア出来ない場合がある不具合の修正
    - SSO認証時の、バリデーション処理を一部見直し


## v4.0.3 (2021/02/17)
1. 機能追加
    - APIから、操作ログの取得機能の追加。詳細は[こちら](https://exment.net/reference/ja/webapi.html#log/get-logs)
1. 不具合修正
    - ユーザーが100件以上の場合に、システム設定画面の管理者追加時に、フィールドに存在しないエラーが発生する不具合の修正
    - 1:nの子レコードを親レコードの画面より「+新規」で登録時エラーとなる不具合の修正

    
## v4.0.2 (2021/02/13)

1. 機能追加
    - フォーム優先度設定で、条件に「ワークフローステータス」「ワークフロー実行ユーザー」を追加
1. 不具合修正
    - 後から1:nリレーションを設定後、保存済みの子データを編集した場合に、親データを選択できない不具合の修正
    - 自己参照しているカスタムテーブルの関連データ検索でエラーログが出力される不具合の修正
    - ユーザー設定画面で、自分自身を削除しようとすると、Loadingのまま終わらない不具合の修正
1. その他
    - 安定性のためのテスト追加
    - 主に条件設定について、多数のリファクタリング実施

    
## v4.0.1 (2021/02/02)

1. 不具合修正
    - システム管理権限を持たないユーザーでテキストエディタ画像挿入ができない不具合の修正
    - 親子リレーションを持つテーブルの集計ビューで、集計列に、子テーブルの日付列を「指定日」を指定していた場合に、エラーになる不具合の修正
    - 列種類ユーザーで必須の項目をもつテーブル、ユーザー列に自分以外が入力されているとデータ更新できない不具合の修正
    - データコピー設定時、カスタムテーブルを削除することができない不具合の修正
    - ダッシュボードで、アイテムに「グラフ」で、絞り込みを設定を行った通常ビューを指定していた場合に、絞り込みが実行されない不具合の修正
    - その他、累積の不具合修正
1. その他
    - 安定性のためのテスト追加

## v4.0.0 (2021/01/21)
1. 機能修正
    - フレームワークのバージョンを、Laravel6.Xに変更。それに伴ういくつかの記述を修正
    - システム要件確認で、composerのバージョンを2.0.0以上かの判定の追加
    - システム設定画面で、現行バージョンと最新バージョンの表示方法の修正
1. 不具合修正
    - テキストエディタからの画像アップロードの場合で、jpgファイルをアップロードできない不具合の修正


## v3.9.5 (2021/01/08)
1. 不具合修正
    - カスタム列種類「画像」で、jpg画像がアップロードできない不具合の修正
    - 設定値「デバッグモード(リクエスト値出力)」で、配列を含むフォーム送信時に、エラーが発生する不具合の修正
    - ワークフローの実行可能ユーザーにカスタム列を設定した上で、その列をデータ登録しない場合には実行できない不具合の修正
1. その他
    - いくつかの細かい修正


## v3.9.4 (2021/01/01)
1. 機能追加・修正
    - データベースの接続確認を行うコマンドの追加。詳細は[こちら](/ja/command?id=データベースの接続確認)
    - 役割グループ設定において、「全データ参照」と「担当データの編集」「担当データの閲覧」を同時に設定できないよう修正
1. その他
    - いくつかの細かい修正


## v3.9.3 (2020/12/28)
1. 機能追加
    - システム要件を、画面ならびにコマンドから確認できる機能を追加。詳細は[こちら](/ja/server#システム要件確認)
1. 不具合修正
    - メニューが新規登録できない不具合の修正
    - SQL Serverを使用した場合による一部クエリ不具合の修正
1. その他
    - データのフィルタに関するコードをリファクタリング実施
    - プラグインの自動テストを作成
    - 初期設定・インストールに関するマニュアルを最適化。内容は[こちら](/ja/quickstart)



## v3.9.2 (2020/12/21)
1. 不具合修正
    - カスタム列設定画面で、「インポート時のキー列」「エクスポート時のキー列」がある場合に正常に保存できない不具合の修正
    - データ一覧画面で、システム列が正常にソートできない不具合の修正


## v3.9.1 (2020/12/17)
1. 機能追加
    - データ保存後の遷移先を選択するチェックボックスの、既定値を設定するオプションの追加。詳細は[こちら](/ja/data_form)
1. 不具合修正
    - プラグインの設定画面で、バリデーションエラーによって保存できない不具合の修正


## v3.9.0 (2020/12/16)
1. 機能追加・改善
    - 入力フォームでの計算式に、正式に対応。計算式の設定方法は[こちら](/ja/column#計算式)をご確認ください
1. 不具合修正
    - データ一覧画面で、同じ列の種類が設定されていた場合に、同じ値が表示される不具合の修正。ならびに、データの並び替えでエラーになる不具合の修正
    - データ詳細画面で、英字が続いた場合などに、コメントがはみ出る不具合の修正
1. その他
    - 入力フォームのバリデーションを強化


## v3.8.0 (2020/12/11)
**v3.8.0以上にアップデートする際に、いくつかご確認いただきたい点がございます。[こちら](/ja/update/v3_8)の内容を一度ご確認の上、更新を行ってください。**
1. 機能追加・改善
    - データのインポート・エクスポートのパフォーマンス、メモリ使用量の改善を実施。詳細は[こちら](/ja/update/v3_8)の内容をご確認ください
    - インポートコマンド実施時の、画面表示内容の改善、現在どの行をインポートしているか、分かるように修正
    - その他、インポート・エクスポートのリファクタリング実施
1. 不具合修正
    - データ作成日時・更新日時などで、一覧画面のソートを行った場合に、エラーが発生する不具合の修正(v3.7.7の修正内容の差し戻し)


## v3.7.7 (2020/12/06)
1. 不具合修正
    - フォーム設定の「表示専用」またはカスタム列の「一度のみ入力」で、一部のカスタム列を選択した場合に、エラーになる不具合の修正
    - 通知設定で、通知対象がEメール列を含む「選択肢(他のテーブルの参照)」の場合に、Eメールアドレスが正常に取得出来ない場合がある不具合の修正
    - その他、数点の細かい修正
1. その他
    - 多数のテストコードの追加


## v3.7.6 (2020/11/25)
1. 不具合修正
    - エクスポート(ビュー)でエラーが発生する不具合の修正
    - N:Nのリレーションを行っており、子テーブル側の権限がない場合で、親テーブル側のデータにアクセスした場合（かつ、ログインユーザーが管理者でない場合）に、不具合が発生する現象の修正
    - データのコメント・添付実施の、通知の実行者表示の誤りを修正。※v3.7.5以下でインストールした方は、[こちら](/ja/patch/mail_template_comment_attachment)で手動で設定変更を行ってください。

## v3.7.5 (2020/11/24)
1. 機能追加
    - プラグイン(バリデーション)で、バリデーションを実行した種類を取得できるよう修正。詳細は[こちら](/ja/plugin_quickstart_validate)
1. 不具合修正
    - 通知設定で、ワークフローの「ステータス」「作業ユーザー」を条件に使用していた場合に、エラーが発生する不具合の修正
1. その他
    - composer2へのアップデート手順を追加しました。詳細は[こちら](/ja/update_composer)


## v3.7.4 (2020/11/16)
1. 不具合修正
    - 通知で、同じユーザーに2回通知されることがある不具合の修正
    - 通知で、ユーザー列を指定していた場合に、正常にメールが送信されない場合がある不具合の修正
    - カスタム列「小数」で、小数の桁がおかしくなることがある不具合の修正
    - カスタム列「日付」に関するフィルタで、当日のフィルタが正常に絞り込まれない不具合の修正
1. その他
    - 通知メールのリファクタリングを行いました。
    - 通知に関するテストコードを大幅に追加しました。今後も、品質向上のため、問題となりやすい箇所を中心に、テストコードを追加していきます。
    - Lint実行のためのソース整備を行いました。

    
## v3.7.3 (2020/11/10)
1. 機能追加・修正
    - ファイルのダウンロード時、ブラウザ上で表示できる拡張子を指定できるオプションの追加。詳細は[こちら](/ja/config)の「添付ファイルをクリックした時に、ブラウザ上で表示する拡張子の変更」参照
    - カスタム列「エディター」で、画像をコピー・ペーストできるように修正
1. 不具合修正
    - 「1度のみ入力」に設定しているカスタム列が、計算式に使用できない不具合の修正
    - ビュー条件で、「今年」「来年」「去年」の設定でエラーが発生する不具合の修正
    - その他、細かい修正
    

## v3.7.2 (2020/10/27)
1. 機能追加・修正
    - カスタムテーブル拡張設定の「2つの列を比較」設定で、システム日付を用いた比較に対応
    - フォーム設定で、「読み取り専用」と「表示専用」を別設定として追加。詳細は[こちら](/ja/form)
    - サーチボタンからの一覧画面で、別ウィンドウによるデータ詳細画面遷移に対応
    - フォーム設定画面で、使用感を少しだけ改善しました
    - デバッグ用機能として、リクエスト値のログを出力できる機能の追加。詳細は[こちら](/ja/config)の「デバッグモード(リクエスト値出力)」参照
1. 不具合修正
    - 列種類「ファイル」で、検索インデックスが設定されていた場合に、フィルタが実施できない不具合の修正
    - リバースプロキシ設定について、Nginxなどによる設定も考慮した内容に変更。ならびにマニュアルの修正実施。詳細は[こちら](/ja/additional_reverse_proxy)
    - APIのデータ更新で、該当テーブル内の列に複数選択可能の「選択肢」を含んでおり、リクエスト値に該当の列が含まれていなかった場合、エラーとなる不具合の修正
    - カスタムフォームの設定画面を、テーブル管理者権限を持つユーザーが表示できない不具合の修正

    
## v3.7.1 (2020/10/18)
1. 不具合修正
    - 複数選択可能な選択肢のカスタム列が、ソートできてしまう不具合の修正
    - カスタム列一覧画面で、フリーワード検索対象にしてもカスタム列表示画面でチェックがつかない不具合の修正
    - カスタムビューの条件設定で、日付項目で「先月」「今月」等、月指定で条件設定するとデータが表示されない不具合の修正
    - リバースプロキシ設定の設定不備の修正
1. その他
    - インストール画面の、スクリプトの微修正実施
    
## v3.7.0 (2020/10/16)
1. 機能追加
    - SQL Serverに対応しました(バックアップ・リストア機能は非対応です)
    - 通知設定に、「有効フラグ」を追加。無効にすることで、通知をオフにできます
    - 通知設定に、「作業実施者にも通知する」オプションを追加。YESにすることで、作業実施者にも通知を送信することができます
    - Slackによる通知に、メンションを追加する機能の追加。詳細は[こちら](/ja/notify#slack)
    - 各種一覧画面のフィルタ機能について、項目が「ID」のみだった画面に対し、フィルタ項目の追加
1. 不具合修正
    - 親子フォーム設定を行っていて、子テーブルの列に「一意」設定を行っていた場合に、正常に保存できない不具合の修正
    - 同一ダッシュボード内に、同じテーブルで、ワークフローのステータスを条件にもつビューを複数指定していた場合に、エラーになる場合がある不具合の修正
    - その他、累積の不具合修正
1. その他
    - 通知設定方法の一部リファクタリングを行いました
    - SQL Server実装に伴い、ソース全体の見直しを行いました
    - ダッシュボード「データ一覧」と「Exment新着情報一覧」の速度改善を行いました
    - Exmentのバージョン情報の保持方法を、セッションからキャッシュに変更しました
    - 「メールテンプレート」を、「通知テンプレート」に変更しました。※v3.7.0未満でインストールしたExmentの場合、表記は「メールテンプレート」のままになります
    - その他、細かい修正
    
## v3.6.8 (2020/10/07)
1. 機能修正
    - SSOログイン時、ユーザー情報に問題があった場合のエラーメッセージを、画面表示するようにしました
    - SSOログインで、すでにExmentに追加済のユーザーでログイン時、SSO設定「ユーザー情報を更新する」がNOの場合のバリデーションルールを緩めました
1. 不具合修正
    - v3.6.7でバックアップしたファイルで、v3.6.7環境にリストアを行った場合、正常に完了しない不具合を修正(データベースビューが原因でした。v3.6.7にリストアする場合、[こちら](/ja/patch/resotre_ignore_view)を実施してください）
    - 複数のn:nリレーションを設定しているテーブルのデータをインポートが、正常に完了しない不具合の修正
    - ユーザーを完全に削除した場合に、エラーが発生する不具合の修正
    - その他、細かい修正
    

## v3.6.7 (2020/10/05)
1. 機能追加
    - n:nリレーションが設定されている場合の、子側のデータ詳細画面から、親に紐付かれているデータを表示するように機能追加
    - n:nリレーションが設定されている場合の、子側のデータ編集画面から、親に紐付くデータを設定できるように機能追加
    - プラグイン(インポート)で、戻り値をtrue/false以外の値を返却できるよう機能追加
1. 不具合修正
    - ビューの絞り込み条件で、ワークフロー「現在のステータス」「現在作業ユーザー」を「いずれかの条件に一致」で設定した場合でも、「すべての条件に合致」で絞り込まれていた不具合の修正
1. その他
    - 一部処理で、SQLクエリが複雑になりすぎた都合上、MySQLのビューを使用することにしました
    - Lintによるソース整合性確認のために、コメントなどを一部修正
    - その他、細かい修正


## v3.6.6 (2020/09/28)
1. 不具合修正
    - データ詳細画面の添付ファイルで、複数ファイルのアップロード時、ファイルサイズによって、アップロード途中にリロードが行われる場合がある不具合の修正
    - データ編集画面で、カスタム列「エディター」が複数ある場合に、スクリプトエラーが発生する不具合の修正
1. その他
    - カスタム列「エディター」で画像をアップロード時、添付ファイル一覧画面で表示されるアップロードしたファイルのファイル名を、アップロードしたファイル名で表示されるよう修正
    - ファイルアップロードライブラリの、プレビューボタンの無効化
    - カスタム列「選択肢（他のテーブルの値一覧から選択）」、ならびに通知条件で条件ビューが設定されている場合に、条件ビューを削除できないよう修正
    - データバックアップ・リストア機能で、サーバー設定などによりバックアップ・リストアができない環境の場合、エラーメッセージを表示し、バックアップ・リストアできないようにする修正
    - その他、細かい修正


## v3.6.5 (2020/09/22)
1. 機能追加
    - カスタム列「エディター」で、画像のアップロードに対応。※無効にする場合、[こちら](/ja/config)の「カスタム列「エディター」の、画像アップロード機能を無効にする」をご確認ください
    - カスタム列「ファイル」「画像」で、ファイル名から検索できるよう修正
    - ヘッダーの検索フォームによるフリーワード検索時、カスタムデータに添付されているファイルを検索できる機能の追加。※既定は無効にしております。有効にする場合、[こちら](/ja/config)の「カスタム列「エディター」の、画像アップロード機能を無効にする」をご確認ください
1. 不具合修正
    - フォームの「関連付け設定」を行っていた場合で、サーチボタンをクリック後、検索ダイアログでフィルターを実行時に、関連付けが行われなくなる不具合の修正
    - 条件ビューに「並べ替え設定」を行っていた場合、入力項目「選択肢（他のテーブルの値一覧から選択）」に選択肢があらわれないことがある 不具合の修正
    - 検索条件「選択肢（他のテーブルの値一覧から選択）」に選択肢があらわれない不具合の修正
1. その他
    - プラグイン編集機能の最適化
    - その他、細かい修正


## v3.6.4 (2020/09/12)
1. 不具合修正
    - 1:nリレーションのフォームを表示時の不具合修正


## v3.6.3 (2020/09/11)

> <span class="red bold">2020/09/11現在、Exmentをアップデートする際に、composerエラーが発生する現象を確認しています。</span>  
[こちらのページ](/ja/troubleshooting?id=手動インストールやアップデート時、composerエラーが発生する)で、対応方法を記載しておりますので、アップデートにエラーが発生した場合は、手順に従い対応を行ってください。

1. 機能追加
    - ログインページの背景色、背景画像を設定できる機能の追加。[ログイン設定](/ja/login_setting)から変更可能です
    - パスワードリセットのコマンド実行に対応。詳細は[こちら](/ja/login_setting?id=パスワードリセットコマンド)
    - ファイルのアップロード先で、独自のドライバを利用する機能の追加。詳細は[こちら](/ja/additional_file_saveplace)
    - 役割グループ・ワークフロー設定画面で、保存後の遷移先を選択するチェックボックスの追加
    - 通知メールの種類を、HTML・テキストから選択できる機能の追加
    - プラグイン(バッチ)を、画面から実行できる機能の追加
1. 不具合修正
    - テンプレートのインポート時にメニューの表示ビューが反映されない不具合の修正 
    - 1:nリレーション設定済のフォームで、子テーブルでサーチボタンが正常動作しない不具合の修正
    - ビュー表示条件などで、サーチボタンが正常動作しない不具合の修正
    - カスタム列種類が「選択肢 (他のテーブルの値一覧から選択)、ユーザー、組織」で、「選択肢を都度検索する」が有効の状況の時に、データ連動設定が正常に動作しない不具合の修正
    - その他、累積不具合の修正
1. その他
    - 通知処理をリファクタリング。ならびに、プラグインなどから通知を実行できるよう、リファレンスを追加しました。詳細は[こちら](/ja/func_reference)の「NotifyService / 通知サービス」をご参照ください
    - カスタムデータの新規作成・編集画面のリファクタリング


## v3.6.2 (2020/09/02)
1. 機能追加
    - コマンドによるデータエクスポートで、chunkモード(分割出力)の追加。詳細は[こちら](/ja/data_cmd_import_export#export_chunk)
    - カスタムデータのリフレッシュ機能で、テーブルを指定して実行する機能の追加。詳細は[こちら](/ja/refresh_data)
    - ファイルのアップロード先で、独自のドライバを利用する機能の追加。詳細は[こちら](/ja/additional_file_saveplace)
1. 不具合修正
    - csvファイルのインポート時、カスタム列が"1行テキスト"で、数値のみのデータをインポート時、バリデーションエラーになる不具合の修正
    - 環境により、xlsxインポートの際に形式エラーになる不具合の修正
    - カスタムデータ更新APIの実行時、列種類「選択肢(他のテーブルへの参照)」「ユーザー」「組織」で、「複数列の許可」をYESにした列を含めずに実行した場合に、エラーが発生する不具合の修正
    - その他、累積不具合の修正
1. その他
    - PHP7.4を暫定的にインストール可能にしました
    - カスタム列保存後、カスタム列種類を変更できなくしました
    - カスタム列の削除時、対象のカスタムデータ一覧から、該当のカスタム列データを削除する処理を追加しました
    - コマンド一覧のマニュアルを追加しました。詳細は[こちら](/ja/command)


## v3.6.1 (2020/08/25)
1. 機能追加
    - データのインポート・エクスポート機能を、コマンドで実行する機能の追加。詳細は[こちら](/ja/data_cmd_import_export)
    - カスタムフォーム画面で、フォームのコピー機能の追加
1. 不具合修正
    - ユーザーが100件以上の場合に、ワークフロー設定の「ワークフロー実行可能」ユーザー設定で、「前アクションの実行ユーザが選択」を設定したアクションを実行できない不具合の修正
    - カスタム列種類「画像」で、必須設定を行っていた場合に、API「データ新規作成」「データ更新」を実行時に、バリデーションエラーが発生する不具合の修正
    - 1:nリレーション設定時の子テーブルにて、新規作成を行った場合、親テーブルを選択する際に、サーチボタンが正常に動作しない不具合の修正


## v3.6.0 (2020/08/19)
1. 脆弱性対応
    - クロスサイトスクリプティング対応。HTMLを入力できるフォームにて、スクリプト実行可否、入力できるHTMLの明確化。詳細は[こちら](/ja/weakness/20200819)
    - 添付ファイルのURLをクリックしたときに、ブラウザで添付ファイルを表示する形式ではなく、ファイルをダウンロードする形式に変更。詳細は[こちら](/ja/weakness/20200819_2)
1. 不具合修正
    - ユーザービューを1件以上存在しており、ログインしているユーザーがアクセスできないユーザービューが存在している場合に、テーブルの削除ができない不具合の修正
    - n:nリレーションが行われているときに、子テーブルのビューから、親テーブルの列データを表示する設定を行っていた場合に、表示されない不具合の修正
    - テンプレートのエクスポート時、カスタムテーブルの「データ自動共有設定」が正常にエクスポートされない不具合の修正
    - カレンダービューの条件設定に、「ワークフローのステータス」を選択していた場合、データが表示されない不具合の修正
1. 機能追加
    - SAML認証で、リバースプロキシオプションの追加（SAML設定画面のオプション設定に追加しています）
1. その他
    - v3.6.0以降でインストールした場合、ユーザーダッシュボード・ユーザービューの初期値を、使用する→使用しないに変更
    - フリーワード検索を実施した場合、テーブル1つごとにリクエストを実施していたものを、テーブル5つずつに変更(同時リクエスト数の削減)


## v3.5.4 (2020/08/06)
1. 機能追加
    - 通知時、通知対象がログインユーザー自身だった場合、通知をスキップするかどうかのオプションの追加(既定はスキップ)。※設定変更は[こちら](/ja/config)の「通知対象がログインユーザーだった場合、通知をスキップする」参照
1. 不具合修正
    - ソートを設定したカスタムビューが表示できない場合がある不具合の修正
    - フォーム優先度設定を行っていた場合に、フォームが削除できない不具合の修正
    - カスタム列の初期値設定が「0」の場合、初期値が設定されない不具合の修正
    - その他、細かい修正


## v3.5.3 (2020/07/30)
※リリースの際、一部不備がございました。v3.5.0→3.5.3となります、ご了承をお願いします。

1. 機能追加
    - データ更新設定で、ログインユーザーの組織を自動設定できる機能の追加。データ更新設定は[こちら](/ja/operation)
1. 不具合修正
    - 集計ビューで、カスタム列「ユーザー」「組織」のカスタム列をグループ列に指定していた場合の不具合修正
    - ユーザーデータ編集画面の「所属組織設定」ような、2つのリストから選択するフィールドで、クリックしても反応しなくなる場合がある不具合の修正
    - その他、細かい修正
1. その他
    - データ一覧画面で、「テーブル詳細設定」のメニューが1つのみになる場合、ボタンを表示しないように修正

    
## v3.5.0 (2020/07/28)
1. 機能追加
    - データ更新設定を追加。「ボタンをクリック」「データを新規作成」など、特定のトリガーで、Exmentに保存しているデータを一括で更新します。詳細は[こちら](/ja/operation)
    - フォームの優先度設定で、画面の種類を選択できるようにしました。「新規作成時のみ表示するフォーム」「データ詳細画面のみ表示するフォーム」といった設定を行うことができます。フォームの優先度設定は[こちら](/ja/form#フォーム優先順位設定)
    - プラグインの編集機能を追加しました。画面からプラグインファイルを編集・新規アップロード・削除できます。
    - ユーザービュー・ユーザーダッシュボードの有効・無効を、システム設定から変更できるよう修正
    - ファイル・画像列で、ドラッグ＆ドロップに対応。※無効にする場合は[こちら](/ja/config?id=ファイルのドラッグ＆ドロップの無効)
1. 不具合修正
    - フォーム画面に遷移後、別画面でラジオボタンが表示されなくなる不具合の修正
    - その他、細かい修正

    

## v3.4.3 (2020/07/20)
1. 機能追加
    - ダッシュボードに表示するグラフの色を、変更する設定の追加。詳細は[こちら](/ja/config?id=ダッシュボードのグラフ表示の色を変更)
    - プラグインの「ボタン」「ドキュメント」で、ボタン表示・非表示の制御をロジックで行う機能の追加。詳細は[こちら(ボタン)](/ja/plugin_quickstart_button)もしくは[こちら(ドキュメント)](/ja/plugin_quickstart_document)
1. 不具合修正
    - カスタム列「ファイル」「画像」で、ファイルを削除後にそのままデータを保存した場合、排他制御エラーが発生する不具合の修正
    - 特定の条件でワークフローの「現在のステータス」が表示されない不具合の修正
    - テーブル「基本情報」の画像を削除時に、エラーが発生する不具合の修正
1. その他
    - バックアップデータのリストア時に、注意文を表示するよう修正
    - プラグインからデータを保存することを想定し、カスタム列のバリデーションロジックの強化。
    - プラグインで、カスタムデータに値をセット時、バリデーションチェックする関数の追加。詳細は[こちら](/ja/func_reference#setvaluestrictly)
    - その他、細かい修正
    

## v3.4.2 (2020/07/14)
1. 機能追加
    - 「選択肢(他のテーブルへの参照)」「ユーザー」「組織」のデータ検索ダイアログ機能を無効にする設定値の追加。詳細は[こちら](/ja/config)の『「選択肢(他のテーブルへの参照)」「ユーザー」「組織」のデータ検索ダイアログ機能無効化』参照
1. 不具合修正
    - 「選択肢(他のテーブルへの参照)」「ユーザー」「組織」のデータ検索ダイアログで、項目が表示専用時でも、検索ボタンが表示される不具合の修正
    - ユーザーの新規作成、データインポートによるバリデーションの不具合修正
    - パスワード期限切れや、初回ログインによるパスワード再設定時にエラーが発生した場合の制御修正
    
    

## v3.4.1 (2020/07/13)
1. 機能追加
    - 「選択肢(他のテーブルへの参照)」「ユーザー」「組織」のデータ入力時に、データ検索ダイアログ機能の追加。対象テーブルの一覧から検索して、データを選択できるようになります
    - プラグイン「ボタン」で、一覧画面にボタンを表示時に、一覧のチェックしたデータを取得する機能の追加。詳細は[こちら](/ja/plugin_quickstart_button)
    - プラグイン「ボタン」で、独自のボタンを表示する機能の追加。詳細は[こちら](/ja/plugin_quickstart_button)
    - テーブル毎のデータ自動共有設定で、列に設定したユーザー・組織と、データ共有設定を同期する設定の追加
    - データ詳細画面の添付ファイルで、複数ファイルを一括でアップロードできるよう修正
1. 不具合修正
    - 検索先のテーブルの「見出し列」の登録が0件の場合、「選択肢(他のテーブルへの参照)」列のフリーワード検索がヒットしない不具合の修正
    - テーブルの「画面からの変更不可」設定で、「新規作成を不可・インポートを可」にした場合に、インポートが正常に完了しない不具合の修正
    - 集計ビューで、グループ列で「ワークフローステータス」を選択していた場合に、データ一覧表示時に、常に開始時ステータス名になる不具合の修正
1. その他
    - データ一覧画面・データ詳細画面の内部記述を修正しました
    - 役割・権限周りの概要マニュアルを追加してします。[こちら](/ja/permission)をご確認ください
    - その他、細かい修正
    


## v3.4.0 (2020/07/03)
1. 機能追加
    - 外部ポータルサイト向け設定の追加。組織外のユーザー情報を、各ユーザーが閲覧できなくすることができます。詳細は[こちら](/ja/multiuser)
    - テーブル毎のデータ自動共有設定追加。データ保存時、値として設定されている組織またはユーザーに、自動的にデータを共有することができます。詳細は[こちら](/ja/table?id=データ自動共有設定)
    - カスタム列の「ユーザー」「組織」設定で、そのテーブルにアクセスできないユーザー・組織も、選択肢の候補に表示できるオプションの追加
    - ヘッダーやデータ一覧画面の検索バー、APIによるデータ検索で、検索対象列を選択するように変更(パフォーマンス対策)
    - 複数行テキストをhtml表示時、本文に半角スペースを含んでいた場合、タグによる余白を出力するよう変更
    - 列の新規作成時、「見出し列」に追加できるよう機能修正
    - フォームの決定ボタンを、「送信」から「保存」に変更
    - 「作成を続行する」「編集を続ける」チェックボックスを行ってからデータを保存した場合、チェックボックスを維持するよう機能変更
1. 不具合修正
    - 集計ビューで、「集計データの明細を表示する」表示でエラーになる不具合の修正
1. その他
    - 「Exmentがインストールされているか」の判定を一部修正しました
    - Lint対応中(今後のエラー確認のための自動テストを、更に細部までできるよう準備を進めています。)
    - その他、細かい修正

## v3.3.2(2020/06/25)
1. 機能追加
    - APIの「カスタムデータ検索(列指定)」にて、LIKE検索の追加。ならびに、OR検索の追加。詳細は[こちら](https://exment.net/reference/ja/webapi.html#operation/get-values-query)
    - ビューを使用し、データを取得するAPIの追加。詳細は[こちら](https://exment.net/reference/ja/webapi.html#operation/get-view-values)
    - 組織など、自分自身への参照のあるテーブルの場合、参照先の登録で、自分を含まないよう修正
1. 不具合修正
    - TOPページのダッシュボードで、グラフが表示されない不具合の修正
    - SSOログイン時、ユーザー情報を更新しない設定であっても、値の重複、「一意」列の値の変更ができないバリデーションが原因で、エラーが発生する不具合の修正
    - 1:nリレーションをもつフォームで、子データにデータが100件以上ある「選択肢(他のテーブルへの参照)」を追加した時、選択肢が表示されない不具合
    - APIで、必須＆初期値が設定されている列があった場合に、データの新規作成時にその列を含めていなくても、必須エラーにならずに空で登録される不具合の修正
    - その他、細かい修正


## v3.3.1(2020/06/23)
1. 機能追加
    - 親子・参照関係のあるテーブルへのカスタム列（別テーブルを参照する選択肢）が、同一のフォームに存在する場合に、親項目を選択することで、その親に紐付く子項目のみ自動的に絞り込まれる機能の拡張。詳細は[こちら](/ja/form#関連絞り込み設定)
    - データ一覧画面の「フィルター」項目を、非同期で呼び出すよう変更。※選択肢一覧を取得するのに時間がかかるので、必要な場合のみレンダリングするように機能修正
1. 不具合修正
    - 「カスタム列（別テーブルを参照する選択肢）」に関する累積の不具合の修正。特に、「複数選択を許可する」を行っていた場合の不具合を修正
    - 役割グループの説明文が更新されない不具合の修正
    - 子テーブルがある場合に、親テーブルを削除できないよう修正
    - 通知されたことのあるカスタムテーブルを削除すると「通知一覧」表示でエラーになる不具合の修正
    - 「見出し」などの項目をフォームに設定時、詳細画面表示に最後の内容しか表示されない不具合の修正
    - その他、細かい修正


## v3.3.0(2020/06/14)
1. 機能追加(SSO)
    - LDAP認証、SAML認証の追加。詳細は[こちら](/ja/login_setting)
    - SSOログイン設定を画面から行えるよう機能追加
    - SSOログインで、事前にログインテストを行うことができるようになりました。疎通確認などでご利用ください
    - 事前にユーザーを追加していなくても、SSOからの初回ログイン時に、Exmentにユーザーを追加する設定の追加
    - ログインしたユーザーのドメインによって、ログインを拒否する設定の追加
    - 初回ログイン時のみ、設定した役割グループに自動的に紐付ける機能の追加
    - カスタム列「1行テキスト」の「使用可能文字」オプションに、「ドット」を追加
1. 機能追加(その他)
    - 通常アカウントで、初回ログイン時、パスワード変更を求める設定の追加
    - [ユーザービュー](/ja/view)、[ユーザーダッシュボード](/ja/dashboard)の共有機能の追加
    - 「システム設定」関係の画面で、ダイアログを表示するボタンを追加
    - その他、多数の細かい修正



## v3.2.8(2020/06/10)
1. 機能追加
    - カスタムデータ画面で、「テーブル詳細」「ビュー変更」ボタンを非表示にする設定値の追加。詳細は[こちら](/ja/config?id=カスタムデータ画面の「テーブル詳細」ボタン非表示)
1. 不具合修正
    - Edgeでデータエクスポート時に、ファイル名の日本語が文字化けする不具合の修正
    - データのエクスポート時に、リレーション設定により文字列「親テーブル名_小テーブル名」が合計31文字以上になった場合にエラーになる不具合の修正
    - 列種類「選択肢」で、複数選択「YES」の設定で、ビュー表示条件「検索値を含まない」にした場合に、正常にフィルターされない不具合の修正
    - その他、細かい修正
1. その他
    - テンプレートインポート(Excel)の修正
    

## v3.2.7(2020/06/01)
1. 不具合修正
    - 役割グループの一覧画面が正常に表示されない不具合の修正

## v3.2.6(2020/05/29)
1. 不具合修正
    - 集計ビューの設定画面で、検索インデックスが設定されていない「選択肢 (他のテーブルの値一覧から選択)」の参照先が表示されていた不具合の修正
    - ビュー条件で、「いずれかの条件に一致」設定で、ワークフローのステータスを選択していた場合に、有効に動作していなかった不具合の修正
    - ビュー設定の「表示件数」が有効でない不具合の修正
    - 「複数列を許可する」がYESの列、ならびに選択肢系の列で、CSV、値が数値での取込不具合の修正
1. その他
    - 一部のエンドポイントで、URLを直接入力した場合に、編集画面へリダイレクトする処理を追加
    - ログインユーザーの一括インポート機能のマニュアルを追加。詳細は[こちら](/ja/user?id=ログインユーザー情報の一括インポート)


## v3.2.4(2020/05/22)
1. 機能追加
    - csvデータのエクスポート時、BOMを追加できるようになりました。(Excelで開いても文字化けが発生しません。) 設定方法は[こちら](/ja/config?id=csv形式のエクスポート時、bomを追加)
1. 不具合修正
    - データのバックアップ時、「バックアップ世代を残す」設定になっていた場合に、バックアップのloadingが終了しない不具合の修正


## v3.2.3(2020/05/18)
1. 不具合修正
    - 2件以上プラグインをインストールしている場合で、プラグインのボタン・トリガー・バッチ・エクスポートを実施した場合の不具合修正


## v3.2.2(2020/05/14)
1. 機能追加
    - バックアップのファイル名を変更できる機能の追加
    - データインポート時のパフォーマンス改善
    - データインポート時、ファイル・画像列のURLで、すでに「files」テーブルに対象の画像があれば、インポート時に自動的に紐付けるよう機能修正(データ移行時の最適化)
    - かんたんインストール時に、MySQL8.0.0以上でエラーを表示する機能追加
1. 不具合修正
    - 集計ビューで、グループ列で「ワークフローステータス」を選択していた場合に、ダッシュボード表示時に常に開始時ステータス名になる不具合の修正
    - 集計ビューで、グループ列「ワークフローステータス」を選択していた場合に、データ一覧から「集計データの明細を表示する」を表示時にエラーになる不具合の修正
    -  mysqldump v8.0.Xの一部のバージョンで、バックアップが正常に完了しない不具合の修正。[参考](https://serverfault.com/questions/912162/mysqldump-throws-unknown-table-column-statistics-in-information-schema-1109)
    - 通知設定で、有効化していないワークフローを通知対象に選択できた不具合の修正
    - 通知バー詳細画面で、対象データの表示文言が崩れる場合がある不具合の修正
1. その他、細かい修正    


## v3.2.1(2020/05/07)
- ダッシュボードのデータ一覧の表のtdタグに、列名のクラスを追加するよう修正
- データインポート時、カスタム列の「ファイル」「画像」にて、URLの対象のファイルが存在すれば、取り込みを行えるよう修正
- プラグインをインストールしていない場合、役割グループ保存時にエラーが発生する不具合の修正
- [Develop](https://github.com/exceedone/exment/blob/master/Develop.md)での開発時、exment:publishコマンド実施時にエラーが発生する不具合の修正
- その他、細かい修正

## v3.2.0(2020/05/05)
- ビューの表示条件、フォームの切り替え条件、ワークフローのアクション設定条件で、「いずれかの条件に一致」を選択できるよう機能追加 
- データ保存時、2値の比較バリデーションを、画面から設定できる機能の追加。詳細は[こちら](/ja/table?id=_2つの列を比較)
- 「テーブル詳細設定」「インポート・エクスポート」「ビュー設定変更」を、ダイアログを表示する形式に変更
- プラグインの役割権限管理機能の追加。詳細は[こちら](/ja/plugin?id=役割権限管理)
- プラグインの種類に「エクスポート」の追加。詳細は[こちら](/ja/plugin_quickstart_export)
- プラグインの種類で、「トリガー」を非推奨とし、代わりに[ボタン](/ja/plugin_quickstart_button)、[イベント](/ja/plugin_quickstart_event)を追加
- プラグインの種類「スクリプト」で、「画面読込時」、「ダッシュボード読込完了時」イベントを追加。詳細は[こちら](/ja/plugin_quickstart_script)
- APIのデータ一覧取得時、"label"値をデフォルトでは取得しないよう変更
- カスタム列の種類「1行テキスト」の設定「使用可能文字」で、独自のオプションを追加できる機能を追加。詳細は[こちら](/ja/additional_available_characters)
- その他、細かい修正


## v3.1.14(2020/05/01)
- (バージョン採番ミス。中身はv3.1.13と同様。)

## v3.1.13(2020/05/01)
- カスタム列の種類が「ファイル」「画像」で、「必須」設定にしていた場合で、データの更新時にファイルを添付してなかった場合にエラーが発生する不具合の修正
- キャッシュを有効時に、「ユーザー」画面で「役割グループ」を設定時に、キャッシュがリフレッシュされない不具合の修正
- プラグインの種類「スクリプト」が、F5で実行時に読み込まれない不具合の修正
- カスタム列の設定「1度のみ入力」のバリデーションの強化
- その他、細かい修正


## v3.1.12(2020/04/20)
- ワークフロー実行時に、「次の作業ユーザー」に編集権限を付与するオプションの追加。アクション設定画面に追加されています。
- APIに、「テーブル名・列名を指定してのカスタム列情報取得」追加
- プラグイン(ページ)で、管理者以外での権限の不具合修正。ならびに、権限処理の最適化
- バルクインサート(データ大量追加)機能で、Linux実行時のファイルパスの修正
- その他、細かい修正

## v3.1.11(2020/04/10)
- パラメータ設定で、列種類が「日付」「日時」のときの、出力時のフォーマット形式の修正
- プラグイン種類「ドキュメント」で、ボタン名の設定が有効にならない不具合の修正
- その他、細かいリファクタリングなど実施

## v3.1.10(2020/04/05)
- 排他制御の追加。画面またはAPIからのデータの更新時、他のユーザーが更新していた場合に、エラーメッセージを表示します
- APIの認証方式に、「APIキー」を追加。バッチからの認証時、ID・パスワードを使用しなくても、APIを実行できます。詳細は[こちら](/ja/api)
- APIに、「ドキュメント(添付ファイル)一覧の取得」「ファイルの削除」追加。ならびに、「ファイルのダウンロード」について、ファイル名を指定したエンドポイントの追加
- 役割グループの権限に、「APIアプリの全体管理」「APIアプリの管理」を追加
- データ一覧画面のフィルターで、「ID」「作成日時」「更新日時」を非表示にするオプションを、システム設定画面に追加
- Windowsの場合のファイルパス文字列を、「\」から「/」に変更（Linuxと統一）。ならびに、これまで登録していたデータのパッチ実施
- その他、細かいリファクタリングなど実施

## v3.1.9(2020/04/02)
- ヘッダーの検索バー、ならびにカスタムデータ一覧の検索フォームで、「選択(他のテーブル)」などの値を検索できるよう対応
- 大量データ登録(バルクインサート)に対応。詳細は[こちら](/ja/data_bulk_insert)
- データ詳細画面でも、フォーム表示条件を有効に変更
- その他、不具合修正

## v3.1.8(2020/03/27)
- インストール時、PHP7.4を使用していた場合にエラーを表示するよう修正
- メニューに設定していたユーザーが、テーブルを削除した場合で、管理者でないユーザーがログイン時にエラーになる不具合の修正（過去バージョンでテーブルを削除していた場合に発生）
- カスタム列設定で「1度のみ入力」設定、カスタムフォームで「隠しフィールド」でない設定をしていた場合に、編集時にエラーが発生する不具合の修正
- APIのカスタムデータ削除で、複数データの削除時の不具合修正
- その他、細かい修正

## v3.1.7(2020/03/25)
- カスタムビュー、通知、ワークフロー一覧画面において、システム管理者がスクリプトタグを入力した場合に発生する、クロスサイトスクリプティング発生の不具合修正
- データのインポートにおいて、一度にインポートできる最大件数の設定(非常に問い合わせが多い内容でしたので、1000件までと制限を設定させていただきました。)
- APIのデータ取得時、取得するデータの形式を変更するクエリを追加
- その他、細かい修正

## v3.1.6(2020/03/22)
- ダッシュボードに、「HTML」ならびに「エディター」BOXの追加。「ダッシュボード」の設定から、「システム」を設定することで設定できます。詳細は[こちら](/ja/dashboard)
- 通知機能に、遅延実行のサポート。詳細は[こちら](/ja/additional_queue) ※上級者向け機能です
- ワークフローの集計を行った場合の、一覧画面の不具合修正
- ダッシュボードの行数を5以上に設定した場合の不具合修正
- その他、細かい修正

## v3.1.5(2020/03/18)
- データ一覧画面で、表示しているビューを用いてのエクスポート機能の追加。詳細は[こちら](/ja/data_import_export)  
※現在、データエクスポート・インポートのメニューが、非常に縦長になっています。不要な項目がある場合は、[設定値](/ja/config?id=インポート・エクスポート)により、非表示にすることができます。
- ヘッダー右の通知で、通知が追加された場合にベルが揺れるよう修正
- リレーション、テーブル参照を行っているときのテーブル削除について、削除チェックの強化
- その他、細かい修正

## v3.1.4(2020/03/07)
- 検索インデックスの件数を、configから変更できるように変更
- データ一覧画面のフィルター項目の件数を、左右のバランスを取るように変更
- その他、細かい修正

## v3.1.2(2020/03/02)
- データ一覧画面でのパフォーマンス改善<br />※データ一覧取得APIで、列"label"を使用していた場合、2020/04/30以降、デフォルトでは取得できなくなります。詳細は[こちら](/ja/additional_api_label)に従って、追加を行ってください。
- [パラメータ](/ja/params)に「now」追加
- 日付系のカスタム列で、必須、１度のみ入力、作成時に実行日時を登録の設定の場合に、データが保存できない不具合の修正
- プラグインの「トリガー」などをアップロード後、対象テーブルを設定していない状態でデータ一覧画面に遷移した場合に、エラーが発生する不具合の修正


## v3.1.1(2020/02/26)
- プラグイン(トリガー)のトリガー条件に、通知の実行前・実行後の追加
- それに伴い、通知の項目に「通知名(英数字)」の追加

## v3.1.0(2020/02/22)
- 論理削除データの復元機能の追加。詳細は[こちら](/ja/deleted_data)
- データAPIで、画像・ファイル列へファイル保存機能の追加。詳細は[こちら](https://exment.net/reference/ja/webapi.html#operation/post-values)
- Excelファイルからのテンプレートのインポート機能に対応。詳細は[こちら](/ja/template#import-excel)
- システム設定画面を、「基本設定」「詳細設定」に分けるよう変更
- その他、細かな修正

## v3.0.22(2020/02/21)
- テストメール送信機能の追加。詳細は[こちら](/ja/mailsend_setting)
- データのインポート時、ユニークキーをカスタム列で設定した場合に、正常に取込が行われない不具合の修正
- その他、細かい修正

## v3.0.21(2020/02/16)
- データのエクスポートで、「親データのID」、「ユーザー」「組織」「選択肢 (他のテーブルの値一覧から選択)」の場合、出力する値をid以外で出力できる機能の追加。詳細は[こちら](/ja/data_import_export?id=エクスポート時の、出力値の変更)
- データのインポート、エクスポートで、ファイルの種類csv,xlsxを無効にする設定の追加。詳細は[こちら](/ja/config?id=インポート・エクスポート)
- その他、細かい修正

## v3.0.20(2020/02/12)
- プラグインのAPIで、実行時のスコープ不具合の修正

## v3.0.19(2020/02/10)
- 列が「選択肢」「選択肢 (値・見出しを登録)」で、複数選択を許可した場合に、データ一覧画面でエラーが発生する不具合の修正
- ワークフローのアクションで、ユーザー・組織をアクション対象に指定し、その後そのユーザー・組織を削除した場合、ワークフローのアクション設定画面でエラーが発生する不具合の修正
- テンプレート一覧が正常に取得出来なかった場合に、ログを出力するよう修正
- 初回インストール時の設定画面で、不要な内容が表示されていた不具合の修正(システム設定画面で管理する内容)
- バックアップ実行時、正常にバックアップ完了しているがエラーメッセージが表示される場合がある不具合の修正
- その他、細かい修正


## v3.0.18(2020/01/30)
- APIの「データ新規追加」機能で、リレーションが1:nでのn側のテーブルのデータ登録時、親データ(parent_id)を指定する機能の追加。詳細は[こちら](https://exment.net/reference/ja/webapi.html#operation/post-values)
- パラメータで、列「選択肢 (他のテーブルの値一覧から選択)」の、参照先のテーブルの値を表示できるよう修正
- プラグインのスクリプト、スタイル、ページで、HTML読み込みの最後にjsとcssを読み込むよう修正
- テーブル拡張設定の「画面からの実行不可設定」からエキスパートモードでなくても表示するよう修正
- システム設定の「組織管理を使用する」をNOにした場合、パスワードポリシーやIPフィルタ設定が表示されない不具合の修正
- 通知機能で、条件ビューが正常に動作しない場合がある不具合の修正
- 通知機能で、ログインしていない状況からのデータ登録時に、正常に通知されない不具合の修正
- その他、細かい修正

## v3.0.17(2020/01/24)
- 「ユーザー」と「組織」が同時にフォームに内にあった場合の、リレーション不具合の修正
- フォーム登録後にリレーションを削除した場合に、親子フォームが残ってしまう不具合の修正。  
※過去に削除したリレーションで、フォームが残ってしまっている場合、[こちら](/ja/patch/remove_deleted_relation)で削除してください。
- ユーザー列と組織列で、連携設定を行った場合にエラーが発生する不具合の修正
- GoogleアカウントでSSOログインを行った場合に、正常に画像を取得できない不具合の修正。詳細は[こちら](/ja/patch/sso_google)

## v3.0.16(2020/01/17)
- カスタムビューの並べ替え設定の修正

## v3.0.15(2020/01/16)
- ファイルをアップロードしてのリストアの不具合修正
- カスタム列を削除時の不具合修正
- プラグイン(ページ、ドキュメント)が正常に表示されない場合がある不具合の修正
- その他、細かな修正

## v3.0.14(2020/01/09)
- ダイアログの仕様を一部修正(Docurain対応に伴い)

## v3.0.13(2019/12/27)
- 列種類が「ユーザー」の場合、初期値にログインユーザーを設定するオプションの追加
- APIのカスタムデータ削除で、複数件の削除に対応
- その他、細かな修正

## v3.0.12(2019/12/23)
- 古いバックアップのファイルを削除する処理を修正
- その他、細かな修正

## v3.0.11(2019/12/17)
- HTTPログが保存されていなかった不具合の修正
- パスワードリセットメールが正常に送信されなかった不具合の修正
- リストア時、対象がローカルの場合に、何も実行されず終了する不具合の修正
- 「HTMLのレスポンスの改行コードを削減する処理」を、オプションとして追加。詳細は[こちら](/ja/config?id=httpレスポンス内の改行コード削除)

## v3.0.10(2019/12/12)
- ダッシュボードの最新バージョンを表示しないオプションの追加。詳細は[こちら](/ja/config?id=ダッシュボードの最新バージョン通知無効)
- API実行時に、実行ログを保存する処理の追加
- APIでカスタムデータの新規作成・更新時、履歴が正常に表示されない不具合の修正。詳細は[こちら](/ja/patch/api_revision)
- ワークフローのメール通知で、ワークフローのパラメータが正常に表示されない不具合の修正
- その他、細かな修正

## v3.0.9(2019/12/09)
- 「HTMLのレスポンスの改行コードを削減する処理」を無効化。テキストエディタの改行ができなくなるなど、いくつかの問題が発生したため
- ユーザーが複数の組織に所属していた場合のパフォーマンス改善

## v3.0.8(2019/12/07)
- ファイルを、ローカルサーバーでなく、別サービス(FTP、SFTP、AWS S3、Azure Blob)へのアップロードに対応。詳細は[こちら](/ja/additional_file_saveplace)
- Webサーバーの冗長化に対応
- IPフィルター設定機能の追加。Web画面ならびにAPIで、実行できるIPアドレスをホワイトリストで登録できます。詳細は[こちら](/ja/additional_ip_filter)
- APIに、ワークフロー、ならびに通知機能追加
- APIに、カスタムデータ検索(列指定)を追加
- 一部のAPIに、子データ一覧を一括で取得する「expand」オプション追加
- 一部のAPIにオプション追加
- HTMLのレスポンスの改行コードを削減する処理の追加
- プラグインの「トリガー」で、トリガー種類に「ワークフロー実行前」「実行後」を追加
- カスタムデータ一覧で、虫眼鏡による検索後、フィルタを実施した場合に、虫眼鏡による検索値が残ったままになる不具合の修正
- アップロード済のテンプレートファイルを削除する処理の追加
- 一部機能の自動テストの追加
- その他、細かな修正

## v3.0.7(2019/11/29)
- カスタム列がユーザーの場合で、カスタムデータを保存時に、エラーが発生する場合がある不具合の修正

## v3.0.6(2019/11/28)
- ファイルのダウンロードが正常に完了しない不具合の修正

## v3.0.5(2019/11/28)
- ダッシュボードで、ビューを削除後にダッシュボード設定画面を開くと、エラーが発生する不具合の修正
- 1対多のフォームで、自動計算と-+ボタンが同時にある場合、-+ボタンをクリック時に、自動計算が他の行で実行されていた不具合の修正
- プラグイン「トリガー」で、ボタンクリック時、予期せぬエラーが発生していた不具合の修正
- 列種類が「テキストエディタ」で必須項目にすると、フォームが送信できない不具合の修正
- カレンダービューの設定画面で、保存後に設定を再表示すると、選択済みの項目が正常に表示されない不具合の修正
- 多言語翻訳漏れを修正、並びに未翻訳項目の一覧取得コマンドの追加
- その他、細かな修正

## v3.0.4(2019/11/25)
- カスタムデータの保存時に、所属しているログインユーザーの組織にも、自動的に共有される設定を追加。詳細は[こちら](/ja/organization#kyouyu_jidou)
- 組織の階層設定を行ったときに、役割グループの組織の権限、ならびにカスタムデータの組織の共有で、親組織、子組織を参照するかどうかの設定を追加。詳細は[こちら](/ja/organization#kaisou_syurui)
- [組織のマニュアル](/ja/organization)を追加
- その他、細かな修正

## v3.0.3(2019/11/22)
- 大量データのエクスポート時のパフォーマンス改善
- タイムアウトのロジック修正
- カスタムビュー設定で検索条件が表示されない不具合の修正
- カスタムデータ一覧のAPIで、orderbyを指定したときに、次のページで重複して表示される場合がある不具合の修正

## v3.0.2(2019/11/20)
- リスト時、キャッシュを削除する処理の追加
- メニューに登録できるURL文字数を、50文字まで→2000文字までに修正 ※v3.0.1でExmentを初回インストールした方は、[こちら](/ja/patch/menu_uri_length)で修正をお願いします
- APIによるデータ登録時、データ作成者IDと更新者IDが登録されていない不具合の修正
- メニュー表示時に、設定により正常に表示されない不具合の修正

## v3.0.1(2019/11/15)
- テンプレートが出力出来ない不具合の修正
- 複数列の主キーバリデーションでエラーが発生していた不具合の修正
- カスタムフォーム設定画面で、ユーザー・組織がデータ連動設定に対応していなかった不具合の修正
- データ詳細画面、編集画面でレイアウト崩れが発生していた問題の修正。ならびにスマートフォンの一部最適化

## v3.0.0(2019/11/13)
- **ワークフロー機能に対応しました。** 詳細は[こちら](/ja/workflow_setting)
- 複数のフォーム設定に対応。条件によって使用フォームを切り替えられます
- キャッシュの設定に対応しました。詳細は[こちら](/ja/additional_cache)
- データ詳細画面とデータ編集画面で、IDや更新日時などの表示方法の変更
- プラグインに「バリデーション」追加
- 一覧の行をクリックしたときに、ページ遷移を行わない設定の追加
- パフォーマンス改善。HTMLのレスポンスで、不要な空白などを削除する処理を追加
- API実行時でエラー発生時に、エラーメッセージとエラーコードを返却するよう変更
- 各テーブルごとに、インポート・エクスポートの有効・無効を切り替えられる機能の追加。エキスパートモードの設定が必要です
- フォームに「拡張HTML」追加。他の値をHTMLに埋め込むことができます
- データエクスポート時の、メモリ解放処理の追加
- n:nリレーションがある場合、フォーム設定画面で保存時にエラーが発生する不具合の修正
- 列設定で、「選択肢を絞り込む」がYESの設定を行ったとき、データの編集画面で、保存済みの値が選択されず空になる不具合の修正
- その他、細かい修正


## v2.1.12(2019/11/02)
- IE11でアクセスを行った場合、エラーを表示する機能の追加
- データのインポート時、「選択肢 (他のテーブルの値一覧から選択)」でエラーが発生する場合がある不具合の修正
- データのエクスポート時、1文字目が「=」の場合にエクスポートに失敗する不具合の修正
- その他、細かい修正

## v2.1.11(2019/10/28)
- データ詳細画面で「隠しフィールド」を非表示にするオプションの追加
- 添付ファイルを、アップロード者以外が削除できないようにするオプションの追加
- データインポート時の処理を一部最適化

## v2.1.10(2019/10/25)
- ビュー一覧で、全件ビューが存在しない場合、既定のビューからカスタム列を複製するように変更
- カスタムデータ一覧内の検索フォームにて、データ検索ができない不具合の修正

## v2.1.9(2019/10/17)
- データ検索ができない不具合の修正

## v2.1.8(2019/10/16)
- メニューに、カスタムデータを新規作成するURLを入力した場合に、管理者以外のユーザーで権限がないエラーになる不具合の修正
- 大量データのエクスポート時に、タイムアウトが発生する問題の修正
- データのインポートで、カスタム列がテーブル参照の場合に、必須項目でない場合かつデータが未入力の場合に、エラーが発生する不具合の修正
- パフォーマンス改善。データベースへのアクセス数を削減しました
- その他、細かい修正

## v2.1.7(2019/10/02)
- パスワードポリシーの追加。過去のパスワードを登録できないようにする制御や、一定日付経過後に強制的にパスワードを変更させる機能の追加
- データ一覧のフィルターで、「空（値がない）」データのみの絞り込み機能を追加
- 「API利用」「データ検索の方法(前方一致・部分一致)」を、システム設定画面から変更できるように修正
- OAuth認証を行った時、プロバイダのアクセストークンを取得できるよう修正
- APIのカスタムデータ一覧取得で、書き込み権限が必要だった不具合の修正
- 日付列を対象に月毎・日毎・曜日毎で集計すると、エラーが発生する不具合の修正
- カスタムビューのデータ一覧表示で、並べ替え設定が、ダッシュボード画面で正常に動作していなかった不具合の修正
- データ一覧の「作成日時」「更新日時」の絞り込みで、同じ日付内での絞り込みが正常に出来ない不具合の修正
- データのインポート時、カスタム列が「選択肢 (他のテーブルの値一覧から選択)」「ユーザー」「組織」を含んでいた場合に、パフォーマンスに影響が極端に遅かった不具合の修正
- APIのカスタムデータ新規作成・更新時、「findKeys」が、「ユーザー」「組織」の場合に正常に実行されなかった不具合の修正
- その他、細かい修正

## v2.1.6(2019/09/24)
- 「複数列を許可する」を選択時に、正常に値を保存できない不具合の修正

## v2.1.5(2019/09/20)
- 操作ログが表示されない場合がある不具合の修正
- APIのカスタムデータ新規作成時に、一定件数以上の同時保存でエラーが発生する処理の追加
- 設定値のキーの誤りの修正
- その他、細かい修正

## v2.1.4(2019/09/18)
- 通知先に、SlackとMicrosoft Teamsを対応
- 通知でファイル送付を行う際に、パスワード付きzip化して送付する機能を追加
- カスタム列が小数の時、パーセント形式で表示する機能を追加
- プラグインの種類に「ダッシュボード」「インポート」を追加
- プラグインの種類「トリガー」の内部処理を修正
- 複数のプラグイン種類を、1つのzipファイルで実行できるように変更
- API設定を画面から変更できるように変更
- 管理者機能で、操作ログ一覧を表示する機能を追加。メニューから追加できます
- APIのカスタムデータ一覧取得に「count」「orderby」の追加
- APIのカスタムデータの一括新規作成に対応
- 日付の表示形式の変更に対応
- システム管理者が、作成済みのユーザービュー・ユーザーダッシュボードを、システムビュー・システムダッシュボードに変更できるよう修正
- 設定により、ユーザービューもしくはユーザーダッシュボードを作成させない機能の追加
- 計算式に、子テーブルの項目の合計値に対応
- 組織一覧ページで、階層表示をデフォルトではオフに変更。オンにする場合、[こちら](/ja/config?id=組織一覧ページで階層表示を行う)の設定を行ってください
- データコピーで発生する不具合の修正
- ダッシュボードにビューを表示していた場合で、メニューからデータ一覧の表示を行った時に、常にダッシュボードに表示していたビューが表示される不具合の修正
- インポート時、主キーを変更した場合に、更新が正常に行われない不具合の修正
- メニュー画面で、メニュー名編集を行った時にエラーになる不具合を修正
- フォーム設定画面で、「すべて項目に追加」を実施した場合に、ドラッグ＆ドロップが正常にできない不具合の修正
- その他、細かい修正

## v2.1.3(2019/09/09)
- 管理者でないユーザーが、ユーザー一覧を表示した時に、特定の条件でエラーが発生する不具合の修正
- 役割グループ設定の一部文言を修正

## v2.1.2(2019/09/06)
- カスタム列設定の「計算」設定で、選択テーブルも候補として選択できるように修正
- カスタム列設定で「必須」かつ「1度のみ登録可能」な設定を行っていた時に、データフォームで、必須でなくなる不具合の修正
- 通知設定を行っているカスタムテーブルで、テーブルそのものを削除した時に、通知画面が開けなくなる不具合の修正。※すでに開かなくなってしまっている方は、[こちら](/ja/patch/remove_deleted_table_notify)を実行してください。
- その他、細かい修正

## v2.1.1(2019/09/03)
- 通知の確認でエラーが発生する場合がある不具合の修正
- メール通知で、添付が出来ない不具合の修正

## v2.1.0(2019/08/24)
- プラグイン「スクリプト」「スタイル」に対応。ならびに、プラグイン「ページ」の仕様変更
- データの一括更新に対応。複数データを、一覧画面のチェックボックスから、同時に更新することができます
- データ一覧画面で、列の幅設定に対応。ならびに横スクロールによる画面表示に対応
- データ一覧画面で、文字列が長すぎる場合に短縮する処理の追加
- データビューで、カスタム列が「選択肢 (他のテーブルの値一覧から選択)」の場合に、参照先の列を表示できるよう修正
- プラグインとテンプレートをアップロードするファイルパスの変更。storageフォルダ内に変更を行いました
- データのコピー設定で、親子関係のテーブルがあった場合のコピー処理不具合の修正
- 2段階認証に必要なパッケージを、依存関係から削除（手動でパッケージのインストールを行う方式に変更）
- その他、軽微な修正

## v2.0.6(2019/08/22)
- メニューの「カスタムURL」で、システム管理者以外が表示されない不具合の修正

## v2.0.5(2019/08/20)
- カスタム列が「エディタ」「複数行テキスト」などの場合で、入力文字列によってビュー表示時にエラーが発生する不具合の修正

## v2.0.4(2019/08/08)
- カスタム列が「ユーザー」「組織」「選択肢（他のテーブルへの参照）」で、件数が100件以上の場合、データ一覧の「フィルタ」で、選択肢が表示されない不具合の修正

## v2.0.3(2019/08/08)
- カスタム列が「1行テキスト」の時に、過去に保存したデータの値を、入力候補として表示する設定の追加
- カスタム列設定で、1度のみ入力できる設定の追加。一度入力して保存することで、その後は編集できなくなります
- 「ユーザーコード」「組織コード」「メールキー」を編集不可に変更
- カスタム列が「選択肢(テーブル)」の時、初期選択候補は表示させず、常にデータベースから検索させる設定の追加
- データのインポート時のバリデーション、エラーメッセージ、取込時の初期値設定の強化
- データのエクスポートで、列種類が「画像」「ファイル」のとき、そのファイルをダウンロードするURLを出力する方法に変更
- ダッシュボードのチャートで、見出しの表示方法の変更
- カスタムビューの表示条件フィルタで、「含む」「含まない」の追加
- javascriptをES5からES6に変更
- 通貨にユーロの追加
- 選択肢ライブラリの日本語表示に対応
- データのフィルタで、n:nのリレーションの検索が出来ていなかった不具合の修正
- データのエクスポートで、1:nのリレーションのデータ出力が正常に出来ていなかった不具合の修正
- faviconの登録時で、ログイン後、まれにfaviconのみが表示される不具合の修正
- 子テーブルのデータ一覧画面で、親テーブルによるソートでエラーになる不具合の修正
- 権限管理を利用しない場合でも、フォームのユーザー一覧の選択肢で、すべてのユーザーが表示されない不具合の修正
- 一部のエラーメッセージが英語になる不具合の修正
- その他、軽微な修正

## v2.0.2(2019/08/01)
- カスタム列が「ユーザー」「組織」「選択肢（他のテーブルへの参照）」で、件数が100件以上の場合、参照先テーブルの編集権限がないと、データが表示されない不具合の修正

## v2.0.1(2019/07/31)
- 日付型、時刻型、日時型の列で、空欄で登録しても、現在時刻で登録される不具合の修正
- 日付型、日時型で、日付以外の値で登録できる不具合の修正
- カスタム列が「ユーザー」「組織」で、条件ビューを設定できるよう修正
- カスタムテーブル設定で、「全データの閲覧」をYESにした場合でも、選択肢に表示されない不具合の修正
- カスタムフォーム画面で、1:nのフォームで、必須エラー時に設定内容が維持されない不具合の修正
- その他、細かい修正

## v2.0.0(2019/07/26)
- 役割・権限管理方法を、役割グループによる管理に変更。詳細は[こちら](/ja/role_group)
- ヘッダーの右上に、通知を表示できる機能を追加。詳細は[こちら](/ja/notify)
- ヘッダーの右上で、リロードを行うボタンを追加
- データへのコメント・添付を実施時に、通知を実行できる機能を追加
- データを共有する機能を追加
- カスタムテーブル作成画面で、データ更新時の通知を追加できるよう修正
- 「ユーザー」の編集画面で、ログインユーザー・組織・役割グループ設定を行えるよう変更
- 「組織」の編集画面で、役割グループ設定を行えるよう変更
- 全件ビューの追加。データ検索画面で使用されます
- 条件ビューの追加。カスタム列が「選択肢 (他のテーブルの値一覧から選択)」の時に、表示する選択肢を、条件ビューによる絞り込みに対応
- カスタムフォームで、必須チェックを行う機能を追加。また、表示の最適化
- カスタム列が「日付」の時に、取込時のフォーマットが「yyyy/MM/dd」形式となる場合がある不具合の修正
- CSVによるインポートが正常に完了しない不具合の修正
- 画面からのリストアファイルをアップロードした時に、正常にリストアできない場合がある不具合の修正
- その他、細かい修正

## v1.4.2(2019/07/19)
- データの添付、プラグインによるドキュメント出力の不具合を修正

## v1.4.1(2019/07/17)
- バックアップ・リストアファイルが大きいファイルの時、メモリ超過のエラーが発生する不具合の修正
- 子テーブルにファイル・画像列を追加した場合に、正常にアップロードできない不具合の修正

## v1.4.0(2019/07/11)
- 2段階認証に対応。詳細は[こちら](/ja/login_2factor_setting)
- データ詳細画面から、対象のユーザーやEメールアドレスに、メールを送信する機能の追加。詳細は[こちら](/ja/notify)
- 一定の回数、ログインに失敗した場合、一定時間ログインできないよう修正
- システム設定画面で、メールのSMTP設定を行う機能の追加
- 通知の複製に対応
- 通知の送付先に設定できる項目に、Eメールアドレスなどの追加
- ユーザー設定画面で、自分のメールアドレスを変更できないよう修正
- システムでインストールしたテーブルと列の場合でも、一部の画面で削除できていた不具合の修正
- 選択肢で複数選択を許可していた場合でも、一部画面で1件しか取得できていない不具合の修正
- 画面のチェックボックスで、カスタムテーブルを削除できていた不具合の修正
- バックアップ時、.envファイルも保存するように変更
- リスト時、.envファイルの一部の値を置き換えるよう変更
- ダッシュボードの「チャート」のエクスポート・インポート時に発生する不具合の修正
- その他、細かな修正

## v1.3.4(2019/07/01)
- システム設定で、権限管理をNO→YESに変更時にエラーが発生する不具合の修正

## v1.3.3(2019/06/30)
- データ集計設定で、子テーブルの項目によるグループ化に対応
- データの見出しで、パラメータ設定による値の出力に対応
- カスタム列が「1行テキスト」の場合、正規表現によるバリデーションに対応。※エキスパートモードの設定が必要です
- データ一覧画面でフィルタ設定を行っていた時、データ編集画面またはデータ詳細画面から一覧画面に戻る場合に、フィルタを維持したまま戻るように変更
- リレーションを親子関係で登録していた場合で、子テーブルのフォームのイベントが正常に動作しない不具合の修正
- 画像、ファイルの保存時、日本語名が含まれていると、Linuxで文字化けする不具合の修正
- データビュー設定で、カスタム列が「時刻」でもグループ化できた不具合の修正
- システム設定の画像とユーザーのバナーが削除できない不具合の修正
- カスタム列が「画像」の場合で、サムネイルが表示されない不具合の修正
- フォーム設定で「表示専用」にしていても、一部フィールドで読み取り専用にならない不具合の修正
- [データ連動設定](/ja/form)が正常に動作していなかった不具合の修正
- カスタム列設定画面で、カスタム列種類を変更時に500エラーが発生していた不具合の修正
- プラグイン設定が「機能」で、設定画面が表示されない不具合の修正
- その他、細かい修正

## v1.3.2(2019/06/28)
- カレンダービューが表示されない不具合の修正

## v1.3.1(2019/06/27)
**v1.3.1では、特別な手順が必要です。[こちら](/ja/patch/index_hyphen)の手順で、更新を行ってください。**
- カスタム列設定で、列名にハイフンを含み、検索インデックスをYESにした場合に、正常にデータを保存できない不具合の修正

## v1.3.0(2019/06/22)
- かんたんインストールに対応。新規インストール時、画面から設定を行うことができるようになります
- アップデート用のバッチを配布開始しました
- カスタムデータ画面で、検索機能の追加。フリーワード検索をテーブルごとに実施できます
- カスタムビュー設定で、行の入れ替えを「↑」「↓」ボタンでできるように修正
- テーブルの見出し設定を、カスタムテーブルの拡張設定から変更するように仕様変更
- カスタムテーブルの拡張設定を、データ修正画面から遷移できるように変更
- ダッシュボードのパーツとして、Exmentの更新履歴を表示する機能の追加
- データ検索から、一覧画面を表示する際に、あらかじめ絞り込まれた状態で表示されるよう変更
- 社外サーバーへの通信許可を、画面から変更できるように修正(システム設定画面から変更できます)
- フリーワード検索時とダッシュボード表示の、既定の表示件数を変更できるように修正(システム設定画面から変更できます)
- ダッシュボードのデータ一覧で、集計ビューを選択した時に、集計ビューにならない不具合の修正
- その他、細かい修正

## v1.2.12(2019/06/22)
- v1.3.0以上にアップデートするための準備（バージョン管理システムの都合）

## v1.2.11(2019/06/20)
- バックアップの設定で、「データベース」のチェックを行っていないデータをリストア時、正常にリストアできない不具合の修正

## v1.2.10(2019/06/15)
- 集計ビューのグループ列で、「年毎」「年月毎」「年月日毎」「曜日毎」など単位での集計に対応
- 集計ビューのエクスポートに対応
- ダッシュボードの「カレンダー」「チャート」から、データ一覧を表示できるよう修正
- データインポート時のキー列指定で、列種類がユーザー- 組織の場合に正常に選択できない不具合の修正
- prefixを"admin"から空欄にしたときに、マニュアルのURLが常にダッシュボードになる不具合の修正
- その他、細かい修正

## v1.2.9(2019/06/13)
- 組織の「親組織」設定が正常にできない不具合の修正
- 組織の検索時、同じ結果が表示される不具合の修正
- カレンダービューで、選択したビュー設定と異なるビューが表示される不具合の修正

## v1.2.8(2019/06/11)
- バックアップ先を、FTPやSFTP、Amazon S3など、外部へ保存する処理の追加
- プラグインに「バッチ」機能追加
- データのインポート時、「親データのID」、「選択肢 (他のテーブルの値一覧から選択)」、「ユーザー」、「組織」の列を、参照先のカスタム列の値を指定できるよう機能追加
- ファイルアップロード時の上限サイズを表示するよう変更
- バックアップのリストア時、不要なカスタムデータ用のテーブルを削除するよう変更
- ダッシュボードで「チャート」の編集時に、エラーとなる不具合の修正
- その他、軽微な修正

## v1.2.7(2019/06/04)
- ユーザーダッシュボードに対応。システム管理者でないユーザーも、自分のダッシュボードを追加できます
- ユーザービューに対応。システム管理者でないユーザーも、自分のビューを追加できます
- 複数のユニークキーに対応。すべての列の値が同じ時に、エラーにすることができます
- ビューの複製機能追加
- カスタム列一覧で、必須、インデックス、ユニークを一覧表示
- ログインユーザー設定の画面表示ロジックを修正
- データのインポート時、「選択肢 (値・見出しを登録)」「選択肢 (他のテーブルの値一覧から選択)」「YES/NO」「2値の選択」「親のid」に入力した値を自動的に変換するように機能追加  
- フォーム内で「selct_table」となっている項目が2つ以上並んでいて、親子関係のとき、親の選択肢を選択した際に絞込が実施されるよう修正
- テーブルの削除時に、確認ダイアログに「delete me」と入力させる処理の追加
- データ出力で、フィルター検索を行っていた時でも、フィルター条件が行われず出力される不具合の修正
- カスタム列設定で、「計算式」を再度修正した場合に、正常に設定されない問題の修正
- その他、軽微な修正

## v1.2.6(2019/06/04)
- 列種類が「整数」「小数」「通貨」のいずれかで、カンマを含める値を保存した時に、正常に集計されない不具合の修正

## v1.2.5(2019/06/01)
**※v1.0.Xもしくはv1.1.Xからv1.2.Xへの更新は、特別な手順が必要です。[こちら](/ja/update/v1_2)の手順で、更新を行ってください。**
- MariaDBでインストールできない不具合の修正

## v1.2.4(2019/05/26)
- 新規インストールを行った場合、設定ファイルに誤りがあり、起動できない問題の修正

## v1.2.3(2019/05/25)
- カレンダービューの「週」「日」の追加
- カスタム列の「日付」「時刻」「日時」設定で、新規作成時または保存時、現在日時を自動的に設定するオプションの追加
- システム全体の、一覧の「表示件数」を追加。一覧表示時に、設定していた件数のデータが表示されます
- ビュー設定に一覧の「表示件数」を追加。ビュー表示時に、設定していた件数のデータが表示されます
- ヘッダーからの検索の検索パフォーマンス改善
- データの新規作成・更新での通知設定を行っていた場合、コメント・添付時も通知を行うように変更
- データの新規作成・更新での通知時、アクションを行った本人には通知しないよう変更
- .envファイルに「EXMENT_DEBUG_MODE=1」と保存時、実行したSQLをログ出力する機能の追加
- ビューで「作成ユーザー」「更新ユーザー」を表示時、そのユーザーの詳細情報をダイアログで表示するよう修正
- APIで認証エラーなどの発生時、エラーメッセージを返却するよう修正
- カスタム列設定で「既定のビューに追加」をYESにした場合に、既定のビューではなく最後に表示していたビューに列が追加される不具合の修正
- カスタム列の「計算」列設定を再度行った時に、設定が消える不具合の修正
- システム管理者でないユーザーが、他のユーザーの参照を行ったときに、権限エラーが発生する不具合の修正
- Linux環境でカスタム列の「日時」を使用していた時に、正常に保存できない不具合の修正
- データベースのjson型の列を保存時、フォーム内に存在しない列が削除される不具合の修正
- その他、細かな修正

## v1.2.2(2019/05/22)
- タイムゾーンが有効にならない場合がある不具合の修正

## v1.2.1(2019/05/21)
- プラグインのボタンが正常に表示されない場合がある不具合の修正

## v1.2.0(2019/05/18)
- カレンダービューに対応。データをカレンダー形式で表示することができます
- 削除に関するデータ構成を見直し。一部テーブルにおいて、論理削除を物理削除に変更
- 上記の削除キーの修正に伴い、テンプレート取込などで発生していた不具合の修正
- 初期設定の簡略化
- SQL Serverにプレ対応（制約あり。現在バックアップ・リストアができません）
- ビュー設定における、データ表示条件の設定の見直し。より適切に対象のデータを選択できるように対応
- 自動バックアップ時、保持する世代数を持てるように対応
- サイトのファビコン（アイコン）表示に対応
- 多言語対応漏れを修正
- 管理者以外でAPI認証ができない不具合を修正
- その他、細かな修正

## v1.1.8(2019/05/15)
**※v1.0.Xからv1.1.Xへの更新は、特別な手順が必要です。[こちら](/ja/update/v1_1)の手順で、更新を行ってください。**
- 関連ライブラリ(laravel-admin)のアップデートにより、正常に動作しなくなった、データの表示や、「変更フォーム」の修正

## v1.1.6(2019/05/04)
- プラグインをアップロード時、データ詳細を正常に表示できない問題の修正

## v1.1.5(2019/05/03)
- PHP7.3で正常に実行できない不具合を修正

## v1.1.4(2019/05/02)
- コメント機能を追加。保存したデータに対し、コメントを追加できます。
- 検索機能を強化。関連データがあれば、そのデータの一覧を表示できます。
- フォームを2列設定していた場合、データ詳細画面でも2列で表示するよう修正
- カスタムテーブルならびにカスタム列の表示順を変更できるように修正
- カスタム列が「選択肢 (他のテーブルの値一覧から選択)」で参照されているテーブルは、削除できないよう修正
- データベースの「ユニーク列」設定を、suuid列を除き削除(データ削除時に不具合発生が多発していたため)
- cssとjsのバージョニングを、呼び出し日時からexmentのバージョンに修正
- データが100件以上の場合の、入力フォームの不具合修正
- データインポートでエラーが発生した場合の、エラー表示が正常に出来ていなかった不具合の修正
- Safariで発生する、ダッシュボードのデザイン崩れを修正
- カスタムフォーム画面で、ページ遷移を繰り返していると発生する不具合を修正
- ログインユーザーのバナーを削除できない不具合を修正
- メニュー画面のデザイン修正
- その他、細かいデザイン修正と不具合修正

## v1.1.3(2019/04/17)
- パフォーマンス対策を行いました。データベースへの無駄なアクセスを削減しました。
- ビュー設定で、親テーブルがあるテーブルの親データを表示時に、エラーが発生する問題の修正
- 一定サイズより大きいロゴを登録時、枠をはみ出す問題の修正

## v1.1.2(2019/04/16)
- システム設定で、ロゴが削除出来ない問題の修正

## v1.1.1(2019/04/16)
- 関連データ検索ができない不具合の修正
- 画面上のデータの並べ替えで、作成ユーザーもしくは更新ユーザーで実施したときにエラーが発生する不具合の修正
- テンプレート検索が完了しないの不具合の修正
- ソースコードのリファクタリング

## v1.1.0(2019/04/15)
- 集計ビュー対応。登録したデータをもとに、金額や数値の合計を計算して表示
- ダッシュボードにグラフ表示
- REST API完全公開。外部システムとの連携も容易に
- URLのサブディレクトリ対応。「[http://foobar.com/sub](http://foobar.com/sub)」のようなURLでも使用可能に
- データのメモリ保持を増やし、DBへのアクセス軽減→パフォーマンス改善
- その他、細かな修正点多数

## v1.0.12(2019/04/11)
- バックアップ & リストアで、成功しているにも関わらずエラーアイコンが表示される問題の修正

## v1.0.11(2019/04/11)
- 全データ編集権限をもたないユーザーがデータ編集時、権限登録項目を表示しないよう修正
- URLエンドポイントの作成方法を見直し、パフォーマンス改善
- 役割を削除できない不具合を修正
- データのフィルターに、「作成ユーザー」「更新ユーザー」を指定していると、エラーになる不具合の修正
- 最新版をインストールしていても、TOPページに「最新バージョンがあります」と表示される不具合を修正
- ユーザー設定画面で、パスワード変更画面が表示されない不具合の修正
- ログインユーザー画面で、パスワード自動生成にするとメールが送信されない不具合の修正
- ログインユーザー画面で、メール設定の不備によりメールが送信されないと、メッセージを表示するよう変更
- バックアップ画面のアイコンなど、一覧画面内の一部の項目へオンマウス時にツールチップを表示。v1.1.0対応時に完全対応されます。
- APIをプレサポートしました。仕様はv1.1.0公開時に掲載します。
- 一部のURLを、相対パスから絶対パスに修正。v1.1.0対応時に完全対応されます。
- その他、軽微な修正

## v1.0.10(2019/03/27)
- ドキュメント出力にPDF形式を追加(近日、マニュアルを修正いたします)
- PHP7.3で動作していなかった問題の修正
- カスタム列の検索インデックスを、テーブルごとに10件まで登録できるようルール追加
- カスタム列の登録画面で、オプションの必須チェックを追加
- カスタム列の列種類「画像」で、画像のみ選択できるよう修正
- カスタムフォームの「データ連動設定」が正常に登録できなかった問題の修正
- データ削除時に、テーブルの選択肢として登録しているデータがあれば、削除できないよう変更
- 初期設定画面で、スクリプトエラーが発生していた問題の修正
- Exmentの最新バージョン情報の取得に失敗していたときに、システムエラーが発生していた問題の修正
- 外部サーバーとの接続を行わないモードの追加
- "exment:install"ならびに"exment:update"コマンドで、public、lang、viewsフォルダが正常に配布されない問題の修正
- 未使用のクラスの削除（実装の検証で使用していたクラスを含んでおりました。大変申し訳ございません）
- その他、リファクタリング等

## v1.0.9(2019/03/14)
- exment:updateコマンドを追加。更新時に実施する必要のあるコマンドを削減しました
- Exmentインストール時に必要なコマンドを削減
- 権限設定で、複数の権限を設定していた場合に発生する不具合を修正
- 権限設定の内部処理を修正（クラス名の変更など）
- ページ内に配置しているマニュアルへのリンクを追加
- パッケージから、マニュアルのページや画像を削除。マニュアル関係は別パッケージに移行しました
- その他、軽微な修正

## v1.0.8(2019/03/08)
- カスタム列が「複数行テキスト」または「エディタ」のとき、フォームの行数を設定できるよう変更
- テーブルを新規作成時、そのテーブルのカスタム列ページにリダイレクトするよう変更
- 更新があった場合に、システム管理者のダッシュボードにメッセージを表示するよう修正
- データ出力時に、親テーブルのデータを出力できるように修正
- リレーションが無限に設定できるようになっていた不具合の修正（例：組織→ユーザー→組織、と設定した場合に起動できなくなる）
- データコピー設定の削除ができない不具合の修正
- バックアップ時に、一部環境で正常に完了しない問題の修正
- その他、軽微な修正

## v1.0.7(2019/02/17)
- ルートを「admin」から変更時に、バックアップページで404が発生する不具合を修正
- テーブルを削除後、エラーが発生する不具合の修正
- カスタム列、フォームが削除出来ない不具合の修正
- 更新履歴（リビジョン）のロジックを修正
- その他、軽微な修正

## v1.0.6(2019/02/05)
- 既定ビューに「削除日時」が含まれている不具合の修正
- ダッシュボードのデザイン崩れの修正
- テーブル新規作成時に、同時にメニューに追加できる機能の追加
- 列新規作成時に、同時に既定のフォームとビューに列を追加できる機能の追加

## v1.0.5(2019/01/28)
- メニューの設定が正常にできない不具合の修正

## v1.0.4(2019/01/16)
- テンプレートインポート時、一部テンプレートで正常にインポートできない問題の修正

## v1.0.3(2019/01/10)
- カスタムフォームが正常に保存できない問題の修正

## v1.0.2(2019/01/09)
- カスタム列の列種類が「小数」「通貨」で、「数値 カンマ文字列」をYESにし、4桁以上の値を項目に保存しようとした場合にエラーになる不具合の修正
- バージョン情報をシステム上で表示する機能を追加
- その他、軽微な修正

## v1.0.1(2019/01/08)
- パスワードリセットができない不具合の修正

## v1.0.0(2019/01/07)
- 正式版リリース