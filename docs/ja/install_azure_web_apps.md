# (上級者向け、ベータ版)Azure Web Appsによる環境構築
<span class="red bold">※このページは、Exment v7.0.0より前のバージョン(Laravel6、PHP7.4)を前提とした古い手順です。Exment v7.0.0(PHP8.2以上、Laravel12)では、このままの手順ではインストールできません。インストール手順は[手動インストール](/ja/quickstart_manual)をご確認ください。</span>  

> **この手順は、Exment v7 では確認していません。** Azure で Exment を動かす場合は、仮想マシン（Linux）に[Linuxによる環境構築](/ja/install_linux)の手順でインストールするか、[Docker](/ja/install_docker)を使う方法をおすすめします。

このページでは、Azure Web Apps で Exment を構築する手順を説明します。  
Azure Web Apps と MySQL を作成し、Exment を実行するまでの手順です。

## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できない場合があります。ご了承ください。

- このページでは、Exment を Azure Web Apps で動作させるための手順のみを説明しています。  
Azure Web Apps に関する一般的な IT の知識については説明していません。ご了承ください。  

## 手順

### MySQL作成
- Azureポータルで、MySQLを作成します。



### Azure Web Apps
- Azureポータルで、Azure Web Appsを作成します。  
その後、Azureのリソースにアクセスします。
(要画像)


- 左メニューで「拡張機能」→「Composer」を選択し、Composer をインストールします。

- 左メニューで「高度なツール」を選択し、「移動」を選択します。

- KuduのGUIで、以下のパスに移動します。
D:\home\site

- 以下のコマンドを実行します。

```
composer create-project laravel/laravel  --prefer-dist . "6.*" 
composer require exceedone/exment
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
```
