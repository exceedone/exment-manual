# データ同期
ほかのサービス（kintone・Misoca・freee・Backlog・Mackerel・Zabbix など）のデータを、決まった時間に Exment のテーブルへ取りこむ、Exment 本体の機能です（Exment 7.3.0 以降）。Exment 7.3.1 以降は、Exment のデータを連携先へ送ること（送信）もできます。  
つなぐサービスごとの部品（コネクタ）は、公式プラグインで足します。このページは、データ同期を設定するシステム管理者のためのページです。

## コネクタの一覧
| コネクタ | 向き | ページ |
| --- | --- | --- |
| kintone（ExmentKintone） | kintone → Exment | [kintone 連携](/ja/plugin_kintone) |
| Misoca（ExmentMisoca） | 両方 | [Misoca 取りこみ](/ja/plugin_misoca) |
| freee 会計（ExmentFreee） | 両方 | [freee](/ja/plugin_freee) |
| Backlog（プロジェクト管理の ExmentPMBacklog） | Backlog → Exment | [Backlog の取りこみ](/ja/plugin_pm_backlog) |
| Mackerel・Zabbix（サポートデスク） | 監視の道具 → Exment | [サポートデスク](/ja/plugin_support_desk) |

コネクタが 1 つも入っていないと、「使えるコネクタがありません」と出ます。

## やりたいことから探す
| やりたいこと | 見るところ |
| --- | --- |
| kintone のアプリのレコードを取りこむ | [kintone 連携](/ja/plugin_kintone) |
| Misoca の見積・請求を、営業パックに入れる | [Misoca 取りこみ](/ja/plugin_misoca) |
| 請求書を freee 会計に送り、入金の状態を見る | [freee](/ja/plugin_freee) |
| Backlog の課題を、プロジェクト管理に移す | [Backlog の取りこみ](/ja/plugin_pm_backlog) |
| 監視の道具から、IT 資産を取りこむ | [サポートデスク](/ja/plugin_support_desk?id=監視の道具から-IT-資産を取りこむ（データ同期）) |
| 決まった時間に動かす・すぐ動かす | [間隔と手で動かすとき](/ja/sync?id=間隔と手で動かすとき) |
| 止める・結果を見る | [止め方とログ](/ja/sync?id=止め方とログ) |
| うまく動かない | [よくある質問](/ja/sync?id=よくある質問) |

## しくみ
<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="データ同期の設定と動き">
<title>接続を作る（サービスと鍵） → マッピング（どこへ入れるか） → テスト実行（書きこまない） → 今すぐ同期 → 5 分ごとに時間を見る → 変わったものだけ取りこむ → 同じものか分からないとき → 「確認待ち」に入れる</title>
<defs><marker id="sy1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">システム</text>
<text class="left" x="18" y="56">管理者</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">接続を作る</text>
<text x="222" y="56" style="font-size:13px">（サービスと鍵）</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">マッピング</text>
<text x="378" y="56" style="font-size:13px">（どこへ入れるか）</text>
<path class="line" marker-end="url(#sy1)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">テスト実行</text>
<text x="532" y="56" style="font-size:13px">（書きこまない）</text>
<path class="line" marker-end="url(#sy1)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="47">今すぐ同期</text>
<path class="line" marker-end="url(#sy1)" d="M595 47H623"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="116">Exment</text>
<text class="left" x="18" y="134">（自動）</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">5 分ごとに</text>
<text x="222" y="134" style="font-size:13px">時間を見る</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">変わったものだけ</text>
<text x="378" y="134" style="font-size:13px">取りこむ</text>
<path class="line" marker-end="url(#sy1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">同じものか</text>
<text x="532" y="134" style="font-size:13px">分からないとき</text>
<path class="line" marker-end="url(#sy1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">「確認待ち」に</text>
<text x="688" y="134" style="font-size:13px">入れる</text>
<path class="line" marker-end="url(#sy1)" d="M595 125H623"/>
<path class="line" marker-end="url(#sy1)" d="M688 72V86H222V98"/>
<text class="sub" x="380" y="186">送信（Exment → 連携先）は、人がデータの画面で［送信］を押したときだけ動きます</text>
</svg>
- 1 回の同期では、前回から変わったものだけを、少しずつ（ジョブに分けて）取りこみます。
- 連携先のデータと Exment のデータのつながりを、データ同期が覚えています。何回流しても、同じものを 2 回作りません。
- 同期で書いたデータには、通知を出しません。

