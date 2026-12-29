# composer更新
composer をバージョン 1 からバージョン 2 にアップデートする手順です。  
composer は、Exment のインストールとアップデートに使用しているツールです。

> 万が一、このアップデート後に Exment の更新時にエラーが発生するようになった場合は、[こちら](https://github.com/exceedone/exment/issues/849)にご報告いただけますと幸いです。  

## アップデートの流れ
1. 現在の composer のバージョンを確認する（すでに 2.X.X の場合、以降の手順は不要です）
2. laravel/framework のバージョンを確認する（古い場合は、先にアップデートします）
3. composer をアップデートする

## composer 2 について
2020/10に、composerのver2がリリースされました。  
ver2 では、次の点が改善されています。

- 速度とメモリ使用量の両方の点で大幅な改善
- require/remove および部分的な更新がはるかに高速

![composer2](img/update/composer2.png)

引用：  
https://blog.packagist.com/composer-2-0-is-now-available  
https://qiita.com/ucan-lab/items/289009ffe5bb417c808e  

Exment でも、composer2 でインストールとアップデートを検証し、問題なく実行できることを確認しています。  
環境にもよりますが、composer1 で多く発生していたメモリ使用量の超過が改善されると期待できます。そのため、composer2 へのアップデートをおすすめします。


## アップデート手順
composer2 へのアップデートには、いくつかの手順が必要です。  
<span class="red">※ できるだけ、開発環境などで同じ手順を試してから、本番環境で実施してください。</span>

### 現在のcomposerバージョンの確認

- 次のコマンドで、現在の composer のバージョンを確認します。（どのフォルダーで実行してもかまいません）

```
composer --version
```

| 結果 | 対応 |
|---|---|
| composer2.X.X で、Exment のアップデートも問題なく完了している | composer のアップデートは完了しています。以降の手順は不要です |
| composer1.X.X | 以降の手順を実施してください |

### 現在のlaravel/frameworkのバージョンの確認、アップデート

Exment で使用している laravel/framework のバージョンを確認します。  
※ 同じサーバーに Exment を複数インストールしている場合は、すべての Exment で次の手順を実施してください。  

- Exment のルートフォルダーで、次のコマンドを実行します。

```
php artisan --version
# 以下のような結果が表示されます
# Laravel Framework 5.6.39
```

- 結果が version5.6.40 以上の場合は、対応は不要です。

- 結果が version5.6.40 未満の場合は、先に[バックアップ](/ja/backup)を取り、次のコマンドでプロジェクト全体をアップデートします。  

```
composer update
php artisan exment:update
```

### composerアップデート

- composer のバージョンを、2.X.X にアップデートします。

```
# 以下のいずれかを実施してください
composer self-update --2
composer selfupdate --2
```

- アップデート後に不具合が発生した場合は、次のコマンドで version1.X.X に戻せます。ただし、version1.X.X では、パッケージの更新（`composer update`）はもうできません（配布元の Packagist が対応を終えたため）。  
ただし、このコマンドは **Exmentのフォルダー以外のパス**で実行してください。Exment のフォルダー内で実行すると、エラーになることがあります。

```
composer self-update --1
composer selfupdate --1
```
