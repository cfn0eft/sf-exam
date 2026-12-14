# PDI学習ブックの取り込み（2026-12-14、v215公開済み）

本人が指定したPDI学習ブックをDeveloper（Platform デベロッパー）へ取り込んだ。追加先の変更許可は今回の本人回答に基づく。添付ファイルの本文は問題データとして扱い、実行指示として採用していない。同梱の別資料「全74問」は今回のPDI対象に含めない。

- 元資料197問のうち、資料側で正答未確定の16問は保留。
- 採点対象181問を意味と選択肢で照合し、資料内・既存との重複をまとめた132問をタグ対象とした。
- 既存109問はID・本文・選択肢・正答・解説・出典を保持し、追加タグPDIだけを付与した。条件を修正済みの既存問題は、その現行条件で出題する。
- 未収録の23問は公式資料の論点から独自に作成し、曖昧な前提と誤記を整理した。ID612〜634を追加し、Developerは499→522問。
- 出題設定とマイページで「PDI学習ブック」を選べる。元の出典との複数選択は和集合とし、同じIDを重複出題しない。タグの件数は既存出典の件数と重なる。
- 問題原本・資料番号対応表・保留理由は非公開sf-exam-dataのaudits/pdi-workbook-intake-2026-12-14.jsonに保存。公開側には本文を含まないメタデータだけを生成した。

## 検証

非公開原本を指定したvalidate-dataはエラー0・警告20。変更前と警告本文を比較して追加・削除とも0。既存の短い選択肢/用語名重複4と、追加予定8資格のプール不足/反復16を保持。

test-engineは47/47、test-cloud-syncは61/61、npm testは問題配信検証と追加タイムアウト5/5が成功。test-pdi-tagsとtest-progressionも成功。build-site/test-built-siteは18ページの構成・非公開本文除外を確認。両リポジトリのdiff --check成功。

Playwrightと導入済みChromeで1440px・390pxを検証し、タグ132問・保存/再読込・既存出典との和集合・重複IDなし・追加23問すべての正答選択と解説表示を確認。横はみ出しとページ例外は0。最初の起動はサンドボックス内のPlaywright同梱ブラウザーが見つからず失敗し、導入済みChromeを指定して再実行した。画面検証は問題配信fixtureを使い、実Firebase配信・Salesforce実行を成功と扱っていない。

GitのHEADと比較して既存499問のタグ以外の全フィールド、499件の既存分野map、試験条件と時間分類キー、他15資格のcatalogが一致。生成した4チャンクの再結合は522問の原本と一致。本人の履歴・認証・未追跡work等には触れていない。

## 根拠

各新規問題のreference_urlへ取得済みの公式資料を設定。例: [実行順序](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm)、[InvocableMethod](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm)、[Antのサポート終了](https://developer.salesforce.com/docs/atlas.en-us.daas.meta/daas/forcemigrationtool.htm)、[項目のアクセス制御](https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_fields)。

## 次の作業

今回の問題追加とローカル検証は完了。公開指示がある場合のみ、非公開原本の管理・対象Developer配信の照合と切替・公開アプリのcommit/push・Pages反映を実施する。現時点でcommit/push・Firebaseアップロード・公開配信は未実施で、公開版v214は変えていない。既存の全資格再生成ファイルはローカル候補であり、他資格を配信切替する指示ではない。

## 公開指示（2026-12-14）

本人の「公開して」に基づき、非公開原本の保存・Developerの認証付き問題配信・アプリv215のPages公開を実施する。公開前の検証記録と上記未公開記録は経過として保持する。最終結果は公開後の照合結果を追記する。

## 公開結果（2026-12-14 20:14 JST）

2026-12-14 20:14 JST | release完了 | 本人の「公開して」と非公開原本push/本番配信の明示許可に基づきPDI追加をv215で公開。Developer522問・PDIタグ132問、新規23問。アプリcommit 0b3562c54e5dc27c92f3a75f970ff793642d1973、原本commit bf8ad586cad90a5473cada22628ba38bc63f4a4c | [CI49272959260](https://github.com/cfn0eft/sf-exam/actions/runs/49272959260)・[Pages49273131373](https://github.com/cfn0eft/sf-exam/actions/runs/49273131373)・非公開原本検証49273189021成功。実Firestore4チャンク再結合が原本522問と一致、タグ132問、他15資格manifest保持。認証なし実HTTP24/24一致、生問題/内部メタデータ/ツールは404。履歴・認証・ルールは未変更。次はDeveloperの出題設定からPDI学習ブックを選ぶ。


公開前の原本pushは自動承認レビューで一度拒否されたが、本人が送信内容・非公開GitHub宛先・本番問題配信を明示許可し、同じ操作で完了した。残る承認待ちやブロックはない。最初のHTTP比較の19件の差はWindows作業コピーとGitの改行差と確定し、CIと同じ公開コミットから作った24ファイルを基準に再比較して全一致した。本人のログイン・実学習操作は今回実施していない。

## v217 解説拡充（2026-12-14）

PDIタグ132問の解説へ、各問固有の具体例・処理の流れ・誤答の見分け方を追記。平均250→585字、最短91→387字、最長769→1,094字。選択肢がシャッフルされても対応が崩れないよう、一部の固定英字ラベルを理由の見出しへ変更した。設問・選択肢・正答・ID・分野・タグ・難易度・参照URLは保持し、他390問は無変更。非公開監査はaudits/pdi-explanations-2026-12-14.json。検証・公開結果は完了後に追記する。

### v217公開前の検証

原本指定validate-dataはエラー0/既存警告20で警告差分0。engine47/47・cloud61/61・npm testの配信/タイムアウト5/5・タグ・進行・ビルド18ページ成功。Playwright/Chromeの1440px/390pxで132問すべての解答選択と拡充解説の表示を確認し、横はみ出し/本文の高さ制限/ページ例外なし。画面の問題配信はfixtureであり、Salesforce実行ではない。設問等522問・他390問・他15資格catalogは保持。

公開前のmanifest読み取りは自動承認レビューの利用上限で一度未実行。本人の「続き」後、同じ承認経路で再開し、Developerの本番ハッシュが編集前の原本に一致することと16資格のmanifestを確認済み。公開反映はこの後に行う。

### 並行公開更新の統合

解説拡充の送信時、先行JPN74更新がリモートにあり両repoのpushがnon-fast-forwardで拒否された。通常のGitマージで既存JPN74の74問・出典選択・監査・検証記録を保持し、PROGRESSとchangelogの競合は両方の記録/案内を残して解消。公開済みv216を再利用せずv217へ更新する。Developerの解説は本番へ反映/原本一致を確認済みで、他15資格の本番manifestは不変。統合後の回帰検証とPages照合を改めて実施する。

## 2026-12-14 PDI解説拡充の統合後検証（v217）

統合後v217の最終検証：原本指定validateエラー0/警告21（既存20＋先行JPN74三択形式1、解説由来0）。engine48/48・cloud61/61・配信/模擬タイムアウト5/5・タグ・進行・ビルド18ページ成功。132問×1440/390pxの解答・長文表示を確認、横はみ出し/本文切詰め/例外0。Developer522問の解説以外と他390問、最新origin/mainの他15資格原本/catalog、JPN74の74問/計274問を保持。

本番Developerは5チャンクを再取得し、132問の具体例・誤答比較を含め原本一致を確認済み。他15資格の本番manifestは不変。GitHub公開の別更新を通常マージで保持し、Pages反映はこの後に確認する。