## 設定
1. 「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」で「データ同期」を使うにします。コネクタのプラグインも入れます。
2. メニューの「データ同期」（URL の `/sync`。管理画面の頭がある古いサイトは `/admin/sync`）を開きます。
3. 「接続」を作ります。名前・連携先のアドレス・鍵（API トークン・ID とシークレットなど）を入れ、［接続テスト］を押します。OAuth でつなぐサービス（Misoca・freee）は、出てきた「コールバック URL」を連携先のアプリの設定（リダイレクト URI）に登録してから、［接続］を押します。
4. 「マッピングを追加」で、連携先のオブジェクト・Exment のテーブル・項目の対応を選びます。選ばない項目は取りこみません。ユーザーはメールアドレスで合わせます。
5. ［テスト実行］で、追加・更新・変更なし・スキップ・確認待ち・エラーの件数を見ます。
6. ［今すぐ同期］で取りこみます。よければ、マッピングの「定期的に自動で同期する」をオンにして、間隔を決めます。

## 何がどちら向きに同期されるか
| 動き | 向き | いつ |
| --- | --- | --- |
| 取りこみ（インポート） | 連携先 → Exment | 決まった間隔（自動）・［今すぐ同期］ |
| 送信（エクスポート、7.3.1 以降・コネクタによる） | Exment → 連携先 | データの画面の［送信］を、人が確かめて押したときだけ |

送信は、まずテストで「新規作成します／連携先のデータを更新します／変更されていません」と、前回送った値との違いを見せます。［送信］を押すまで、何も送りません。

## 間隔と手で動かすとき
- サーバーのスケジュール（`php artisan exment:sync`）が 5 分ごとに動き、時間の来たマッピングを動かします。[タスクスケジュール](/ja/additional_task_schedule)が要ります。
- マッピングごとの間隔は「○ 分ごと」で決めます。失敗が続くと、間隔をあけていきます。
- すぐ動かすときは［今すぐ同期］を押します。1 つのマッピングは、同時に 1 つしか動きません（「実行中です」と出ます）。

## ぶつかったとき・消したとき
| 場合 | 選べる動き |
| --- | --- |
| 両方で変更された | 連携先が正（Exment の変更を上書きする）／Exment が正（Exment で変更したものは取りこまない）／新しい方 |
| 連携先で削除された（1 日 1 回、検出する） | 印だけ付ける（Exment のデータは残す）／Exment のデータも削除する（ゴミ箱へ） |
| 同じデータか判定できない（名前が同じ取引先など） | 「確認待ち」に入れます。どのデータと同じか、新しく作るかを人が選んで保存すると、次の同期で書きこみます |

## 止め方とログ
- 1 つだけ止める：マッピングの「定期的に自動で同期する」をオフにします。
- 接続ごと止める：接続を「オフ」にします。
- 全部止める：機能の管理で「データ同期」を使わないにします。取りこんだデータは残ります。
- 結果：マッピングの「最後の実行」と、「インポートできなかったもの・修正が必要なもの」の一覧で見ます。失敗したときと、エラーがあったときは、システム管理者のベルに知らせます。
- 連携先のデータと Exment のデータのつながりは、［対応表（CSV）］で書き出せます。

## 鍵と権限
- データ同期の画面を使えるのは、システム管理者です。
- 接続の秘密（API トークン・パスワード・シークレット・トークン）は、暗号化して保存し、画面にもログにも出しません（「設定済み（表示しません）」）。
- 暗号化の鍵は `.env` の `DATA_ENCRYPTION_KEYS` を使います。ないときは `APP_KEY` で暗号化します。`APP_KEY` はバックアップに入るので、`DATA_ENCRYPTION_KEYS` を設定してください（画面にも注意が出ます）。
- 連携先の鍵には、読むだけの権限で足りるものは、読むだけにします（送信を使うときだけ、書く権限）。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 「使えるコネクタがありません」と出る | コネクタのプラグインを入れたか |
| 自動で同期されない | マッピングの「定期的に自動で同期する」がオンか。[タスクスケジュール](/ja/additional_task_schedule)が動いているか |
| 「接続できません」と出る | 鍵とアドレス。サーバーから連携先へ https でつながるか |
| 一部が取りこまれない | 「インポートできなかったもの」の理由。「確認待ち」に残っていないか |

## 関連項目
- [公式プラグインとパックの一覧](/ja/plugin_official)
- [機能の管理](/ja/feature)
