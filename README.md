<div align="center">

# ☁️ SF Exam — Salesforce 認定資格 学習アプリ

**Salesforce 認定資格に、本番さながらの比率で挑む。学習・試験・復習・暗記・統計をひとつに。**

[![Live](https://img.shields.io/badge/▶_Live_Demo-cfn0eft.github.io%2Fsf--exam-2EA043?style=for-the-badge)](https://cfn0eft.github.io/sf-exam/)

![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-no_framework-F7DF1E?logo=javascript&logoColor=black)
![Authentication](https://img.shields.io/badge/問題配信-認証必須-5A0FC8)
![Firebase](https://img.shields.io/badge/Firebase-Auth_+_Firestore-FFCA28?logo=firebase&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-deployed-222?logo=github)
![Questions](https://img.shields.io/badge/総問題数-2656-1f6feb)
![Static Site](https://img.shields.io/badge/site-static-success)

</div>

---

## 2026-12-15 AI解説用プロンプトのコピー（v219）

学習・模試結果の解説に「AI解説用プロンプトをコピー」を追加しました。問題文・選択肢・自分の回答・正解・既存解説をまとめ、ChatGPTやGeminiにそのまま貼り付けて詳しい説明を頼めます。自動コピーが使えない場合は手動コピー用の本文を表示します。

## 2026-12-15 問題の再読み込みを高速化（v218）

最後に開いた資格1つ分の問題をブラウザーに保存します。同じ資格を再び開くと、利用権限と最新版を確認して保存済みの問題を再利用します。別資格は取得成功後に置き換えます。ログアウト・アカウント切り替え時には削除します。オンライン接続は引き続き必要です。

## 2026-12-14 JPN74追加（v216）

Sharing and Visibilityに提供資料74問を新しい出典タグ「JPN74」で追加し、200→274問へ更新。JPN74だけを選んだ学習・模試に対応。資料番号を保持し、共有セットのライセンス対応、監査の最小権限、ApexのAPI版数等を公式資料で補正。原本と修正記録は非公開sf-exam-dataで管理。既存ID・学習進捗キーは維持。公開工程・実配信の検証結果はPROGRESS.mdとdocs/VERIFICATION.mdを参照。

## 📖 概要

**SF Exam** は、Salesforce 認定資格の合格を目指すための学習用クイズアプリです。
画面はGitHub Pagesの静的サイト、問題はFirebaseの認証・利用承認を確認して配信します。問題の初回取得や機内用の事前保存にはオンライン接続が必要です。機内学習はadmin専用です。
全資格で共通エンジンを使用します。問題原本と変更履歴は別の非公開リポジトリで管理します。

**問題の編集・配信・ローカル検証は [問題データ管理手順](docs/QUESTION-DATA.md) を参照してください。**

> 試験モードは**公式の出題比率（ブループリント）どおり**に問題を抽出するので、本番に近い感覚で実力を測れます。

---

## ✨ 主な機能

| | 機能 | 説明 |
|---|---|---|
| 📝 | **学習モード** | 1 問ずつ解いて、詳しい解説をその場で確認 |
| ⏱️ | **試験モード** | 公式比率で 60 問を出題・制限時間つき・分野別スコアで採点。直近2回に出た問題は出にくい |
| 🔁 | **復習モード** | 間違えた問題・★ブックマークだけを集中的に再出題 |
| 🧠 | **SRS（間隔反復）** | SM-2 ベースの忘却曲線で「そろそろ忘れる問題」を自動で出題 |
| 📚 | **教科書 / 設定画面マップ** | 設定のナビ手順や「どこで何を設定するか」を体系化 |
| 🗂️ | **用語帳** | 重要用語を定義・試験ポイント・関連問題リンク付きで暗記 |
| 📊 | **統計** | 分野別の習熟度・弱点分野からの出題・実績バッジ・週次レポート・学習ヒートマップ |
| 🎯 | **受験プラン** | 受験日カウントダウン・デイリー学習目標・逆算ペース（残り問題数から1日ノルマを自動算出） |
| ☁️ | **クラウド同期** | 簡易 ID/PW でログインすると進捗を端末間で同期（任意・Firebase） |
| 🔐 | **アクセス承認制** | 管理者が承認したアカウントだけ問題にアクセス可（ホワイトリスト）。未承認は承認待ち画面でお名前を入力して利用申請できる |
| 👑 | **管理者ビュー** | 全アカウントの進捗・統計を集約。承認/停止/却下/削除、新規申請の通知バッジ、フィードバック集約、CSV/JSON 書き出し |
| 🏷️ | **出典フィルタ** | 「タイソンブログ / jpnshiken / AI 生成 / JPN154」を複数選択で切り替え。学習・試験・SRS・復習すべてに反映 |
| 🌙 | **その他** | ダークモード / 未回答・自信なしフィルタ / 個人メモ / 選択肢シャッフル / キーボードショートカット |

---

## 📚 収録資格

2026-12-14更新（v217）: PDI学習ブック132問の解説に具体例・処理順・誤答の見分け方を追加し、平均約250→585字へ拡充しました。設問・選択肢・正答・問題ID・学習履歴キーは維持しています。

2026-12-14更新（v215）: Developerを499→522問へ追加。「PDI学習ブック」タグは重複を除く132問（既存109問＋追加23問）。資料197問のうち16問は正答未確定のため保留。既存ID・採点・履歴キーを保持。

2026-12-14更新（v214）: 問題数の多い資格で、読み込みが進んでいる途中にタイムアウトすることがある問題を改善しました。問題数・問題ID・学習履歴の保存方法は変更していません。

2026-12-06更新（v213）: Agentforce Specialist以外の15資格・2,465問を公式資料と逐問照合し、採点・解説・試験条件・教材・図解を更新しました。Adminは合格68%、Salesは日本語ガイドの73%、Developerは分野比率27/28/25/20です。全16資格の原本は計2,830問で、公開対象の8資格は2,559問、追加予定8資格は271問です。追加予定のアクセス制御は維持し、少数の学習補助を本番範囲の網羅として扱いません。問題ID・出典・履歴キーと旧分類の時間を保持します。[今回の精査・検証記録](docs/OTHER_CERTIFICATIONS_REVIEW.md)。

2026年12月4日にAgentforce Specialistの全365問（JPN154の154問を含む）を現行公式資料と逐問照合しました。正答・唯一解・解説・適用条件・分類を見直し、直前対策、用語集、比較表、設定マップも更新しました。公式試験ガイドはSpring ’26・6分野・合格72%。問題ID、JPN154出典、用語の進捗キーを維持し、分野再分類前の学習時間は旧分類として保持します。


| 資格 | 試験コード | 問題数 | 分野 | 用語 | 授業 | 合格ライン |
|---|---|---:|---:|---:|---:|---:|
| **Salesforce 認定 Platform アドミニストレーター** | Plat-Admn-201 | **437 問** | 8 分野（Agentforce 含む） | 94 語 | 14 本 | 68% |
| **Salesforce 認定 Platform アプリケーションビルダー** | Plat-Admn-202 | **445 問** | 5 分野 | 83 語 | 10 本 | 73% |
| **Salesforce 認定 Platform デベロッパー** | Plat-Dev-201 | **522 問** | 4 分野 | 75 語 | 19 本 | 68% |
| **Salesforce 認定 Agentforce Specialist** | AI-201 | **365 問** | 6 分野 | 26 語 | — | 72% |
| **Salesforce 認定 Agentforce Sales コンサルタント**<br><sub>旧 Sales Cloud コンサルタント</sub> | Sales-Con-201 | **213 問** | 5 分野 | 67 語 | — | 73% |
| **Salesforce 認定 Agentforce Service コンサルタント**<br><sub>旧 Service Cloud コンサルタント</sub> | Service-Con-201 | **200 問** | 8 分野 | 75 語 | — | 78% |
| **Salesforce 認定 Experience Cloud コンサルタント** | EX-Con-101 | **200 問** | 8 分野 | 68 語 | — | 65% |
| **Salesforce 認定 Sharing and Visibility アーキテクト** | Plat-Arch-205 | **274 問** | 4 分野 | 54 語 | — | 58% |

### 過去の追加・監査記録（当時の状態）

以下は過去の作業時点の記録です。全既存問題の現行照合は上記v213の記録を参照してください。

**従来の 8 資格・計 2,559 問**の追加経緯。専門5資格の内容と公式出題範囲を当時は再監査中でした。Service の出題比率、および Agentforce・Service・Experience・Sharing and Visibility の合格ラインは、2026-09-13 に日本語の公式受験ガイドを確認して更新しました。Experience は同日、Jpnshiken由来7問と公式資料ベースの12問を追加し、既存16問を修正しました。Sharing and VisibilityもJpnshiken由来7問と公式資料ベースの11問を追加し、既存11問を修正しました。Serviceは公開103問から未収録5論点、日本語版131問から累計34論点、Tysonの一般記事から1論点を追加しています。直近の15問追加で200問となり、既存Q121の指標の誤りと10問の分野を見直しました。旧分類の学習時間は保持し、新しい集計と区別します。131問の全件監査は未完了で、7件を保留し、既存対応分も継続監査します。同日のSharing監査では、Tysonの一般共有記事から2論点、Jpnshiken公開75問から累計2論点を追加し、既存29問の共有・Apexアクセス制御等を修正しました。その後の第15弾ではJpnshiken由来5問・Tyson由来2問・公式資料からの補完19問を追加して180問へ更新し、既存4問も見直しました。[第15弾の取得・検証範囲](docs/sharing-content-wave15-2026-09-14.json)では、Designer版の171リンクと取得済みの本文5問を区別しています。第16弾では本文取得を19/171問まで進め、Jpnshiken由来12問と公式補完8問を追加して200問とし、既存5問と関連教材も修正しました。[第16弾の照合記録](docs/sharing-content-wave16-2026-09-14.json)で取得元の不備・重複・再構成の範囲を確認できます。[75問の照合記録](docs/sharing-jpn75-source-intake-2026-09-14.json)には未検証の対応候補と保留も区別して記録しています。第17弾ではExperienceの129問版から12本文を取得し、3論点と公式補完17問を追加して170問へ更新しました。既存6問と関連教材を見直し、取得元の無関係な解説や未検証の唯一解は採用していません。[第17弾の取得・検証範囲](docs/experience-content-wave17-2026-09-14.json)では残り117本文と全問監査を未完了として区別しています。優先サイトの取得範囲は [公開ソース一覧](docs/noncore-source-inventory-2026-09-14.json)、分野バランス補正を含む残作業は [専門資格コンテンツ監査](docs/noncore-content-audit-2026-09-13.md) に記録しています。

Sharing品質監査第17弾では既存Q1・Q7・Q8・Q24・Q26〜Q28・Q30・Q31・Q33〜Q35を公式資料で再確認し、12問を4択化して4択未満を20問から8問へ減らしました。Field Accessibility、ロール階層、Account Team、Lightning Data Service、ownership skew、共有計算延期、Controlled by Parent、Apex Sharing Reason、FLSを現行仕様へ更新しています。[第17弾の監査記録](docs/sharing-quality-wave17-2026-09-26.json)。ローカル更新で、公開は行っていません。

Sharing品質監査第18弾では残る既存8問を公式資料で再確認して4択化し、4択未満を8問から0問へ減らしました。条件ベース共有、親の暗黙共有、Permission Set Groupのmuting、2GPのPackageProtectedカスタムメタデータ、Partner User Role、ロール階層とオブジェクト権限を現行仕様へ更新しています。[第18弾の監査記録](docs/sharing-quality-wave18-2026-09-26.json)。ローカル更新で、公開は行っていません。

Salesは2026-09-14に213問へ更新しました。先の[公開128問との照合](docs/sales-jpn128-source-intake-2026-09-14.json)に続き、[CRT-251-JPNの公開86問](docs/sales-jpn86-source-intake-2026-09-14.json)を既存203問の設問・正解と比較し、優先ソース由来2問と公式資料による補完8問を追加、既存AI関連4問を修正しました。[公式5分野への再分類](docs/sales-blueprint-audit-2026-09-14.json)で比率を25/24/20/18/13に更新し、AIは14問になりました。既存ID・出典・履歴キーを維持し、過去の分野別学習時間は旧分類のまま表示します。全問の正誤監査、意味重複の整理、別名・別版の照合と分野バランスの補正は未完了です。

同日の追加監査でSalesの既存8問と関連教材を修正し、予測カテゴリの集計図、所有者の偏り、Chatterの要約メール、経過24時間、最小権限、ダッシュボードの実行ユーザー、クォータの編集方法を見直しました。[別名79問版の照合](docs/sales-jpn79-source-intake-2026-09-14.json)は公開HTMLの6問までです。7問目のHTTP 429で停止し、8〜79問目は未試行です。213問版とこの追加修正はローカル検証中で、公開反映の確認とは区別します。

Sales第14弾では既存Q2〜Q13を公式資料で再確認し、12問を4択化して4択未満を87問から75問へ減らしました。商談分割の前提、個人取引先のBusiness Account用レコードタイプ、Sales Cloud展開計画の公式根拠も修正しています。[第14弾の監査記録](docs/sales-quality-wave14-2026-09-26.json)。既存ID・分野・出典・履歴キーは維持し、ローカル更新のため公開反映済みではありません。

Sales第15弾では既存10問を公式資料で4択化し、4択未満を75問から65問へ減らしました。モバイルのリード取引開始はグローバルアクションではなくLead Settingsの専用設定を有効にする現行手順へ訂正し、CLVの根拠も公式記事へ更新しています。[第15弾の監査記録](docs/sales-quality-wave15-2026-09-26.json)。ローカル更新で、公開は行っていません。

Sales第16弾では既存Q26〜Q37を公式資料で再確認し、12問を4択化して4択未満を65問から53問へ減らしました。Einstein活動キャプチャの現行同期方式、親取引先への暗黙的参照、完了予定日で選ばれる日付付き為替レート、UATの判断手順、外部IDの用途と参照先を更新しています。[第16弾の監査記録](docs/sales-quality-wave16-2026-09-26.json)。ローカル更新で、公開は行っていません。

Sales第17弾では既存Q39〜Q50を公式資料で再確認し、12問を4択化して4択未満を53問から41問へ減らしました。注文有効化後は既存商品の変更は可能だが追加・削除は不可という現行仕様へ解説を訂正し、テリトリー予測、ERP外部オブジェクト、Webリード割り当て、個人取引先変換などの参照先も更新しています。[第17弾の監査記録](docs/sales-quality-wave17-2026-09-26.json)。ローカル更新で、公開は行っていません。

Sales第18弾では既存Q51・Q52・Q54〜Q63を公式資料で再確認し、12問を4択化して4択未満を41問から29問へ減らしました。Kanban、地域別価格表、Platform Events、テリトリー割り当て、Pipeline Inspection、個人取引先間の関係、商談共有などの参照先と解説を現行仕様へ更新しています。[第18弾の監査記録](docs/sales-quality-wave18-2026-09-26.json)。ローカル更新で、公開は行っていません。

Sales第19弾では既存Q64〜Q75を公式資料で再確認し、12問を4択化して4択未満を29問から17問へ減らしました。大量関連リスト、個人取引先統合、通貨数式、大量データ移行、Web-to-Lead、クロスフィルターなどの参照先と誤答理由を現行仕様へ更新しています。[第19弾の監査記録](docs/sales-quality-wave19-2026-09-26.json)。ローカル更新で、公開は行っていません。

Sales第20弾では既存Q76〜Q80・Q82・Q87・Q88・Q90・Q92・Q96・Q104を公式資料で再確認し、12問を4択化して4択未満を17問から5問へ減らしました。条件ベース共有、注文、個人取引先、Inbox、取引先チーム、読み取り専用モード、標準商談レポート、資産、予測カテゴリ、顧客中心ディスカバリーを現行仕様へ更新し、Q90とQ92は公式定義に沿って実質修正しています。[第20弾の監査記録](docs/sales-quality-wave20-2026-09-26.json)。ローカル更新で、公開は行っていません。

Sales第21弾では残っていたQ109・Q123・Q124・Q125・Q134を公式資料で再確認して4択化し、Sales Cloud全213問を4択以上にしました。Mobile Smart Actionsの作成用途、製品と価格表エントリの無効化、Flow Builderによる契約更新自動化、履歴傾向レポートの追跡条件を現行仕様へ修正しています。[第21弾の監査記録](docs/sales-quality-wave21-2026-09-26.json)。ローカル更新で、公開は行っていません。

Service品質監査第15弾では既存Q2・Q4〜Q14を公式資料で再確認し、12問を4択化して4択未満を89問から77問へ減らしました。Agentforceメッセージングの直接ルーティングとLightning KnowledgeのFlow Approval Processを現行仕様へ修正し、Email-to-Case、Open CTI、Skills Backlog、Voice KPI、記事移行・分析の参照先も更新しています。[第15弾の監査記録](docs/service-quality-wave15-2026-09-26.json)。ローカル更新で、公開は行っていません。

Service品質監査第16弾では既存Q15・Q17〜Q21・Q23〜Q26・Q28・Q30を公式資料で再確認し、12問を4択化して4択未満を77問から65問へ減らしました。Command Center for ServiceのChange Queues / Change Skills、Report Chartのグラフ・フォルダー条件、Service Cloud for SlackのSwarmingを現行仕様へ修正し、Cases with Articles、Agentforce Data Library、Milestones、Sharing Sets、入力規則、ケース割り当てルールも確認しています。[第16弾の監査記録](docs/service-quality-wave16-2026-09-26.json)。ローカル更新で、公開は行っていません。

Service品質監査第17弾では既存Q31・Q33・Q35・Q36・Q38〜Q40・Q54〜Q57・Q59を公式資料で再確認し、12問を4択化して4択未満を65問から53問へ減らしました。Salesforce Voice with Partner Telephony、標準Begin Swarmingフロー、Data 360 Data Actions、Einstein Recommendation BuilderとNext Best Actionの役割を現行仕様へ修正し、エスカレーション、マイルストーン、Web-to-Case、ケースキュー、FLS、エンタイトルメントも確認しています。[第17弾の監査記録](docs/service-quality-wave17-2026-09-26.json)。ローカル更新で、公開は行っていません。

Service品質監査第18弾では既存Q60〜Q64・Q66〜Q72を公式資料で再確認し、12問を4択化して4択未満を53問から41問へ減らしました。候補ナレッジ記事、エージェント稼働率、Sales DialerのDo Not Call、Command Center for Service、親子ケース移行、ケースチーム通知、エンタイトルメントレポートを現行仕様へ整理しています。[第18弾の監査記録](docs/service-quality-wave18-2026-09-26.json)。ローカル更新で、公開は行っていません。

Service品質監査第19弾では既存Q73〜Q76・Q79〜Q86を公式資料で再確認し、12問を4択化して4択未満を41問から29問へ減らしました。プレビューサンドボックス、Agentforce Contact Centerのメッセージング、Quick Text翻訳、After Conversation Work、Lightning Knowledge記事作成、Command CenterのSkills Backlog、外部オブジェクトレポートを現行仕様へ修正しています。[第19弾の監査記録](docs/service-quality-wave19-2026-09-26.json)。ローカル更新で、公開は行っていません。

Service品質監査第20弾では既存Q88〜Q99を公式資料で再確認し、12問を4択化して4択未満を29問から17問へ減らしました。継続可能なメッセージング、キューコールバック、Knowledge Search Activity、Command Center for Service、音声レポート、Knowledge公開、Case LifecycleのRange、営業時間外のボット分岐を現行仕様へ修正しています。[第20弾の監査記録](docs/service-quality-wave20-2026-09-26.json)。ローカル更新で、公開は行っていません。

Service品質監査第21弾では既存Q100〜Q103・Q106〜Q109・Q111〜Q114を公式資料で再確認し、12問を4択化して4択未満を17問から5問へ減らしました。サービス契約、CaseとWork Orderのエンタイトルメント、Einstein Reply Recommendations、Quick Text共有、Enhanced Chat事前チャット、Actions & Recommendations、スキルルーティング、Agentforce顧客確認、Messaging、Incident Managementを現行仕様へ更新しています。[第21弾の監査記録](docs/service-quality-wave21-2026-09-26.json)。ローカル更新で、公開は行っていません。

Service品質監査第22弾では既存Q116〜Q120を公式資料で再確認し、5問を4択化して4択未満を5問から0問へ減らしました。Einstein BotsのHIPAA適格条件、導入トレーニング、Duplicate Management、顧客維持率、プロファイルのAssigned Appsを現行公式資料へ合わせています。[第22弾の監査記録](docs/service-quality-wave22-2026-09-26.json)。Serviceの3択問題は解消しましたが、全問監査は継続中です。ローカル更新で、公開は行っていません。

Agentforceは2026-09-26に211問へ更新しました。Jpnshikenの最新154問版から、未処理セッションの即時トレース、サブエージェント誤ルーティング、エージェントユーザーの権限、分類説明とスコープ、Record Snapshot、アクション指示、Trust Layer、Sales EmailsのFLS、Agent Scriptの文字列リスト、変更セット移送、プロンプト版の不変性、意図クラスタ条件、画面フローからのプロンプト呼び出し、Intelligent Contextのサンプル評価、取得チャンクによるRAG障害切り分け、Agentforce Sales Managementの現行用途、Service Agentの有人引き継ぎ、関連リストグラウンディング、Resolved Promptのプレビュー、Knowledge回答のData 360構成、カスタムリトリーバーの版管理、Flow基盤アクションのデータアクセス、Data 360 DMOのPrompt Builderグラウンディング、組織単位のモデルプロバイダー制御、Flexの複数入力、実行時Web検索、依存関係を含む本番移送、Trust Layerのマスク解除、Field Generation利用者権限を累計29問追加し、公式仕様と異なる出典回答は修正または不採用にしました。154問すべての本文取得と既存問題への意味照合は完了し、隣接製品、公式根拠不足、保留を区別しています。[154問版の照合記録](docs/agentforce-jpn154-source-intake-2026-09-26.json)、[101問の照合記録](docs/agentforce-jpn101-source-intake-2026-09-14.json)、[106問版の照合記録](docs/agentforce-jpn106-source-intake-2026-09-14.json)を参照してください。第37〜52弾では意味重複・旧仕様・誤答・旧製品・隣接製品・根拠不足・汎用的すぎる設問・曖昧設問の計52問を公式資料ベースの現行論点へ置き換え、元の3択問題146問をすべて4択化しました。第47弾ではPrompt Builderの用途とプロンプト起動フローの意味重複2問をAgent Script変数へ置き換え、第48弾で既存問題との再重複が判明したlinked変数問題をsource名前空間の論点へ修正しました。第49弾ではAdd Prompt Instructionsの三重重複から2問をAgent Scriptの変数名規則とprompt instructions内の変数参照構文へ、第50弾ではService Agent選択とPrompt Template User権限の重複2問をcurrent_connectionと空文字列判定へ、第51弾ではPrompt Builderによる生成要約の重複2問をlist変数参照とimmutableなcustom変数へ置き換えました。第52弾では旧API v66メタデータ問題を現行API v68のバージョン指定へ置き換え、既存の生成問題1問も現行のアクション自動取得仕様へ修正しました。第53弾では現行の公式試験ガイドで6分野の配分を再確認し、211問を比例配分した場合にAI Agentsが12問、Data 360が2問不足することを記録しました。Q10の参照先も、カスタムモデル名の一致要件を直接示す公式ページへ修正しています。3択問題の品質監査は完了し、出典154問の全説明を含む完全な正誤監査、不足分野の補完、残る意味重複の監査は継続します。
Agentforce品質監査第70弾ではQ197〜Q211の15問を現行公式資料と照合しました。Q206は内容と正解を維持し、旧リリースノートから現行のManage Model Provider Access公式ページへ参照先を更新しました。残る14問は変更不要と確認し、211問と公式分野在庫74/42/42/21/21/11を維持しました。これによりQ1〜Q211の追跡対象全フィールド正誤監査は完了しました。[第70弾の監査記録](docs/agentforce-quality-wave70-2026-09-26.json)。意味重複の横断再点検と将来の仕様変更追随は継続し、公開は行っていません。
Agentforce品質監査第69弾ではQ184〜Q196の13問を現行公式資料と照合しました。Q184はサブエージェントの誤選択を修正する対象を名前とClassification Descriptionへ明確化し、ScopeとInstructionsは選択後にだけ読まれる現行仕様を解説へ追加しました。Q186は現行のSubagent Classification and Routing公式URLへ更新し、残る11問は変更不要と確認しました。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第69弾の監査記録](docs/agentforce-quality-wave69-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第68弾ではQ171〜Q183の13問を現行公式資料と照合しました。Q171は`Agent:Agent_API_Name`疑似型の取得時の挙動を標準的なmanifest方式へ一般化していたため、使用するApexClass・Flow・GenAiPromptTemplateの正確なAPI名とその他の依存関係を明示する現行手順へ正答ごと修正しました。Q176とQ180はQuery FederationとMessaging Object Modelの直接根拠URLへ更新し、残る10問は変更不要と確認しました。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第68弾の監査記録](docs/agentforce-quality-wave68-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第67弾ではQ158〜Q170の13問を現行公式資料と照合し、全問の正解を維持しました。Q169はExpected Responseが文面の完全一致ではなく中核的な意味で評価されることを明確にし、顧客向け応答で満たすべき内容・要点を記述する問題へ修正しました。Agent Scriptのアクション、変数、実行ユーザー、接続サブエージェント、runtime設定とTesting Center権限も再確認しました。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第67弾の監査記録](docs/agentforce-quality-wave67-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第66弾ではQ145〜Q157の13問を現行公式資料と照合しました。既存の不変変数・External可視性と意味重複していたQ150を、Agent APIの`sequenceId`増加要件へ置換しました。Testing API、同期・ストリーミング、SOMA・MOMA、connected_subagent、Agent Optimization、Knowledgeデータカテゴリ、多言語埋め込み、Web検索、Agent Scriptアクション設定も再確認し、直接根拠URLを補完しました。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第66弾の監査記録](docs/agentforce-quality-wave66-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第65弾ではQ132〜Q144の13問を現行公式資料と照合し、全問の正解を維持しました。Retriever Playground、検索方式、Flex入力、Agent Script runtime、Trust Layer監査、Flow基盤アクション、Testing Center、Named Credential、Agentforce DX、Testing Connect APIを再確認し、直接根拠URLと欠落originを補完しました。Testing Centerの現行名称に合わせてカスタム評価をカスタムスコアラーへ更新し、211問と公式分野在庫74/42/42/21/21/11を維持しました。[第65弾の監査記録](docs/agentforce-quality-wave65-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第64弾ではQ119〜Q131の13問を現行公式資料と照合し、全問の正解を維持しました。Sales Email、Trust Layer、Field Generation、個別リトリーバー、Agentforce DX、Slack権限、Agent Script遷移、BuilderのTrace、プロンプトフローを再確認し、直接根拠URLと欠落originを補完しました。一般文中のData Cloud表記はData 360へ更新し、211問と公式分野在庫74/42/42/21/21/11を維持しました。[第64弾の監査記録](docs/agentforce-quality-wave64-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第63弾ではQ106〜Q118の13問を現行公式資料と照合しました。重複していた関連リストの絞り込み問題2問を、Prompt Builderの自動言語フォールバックとPerson Accountの`__pc`差し込み制約へ置換しました。アクション説明、セクション認識型チャンク、Add Prompt Instructions、Enhanced Event Logs、connected_subagent、日本語既定Kotobaも再確認し、直接根拠URLと欠落originを補完しました。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第63弾の監査記録](docs/agentforce-quality-wave63-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第62弾ではQ93〜Q105の13問を現行公式資料と照合しました。重複していたTrust Layer監査問題を、プロンプトテンプレートの直接利用時とAgentforceアクション経由で異なるデータマスキング仕様へ置換しました。Allow View Knowledge、Field Generation対応項目、Python SDK、65,536トークン、RunSpecifiedTests個別75%基準も再確認し、直接根拠URLと欠落originを補完しました。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第62弾の監査記録](docs/agentforce-quality-wave62-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第61弾ではQ80〜Q92の13問を現行公式資料と照合しました。曖昧だったレコメンデーション問題をUnderstand User IntentからGet Recommendationsへつなぐ現行仕様へ再構成し、重複していたField Generation問題をStructured OutputとLightning Typeの論点へ置換しました。直接根拠URLと欠落originも補完し、211問と公式分野在庫74/42/42/21/21/11を維持しました。[第61弾の監査記録](docs/agentforce-quality-wave61-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第60弾ではQ67〜Q79の13問を現行公式資料と照合しました。正解変更は不要と確認し、Data 360の現行名称、Employeeエージェント、RECENCYランキング、Prompt Builder権限、大規模プロンプト、Atlas推論、Testing Center、MCP、プロンプト設計の直接根拠URLと欠落originを補完しました。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第60弾の監査記録](docs/agentforce-quality-wave60-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第59弾ではQ54〜Q66の13問を現行公式資料と照合しました。Data 360個別リトリーバーとWeb Retrieverの混同を避け、AI Modelsでのリトリーバー作成手順を唯一解になるよう再構成しました。直接根拠URLと欠落originも補完し、211問と公式分野在庫74/42/42/21/21/11を維持しました。[第59弾の監査記録](docs/agentforce-quality-wave59-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第58弾ではQ41〜Q53の13問を現行公式資料と照合しました。Agent Analyticsを現行のAgentforce Observabilityへ整理し、検索インデックスのフィルター・RECENCYランキングとAI Modelsの個別リトリーバーを訂正しました。根拠の弱いKnowledge表示原因の問題は、公式のKnowledge索引設定へ置換し、欠落originも補完しています。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第58弾の監査記録](docs/agentforce-quality-wave58-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第57弾ではQ28〜Q40の13問を現行公式資料と照合しました。Flowからのプロンプト呼び出し、Query Records、カスタムRecord Summaryテンプレート、ロールベースプロンプト、本人確認変数、指示と入力データの分離を直接根拠へ更新し、欠落originも補完しています。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第57弾の監査記録](docs/agentforce-quality-wave57-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第56弾ではQ15〜Q27の13問を現行公式資料と照合しました。Data 360、Instruction Adherence Rate、新Testing Centerのテスト生成、Trust Layer監査証跡へ表現と説明を更新し、欠落originも補完しています。211問と公式分野在庫74/42/42/21/21/11を維持しました。[第56弾の監査記録](docs/agentforce-quality-wave56-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第55弾ではQ2〜Q14の13問を現行公式資料と照合しました。Q4のSales Email利用権限をEinstein Sales Emailsへ訂正し、Q9と意味重複していたQ14をアクション入力指示の問題へ置換しています。直接根拠URLと欠落していたoriginも補正し、211問と公式分野在庫74/42/42/21/21/11を維持しました。[第55弾の監査記録](docs/agentforce-quality-wave55-2026-09-26.json)。全問監査は継続中で、公開は行っていません。
Agentforce品質監査第54弾では211問を維持し、7問の分野誤分類を修正、過剰分野の重複・汎用問題7問を公式資料ベースのAI Agents・Data 360論点へ置換しました。公式Spring ’26の6分野に対する在庫は74/42/42/21/21/11となり、211問の比例目標と一致しています。[第54弾の監査記録](docs/agentforce-quality-wave54-2026-09-26.json)。全問正誤と残る意味重複の監査は継続中で、公開は行っていません。

Experienceの第18弾では170問を維持し、既存12問と用語・比較表・直前対策・設定マップ、図解5点を公式資料へ合わせました。ゲスト作成レコードのキュー所有、Channel Accountの分析機能、SKU、GA4、初投稿審査条件などを修正しています。[129問版の取得・照合記録](docs/experience-content-wave18-2026-09-14.json)は53本文まで進み、未取得は76本文です。重複対応と正誤確認済みの範囲を区別し、他の既存問題の曖昧さや公式資料間の不一致は未解消として残しています。ローカル修正であり、公開反映済みではありません。

Experienceの第19弾では176問へ更新し、既存14問と関連教材も修正しました。129問版の公開本文を全129件取得し、既存との重複・関連・保留を記録しましたが、全問の正誤監査完了ではありません。[第19弾の取得・照合記録](docs/experience-content-wave19-2026-09-14.json)に公式根拠と未解消項目を残しています。ローカル更新であり、公開は行っていません。

Experienceの第20弾は176問を維持し、既存14問と関連教材を修正しました。ライセンス・Knowledge共有などの誤説明と重複3組を整理し、IDと出典情報は保っています。[第20弾の修正記録](docs/experience-content-wave20-2026-09-14.json)。新規取得・増問・公開は行っていません。

Experienceの第21弾では180問・66用語へ更新。既存12問を修正し、公式資料に基づく不足論点4問を追加しました。検索UIと閲覧権限、Grid、Customer Insightsの制約を関連教材にも反映しています。[第21弾の修正記録](docs/experience-content-wave21-2026-09-14.json)。取得済み本文を再利用したローカル更新で、公開は行っていません。

専門5資格の最終横断監査では、全1,024問の出典、形式、意味重複、旧製品名候補を再点検しました。Sales Q199はQ15との実質重複を解消し、テリトリーモデルの状態管理を問う公式補完問題へ置換しました。Sales旧200問のoriginも補完し、全5資格でID・4択・正答・参照URL・source / originの整合を確認しました。これで専門5資格の初期充実と全問監査は完了です。公開は行っていません。
Experience品質監査第35弾ではQ181〜Q201の21問を現行公式資料と照合しました。Q189はQ162との重複を解消して高ボリューム外部ライセンスの承認制約へ置換し、Q192は既定Accountの正しい優先規則へ訂正、Q193は高ボリュームセルフ登録のマイクロバッチへ明確化しました。本文修正3問を含む7問の参照先を現行化し、残る14問は変更不要と確認しました。これでExperience Cloud全200問の追跡付き全フィールド監査は完了しました。公開は行っていません。
Experience品質監査第34弾ではQ157〜Q180の24問を現行公式資料と照合しました。Q157は拡張LWRサイトの部分デプロイを、公式表記のDigital Experienceコンポーネント種別へ明確化しました。Q168・Q172・Q178の参照先を現行化し、残る20問は変更不要と確認しました。200問と公式分野在庫46/16/23/14/28/14/40/19を維持し、Q181以降の監査を継続しています。公開は行っていません。
Experience品質監査第33弾ではQ133〜Q156の24問を現行公式資料と照合しました。Q137は権限セットグループをサイト参加資格に使えない制約へ変更してQ105との重複を解消し、Q141はサイトメタデータとは別に必要なCMSコンテンツ移行手順へ修正しました。4問の参照先を現行化し、残る18問は変更不要と確認しました。200問と公式分野在庫46/16/23/14/28/14/40/19を維持し、Q157以降の監査を継続しています。公開は行っていません。
Experience品質監査第32弾ではQ109〜Q132の実在23問（履歴互換のためQ116は欠番）を現行公式資料と照合しました。Q119は外部取引先階層の取引先種別とARO互換性、Q130はRecord Information Tabsの推奨用途へ変更して重複と根拠不足を解消しました。Q125はテーマ再利用に必要なエクスポート手順、Q126はトピック詳細ページの指標へ修正し、7問の参照先を現行化しました。200問と公式分野在庫46/16/23/14/28/14/40/19を維持し、Q133以降の監査を継続しています。公開は行っていません。
Experience品質監査第31弾ではQ85〜Q108の24問を現行公式資料と照合しました。Q93は複数データカテゴリグループの記事表示条件、Q95は後続ページを高速化する安全な永続ブラウザキャッシュ設定へ変更し、既存問題との重複を解消しました。8問の参照先を現行化し、残る14問は変更不要と確認しました。200問と公式分野在庫46/16/23/14/28/14/40/19を維持し、Q109以降の監査を継続しています。公開は行っていません。
Experience品質監査第30弾ではQ61〜Q84の24問を現行公式資料と照合しました。Q71は公開アクセス時のゲスト向けアセット・CMS設定の自動有効化へ更新し、Q79・Q82はBolt書き出しの除外項目と共有セットの適用範囲へ変更して重複を解消しました。Q67・Q81・Q83は現行製品とセキュリティの説明を明確化し、6問の参照先を現行化しました。残る12問は変更不要と確認し、200問と公式分野在庫46/16/23/14/28/14/40/19を維持しました。Q85以降の全フィールド監査は継続中で、公開は行っていません。
Experience品質監査第29弾ではQ49〜Q60の12問を現行公式資料と照合しました。Q52はパートナーユーザー作成順序、Q53は共有ルールの共有先を明確化しました。Q55は旧Financial Servicesライセンス前提を除き、Agentforce Financial Servicesのプロファイル別ページバリエーションへ更新しました。Q57・Q58はログインフロー動作とLightning Bolt配布要件へ変更して意味重複を解消し、Q60は現行公式URLへ更新しました。残る6問は変更不要と確認し、200問と公式分野在庫46/16/23/14/28/14/40/19を維持しました。Q61以降の全フィールド監査は継続中で、公開は行っていません。
Experience品質監査第28弾ではQ37〜Q48の12問を現行公式資料と照合しました。Q40は組織間SSOのユーザー対応付け前提と、認証・サイト権限の境界を明確化しました。Q45は既存のLead Inbox問題との意味重複を解消し、Deal Registrationによるチャネル競合抑制へ変更しました。Q43・Q44・Q48は現行公式URLへ更新し、残る7問は変更不要と確認しました。200問と公式分野在庫46/16/23/14/28/14/40/19を維持しました。Q49以降の全フィールド監査は継続中で、公開は行っていません。
Experience品質監査第27弾ではQ25〜Q36の12問を現行公式資料と照合しました。Q27は外部アカウント階層で同一ロールの同僚へ自動共有されるという誤りを修正し、Q34はQ24との意味重複を解消してデータカテゴリ階層への適用方向を問う内容へ変更しました。Q25・Q26・Q30・Q32・Q33・Q35・Q36は現行公式URLへ更新し、残る3問は変更不要と確認しました。200問と公式分野在庫46/16/23/14/28/14/40/19を維持しました。Q37以降の全フィールド監査は継続中で、公開は行っていません。
Experience品質監査第26弾ではQ13〜Q24の12問を現行公式資料と照合しました。Q22はセルフサービスサイトの重点機能をSalesforce KnowledgeとChatter Questionsへ修正し、公開記事の閲覧と認証済みメンバーの質問・回答を明確化しました。Q18・Q19・Q21は現行公式URLへ更新し、残る8問は内容変更不要と確認しました。200問と公式分野在庫46/16/23/14/28/14/40/19を維持しました。Q25以降の全フィールド監査は継続中で、公開は行っていません。
Experience品質監査第25弾ではQ1〜Q12の12問を現行公式資料と照合しました。Q7は個人フォルダーでのレポート作成・編集に必要な権限をCreate and Customize ReportsとReport Builderへ修正し、Edit My Reportsが必要になる非公開共有フォルダーとの違いを明確化しました。Q10は現行公式URLへ更新し、残る10問は変更不要と確認しました。200問と公式分野在庫46/16/23/14/28/14/40/19を維持しました。Q13以降の全フィールド監査は継続中で、公開は行っていません。
Experienceの第24弾では200問へ更新しました。Tyson Blogの試験問題集は確認できず、既知のJpnshiken 129問版は全本文取得済みのため、公式資料で未収録を確認した認証5問、テーマ4問、基礎2問、管理1問を補完しました。Authentication Provider登録フロー、非同期セルフ登録、テーマレイアウト、LWRのブランド適用範囲、Experience Workspaces、Summer ’26のChatter既定値などを追加し、既存188問との意味重複判断を非公開監査へ記録しています。ローカル更新で、公開は行っていません。

Experienceの第23弾では188問・68用語へ更新し、既存12問を修正しました。Jpnshiken由来のライセンス・モデレーション・PRM・承認問題を公式資料へ合わせ、MDF、Question-to-Case、外部レポート、承認メールの不足4論点を追加しました。既存ID・出典・学習履歴キーは維持し、非公開監査記録に根拠と残作業を保存しています。ローカル更新で、公開は行っていません。

Experienceの第22弾では184問・67用語へ更新し、既存11問を修正しました。オーディエンスの制約など4問を公式資料から追加し、表示と認可を混同する説明を教材・図解でも修正。1問をブランディング分野へ移し、履歴のキーは維持しています。[第22弾の修正記録](docs/experience-content-wave22-2026-09-14.json)。ローカル更新で、公開は行っていません。

各資格とも「出典」フィルタで、タイソンブログ由来・jpnshiken 由来・AI 生成の問題を**複数選択**で切り替えられます。

> **「授業」列**は、スライド形式で順に学ぶ「イチから授業」（`data/lessons.json`）の本数です。
> `—` の 5 資格（Agentforce / Sales Cloud / Service Cloud / Experience Cloud / Sharing and Visibility）は
> **授業コンテンツが未整備**で、ホームの授業導線も表示されません。問題・教科書・用語帳・比較表・模試は全 8 資格で利用できます。

---

## 🎯 試験モードは「公式の出題比率」どおり

試験モードは各分野のウェイトに比例して 60 問を抽出します（アドミンの例）。

| 分野 | 公式ウェイト | 60 問中 |
|---|---:|---:|
| 設定と管理 | 15% | 9 問 |
| オブジェクトとアプリ / Lightning App Builder | 15% | 9 問 |
| 自動化 | 15% | 9 問 |
| データと分析 | 17% | 10 問 |
| セールス / マーケティング | 10% | 6 問 |
| サービス / サポート | 10% | 6 問 |
| 生産性 / コラボレーション | 10% | 6 問 |
| **Agentforce** | 8% | 5 問 |

採点後は分野別の正答率が表示され、弱点がひと目で分かります。

---

## 🏗️ アーキテクチャ

**共通エンジンと資格ごとのデータ**で構成します。問題は `question-bank.js` が認証付きで取得し、分野・教材は静的JSONから読み込みます。

```
ブラウザ
  └─ certifications/<資格>/index.html   ← 薄いシェル（window.CERT_CONFIG を定義）
        ├─ quiz-engine.js               ← 全資格共通の本体（学習/試験/SRS/統計…）
        ├─ quiz.css                     ← 共通スタイル
        ├─ question-bank.js → Firestore ← 認証付きの問題配信
        └─ data/*.json を実行時 fetch    ← 分野・用語・設定マップ
```

```
sf-exam/
├─ index.html              # LP（ゲートウェイ）＋資格レジストリ CERTS[]
├─ legal.html              # 利用規約・運営情報・問い合わせ窓口
├─ quiz-engine.js          # 全資格共通エンジン
├─ quiz.css                # 共通スタイル
├─ changelog.js            # アップデート履歴（LP・全資格で共有・唯一の出典）
├─ figures.js              # 図解データ（全資格共有・インライン SVG）
├─ firebase-config.js      # Firebase 設定（ログイン・同期・問題配信に必須）
├─ question-bank.js        # 認証付き問題取得・照合・破棄
├─ question-catalog.json   # 本文を含まない公開検証用メタデータ
├─ cloud-sync.js           # クラウド同期＋アクセス承認＋本人退会＋管理者ビュー（Auth + Firestore）
├─ progression.js          # 資格のロック解除（直列進行）— LP・全資格ページ共通の判定
├─ firestore.rules         # Firestore セキュリティルール（唯一の出典・コンソールへ貼る）
├─ manifest.webmanifest    # PWA マニフェスト
├─ sw.js                   # 旧オフラインキャッシュの削除・登録解除用
├─ tools/                  # 開発ツール（データ検証・エンジンテスト・版数繰り上げ等）
├─ icons/                  # アプリアイコン
├─ SECURITY.md             # セキュリティポリシー
└─ certifications/
   ├─ sf-admin/
   │   ├─ index.html       # CERT_CONFIG を差し替えただけのシェル
   │   └─ data/
   │       ├─ domains.json     # 分野定義＋公式ウェイト
   │       ├─ vocab.json       # 用語帳（定義・試験ポイント・関連問題）
   │       ├─ navmap.json      # 設定画面マップ
   │       ├─ cram.json / compare.json  # 直前対策・比較表（任意）
   │       └─ lessons.json     # イチから授業（スライド学習・任意）
   ├─ app-builder/
   │   └─ …（同じ構成）
   ├─ developer/ ・ agentforce/
   │   └─ …（同じ構成）
   └─ sales-cloud/ ・ service-cloud/ ・ experience-cloud/ ・ sharing-visibility/
       └─ …（各資格とも同じ構成）
```

---

## 🚀 新しい資格を追加する

問題は非公開リポジトリへ追加し、公開側には教材・シェル・資格情報を追加します。

1. 非公開側に `questions.json`、公開側の `certifications/<slug>/data/` に `domains` / `vocab` / `navmap` を置く
2. 既存のシェル `index.html` を複製し、先頭の `window.CERT_CONFIG`（`slug` / `certName` / `examCode` / `examN` / `examMin` / `pass` / `storageKey` / `dataDir`）を差し替える
3. ルート `index.html` の `CERTS[]` 配列に 1 件追加する → トップに資格カードが自動生成される
4. `firestore.rules` の資格別権限・`progression.js` の資格情報を更新し、問題データ管理手順に沿って検証・配信する

---

## 🧪 開発ツールと CI

通常の検証スクリプトはNode単体で動きます。Firestoreルール検証にはnpmの開発依存とJava 21が必要です。
公開CIは架空問題、非公開CIは実際の原本を検証します。公開CI成功後に配信対象だけを `_site` へ組み立て、GitHub Pagesへ公開します。

| コマンド | 何を検証するか | 実行するタイミング |
|---|---|---|
| `node tools/validate-data.js` | 各資格 JSON のスキーマ・ID 重複・分野参照・図解参照、SW のプリキャッシュ対象の実在、`manifest.webmanifest` の必須キーとリンク先、LP の `CERTS[].meta` とデータ実数の一致、**模試が公式ブループリントを再現できるか（分野別の在庫不足）**、キャッシュ版数 3 点セット、JS 構文、changelog 形式 | **データ・図・manifest を編集したら必ず** |
| `node tools/test-engine.js` | エンジンの純粋ロジック（SRS・難易度推定・XP/レベル・模試抽出・逆算ペース・store 正規化ほか）。DOM スタブ＋`vm` でエンジンを丸ごと読み込む | **`quiz-engine.js` を編集したら必ず** |
| `node tools/test-cloud-sync.js` | 同期・アクセス承認・休眠失効・メンテ例外・管理者ビュー集計の判定ロジック | **`cloud-sync.js` を編集したら必ず** |
| `node tools/bump-version.js` | キャッシュ無効化 3 点セット（`sw.js` の `CACHE` / `SHELL` の `?v=` / 各 HTML の `?v=`）を一括繰り上げ（`--dry` で確認のみ） | **共有 JS/CSS を更新したら必ず** |
| `node tools/check-links.js` | 全問題の `reference_url` の死活チェック（別ワークフローで週 1 実行） | 任意 |
| `node tools/feedback-to-tasks.js <json>` | 管理者ビューから書き出したフィードバック JSON を対応チェックリストへ変換 | 任意 |

---

## 🛠️ 技術スタック

- **フロントエンド**: 素の HTML / CSS / JavaScript（フレームワーク・ビルド工程なし）
- **問題データ**: Firestoreから認証・利用承認後に取得
- **教材データ**: 資格ごとの静的JSON
- **ホーム画面追加**: `manifest.webmanifest`（問題の事前取得にはオンライン接続が必要。adminが保存したJPN79は機内学習モードで利用可）
- **認証 / 同期（任意）**: Firebase Authentication + Cloud Firestore
- **ホスティング**: GitHub Pages（静的配信）

---

## 📦 セットアップ & デプロイ

ローカルでは任意の静的サーバーで動きます（ビルド不要）。

```bash
# 例: ローカルプレビュー
python -m http.server 8000
#   → http://localhost:8000/
```

**デプロイ**は `main` ブランチへ push するだけ（GitHub Pages が自動配信）。

```bash
git add -A
git commit -m "update"
git push origin main
# 公開URL: https://cfn0eft.github.io/sf-exam/
```

**クラウド同期（任意）** を使う場合は、`firebase-config.js` に自分の Firebase 設定を貼り、
`firestore.rules` の中身を Firebase コンソールの「Firestore → ルール」へ貼って公開します
（手順は `certifications/sf-admin/Firebaseセットアップ手順.md`）。
設定しなくても、進捗はブラウザの `localStorage` にローカル保存されます。

---

## 🔐 アクセス承認制と管理者ビュー

ログインアカウントは **ホワイトリスト方式** で管理します。

- 進捗は `progress/{uid}` に保存し、doc 直下の `access` フラグで利用可否を制御します（`approved`=利用可 / `pending`=承認待ち / `blocked`=停止）。
- **`approved` のアカウントだけが問題にアクセス可能**。未承認は全面ロック画面になり、**お名前を入力して利用申請**できます（新規登録も既定で承認待ち）。
- **管理者ID（既定 `admin`）** でログインすると管理者ビューが開き、全アカウントの進捗・統計の閲覧、**承認 / 停止 / 申請の却下 / 完全削除**、新規申請の通知バッジ、フィードバックの集約、CSV/JSON 書き出しができます。
- 一般ユーザーはマイページでパスワードを再入力し、自分の全資格の進捗・接続履歴・フィードバック・Firebase Authenticationアカウントをまとめて削除できます。管理者アカウントは対象外です。
- `access` を `approved` にできるのは **管理者だけ**（Firestore ルールで本人は自分を承認できないよう制限）。本人が書けるフィールドはホワイトリスト方式で限定され、doc の削除は本人の退会または管理者操作だけです。ルールの実体は root の `firestore.rules`（貼り方は `certifications/sf-admin/Firebaseセットアップ手順.md` のステップ 5）。

> 問題の取得制限はFirestoreで実施します。未ログイン・未承認・停止中のアカウントによる直接取得も拒否します。専門資格は別途利用許可が必要です。

---

## 🔒 セキュリティ

- `firebase-config.js` の API キーは **Firebase Web 用＝公開前提**の値で、秘密ではありません（GitHub のシークレット警告は false positive）。
- 実際のアクセス制御は **Firestore セキュリティルール**で行います（`progress/{uid}` は本人＋管理者のみ read/write、`access` フラグは管理者のみ書き込み可）。
- API キーには **HTTP リファラー制限**を設定済みです。

詳細・脆弱性の報告方法は [SECURITY.md](SECURITY.md) を参照してください。

---

## 📱 PWA

スマホのブラウザで「ホーム画面に追加」すると、アプリのように起動できます。通常モードはオンラインで利用承認を確認します。adminがJPN79をオンラインで事前保存すると、機内学習モードで72時間利用できます。ホーム画面へ追加した場合は、そのアイコンから開いたアプリ内でログイン・保存してください。

---

<div align="center">

**Salesforce, ADM-201 は Salesforce, Inc. の商標です。本アプリは学習目的の非公式プロジェクトです。**

</div>


## JPN79資料フィルター

Sales Cloud（Agentforce Sales）は269問。JPN79タグで、2025-07-11版79問に対応する精査・改訂版79件を独立選択できます。既存23問を再利用し、新規56問を追加。条件不足等の7問は公式資料を基に改訂・同義問題で補完しました。Q72は共有可否の公式記述に食い違いが残るため、確認できた集計仕様へ置換しています。生成AI・Trusted AIを含む現行範囲全体の完全網羅は意味しません。原本と監査は非公開リポジトリで管理します。


## スマートフォンの機内学習

機内学習はadmin専用です。adminでログインし、Sales Cloudのホームにある「JPN79を機内用に保存」を通信できる場所で押し、保存完了後に「機内学習を開く」を選びます。72時間は通信なしで問題・採点・解説・模試を利用できます。ホーム画面へ追加する場合は、追加したアプリを開いてからログイン・保存してください。出発前に機内モードで開き直せるか確認してください。通信が戻ったら機内画面の「オンライン画面へ戻る・履歴を同期」で学習履歴を反映します。

一般アカウントには機内学習の入口を表示せず、専門資格の利用許可があっても保存・起動・機内履歴同期はできません。admin限定への変更前に保存した機内用データは新版で無効となるため、adminもオンラインで保存し直してください。通常のオンライン学習は従来どおりです。
