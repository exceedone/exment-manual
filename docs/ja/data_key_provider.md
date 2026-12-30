# 暗号化の鍵の置き場所
※この機能は、Exment v7.3.0 以降で利用できます。

[暗号化して保存した列](/ja/column)の鍵は、初期状態ではサーバーの `.env`（`DATA_ENCRYPTION_KEYS`）に保存します。データベースやバックアップだけが盗まれても読み取られることはありませんが、サーバー自体を乗っ取られると、鍵も読み取られます。

鍵は、鍵管理の専用サービスに保管することもできます。この場合、サーバーのファイルが盗まれても、鍵そのものは取り出せません。

## 選べる置き場所
`.env` の `EXMENT_DATA_KEY_PROVIDER` で選択します。

<span class="red bold">すでに `DATA_ENCRYPTION_KEYS` で暗号化した値があるサイトは、下の手順だけで `aws_kms`・`vault` に切り替えないでください。</span>切り替えると `DATA_ENCRYPTION_KEYS` は使われず、`generate` は新しい鍵を作るだけなので、前の値が読めなくなります。まず、今の鍵の写しをサーバーの外に残し、切り替える前に[お問い合わせ](https://exment.net/inquiry/)からご相談ください。`aws_secrets_manager` では、今の `DATA_ENCRYPTION_KEYS` の値（`k1:...`）を、そのままシークレットに登録してください。

| 値 | 置き場所 | 適した環境 |
|---|---|---|
| `env`（初期値） | `.env` の `DATA_ENCRYPTION_KEYS` | 従来どおり |
| `aws_kms` | AWS KMS（ラップした鍵だけをサーバーに置く） | AWS 上のサーバー |
| `aws_secrets_manager` | AWS Secrets Manager | AWS 上のサーバー |
| `vault` | HashiCorp Vault の Transit | 自社のサーバー（オンプレミス） |

### それぞれで守れるもの
| 盗まれたもの | env | aws_kms・vault | aws_secrets_manager |
|---|---|---|---|
| データベース・バックアップだけ | 守れる | 守れる | 守れる |
| サーバーのファイル（`.env` も） | 守れない | 守れる（ラップした鍵だけでは復号できない） | 守れる |
| サーバー自体（乗っ取られて稼働中） | 守れない | 守れない（そのサーバーは鍵を復号できる） | 守れない |

- サーバーが乗っ取られた場合にも読み取られないようにするには、利用者が鍵を管理する暗号化（今後のバージョンで対応予定）が必要です。
- KMS・Vault では、鍵を復号するたびにログが記録されます（AWS では CloudTrail）。不審な使われ方に気付くことができます。

## AWS KMS（aws_kms）
データの鍵（32 バイト）を KMS の鍵でラップ（暗号化）し、ラップした鍵だけを `.env` に保存します（エンベロープ暗号化）。ラップした鍵は、KMS がなければ復号できません。

1. サーバーに AWS SDK をインストールします：`composer require aws/aws-sdk-php`
2. KMS で鍵（対称・暗号化と復号）を作成し、キーの自動ローテーションを有効にします。
3. サーバー（EC2）の IAM ロールに、その鍵に対する `kms:Decrypt` と `kms:GenerateDataKey` を許可します。アクセスキーはサーバーに置きません。
4. `.env` に次のように記述します。
   ```
   EXMENT_DATA_KEY_PROVIDER=aws_kms
   EXMENT_DATA_KEY_KMS_KEY_ID=alias/exment
   EXMENT_DATA_KEY_AWS_REGION=ap-northeast-1
   EXMENT_DATA_KEY_CONTEXT=（サイトの名前。SaaS ではテナント）
   ```
5. `php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。そのあと、`php artisan exment:data-key generate` を実行します。KMS でデータの鍵を生成し、ラップした鍵だけを出力します。出力された `EXMENT_DATA_KEY_WRAPPED="k1:..."` を `.env` に追加し、もう一度 `php artisan config:cache` を実行します。

- 鍵の復号時には、暗号化コンテキスト `app=exment`・`key_id`・`site`（`EXMENT_DATA_KEY_CONTEXT`）を付与します。そのため、ラップした鍵をほかのサイトにコピーしても復号できません。IAM の条件 `kms:EncryptionContext:site` を使うと、サイトごとに権限を分けられます。
- `EXMENT_DATA_KEY_WRAPPED` はバックアップに含まれます（ラップした鍵だけなので、KMS がなければ読み取れません）。

## AWS Secrets Manager（aws_secrets_manager）
1. `composer require aws/aws-sdk-php`
2. `php artisan exment:data-key generate`（`EXMENT_DATA_KEY_PROVIDER=env` のまま）で鍵を生成し、Secrets Manager のシークレットに `k1:...` の形式で登録します（JSON 形式の `{"keys": "k1:..."}` も可）。
3. サーバーの IAM ロールに、そのシークレットに対する `secretsmanager:GetSecretValue` を許可します。
4. `.env` に次のように記述し、`DATA_ENCRYPTION_KEYS` は削除します。
   ```
   EXMENT_DATA_KEY_PROVIDER=aws_secrets_manager
   EXMENT_DATA_KEY_SECRET_ID=exment/data-keys
   ```
5. `php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。

## HashiCorp Vault（vault）
1. Vault で Transit を有効にし、鍵を作成します（例：`vault write -f transit/keys/exment`）。
2. `.env` に次のように記述します。認証には、トークンか AppRole のどちらかを使用します。
   ```
   EXMENT_DATA_KEY_PROVIDER=vault
   EXMENT_DATA_KEY_VAULT_ADDR=https://vault.example.co.jp:8200
   EXMENT_DATA_KEY_VAULT_KEY=exment
   DATA_KEY_VAULT_TOKEN=（トークン）
   # または AppRole
   EXMENT_DATA_KEY_VAULT_ROLE_ID=（role_id）
   DATA_KEY_VAULT_SECRET_ID=（secret_id）
   ```
3. `php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。そのあと、`php artisan exment:data-key generate` を実行します。出力された `EXMENT_DATA_KEY_WRAPPED="k1:vault:v1:..."` を `.env` に追加し、もう一度 `php artisan config:cache` を実行します。

- トークンと secret_id は、名前が `EXMENT_` で始まらないため、バックアップには含まれません。
- Transit のマウント先が `transit` 以外の場合は `EXMENT_DATA_KEY_VAULT_MOUNT` を、名前空間を使う場合は `EXMENT_DATA_KEY_VAULT_NAMESPACE` を設定します。

## 鍵の入れ替え
- KMS の鍵：KMS の自動ローテーションを使用します。以前のラップした鍵も、そのまま復号できます。Exment の設定を変更する必要はありません。
- データの鍵：`php artisan exment:data-key generate` で新しい鍵を生成して先頭に追加し、`php artisan config:cache` を実行します。キューのワーカーを使っているサイトは、続けて `php artisan queue:restart` も実行します。そのあと、`php artisan exment:data-key rotate` を実行します。暗号化した列の値と、下記の設定の秘密情報が、新しい鍵で暗号化し直されます。`php artisan exment:data-key status` で古い鍵の件数が 0 になっても、すぐには削除しないでください（下の「古い鍵を消す前に」をご覧ください）。`rotate` のコマンドも、[メンテナンスモード](/ja/maintenance)にして、だれもデータを保存しない間に実行してください。実行の間に保存した内容が、前の値にもどることがあります。
- 古い鍵を消す前に：2 段階認証・ログイン設定・通知・共有リンクなどの秘密も、同じ鍵で暗号化しています。`data-key status` の数には入らないので、0 でも前の鍵が要ることがあります。[バックアップ](/ja/backup)を取り、`php artisan exment:app-key migrate` を実行してください。`php artisan exment:app-key status` の「to move」「not read」「failed」がすべて 0 で、`php artisan exment:data-key status` でも前の鍵の値が 0 なのを確かめます。0 になっても、すぐには外さないでください。もう一度 `php artisan exment:data-key rotate` を実行し、「left as they are」を含む注意が 1 つも表示されないことを確認してから、前の鍵を外し、もう一度 `php artisan config:cache` を実行します。キューのワーカーを使っているサイトは、続けて `php artisan queue:restart` も実行します。前のバックアップを残す間は、前の鍵の写しを、サーバーとは別の安全な場所に残してください。前の鍵の値が 0 でないときや、この注意が表示されたときは、前の鍵を残してください。外すと、読めなくなる値があります。分からないときは、[お問い合わせ](https://exment.net/inquiry/)ください。

## 鍵のサービスにつながらないとき
- 暗号化した列だけ「今は読めません」と表示されます。ほかの画面や列は通常どおり使用できます。
- 暗号化した列の値は保存できません（暗号化しないまま保存されることはありません）。
- 「[セキュリティチェック](/ja/security_check)」の「暗号化の鍵の保管場所」が NG になります。`php artisan exment:data-key status` でも確認できます。
- 接続が回復すると、元の状態に戻ります。

## 鍵は、メモリーにだけ置きます
- 復号した鍵は、そのリクエストの処理中と、PHP の APCu がある場合は `EXMENT_DATA_KEY_CACHE_SECONDS` 秒間（初期値 300 秒）だけ、メモリーに保持します。APCu には APP_KEY で暗号化して格納します。ファイル・データベース・Redis には保存しません。
- APCu がない場合は、暗号化した列を使うリクエストのたびに、鍵のサービスを呼び出します（KMS の料金と応答速度に注意してください）。

## 同じ鍵を使う秘密
鍵が設定されている（`DATA_ENCRYPTION_KEYS` があるか、鍵のサービスを選択している）場合は、次の秘密情報も同じ鍵で暗号化します。設定されていない場合は、従来どおり APP_KEY で暗号化します。
- データ同期の接続の秘密情報
- メールの OAuth のクライアントシークレット・リフレッシュトークン
- LINE WORKS のクライアントシークレット・秘密鍵

以前に保存した値も読み取れます。次回の保存時（または `exment:data-key rotate` の実行時）に、新しい形式で保存し直します。

## 関連項目
- [カスタム列](/ja/column)
- [セキュリティチェック](/ja/security_check)
