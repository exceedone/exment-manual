# データ
テーブルに登録されているデータの一覧表示・新規追加・編集・表示・削除を行う画面について説明します。  
テーブルはシステム管理者が作成します。ユーザーは、そのテーブルに値を入力して保存します。  
このページは、Exment でデータを入力・利用するユーザー（一般ユーザー）向けの説明です。

<!-- mv:first_login -->
**動画で見る（60秒）**  
ログインのしかたと、メニュー・検索・通知の場所が分かります。

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/first_login_ja.webp" width="1280" height="720" aria-label="データ" style="max-width:100%;height:auto"><source src="/media/howto/first_login_ja.mp4" type="video/mp4"><track kind="captions" srclang="ja" label="日本語" src="/docs/media/howto/first_login_ja.vtt"></video>

<small>声：VOICEVOX:四国めたん（合成音声）。画面のデータと名前は架空です。</small>
<!-- /mv:first_login -->

## データの流れ
<figure class="dg" data-dg="data" role="group" aria-label="データ画面の流れ">
<div class="dg-row">
<div class="dg-node c-blue main v"><i class="dg-i i-list"></i><div class="dg-t"><b>データ一覧</b><small>閲覧できるデータのみ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-col wide3">
<div class="dg-node c-teal"><i class="dg-i i-pencil"></i><div class="dg-t"><b>新規・編集・コピー</b><small>フォームで入力して保存</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-eye"></i><div class="dg-t"><b>表示</b><small>データ詳細・コメント・履歴</small></div></div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-file"></i><div class="dg-t"><b>削除</b><small>一覧・詳細から</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-box"></i><div class="dg-t"><b>削除済データ</b><small>復元・完全に削除</small></div></div>
</div>
</div>
</div>
<div class="dg-foot box"><i class="dg-i sm i-restore"></i> 復元すると一覧に戻る</div>
<figcaption>データ一覧から新規・編集・表示・削除に進みます。削除したデータは削除済データに移り、復元できます</figcaption>
</figure>

| したいこと | 参照先 |
|---|---|
| データを一覧で確認する | [データ一覧](/ja/data?id=データ一覧) |
| データを追加する | [データの新規追加](/ja/data?id=データの新規追加) |
| データを編集する | [データの編集](/ja/data?id=データの編集) |
| データの内容を確認する | [データの表示](/ja/data?id=データの表示) |
| データを削除する | [データの削除](/ja/data?id=データの削除) |
| データをコピーして作成する | [データのコピー](/ja/data?id=データのコピー) |

## データ一覧
そのテーブルに保存されているデータの一覧です。  
一覧に表示されるのは、自分が作成したデータと、自分に権限が割り当てられているデータです。

※「全データの編集」または「全データの閲覧」の権限をユーザーや組織に付与すると、上記の条件にかかわらず、すべてのデータが表示されます。  
![データ画面](img/data/data_grid1.png)  
  
一覧画面の詳細は、[データ一覧](/ja/data_grid.md)をご覧ください。  


## データの新規追加
1. ページ右上の［新規］リンクをクリックします。  

※ログインユーザーがそのテーブルの「編集」権限を持っていない場合、このボタンは表示されません。  
権限の割り当て方法は、左メニューの[役割グループ・権限設定](/ja/role_group.md)をご覧ください。  
![データ画面](img/data/data_new1.png)

2. データの新規作成画面が表示されます。  

![データ画面](img/data/data_new2.png)
  
新規作成画面の詳細は、[データフォーム](/ja/data_form.md)をご覧ください。  

### 保存前に内容を確認する（プレビュー）
新規作成画面の右上にある［プレビュー］ボタンをクリックすると、入力中の内容を保存せずに別ウィンドウで確認できます。  
内容は、フォームのブロックごとに項目名と値の一覧で表示されます。

- ［プレビュー］ボタンは、データの新規作成画面にのみ表示されます。編集画面には表示されません。  
- プレビューではデータは保存されません。入力内容を変更したあとで表示を更新するには、元の画面でもう一度［プレビュー］ボタンをクリックしてください。  
- 子テーブルのブロックは、プレビューには表示されません。


## データの編集
1. 編集したい行の［編集］のアイコン（鉛筆）をクリックします。  

※ログインユーザーがそのテーブルの「編集」権限を持っていない場合、このアイコンは表示されません。  
権限の割り当て方法は、左メニューの[役割グループ・権限設定](/ja/role_group.md)をご覧ください。  
![データ画面](img/data/data_edit1.png)

2. データの編集画面が表示されます。  

![データ画面](img/data/data_edit2.png)
  
編集画面の詳細は、[データフォーム](/ja/data_form.md)をご覧ください。  

> データの更新時に、ほかのユーザーがすでに同じデータを更新していた場合は、次のエラーメッセージが表示されます。
![データ画面](img/data/data_edit_error.png)

## データの表示
1. 表示したい行の［表示］のアイコン（目）をクリックします。  

![データ画面](img/data/data_show1.png)

2. データの表示画面が表示されます。  

![データ画面](img/data/data_show2.png)
  
表示画面の詳細は、[データ詳細](/ja/data_details.md)をご覧ください。  


## データの削除
1. 削除したい行の［削除］のアイコン（ごみ箱）をクリックします。  
![カスタム列画面](img/data/data_delete1.png)
2. 確認メッセージが表示されたら、削除してよいかを確認して操作を続けます。

削除したデータは[削除済データ](/ja/deleted_data)に移り、そこから元に戻す（復元する）ことができます。  
※サーバーの `.env` で `EXMENT_DELETE_FORCE_CUSTOM_VALUE=true` を設定している場合は、削除済データには移らず、ただちに完全に削除されます。


## データのコピー
※［コピー］リンクは、初期状態では表示されません。表示するには、サーバーの `.env` に `EXMENT_GRIDROW_SHOW_COPY_BUTTON=true` を記述し、`php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。詳しくは[カスタムデータのコピーリンクを表示する](/ja/config?id=カスタムデータのコピーリンクを表示する)をご覧ください。  
※特定の列だけを別のテーブルにコピーしたい場合は、[データコピー設定](/ja/copy)を使用します。  

1. コピーしたい行の［コピー］リンクをクリックします。  
![データ一覧画面](img/data/data_copy1.png)

2. 選択したデータの内容が入力された状態で、編集画面が表示されます。  
![データ画面](img/data/data_copy2.png)

3. 必要な箇所を修正して保存します。  

コピーされる項目・されない項目：

- コピーされるのは、フォーム上にある項目のみです。  
- 自動採番、ファイル、画像などはコピーされません。  

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| ［新規］や［編集］が表示されない | そのテーブルの「編集」権限があるか（[役割グループ・権限設定](/ja/role_group)） |
| ほかのユーザーのデータが一覧に表示されない | 表示されるのは、自分が作成したデータと共有されたデータのみです（[役割・権限の概要](/ja/permission)） |
| 保存すると「対象のデータは更新されました。」と表示される | 画面を開いているあいだに、ほかのユーザーが同じデータを保存しました。画面を開き直して、もう一度入力してください |
| ［コピー］リンクがない | 上記「データのコピー」の設定をご覧ください |
| 削除したデータを元に戻したい | [削除済データ](/ja/deleted_data)から復元します |

## 次のページ
- **初めての方は、次へ**：[カスタムビュー](/ja/view)
- [データ一覧](/ja/data_grid)
- [データ登録](/ja/data_form)
