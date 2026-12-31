# PROGRESS — 自律改善ループ 実行ログ

## 2026-12-31 改善①②⑤（ローカル、未公開）

利用者の選択に対応し、初学者の本試験合格を目的に保存・学習指標・構造と読込を改善。アカウント別の永続変更キューとトランザクション同期、累計正答率と受験準備目安の分離、補助教材の並列・非同期取得、描画監視の縮小、共通依存生成、実ブラウザー試験を実装した。分岐change/reliability-20261231、基準v230/27fab74。問題ID、取得順、承認制、本人履歴は保持。

最終npm test、test:ui、build、test:e2e成功。E2EはローカルAuth/Firestoreと架空データ、ChromeのPC幅と390px幅で6件／43.0秒。途中の予約フィールド名・試験終了処理・CLI設定領域の不具合を修正後、CLI全体exit 0を確認。詳細はdocs/RELIABILITY.md、docs/VERIFICATION.md、作業フォルダー外側のconsultant-audit-20261231/IMPLEMENTED.md。

次は公開指示時の版数更新、クリーンCI、実機・旧版更新・本番保存の確認。今回は公開／push／本番Firebase変更なし。旧版との混在で同じ保存保護を保証しない。

## 2026-12-27 v230 資格名と説明文の日本語化（公開準備）

添付の資格一覧で英語表記が残っていた8資格のtitle/short/certName/shortNameと説明文を日本語化。Administrator IIはPlatform アドミニストレーター上級、Developer IIはPlatform デベロッパー上級、JavaScript DeveloperはJavaScript デベロッパー、アーキテクト/コンサルタント系は公式日本語ページの表記に合わせた。製品/分野名として公式日本語名に含まれるPlatform、Data、Identity and Access Management等はそのまま保持。Agentforce スペシャリスト、追加予定のMuleSoft/コンサルタント/複合資格名も日本語表示へ整理した（追加予定のMuleSoft基礎名はアプリ上の日本語訳）。

各対象資格ページの初期title/meta descriptionも修正。indexの重複した追加予定カード、複合資格の前提名称、Agentforceの進行表示も同じ表記へ揃え、キャッシュ版数をv230に更新した。分岐change/japanese-cert-names-20261227、変更前5428c53（v229）、復元タグrollback/before-japanese-cert-names-20261227。Firebaseの操作は行わない。

検証: npm test（配信/模擬timeout5/cache26）、npm run test:ui（17HTML/ID3643/操作1546）、npm run build、validate-data（エラー0/既存警告18）、progressionが成功。8つの保護対象ソース（採点/同期/配信/ルール/機内/設定/問題カタログ）はv229と不変、16資格のCERT_CONFIGはcertName/shortName以外が全て一致。ID、storageKey、問題数、配点、合格基準、取得順、個別許可廃止の動作は維持する。名前だけの変更に合わせ、新しい恒久テストは追加していない。

実ブラウザーの本番非接続ローカルデモで、資格一覧のSalesforce Certified表記0/日本語のない資格名0、小画面390pxの横はみ出し0を確認。アドミニストレーター上級のカード→資格ページを遷移し、ヘッダー/見出し/titleの日本語名と横はみ出し0を確認。初回に以前の閉じた確認タブを取得できなかったため新しいタブで検証。test:e2eスクリプトはないため未実行。本人の回答/取得済み/認証/承認は操作していない。

公式確認先:
- https://trailhead.salesforce.com/ja/credentials/platformadministrator-ii
- https://trailhead.salesforce.com/ja/credentials/platformdeveloperii
- https://trailhead.salesforce.com/ja/credentials/architectoverview
- https://trailhead.salesforce.com/ja/credentials/consultantoverview
- https://trailhead.salesforce.com/ja/content/learn/modules/javascript-developer-certification-maintenance-summer-26/maintain-your-javascript-developer-certification-for-summer-26

次は既存のCI/Pages経路で公開し、本番の資格一覧と配信ファイルを確認。対応表と結果は作業フォルダー外japanese-cert-names.json、japanese-names-tests.json、publication-v230.jsonへ記録する。

## 2026-12-27 v229 専門資格の個別許可を廃止（本番反映準備）

本人が「ログイン承認と資格の取得順はそのまま、専門資格の個別許可だけ外す」と明示。分岐change/remove-specialist-permission-20261227、変更前c9d4e61（v228）、復元タグrollback/before-specialist-permission-removal-20261227。UI/進行制御/クラウド通知/キャッシュキー/問題配信ルールから旧specialistAccess判定を除き、管理者の専門許可/解除ボタンと処理を削除。canUseSpecialist/restrictedOfは古い入口との互換APIだけ残し、個別許可では制限しない。旧DBフィールドは読み書き/一括削除せず無視する。

ログイン承認（access approved）、停止/休眠失効、本人/管理者の進捗境界、admin専用の機内保存/同期、取得済みロック、コア取得順と専門1資格ずつは維持。取得順は既存どおりprogression.jsのアプリ層で制御し、Firestoreは既存の16資格リストとログイン承認を判定する。新たに匿名公開や他人の履歴読取を認めていない。README/問題データ説明/変更履歴を更新しv229へ版数を上げた。

検証成功: npm test（配信、模擬timeout5/cache26）、npm run test:ui（17HTML/ID3643/既存操作1546、旧個別許可案内の重複ボタン1箇所だけ除外）、npm run build、progression、cloud61、engine53、Sales公式比率/1000抽出、flight26、gateway10。AST比較は表示アダプターと明示廃止した個別許可ノードだけを除外し、残るcloud/engineの処理/確認文を維持。エミュレーターで全16資格・492件の許可/拒否試験を成功。旧フラグ未設定/false/true/文字列で承認済みの現行版が読め、未ログイン/未承認/停止/不明アカウント/旧版/不明資格/他人の履歴/自己承認/管理操作/一般の機内用文書は拒否する。個人進捗の新規作成と更新の既存バリデーションは変更していない。包括的なルール監査の完了を意味しない。

実ブラウザーの試用データ確認: 旧フラグfalse・コア取得済みで5資格選択可、コア未取得で選択0・sf-adminだけ学習可、Agentforce選択済みなら他の選択0、直接URLもコア未取得でロック/取得済み選択後に解除。管理者の個別許可ボタン0、通常承認操作3/メンテ例外3を保持。実データの取得済み/選択/回答/承認/停止は操作していない。test:e2eスクリプトはなく未実行。

途中の検証失敗: UIの旧操作配列から除く同名ハンドラーの位置を誤り、廃止した末尾の重複だけ除外して再成功。ルール試験はpending/blockedに既にtrueを設定した旧フラグへ同値更新したため拒否期待が不成立。実際に異なる値へ変更する試験に直して492件成功（ルールは追加変更なし）。ブラウザー初回は休止ハンドルと制限環境内サーバーへ接続失敗。127.0.0.1のみのサーバーを通常環境で起動し新しい確認タブで成功した。

本番プロジェクトsf-admin-7da9c/296303681021、(default) Standard/asia-northeast1を再照合。本番の現行ルールはv228ソースと一致し、作業フォルダー外firestore-rules-before-v229.rulesへ保存。firestore:rulesだけのdry-runコンパイル成功。次にルールだけを更新し、mainへの反映/CI/Pagesと配信内容を検証する。結果はルートdocsとpublication-v229.jsonへ追記する。

## 2026-12-27 v228 本番公開向け検証

本人が本番更新・公開を明示指示。隔離分岐からcfn0eft/sf-examのmainを再取得し、公開中のdfc0234（v227）と共通基点が一致、リモート側の追加変更0件を確認。元の読み取り専用sf-examフォルダーは変更していない。既存のCI成功後にGitHub Pagesが公開する経路を使い、Firebaseデータ/ルール/認証は変更しない。

sw.jsと17入口の既存アセットをv228へ更新。apple-ui.css/jsとui-dialogs.jsは補助ページを含む19HTMLでv228参照へ変更。changelogへUIの変更と機内保存の再保存案内を追加した。

公開前検証はnpm run test:ui、npm run build、validate-data（エラー0/警告18）、engine53、Sales公式比率/1000回抽出、cloud62、progression、question-bank（配信/timeout5/cache26）、flight26、gateway10すべて成功。最初の検証ラッパーは成功結果をcp932へ表示する際に文字コードエラーとなったため、結果をUTF-8保存/ASCIIエスケープ表示へ変えて再実行し成功した。npm testの追加実行は初回に参照用NODE_PATHを付け忘れfake-indexeddbが見つからず失敗。明示参照を付けた再実行でcache26を含む全件成功。test:e2eスクリプトはないため、前項の実ブラウザー確認と区別する。本番の認証後操作・実機・本物の通信断は未検証。公開結果とCI/Pages実行IDは作業フォルダー外のpublication-v228.jsonおよびルート記録へ追記する。

## 2026-12-27 管理者を含むUI/UXの横断統一（ローカル分岐）

点検一覧で残っていた箇所を、ダーク固定・淡青の主操作・独自SVG線画・控えめなガラス面・44px以上の主要操作へ統一した。対象は管理者8タブ、ログイン/申請/承認待ち/停止/エラー/退会/お知らせ、マイページ/取得確認/結果、授業、初回案内、ホーム外の折りたたみ、読み込み、利用規約/メンテナンス。長文トーストは幅制限と折り返し、選択状態は文字コントラストを修正。16資格の読み込みロゴもグラス・リボンへ統一した。

標準confirm/prompt/alertの59呼出箇所をアプリ内dialogへ接続。元の文言・入力検証・権限・データ更新・採点を保持し、キャンセル初期フォーカス、Escape、フォーカス復帰、キュー、入力値のテキスト扱いを追加。確認中のアカウント/管理者権限変更と試験終了では古い確定操作を適用しない。機内保存対象にUIアセットを追加し、過去の保存は維持（新UIはオンラインで保存し直す必要あり）。

検証成功: npm test（配信/模擬タイムアウト5/5/キャッシュ26/26）、npm run build、npm run test:ui（jsdom31.3.0）、engine・cloud62/62・flight26/26・progression既存試験、ダーク固定DOM試験。AST比較でengine/cloudは表示アダプターを除く処理/引数の不変を確認。17HTMLのID3643/操作1547、16資格259設定コントロールの同一ノード/ID/イベント、6コアファイルとflightの保存ロジックを保持。npm run test:e2eはこのSF-exam分岐にスクリプトがなく未実行。代わりに実ブラウザーで下記のローカル画面を操作確認した。コードリーフ本体のソースは未変更のため本体のテスト/採点器は対象外。

実ブラウザー: 実ソースから生成した本番非接続の試用データ画面で管理者8タブ×320/1440px、選択タブ、ページ横はみ出し0、表示ボタン44px以上、修正後consoleエラー/警告0。390pxでログイン/承認待ち/停止/エラーの暗色カードと操作部を確認。学習側は模試選択色、取得操作色、メモ/教科書折りたたみ54px、リセット確認の中央配置(195,422)/390×844・キャンセル初期フォーカス・Escape・復帰、規約の暗色/アイコン/横はみ出し0を確認。リセットはキャンセルし本人履歴は変更していない。

途中失敗と対応: ASTのnull要素処理、SubmitEvent互換、管理者CSS詳細度/アイコンのグリッド/ダイアログ中央配置を修正。管理者analytics試用画面はデータ依存を追加して再確認成功。依存解決で祖先の旧jsdom20が優先され、閉鎖後RAFエラーが出たため、隔離したjsdom31.3.0と明示モジュール指定で再実行成功。初期jsdom20追加時の新規脆弱性は31.3.0で解消し、最終auditは変更前と同じ40件（moderate21/high17/critical2、新規指摘なし）。既存依存の一括更新はしていない。node_modules junction作成は拒否され、作成せず環境変数による読取参照へ切り替えた。

未実施: 本番認証/管理者の書込/送信/削除、実機インストール/読み上げ/文字拡大/OS軽減設定、実際の通信遮断・容量不足・機内期限切れ・保存再起動。メンテナンス/初回案内/進行ロック等はソース/CSS適用確認で、全状態の実表示を網羅した意味ではない。公開/push/Firebase操作なし、元sf-exam/本人の認証/学習履歴は未操作。

分岐design/apple-full-ui-20261227。今回直前の復元基準rollback/before-unified-ux-20261227（348be9a）、アーカイブbefore-unified-ux-20261227.zipを維持。次はローカル学習画面 http://127.0.0.1:8948/certifications/sales-cloud/ と試用管理画面 http://127.0.0.1:8948/__demo/admin/ で確認。実機/本番の確認は上記の未実施事項として残す。詳細はsource-review/apple-full-ui-20261227/ui-audit-20261227.mdおよびunified-ux-verification.json。

## 2026-12-27 折りたたみと出題設定のデザインを再整理（ローカル分岐）

本人の添付画面に対応し、出題設定・資格取得・復習・XP/ミッション・バッジを同じ線画見出しと開閉矢印へ統一。出題設定は現在の対象問題数を閉じた見出しにも表示。出典/対象/難易度/ランダム出題の4グループ、キーワード、件数/リセットの下段へ整理した。チェック状態と選択色を統一し、資格取得カードの黄配色をダーク/淡青へ変更。既存の取得条件・注意文・確認操作・コントロールは保持。対応ブラウザーで280msの高さ補間、動きを減らすCSSを実装。

検証：npm test（配信、模擬タイムアウト5/5、キャッシュ26/26）、JS構文、ダーク固定、UI整合17HTML/ID3643/操作1547/8コアファイル不変・flightロジック不変、build-site/test-built-site18HTMLが成功。JSDOMで16資格・既存259コントロールの同一ノード/ID/onclick/onchange保持、4グループ、開閉後の入力保持、件数の見出し反映、例外0を確認。SF-examにはnpm build/test:e2eスクリプトがないためnodeビルドと実ブラウザー操作で検証。

実ブラウザーでPC1440px/390px/320pxの横はみ出し0、設定のタップ/Enter/Space開閉、難易度22問→閉開後22問→解除500問、出題順のOFF/ON、資格取得の見出し/背景/操作色、選択マーク、単一矢印、consoleエラー/警告0を確認。チェック項目の高さ44px以上、PCは2列/出典3列。開閉280msを計算済みCSSで確認したがOSの動きを減らす設定実操作は未実施。初回のrole=buttonによるsummary検索は該当なしとなり、ネイティブsummaryを指定して成功した。全資格の全操作/本番アカウント/実端末/通信遮断再起動の網羅確認ではない。

次は127.0.0.1:8948のローカル確認版で操作感を確認。公開・Firebase・元sf-exam・本人データ/認証は未操作。コードリーフ本体のテストはソース未変更のため対象外。

## 2026-12-27 グラス・リボンをローカル分岐へ採用

本人が07グラス・リボンを選択。生成PNGを無加工でicons/sf-exam-glass-ribbon.pngへコピーし、資格一覧・ヘッダー、17HTMLのfavicon/apple-touch-icon、Manifestのアプリ名SF-exam・アイコン・6ショートカットへ反映。ManifestとHTMLのテーマ色をダークへ統一。機内用の保存リストとWorkerの公開アセット許可にロゴとapple-ui.js/cssを追加。以前の画像や本人の保存済み機内データは保持。

検証：npm test成功（配信、模擬タイムアウト5/5、キャッシュ26/26）、機内26/26、UI整合17HTML/ID3643/操作1547/8コアファイル不変・flightロジック不変、ダーク固定確認、JS構文、build-siteとtest-built-site（18HTML）成功。npm build/test:e2eスクリプトはこのSF-examには存在しないため、実際のnodeビルドと実ブラウザー操作で確認。PNG原本と配信物のバイト一致、18HTMLのアイコンリンクとManifest/6ショートカット/機内保存対象・Worker許可も照合済み。

実ブラウザーのPC幅と320pxで新ロゴ読込、横はみ出しなし、資格一覧往復、学習→ホーム、consoleエラー/警告0を確認。初回は停止中のデモへの接続拒否で失敗し、ローカル再起動後に新タブで成功。実端末インストール後のアイコン・今回変更後の通信遮断再起動は未確認。証跡はbrand/glass-ribbon-verification.json（source-review/apple-full-ui-20261227基準）。

次は同じ127.0.0.1:8948の確認版を利用。公開版への反映は新たな明示指示を待つ。公開・Firebase・元sf-exam・本人認証/履歴は未操作。採点変更なし。コードリーフ本体のソースは未変更のため同アプリのテストは対象外。

## 2026-12-27 ダークモード固定・ライト機能削除（ローカル分岐）

本人の指示でライト/ダーク切替ボタン、OS配色判定、過去の見た目設定の読み書き、ライト配色を削除。初期CSSからダークを指定し、以前のライト設定が残っていてもダークで表示する。過去の設定キーや本人の履歴は削除しない。デモサーバーのライト設定注入も削除した。

JSDOMでOSライト/旧保存値lightの条件でもダーク固定、切替UIなし、旧保存値/履歴不変、4項目ナビ維持を確認。実ブラウザーで学習ホームと資格一覧のappearance/color-scheme=dark、切替ボタン0件を確認。UI整合検査（17HTML/ID3643/操作1547/コア9ファイル不変）、JS構文、ビルド/18HTMLの設定検査成功。CSS整理の初回確認は属性名をボタンのクラス名と誤認して中断し、条件を修正して成功。採点・認証・同期は変更なし。公開・Firebase・元sf-examは未操作。コードリーフ本体のテストはソース変更なしのため対象外。

次は同じ127.0.0.1:8948のローカルデモを利用。

## 2026-12-27 線画アイコン・4項目ナビ・ガラスの動き

本人の添付画像と追加依頼に合わせ、同じローカル分岐で独自SVG線画へ統一。主要ナビをホーム/学習/復習/教材の4つにし、教科書/用語帳/授業/まとめ/高速めくり/ケースを教材へ、SRS/誤答/弱点/重点ループ/ノート/統計を復習へ整理した。既存ボタンのIDとonclickを維持して再配置。教材からは教材、統計からは復習へ戻り、高速めくりの選択状態も起動元を維持する。ホームの教材リンク重複を減らし、XP/ミッションを折りたたみにした。

ガラスは操作面のみに使用：30pxのぼかしと彩度1.7、テーマ別の透過面/縁/反射、440msの選択レンズ移動、220msのページ表示、押下反応。動きや透明度の削減設定では軽減する。問題・選択肢・解説本文は変換しない。

実ブラウザーで4項目/線画SVG76点、教材から教科書97語・用語帳・高速めくりへの移動、起動元への戻り、復習から統計と復習への戻り、独立学習画面と4選択肢、390px/320pxの配置、明暗テーマ、計算済みのblur/saturate/transition値、横はみ出し0、最後のconsoleログ空を確認。reduce-motion/reduce-transparencyは実装を静的確認し、OS設定を変えた実機確認は未実施。

UIのID/操作指定維持検査と18ページビルド/非公開原本除外の再検査も成功。最初のセレクター失敗と読込直後の空値は成功に含めない。認証/同期/管理操作は独立デモで代替、本番確認ではない。

## 2026-12-27 Apple風UIの独立ローカル分岐（未公開）

本人のフォーク・復元可能な状態を先に用意する指示に従い、最新リモートmainのdfc02342e75473001a439bce4aa2e0a88ea35812（v227）をgit ls-remoteで照合し、既存のクリーンな公開用コピーから--no-hardlinksで独立cloneした。ブランチdesign/apple-full-ui-20261227、変更前タグrollback/apple-ui-before-20261227。GitHub上のforkやpushは行わず、元sf-examの未コミット作業も変更していない。

資格一覧＋16資格の計17HTMLへapple-ui.css/apple-ui.jsを追加。学習・複数回答・解説・AI解説コピー・ヒント・メモ・ブックマーク・自信なし、60問模試/カスタム模試、SRS/誤答/弱点/重点ループ/デイリー、高速めくり/間違いノート/ケース、教科書/設定マップ/比較表/図解/用語帳/授業/直前まとめ、統計/XP/ミッション、マイページ/計画/文字サイズ/書出・読込/機内保存の既存入口と処理を保持。画面ID3643件・イベント操作指定1547件を前後比較で照合し、採点/同期/配信/取得順/ルール/接続設定/機内処理など9ファイルは不変。

検証：validate-dataエラー0/既存の架空データ検査警告17、engine・cloud-sync・progression、npm test（配信/タイムアウト5/5/キャッシュ26/26）、flight26/26、公開用ビルドと18HTMLの接続設定/非公開原本除外、test-apple-uiが成功。初回npm test/flightはfake-indexeddbの解決不足で失敗し、既存依存ディレクトリをNODE_PATHで読み取って再実行し成功。依存のインストール・更新は行っていない。

実ブラウザーの独立127.0.0.1デモで、Sales500問の学習・複数回答正解・解説、60問/105分模試・前後移動・フラグ保持・未回答確認・採点後60問レビュー、教材97語・比較表・図解14点・用語習得・統計・目標保存・マイページ末尾の機内入口、授業8本の一覧と図入りスライド、JPN79の79問・キーワード検索20問・カスタム模試条件入力、資格一覧16件・Developer522問への切替、明暗表示を確認。390pxのホーム/学習/マイページ/授業、320pxのホーム/マイページ/出題設定/カスタム模試と通常PC幅で横はみ出し0。表示確認後に画面幅の指定は解除した。ブラウザー検証の初回セレクター誤りやページ移動直後の空表示を、機能の成功として数えていない。

デモは認証・配信・取得順を独立した架空アカウントに差し替え、全16資格の私有問題をローカルで読み取る。Salesだけは現500問の専用原本、他15資格はsf-exam-dataの件数/IDをcatalogと一致確認。元データを公開ソースへコピーせず、127.0.0.1だけで配信しCSPで外向き通信を制限。本番ログイン・同期・管理者の本番操作は未確認/無効。UI操作を全機能/全資格の網羅試験と主張しない。本人の履歴・Firebase・公開main/Pages・バージョン・お知らせは未変更。

復元方法はdocs/APPLE_DESIGN.md。次は本人がローカルデモを確認し、調整点を反映する。公開は新たな明示指示がある場合だけ。

## 2026-12-15 AI解説コピーv219の公開完了

学習と模試結果の「AI解説用プロンプトをコピー」をv219として公開。問題・選択肢・自分の回答・正解・既存解説をまとめてChatGPT/Geminiへ貼り付けられる。単答/複数答/未回答、コピー拒否時の手動コピーに対応。

本体commit 46b6e76d8e72410e949f4f222e0abe0c89c4be7c。[CI49568218525](https://github.com/cfn0eft/sf-exam/actions/runs/49568218525)と[Pages49568434318](https://github.com/cfn0eft/sf-exam/actions/runs/49568434318)が成功。CIはengine52/52・cloud61/61・タイムアウト5/5・キャッシュ21/21・Firestore模擬権限162件が成功。ローカル原本指定validateはエラー0/既存警告21（公開CIの架空問題検証は既存警告17）。PC1440px/390pxで実Clipboardの読み戻し、学習/模試、コピー拒否/再試行を確認。画面は独立loopback/架空問題配信であり、本番本人認証やSalesforce実行の成功とは区別する。

2026-12-15T14:53:21.331Zの認証なし実HTTPでHTML19＋JS6＋CSS1の26/26がGit LF形式の検証済みビルドにバイト一致。問題原本・question-catalog・内部テスト・検証資料の4URLは404。先行公開キャッシュv218とその完了記録を通常マージで保持し、強制pushなし。Firebase設定/ルール・問題原本・学習履歴・元sf-examの未コミット/未追跡作業は今回変更していない。証跡はApex学習アプリ/source-review/ai-explanation-20261215/。次の利用操作は公開画面を再読み込みし、解説のコピーを押してChatGPT/Geminiへ貼り付けること。以下の未公開/未完了は経過記録。

## 2026-12-15 AI解説用プロンプトのコピー（v219公開準備）

本人の「公開して」に基づき、学習と模試結果の解説へワンクリックのコピーを追加。資格・問題ID・シナリオ・問題文・選択肢・自分の回答・正解・既存解説・参考URLをまとめ、ChatGPT/Geminiに貼り付けられる。単答/複数答/未回答に対応。拒否時は手動コピー本文を全選択して表示。個人メモ・認証・履歴全体は含めず、AIへの自動送信なし。

最新origin/mainに先行公開された問題キャッシュ・依存・CI変更を通常マージで保持し、AI解説コピー機能を統合。教材/正答/ID/履歴キー/Firebase設定/ルールは変更しない。候補の事前検証はengine52/52・cloud61/61・原本指定データエラー0/既存警告21・18ページのビルドとPC1440px/390pxの実コピー/手動コピー/単答/多答/模試未回答が成功。公開用checkoutの最終検証：原本指定validate-dataはエラー0/既存警告21。engine52/52・cloud61/61・問題配信/模擬タイムアウト5/5・progression・PDIタグ・build-site/test-built-site18ページが全て終了0。Edge1440px/390pxで実Clipboard読み戻し・学習単答/多答・別問切替・模試未回答/多答・コピー拒否/手動本文全選択/再試行・コピー時store不変/メモ除外・横はみ出し/ページ例外なしを確認。UIは独立loopbackと架空問題配信で、本番本人認証やSalesforce実行の検証ではない。統合後も原本指定validateエラー0/既存警告21、engine52/52、cloud61/61、配信/タイムアウト5/5/キャッシュ21/21、進行/PDIタグ/18ページのビルド、1440/390pxのコピー確認が終了0。先行キャッシュ機能を保持。CI/Pages/実HTTP照合は未完了。


## 2026-12-15 v218キャッシュ機能の公開完了

キャッシュ機能だけを分離したcommit 43f59fcbec8140615ec42a273415c8f2cf6365b7をmainへ公開。[CI49567496170](https://github.com/cfn0eft/sf-exam/actions/runs/49567496170)と[Pages49567669923](https://github.com/cfn0eft/sf-exam/actions/runs/49567669923)は成功。2026-12-15T14:49:51.198Zの実HTTP照合で、HTML19ページと共有JS/CSS7ファイル、計26件がGit LF形式から生成した公開ビルドとバイト一致。問題原本・catalog・内部テスト・監査資料の4URLは404。問題配信の本番データ・権限ルール・本人の学習履歴は変更していない。実ブラウザーの初回3読取→再表示1読取/本文0は架空データの認証・配信模擬による検証で、本番本人アカウントの回線速度測定ではない。

同じ資格は権限と最新版を確認後に再利用し、別資格は取得成功後に置換、ログアウト・アカウント切替で削除する。次は[公開アプリ](https://cfn0eft.github.io/sf-exam/)を再読み込みして利用する。並行中のAI解説コピーは含めず、元の共有checkoutには未コミット作業を保持。自動承認レビューに拒否された共有checkoutの復元は未実行で、公開は専用worktreeから完了した。


## 2026-12-15 1資格分の問題キャッシュ（v218・公開前検証）

本人の実装・公開指示により、最後に取得した資格1つ分だけをIndexedDBへ保存する。再表示でも毎回サーバーmanifestの権限・版・件数・SHA-256を確認し、保存本文の全体hash・形式も検証。別資格は取得成功後に置換し、通信失敗時は前の保存を保持する。ログアウト・アカウント切替・許可変更・権限拒否で削除し、複数タブの古い処理による上書き/復活をトランザクションの世代と要求番号で防ぐ。保存不可・容量不足・停止は通常の取得へ進む。オンライン接続は必須。公開JSON・Service Workerによる問題保存は追加しない。

- 原本指定validate-data: エラー0/既存警告21。四択未満4資格の集計4、App Builderの用語title重複1、追加予定8資格の在庫不足/反復16。新規警告0。
- engine48/48、cloud61/61、progression、問題配信、模擬タイムアウト5/5、キャッシュ21/21が成功。キャッシュ検証は架空問題・模擬Auth/Firestoreとfake-indexeddb。保存不能・容量不足・停止/遅延接続、改変、更新、同時要求、複数タブの競合、許可取り消しも確認。
- Chromeの実IndexedDBと公開用ビルドを使い1440px/390pxで確認。初回はmanifest1＋本文2、ページ再読込はmanifest1＋本文0。学習表示・別資格置換・失敗時保持・更新時再取得・権限拒否時の非表示/削除・ログアウト削除を確認。横はみ出し/ページ例外0。認証と配信はloopback内の架空データであり、本番の本人アカウントでの速度測定ではない。
- build-site/test-built-site成功（接続設定18ページ、原本除外）。既存の問題原本・catalog・quiz-engine・quiz.css・cloud-sync・Firestoreルール・履歴キーを変更していない。
- 初回の既存配信テストは「再要求は通信0回」という旧仕様の期待で失敗。毎回manifestを1回確認する新仕様へ合わせて成功。初回ブラウザー検証は検証コードのセレクター誤りで待機終了し、実DOMのs-qtextへ修正して成功。
- 共有checkoutで並行作業のAI解説コピー変更を検出し、専用worktreeのcodex/single-bank-cache-20261215へ公開差分を分離。AI機能は公開対象外。元checkoutの復元処理は未コミット作業上書きリスクとして自動承認レビューが拒否し、実行せず保持した。専用worktree以降は元checkoutを変更していない。

公開CI・Pages・実HTTPの一致確認はこの記録時点で未完了。ローカル証跡はApex学習アプリ/source-review/bank-cache-20261215/。実装は[IndexedDBのトランザクション](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB)と[Firestoreの取得元指定](https://firebase.google.com/docs/firestore/query-data/get-data#source_options)を参照。


> 1サイクルにつき1行追記する（書式: `YYYY-MM-DD HH:MM | <type> | やったこと | 検証結果`）。新しい記録を上に積む。

## ログ

2026-12-14 23:25 JST | release完了 | PDI学習ブック132問の解説拡充をv217で公開。平均250→585字、具体例・処理順・誤答比較を追加。設問/選択肢/正答/ID/履歴キーと他390問を保持、先行JPN74の74問/計274問と出典選択も保持 | [CI49308351950](https://github.com/cfn0eft/sf-exam/actions/runs/49308351950)・[Pages49308560166](https://github.com/cfn0eft/sf-exam/actions/runs/49308560166)・非公開原本CI49308372709成功。実Firestore522問/5チャンクが原本一致、拡充132問、他15資格manifest不変。実HTTP24/24一致・非公開対象3件404。アプリec6565f11313e710c651eb2fc8c3463d4a218c88、原本d2c353a1727c394a12f5728ada2c7f49e0eba46c。次は画面を再読み込みしてPDIタグの解説を確認する。

2026-12-14 | release準備（v217・統合後） | PDI132問の解説拡充を先行JPN74公開更新と統合。平均250→585字、問題/正答/ID/履歴キーを保持。Developer本番522問/5チャンクは拡充原本と一致 | 統合後v217の最終検証：原本指定validateエラー0/警告21（既存20＋先行JPN74三択形式1、解説由来0）。engine48/48・cloud61/61・配信/模擬タイムアウト5/5・タグ・進行・ビルド18ページ成功。132問×1440/390pxの解答・長文表示を確認、横はみ出し/本文切詰め/例外0。Developer522問の解説以外と他390問、最新origin/mainの他15資格原本/catalog、JPN74の74問/計274問を保持。 GitHub/Pagesの最終確認は未完了。

2026-12-14 | content（v217公開準備） | 本人の解説拡充依頼に対応し、PDIタグ132問へ具体例・処理の流れ・誤答の比較を追加。平均250→585字、最短91→387字。固定の選択肢番号への依存を整理 | 原本比較で解説以外の全フィールドと他390問を保持。現行の公式資料を参照。回帰検証・長文画面確認・公開配信照合は実施中。

2026-12-14 20:23 JST | release完了 | 本人の公開指示に基づきSharing and VisibilityへJPN74の74問を追加しv216を公開。全274問/3チャンクを本番配信と原本で照合。先行PDIの522問/タグ132問を保持 | [CI49274452071](https://github.com/cfn0eft/sf-exam/actions/runs/49274452071)・非公開原本CI49274471111・[Pages49274587366](https://github.com/cfn0eft/sf-exam/actions/runs/49274587366)が成功。実HTTP23ファイルがLinuxと同じGit LF形式の検証済みビルドにバイト一致し、原本/カタログ/内部テスト/監査資料の4URLは404。公開コミットf487ca4ff6e9634f3271ebe1bfa399e20495aa64、非公開原本be3bdd246b443d28e58e659b0611fb377ca6f81d。本人の認証・学習履歴は未操作、実アカウントでの解答保存は未確認。次は画面再読み込み→出題設定のJPN74を選択。今回の公開作業の残りなし。

2026-12-14 | release準備（v216・統合後） | 先行してmainへ公開されたPDIのv215を取り込み、JPN74の74問・全274問をv216へ統合。PDI522問/タグ132問を保持。Sharingの本番配信は274問/3チャンクを照合して原子的切替し、再取得でも原本一致 | 最終原本validateエラー0/警告21、engine48/48・PDIタグ・cloud61/61・progression・npm test（配信＋模擬タイムアウト5/5）・build/18ページ・1440/390pxのJPN74保存/解答/模試検証が成功。最初の両repo pushは並行更新のためnon-fast-forwardで拒否され、強制pushせず統合。先行Developer以外の原本も最新mainとJSON一致。CI/Pagesと公開HTTP確認は未完了。

2026-12-14 | release準備（v215） | Sharing and VisibilityへJPN74資料74問（ID201〜274）を追加し計274問。既存200問の内容と他15資格原本のバイトhashを保持。新タグの単独・複数出典選択、保存・復帰、PC/スマホ学習・60問模試・単答/複数答の採点表示を確認。 | 原本指定validateエラー0/警告21（既存20＋資料の三択74問の集計1）。engine47/47・cloud61/61・progression・npm test（配信＋タイムアウト5/5）・build/18ページ成功。1440px/390pxのloopback Edge確認成功。初回UI検証の再読込初期化誤りは検証側を修正して再実行成功。本番配信・GitHub CI/Pages・実HTTPは未確認。未公開PDI作業は元フォルダーに保持し公開対象から除外。詳細docs/JPN74.md。

2026-12-14 20:14 JST | release完了 | 本人の「公開して」と非公開原本push/本番配信の明示許可に基づきPDI追加をv215で公開。Developer522問・PDIタグ132問、新規23問。アプリcommit 0b3562c54e5dc27c92f3a75f970ff793642d1973、原本commit bf8ad586cad90a5473cada22628ba38bc63f4a4c | [CI49272959260](https://github.com/cfn0eft/sf-exam/actions/runs/49272959260)・[Pages49273131373](https://github.com/cfn0eft/sf-exam/actions/runs/49273131373)・非公開原本検証49273189021成功。実Firestore4チャンク再結合が原本522問と一致、タグ132問、他15資格manifest保持。認証なし実HTTP24/24一致、生問題/内部メタデータ/ツールは404。履歴・認証・ルールは未変更。次はDeveloperの出題設定からPDI学習ブックを選ぶ。

2026-12-14 | release準備 | 本人の「公開して」に基づき、PDI学習ブックのDeveloper522問・タグ132問をv215として公開。問題原本はPrivateを維持し、配信更新はDeveloperだけを対象とする | ローカル候補の既存検証を再照合し、公開前回帰確認・配信照合・CI/Pages/実HTTPの確認を実施中。未完了を成功扱いにしない。

2026-12-14 | content（ローカル候補v215・未公開） | 本人許可でDeveloperへ「PDI学習ブック」タグを追加。資料197問→16保留・採点対象181問を重複整理し132問（既存109＋新規23）。全体499→522問。既存ID・採点・出典・履歴キーを保持 | 原本指定validateエラー0/既存警告20（本文差分0）、engine47/47・cloud61/61・問題配信/タイムアウト5/5・タグ/進行・build/18ページ成功。PC1440/スマホ390でタグ保存・再読込・和集合・追加23問の解答表示成功。配信fixture使用、実Firebase/Salesforce未実行。commit/push/公開未実施。詳細docs/PDI_WORKBOOK.md。次は公開指示がある場合の配信・公開工程。

2026-12-14 19:02 JST | release完了 | 本人の公開指示で問題取得タイムアウト修正をv214としてmainへ反映。本体commit 8f5f78f93795f0e10bf17a7c7312fa7a42f155ee。通信1回30秒/全体120秒、終了後の後続取得抑止、更新案内とアセット版数統一を公開 | [CI 49260333506](https://github.com/cfn0eft/sf-exam/actions/runs/49260333506)・[Pages 49260515167](https://github.com/cfn0eft/sf-exam/actions/runs/49260515167)成功。engine46/46・cloud61/61・追加タイムアウト5/5・Firestore模擬権限162件成功、データエラー0/既存警告17。19:02 JSTに認証なしの実HTTPでHTML19＋JS3の22ファイルが検証済みビルドと一致し、Adminのv214参照も確認。生問題JSON・question-catalog・内部テストは404。Firebase設定/ルール・問題原本・履歴は未変更。本人の実Firestore問題取得は未確認。次は利用者が画面を再読み込みして問題取得を再試行する。

2026-12-14 | release準備 | 本人の「反映して」に基づきタイムアウト修正をv214として公開準備。更新案内とREADMEを追記しbump-versionで全シェル/sw.jsを213→214へ統一 | npm test（既存配信＋追加5/5）、engine46/46、cloud61/61、progression、validate-data（エラー0/既存警告17）、build-site/test-built-site（18ページ）が全exit0。公開CI・Pages反映・実HTTP照合は未確認。Firebase設定/ルール・問題原本・学習履歴は未変更。

2026-12-14 | fix（ローカル適用済み・未公開） | 本人の許可で問題取得タイムアウト修正を適用。順次取得の全体30秒制限を通信1回30秒/全体120秒に変更し、タイムアウト・ログアウト後の後続取得を抑止。question-bank.jsと既存配信テストを変更し、tools/test-question-bank-timeouts.jsを追加 | npm test成功（既存配信検証＋模擬通信/仮想時計の追加5/5）、engine46/46・cloud61/61、validate-dataはエラー0/既存警告17（用語title重複1＋追加予定8資格の在庫不足/反復16、新規警告0）、build-site/test-built-site成功（18ページ）。全コマンドexit0。元ファイルhash照合とgit diff --check成功。実Firestore取得の改善確認は未実施。版数v213維持、commit/push/Pages公開/Firebase変更は未実施。既存の未追跡work等は保持。次は公開指示がある場合に公開工程と実通信での改善確認を行う。

2026-12-06 18:05 | release完了 | 2026-12-06 18:05 JST、他15資格2465問と関連教材の精査・v213公開を完了。選択15資格の問題は原本hashを照合して本番へ一括切替し、再取得でも全manifest/chunk一致。アプリの公開CI [47631123128](https://github.com/cfn0eft/sf-exam/actions/runs/47631123128)、非公開原本CI 47631161871、[Pages 47631207604](https://github.com/cfn0eft/sf-exam/actions/runs/47631207604)が成功。公開CIのFirestore模擬権限検査は162件成功。実HTTPでv213のHTML・JS・CSS・教材等116ファイルがローカルビルドと一致し、生問題・question-catalog・内部ツールは404を確認。コンテンツcommitはdb338ec4e980b5d89ed1eada9db9575fb5891ed9、原本commitはf2b6c277280660406c76d7e1c009cac905b98837。[アプリ](https://cfn0eft.github.io/sf-exam/)で反映済み。 対象作業の未完了なし。追加予定資格を提供開始する際の在庫拡充は別作業。

2026-12-06 | release準備 | 2026-12-06 v213ローカル最終検証: 15資格2465問の逐問照合・全75教材ファイル・非Agentforce図解73点の現行差分確認を完了。全問hash/採点/出典/ID/分野map、試験条件、storageKey・用語title・授業ID、既存アクセス制御の保持を確認。engine46/46、cloud61/61、question-bank、progression、build-site、test-built-siteがexit0。データ検証はエラー0/警告20（既存の短い選択肢と用語title重複4、追加予定8資格の在庫不足/反復16）。PC1440px/スマホ390pxで全15資格30通りの教材表示・進捗/ブックマーク/用語進捗・旧時間/新prefix保存と再読込を確認。初回UIで図解2点と長い比較見出しの横はみ出しを修正、折畳み本文のテストを修正し再実行成功。UIは認証・問題配信の模擬を使ったloopback検証で、本人のSalesforce組織実行は未実施。配信切替・CI・Pagesの実確認は未完了。 次は選択15資格の配信切替・CI・Pagesの実確認。

2026-12-06 | content/audit（進行中・未公開） | 全15資格2465問の逐問照合完了 | 2026-12-06 全15資格2465問の逐問照合完了。全問の確認後hash/採点/選択肢/multi/分野/根拠と、全15資格ID/既存出典/全domain mapの整合を確認。engine46/46・question-bank・cloud-sync61/61・progression成功。16資格2830問再生成後dataエラー0/警告36。残る36警告は資料形式等の選択肢数・既存用語title重複4、追加予定8資格の空navmap/compare16、プール不足/反復16。全15資格教材と共通図解の現行差分照合・最終UI/build・配信/CI/Pagesは未実施。公開版はv212。 次は教材と共通図解の現行差分確認。

2026-12-06 | content/audit（進行中・未公開） | Developer450問照合、Flowカスタムエラー・標準削除・再設定・TestSetup等を訂正 | 2026-12-06 Developer先頭450問照合後: 原本指定engine46/46・npm test成功。15資格ID/既存出典・全mapと確認済み2416問hash/採点/分野/根拠の整合を確認。16資格2830問再生成、data初回警告38→83/502の出典重複を異なる論点へ整理しエラー0/警告37。補正後502hash/採点と両repo diff --check成功。残りDev49問、全15教材・最終UI/build・配信/CI/Pagesは未実施。公開v212維持。 次はDev配列offset450。

2026-12-06 | content/audit（進行中・未公開） | Developer先頭400問を逐問照合。部分成功rollbackの誤採点、保存前Flow、TestSetup、LWC設定/イベント等を訂正 | 2366/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典/hash/採点/分野と全map整合。16資格2830問再生成、dataエラー0/警告37、新規問題警告0。両repo diff --check成功。次はDev配列offset400。Dev99と全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | Developer先頭350問を逐問照合。Postman/SOQLバインド/after未コミット/10万件ページング/共有等を訂正 | 2316/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典/hash/採点/分野と全map整合。16資格2830問再生成、dataエラー0/警告37、新規問題警告0。両repo diff --check成功。次はDev配列offset350。Dev149と全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | Developer先頭300問を逐問照合。外部参照/共有/Visualforce/TestVisible/SVG/Aura/外部IDを訂正 | 2266/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典/hash/採点/分野と全map整合。16資格2830問再生成、data初回警告39→Dev376文長補正後エラー0/警告38、新規問題警告0。補正後Dev300hash/正答と両repo diff --check成功。次はDev配列offset300。Dev199と全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | Developer先頭250問を逐問照合。Winter27 heap・共有宣言・DevHub・テストAPI・Chatter通知・関係・現行Flowを訂正 | 2216/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典/hash/採点/分野と全map整合。16資格2830問再生成、dataエラー0/警告38、新規問題警告0。両repo diff --check成功。validate.js起動失敗後validate-data.jsで成功。次はDev配列offset250。Dev249と全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | Developer先頭200問を逐問照合。Date加算/CMD/共有/Queueable/DOM/テスト/Ant廃止等を訂正 | 2166/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典とhash/採点/分野整合、全map一致。16資格2830問再生成後data初回警告39→Dev168文長補正後エラー0/警告38、新規問題警告0。両repo diff --check成功。次はDev配列offset200。Dev299と全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | Developer先頭150問を逐問照合。SOQL/API版・MixedDML・再帰制御・LWCキャッシュ・現行CLI等を訂正 | 2116/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典とhash/採点/分野整合、全map一致。16資格2830問再生成後data初回警告39→Dev145文長補正後エラー0/警告38、新規問題警告0。両repo diff --check成功。次はDev配列offset150。Dev349と全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | Developer先頭100問を逐問照合。API67権限・一括処理・LWC現行API・QuickDeploy・管理パッケージの条件を訂正 | 2066/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典とhash/採点/分野整合、全map一致。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check成功。次はDev配列offset100。Dev399と全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | Developer先頭50問を逐問照合。現行API権限・例外・Aura移行・テスト分離とカバレッジを訂正 | 2016/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典とhash/採点/分野整合。Dev499/Admin437 map一致。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check成功。次はDev配列offset50。Dev449と全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | App Builder全445問の逐問照合完了。Assignment/Wait・モバイル承認・CMD・応募モデル・デプロイ検証を訂正。MFA延期日程をAdminへ再反映 | 1966/2465確認。原本指定engine46/46・npm test、cloud61/61・取得順回帰成功。15資格ID/出典とhash/採点/分野整合。16資格2830問再生成後data初回警告40→文長2問補正後エラー0/警告38、新規問題警告0。両repo diff --check成功。残りDev499・全15教材・最終UI/build・配信/CI/Pages未実施。次はDeveloper配列offset0。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | App Builder先頭250問まで逐問照合。現行inline編集/PE追加ライセンス/Flow API/共有・関係の仕様を反映 | 1771/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典とhash/採点/分野整合。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check成功。残りApp195/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。次はApp配列offset250。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | App Builder先頭200問まで逐問照合。採点/日付境界/LWC公開/共有/BigObject/代理承認を修正 | 1721/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典とhash/採点/分野整合。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check成功。残りApp245/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。次はApp配列offset200。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | App Builder先頭150問まで逐問照合。Classic承認キュー/入力規則/共有特権/削除承認の誤りを訂正 | 1671/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典とhash/採点/分野整合。16資格2830問再生成後data初回警告39→文長1問補正後エラー0/警告38、新規問題警告0。両repo diff --check成功。残りApp295/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。次はApp配列offset150。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | App Builder先頭100問まで逐問照合。数式/共有/承認/Flow/インポートの現行条件を修正 | 1621/2465確認。原本指定engine46/46・npm test成功、15資格ID/出典とhash/採点/分野整合。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check成功。残りApp345/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。次はApp配列offset100。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | App Builder先頭50問まで逐問照合。積み上げ/数式・共有正答・現行UAP・Picklist・外部アクセスを修正 | 1571/2465確認。原本指定engine46/46・question-bank・npm test成功、15資格ID/出典とhash/正答/選択肢/multi整合。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check成功。残りApp395/Dev499・全15資格教材・最終UI/build・配信/CI/Pages未実施。次はApp配列offset50/ID31。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 管理者全437問を逐問照合。CaseLifecycle/発話例/ユーザー無効化の採点を訂正しAgentExchange現行名を横断補足 | 1521/2465確認。原本指定engine46/46・cloud-sync61/61・progression・question-bank・npm test成功。15資格ID/出典とhash/正答/選択肢/multi整合、Admin437分野一致。16資格2830問再生成後dataエラー0/警告38（Admin/Sales/Service0）、両repo diff --check成功。残りApp445/Dev499と全15資格教材・最終UI/build・配信/CI/Pages未実施。次はApp Builder先頭（ID3,17,1…の既存順）。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 他15資格の精査を管理者405問まで進行。Flow/Classic承認の実行順・一括処理・Knowledge/EnhancedOmni・Lightning既定権限・共有・Entitlement等を補正 | 1489/2465確認。原本指定engine46/46・npm test、15資格ID/出典保持・hash/正答整合・Admin437分野一致。16資格2830問再生成後data初回警告39→文長1問補正後エラー0/警告38（Admin/Sales/Service0）、両repo diff --check成功。残り976問・全15資格教材・最終UI/build・本番配信/CI/Pages未実施。次はAdmin406問目（ID412）から。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 他15資格の精査を管理者355問まで進行。認証/接続・モバイル/通知・TaskQueue・SalesCoach誤訳・ECA・step-up・Sandbox/メール等を補正 | 1439/2465確認。原本指定engine46/46・npm test、15資格ID/出典保持・hash/正答整合・Admin437分野一致。16資格2830問再生成後data初回警告44→文長6問補正後エラー0/警告38（Admin/Sales/Service0）、両repo diff --check成功。残り1026問・全15資格教材・最終UI/build・本番配信/CI/Pages未実施。次はAdmin356問目（ID358）から。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 他15資格の精査を管理者305問まで進行。Agentforceマスキング制約、レポート上限・JoinedChart・CRT・日次出力・StageHistory・インポート自動化の誤りを補正 | 1389/2465確認。原本指定engine46/46・npm test、15資格ID/出典保持・hash/正答整合・Admin437分野一致。16資格2830問再生成後data初回警告39→文長補正後エラー0/警告38（Admin/Sales/Service0）、両repo diff --check成功。残り1076問・全15資格教材・最終UI/build・本番配信/CI/Pages未実施。次はAdmin306問目（ID308）から。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 他15資格の精査を管理者255問まで進行。現行上限・Flow実行順・FLS/共有・見積/商品・変換済Lead・Agentforce有人転送と名称を補正 | 1339/2465確認。原本指定engine46/46・npm test、15資格ID/出典保持・hash/正答整合・Admin437分野一致。16資格2830問再生成後data初回警告39→文長補正後エラー0/警告38（Admin/Sales/Service0）、両repo diff --check成功。残り1126問・全15資格教材・最終UI/build・本番配信/CI/Pages未実施。次はAdmin256問目（ID258）から。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 他15資格の精査を管理者205問まで進行。Agentforce現行名称・Setupでの設定作成、実行ユーザー、MFA、予定パス、標準Contract制約と唯一解を補正 | 1289/2465確認。原本指定engine46/46・npm test、15資格ID/出典保持・hash/正答整合・Admin437分野一致。16資格2830問再生成後dataエラー0/警告38（Admin/Sales/Service0）、両repo diff --check成功。残り1176問・全15資格教材・最終UI/build・本番配信/CI/Pages未実施。次はAdmin206問目（ID207）から。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 管理者155問（ID1〜156、74欠番）まで逐問照合。Admin129のFormula/VF複数正答・148の共通LeadProcess構成へ採点補正、ROI/role誤訳・共有・モバイル配置等を修正 | 1239/2465確認。原本指定engine46/46・npm test、15資格ID/既存出典・確認後hash/採点整合、Admin437問domain map一致。16資格2830問再生成後data初回警告39→Admin154文長補正・再生成でエラー0/警告38（Admin/Sales/Service0）、両repo diff --check成功。残り1226問・教材・最終UI/build・本番配信/CI/Pages未完了。次はAdmin156問目（ID157）から。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 管理者105問（ID1〜106、74欠番）まで逐問照合。IP信頼/拒否、現行Flow TestMode・保存前CustomError、PSLicense、移管時親Account条件、既定日付、Viewer権限を修正 | 1189/2465確認。原本指定engine46/46・npm test、全15資格ID/既存出典・確認後hash整合、Admin437問domain map一致、16資格2830問再生成後dataエラー0/警告38（Admin/Sales/Service0）、両repo diff --check成功。残り1276問・教材・最終UI/build・本番配信/CI/Pages未完了。次はAdminの106問目から。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 他15資格の問題精査を管理者55問まで進行。新規自動化をFlowへ、MFA・タブ表示・レイアウト・権限・集計・唯一解を修正。管理者の分野修正と旧学習時間保持を設定 | 1139/2465確認。原本指定engine46/46・npm test成功、15資格のID/出典保持・確認後hash/正答整合、Admin437問domain map一致。16資格2830問再生成後dataエラー0/警告38（Admin/Sales/Service0）。残り1326問・教材・最終UI/build・本番配信/CI/Pagesは未完了。次は管理者56問目から。公開v212維持

2026-12-06 | content/audit（進行中・未公開） | 他15資格2465問のうち追加予定8資格271問・Sharing/Visibility200問・Experience Cloud200問・Service Cloud200問・Sales Cloud全213問を逐問照合 | 1084/2465確認。非公開原本指定engine46/46・npm test成功、15資格の既存ID/出典保持・1084問のhash/正答/選択肢/multi/分野/公式根拠整合、16資格2830問再生成後dataエラー0/警告38（Sales/Service0）。残りAdmin437問・App Builder445問・Developer499問と教材・最終検証・公開は未完了。次はAdminの先頭から。公開版v212を維持

2026-12-05 | content/audit（進行中・未公開） | Agentforce以外の15資格2465問を精査。公式試験条件を更新し、追加予定8資格271問・Sharing/Visibility200問・Experience Cloud200問・Service Cloud200問・Sales Cloud128問を逐問照合 | 999/2465確認。中間: engine46/46・npm test成功、全15資格ID/既存出典保持・確認後hash/正答999件一致、16資格の再コンパイル後dataエラー0/警告38。1466問と教材・最終検証・公開は未完了。詳細はdocs/OTHER_CERTIFICATIONS_REVIEW.md、逐問原本記録は非公開監査台帳。次はSales Cloud129問目から。公開版v212を維持

2026-12-04 22:20 | content/release | Agentforce全365問を現行公式資料で逐問照合、278問修正・41問再分類。JPN154154問・問題ID・用語キーを維持、教材4種と分野別の旧学習時間保持を更新しv212公開 | validate-dataエラー0/警告9（資料三択1＋他資格既存8）、engine46/46・cloud61/61、progression/question-bank、18ページの公開ビルド、1440/390px画面成功。Agentforce限定の365問/3チャンク照合・切替・再照合、公開CI47342505648・Pages47342609166成功、非公開CI47342410478はカタログ反映後の再実行で成功。22:20 JSTの実取得でv212・教材・JPN154と原本404を確認。今回の精査・公開作業は完了。次回は公式試験ガイドや対象機能が更新された際に再照合。本人の本番ログイン・解答保存は未実施

2026-12-04 | content/release | Agentforceに資料の154問をJPN154出典として追加（211→365問、ID212〜365）。出典フィルター・更新案内・件数を追加しv211へ更新。既存211問を完全保持。資料番号・出典・公式仕様補正5件・類似6組の判断は非公開原本側で記録 | private validate-data exit 0（既存8＋新規13警告を確認）、engine45/45・cloud-sync61/61、progression/question-bank成功、公開ビルド18ページ成功。1440/390pxで154問絞り込み・学習・模試60問抽出をローカル模擬配信で確認。本番365問版の全チャンク照合・有効化・再照合済み。CIとPages成功後、20:54 JSTに公開URLのJPN154・365問・v211と原本404を確認。次の利用操作はAgentforceの出題設定でJPN154を選択。全154問の唯一解の完全監査は未実施


2026-09-26 | design | 全8資格・ログイン確認の準備画面を preparation.css に統一。光の背景・浮かぶ本とカード・周回する光・波形インジケーターを追加。管理画面の集計待ちも統一。エラー時と reduced-motion は動きを停止。v208の公開対象（ユーザー承認済み） | engine 46件・cloud-sync 61件、progression/question-bank、公開ビルド10ページを確認。320/390px・明暗・エラー・動きを減らすスタイルをローカルブラウザーで確認。既存の用語タイトル重複警告1件は変更なし

2026-09-26 | fix | 起動直後のログインフォーム表示を認証状態の復元完了後へ移動。確認中は準備画面、未ログイン確定時のみフォームを表示。15秒経過時・認証確認エラー時は再読込案内を表示し、時間経過による未ログイン判定をしない。v207の公開対象 | 認証復元・未ログイン・通信待ち・確認エラーの回帰テストを追加。既存の別作業は公開差分から除外

2026-09-26 | release | 利用者の承認により、読み込み途中の資格ロック表示修正を公開準備。お知らせを追加し版数をv206へ更新。既存の資格名・試験コードの未コミット変更4ファイルは公開差分から除外して保全 | 公開対象の検証後にcommit・push・Pages配信を確認する

2026-09-26 | fix | 読み込み途中に資格の未解除表示が出る問題を修正。クラウドの進捗・管理者判定・専門資格許可がそろってからロックを判定し、問題と進捗の到着順にかかわらず準備画面を維持。取得順・利用承認・専門資格制限は維持。既存のHTML4ファイルと未追跡作業は保全 | validate-data exit 0（既存の用語名重複警告1件）/ engine 46件成功 / cloud-sync 60件成功 / progression・question-bank成功。版数更新・commit・push・本番公開は未実施

2026-08-22 | docs/fix |（人手セッション・ループ外）検証で「確度：中」と留保されていた3点を PDF 経路で原文確定し解説を補強（#94 Modify All と FLS の関係／#90 ミュート権限セットの単独割当不可／#103 必須項目の項目権限）。根拠はいずれも `api_meta.pdf` の PermissionSetObjectPermissions・MutingPermissionSet・PermissionSetFieldPermissions。前バッチ #85（View All Fields が参照か編集か）の保留も `viewAllFields`＝"can be viewed" で参照と確定。あわせて PDF 経路の落とし穴を CLAUDE.md に追記＝**HTTP 200 でも PDF とは限らない**（`salesforce_security_impl_guide.pdf` は 200 だが中身は HTML）ので先頭4バイトの `%PDF` を確認すること | validate-data 緑（警告9）/ engine 30 緑 / 解説のみの変更で正解・選択肢は不変

2026-08-22 | feat |（人手セッション・ループ外）sharing-visibility を 88→132問へ増問（+44問）。作成4エージェント（分野別）と検証4エージェント（独立査読）を分離して実行し、最終判断は人手。検証の指摘: OK26 / FIX19 / 却下0＋重複1件を不採用。重大2件＝①所有権スキューの緩和策で公式の source/target 逆転 ②ケースに「親レコードに連動」は設定不可（`DefaultCaseAccess` の有効値に無い）。ほか日本語UI用語3件・`System.AccessType` の UPSERTABLE 記載漏れ・未検証の数値主張・版数固定URL/`get_document_content` 形式URLを是正。既存 #11（ケースに Apex 共有の理由）も公式に反するため題材をカスタムオブジェクトへ修正。`origin`（論点の出どころ＝対策サイト名 or official-docs）をスキーマに追加し validate-data に登録。⭐ `resources.docs.salesforce.com/.../{en-us|ja-jp}/sfdc/pdf/{guide}.pdf` + pdftotext で help.salesforce.com の 403 を迂回して原文確認できることを発見し CLAUDE.md に記録 | validate-data 緑（警告9・出題プール警告は消滅）/ engine 30 緑 / cloud-sync 24 緑 / 分野別乖離は公式ウェイト±2pt 以内・模試1回の消費 74%→45%

2026-08-22 | feat |（人手セッション・ループ外）模試のブループリント在庫不足を増問で解消。公式ドキュメントをWebで直接取得して裏取りした10問を追加＝service-cloud `ind` +3（120→123問）、sharing-visibility `obj` +5・`model` +2（81→88問）。論点: Agent Analytics の指標定義(回避率/エスカレーション率/放棄率/エンゲージメント率)・Command Center for Service・Service Intelligence の標準KPI／Apex の sharing キーワードはCRUD/FLSを強制しない・API 67.0 以降のユーザーモード既定・Security.stripInaccessible・View All Fields・項目権限とページレイアウトの違い／制限ルール vs スコープルール・暗黙の共有(親は参照のみ)。LP の CERTS meta・README・CLAUDE.md の問題数も同期し、お知らせを追記 | validate-data 緑（警告12→10＝在庫不足2件が解消・文長バランス警告は選択肢を均して0件）/ engine 30 緑 / cloud-sync 24 緑 / 重複疑いの新規検出なし

2026-08-22 | fix/docs/security | （人手セッション・ループ外）REVIEW_NEEDED の高リスク2件＋ドキュメント差分を一括対応。①Firestore ルールを root `firestore.rules` としてリポジトリ管理化＝本人書込を selfKeys() ホワイトリスト化（maintOk/approvedAt/notices/fbReplies/adminLog を管理者専用）・doc 削除を管理者のみ（blocked の自己帳消しを封鎖）・管理者判定に adminUids() を追加。手順書ステップ5は貼り方だけに刷新 ②`pickWeightedExam` を最大剰余法＋在庫不足分のウェイト比再配分に変更（examQuota を純粋関数として切り出し。合計が必ず examN・末尾分野の系統的切り捨てを解消） ③validate-data に模試ブループリント再現性の検査を追加（service-cloud 3問不足・sharing-visibility 7問不足＋出題プール74%を可視化。sales-cloud は増問で解消済みと再測定で確認） ④CLAUDE.md のローカルパスを PC_User に訂正・progression.js の節を新設・maintOk の「ルール変更不要」記述を訂正・README の総問題数バッジ 2052→2051 とツリー/ツール表を同期 | validate-data 緑（エラー0・警告12＝うち3件は今回追加した可視化）/ engine 30 緑（+4）/ cloud-sync 24 緑 / 実データで新旧の分野分布を比較（sharing-visibility 最大乖離 9.3→8.7pt・残差は在庫不足に起因）

2026-08-22 | feat/fix | BACKLOG 1〜9 を一括消化＋比較表の分野バッジ不具合を修正。①compare.json の `domain` を表示名から分野コードへ正規化（6資格75件。従来は domainDef が先頭分野へフォールバックし全セクションが同じ誤バッジ）＋renderCompare を厳密解決に ②アイコンのみボタン11種に aria-label（全8シェル）＋ダーク/ブックマークに aria-pressed（`setBmBtn` へ集約） ③折りたたみ見出し `.ch-head` を role=button/tabindex/aria-expanded 化し Enter・Space で開閉（`bindChHead`） ④:focus-visible の補強（outline:none の入力欄4種・濃色背景のボタン4種・見出し） ⑤manifest に id/categories＋Developer のショートカット2件 ⑥validate-data に SHELL 実在検査・manifest 検査・LP CERTS meta ↔ データ実数/CERT_CONFIG 照合・vocab/navmap/cram/compare の形式検査を追加 ⑦test-engine に5件追加＋DOMスタブを属性/クラス/イベント保持型に強化 ⑧README/CLAUDE.md を実数（experience-cloud 131問・全2,051問）と授業整備状況・開発ツール一覧に同期 | validate-data 緑（警告9・意図的に壊して exit 1 も確認）/ engine 26 緑 / cloud-sync 24 緑 / Chromium 実機スモーク: 比較表バッジが資格ごとに正しく分散・Enter/Space で開閉・aria-pressed 反転・LP 9カード描画

<!-- ここに追記していく。例:
2026-06-24 12:00 | chore | ループ用ファイル(LOOP/PROGRESS/REVIEW_NEEDED/BACKLOG)を整備 | validate-data 緑 / engine 19 緑 / cloud-sync 7 緑
-->
2026-07-30 00:00 | feat | 準備中5資格(agentforce/sales-cloud/service-cloud/experience-cloud/sharing-visibility)を RELEASED 入り＝一般公開。sw.js の SHELL に5資格のシェル＋データを追加、LP meta description を公開8資格に更新(BACKLOG #6 消化)、changelog 追記＋版数 v124/?v=122 | validate-data 緑 / engine 19 緑 / cloud-sync 7 緑 / stateOf・canChoose を4シナリオで手動検証


## 2026-12-19 JPN79 v220の公開準備（告知なし）

本人の「公開して、アナウンスはしなくていい」に基づく公開。Sales Cloudは213→269問、JPN79は精査・改訂版79件（新規56問、既存23問へタグ追加）。条件不足等の7問は公式資料に基づき改訂・同義問題で補完し、Q72は共有可否ではなく確認できる集計仕様を問う。既存213問のID・本文・正答・解説・履歴キーと他15資格の原本を保持。

origin/mainの専用チェックアウトに対象差分だけを移し、ローカルの別作業は公開しない。changelog.js・お知らせID・broadcast・個別通知は変更せず、新しい告知を作らない。版数とアセット参照はv220へそろえる。原本は非公開側だけに保存。FirebaseはSales CloudのquestionBanksだけを更新し、認証・利用者進捗・権限ルールは変更しない。

ローカル候補検証はデータエラー0/警告22、engine53/53・cloud61/61・配信/タイムアウト5/5/キャッシュ19/19、ビルド18ページ、PC1440/390pxで79問採点・改訂7問の誤答拒否・60問模試・タグと履歴の再読込が成功。これは公開前の結果で、本番成功の記録は公開後に別途残す。

公開用チェックアウトの最終事前検証: 原本指定validateエラー0/警告22（全件確認済み）、engine53/53、cloud61/61、取得順・許可テスト、問題配信・模擬タイムアウト5/5・キャッシュ21/21、Firestoreエミュレーター権限162件、公開ビルド18ページが終了コード0。Edge1440/390pxでJPN79の79問を採点、改訂7問分の誤答拒否、60問模試、タグ・履歴の再読込、全体269・和集合260を確認。既読お知らせIDを保存した状態で新着扱いにならないことも確認。UIは模擬認証・ローカル配信。本番のCI/Pages・問題配信は次に確認する。


## 2026-12-19 JPN79 v220公開完了（アナウンスなし）

JPN79の精査・改訂版79件（新規56・既存23のタグ再利用）を公開し、Sales Cloud全体を269問へ更新した。公開コード12edc0071bf9d2186060549140f19e8347806d15、非公開原本d478d1d4f9b863eea1792005bd250f56f511297f。実Firestoreの269問・3チャンクとJPN79の79件が原本と一致し、他15資格のmanifestと更新時刻は不変。匿名取得は403。利用者の認証・進捗・権限ルールは変更していない。

[公開CI50326514503](https://github.com/cfn0eft/sf-exam/actions/runs/50326514503)、[Pages50326697992](https://github.com/cfn0eft/sf-exam/actions/runs/50326697992)、非公開CI50326703324は成功。非公開CIの初回50326527310はfake-indexeddb未準備で失敗し、アプリ側npm ci --ignore-scriptsを追加したa05dc64573ed7c78156687bed374ea6e0777c9fbで修正後に成功。

実HTTP33/33ファイルがGitのLFで構成した公開ビルドとバイト一致。Sales Cloud原本・catalog・ツール・内部文書・PDFの5URLは404。実公開ページの1440/390pxでJPN79の要素とv220アセット、未ログイン時のログイン案内・問題0件・はみ出し0・例外0を確認。本人の実ログイン・学習保存は未操作。実UIテストの初回はページ種別を取り違えたセレクターでタイムアウトし、クライアント画面のログイン案内を指定して成功した。

changelog.jsの内容と先頭お知らせIDは前版と同一で、新規お知らせ・broadcast・個別通知を作っていない。既読状態も維持する。事前検証はデータエラー0/警告22、engine53/53・cloud61/61・模擬タイムアウト5/5・キャッシュ21/21・取得順/許可・権限162件・ビルド18ページと、模擬認証での79問採点・改訂7問の誤答拒否・60問模試が成功。元の作業中ファイルは記録追記前までハッシュ不変。

証跡: Apex学習アプリ/source-review/sales-cloud-jpn-20261218/publication-20261219/。現行範囲全体の網羅は意味せず、Q72は確認できた集計仕様への改訂である。依頼された公開は完了。次は公開画面を再読み込みし、出題設定でJPN79を選択して利用できる。


## 2026-12-19 機内学習v221（公開準備・告知なし）

本人の「アプリで解決してほしい」「iPhone」に対応し、Sales CloudのJPN79・79問を事前保存して72時間使える機内学習を追加。保存後に「機内学習を開く」を選び、通信なしで再起動・学習・採点・解説・60問模試を使える。日本語の準備状態・期限・削除を表示し、ホーム画面追加後は追加したアプリ内でログイン・保存する案内を含む。既存の採点エンジンを再利用し、公開ビルドで専用入口だけを生成する。

通常モードのサーバー認証とmanifest確認は保持。機内用データは明示操作で本人の利用権限を確認したものだけを別IndexedDBへ保存し、専用Workerは同一サイトの画面・教材だけをCache Storageへ保存する。問題本文・Firestore・AuthをWorkerの保存対象にしない。期限切れ・破損・未保存・別アカウント・ログアウト・オンラインでの許可変更を検証。元問題269問・タグ79問・他15資格・Firebaseルール・設定は変更しない。

機内の履歴を端末内ジャーナルへ保持し、通信が戻ってオンライン画面へ戻ると本人文書へトランザクションで増分同期する。既存の別端末の正誤数・時間・メモ・模試を保持し、レシートで重複適用を防ぐ。専門許可がなくなっても通常ログインを妨げず、未同期履歴を残す。同期が一時失敗した場合は端末保存を維持し、画面の再読込で回復する。

原本指定検証はエラー0/既存警告22（全件確認・同文）、engine53/53・cloud61/61・機内19/19・配信/模擬タイムアウト5/5・キャッシュ21/21・取得順/許可・エミュレーター権限164件が終了コード0。公開設定18ページ＋機内1ページを生成し私有原本の非混入を検証。実Auth/Firestoreエミュレーターを使い、WebKitのiPhone表示・Chromium390px/1440pxの3条件で、79問採点・60問模試・通信遮断再起動・他端末7問と合算146問・再送重複なし・ログアウト時削除を確認。追加9条件で実ブラウザー終了後の保存、期限、破損、削除時の未同期保持、未承認拒否、専門許可解除後のログイン、一時同期失敗から回復を確認した。

初回同期ではFirestoreの予約名__...__によるinvalid-argumentが出たため、レシート領域を_sfqFlightSyncへ修正し実エミュレーターで再確認した。WebKitのPlaywright offlineフラグはService Workerまで拒否する既知問題のため、配信元を実際に通信拒否する方式で検証。WebKitのエミュレーター接続切断警告は別集計し、未知のアプリ例外0・レイアウトはみ出し0。実iPhone端末や本番ユーザーの認証・学習保存は未操作。

[オフライン動作の公式資料](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation)、[iPhoneのホーム画面追加](https://support.apple.com/ja-jp/guide/iphone/iphea86e5236/ios)、[Playwright検証上の既知問題](https://github.com/microsoft/playwright/issues/42775)。証跡はApex学習アプリ/source-review/flight-app-20261219/。changelogとお知らせIDは変更せず告知しない。公開CI・Pages・実HTTPの最終照合はこれから行う。


## 2026-12-19 機内学習v221公開完了（告知なし）

公開コードf36cde65ee03fa29ab1b3c7a0afd080cc61b67a8の[CI50338446312](https://github.com/cfn0eft/sf-exam/actions/runs/50338446312)と[Pages50338651836](https://github.com/cfn0eft/sf-exam/actions/runs/50338651836)は成功。実HTTP37/37ファイルがGitのLFで構成したビルドとバイト一致し、原本・catalog・内部ツール/文書・PDFの5URLは404。changelogとお知らせIDは前版と同一で、新規告知・broadcast・個別通知は出していない。

公開サイトの未ログイン状態で新しい入口とログイン必須を確認した後、公開されている静的アセット19個だけを専用の新規ブラウザーで保存して実Service Workerを登録し、通信を切っても公開の機内画面を開けることを確認した。保存済みの権限付き問題を持たないため問題は0件のままで、Firebase SDKなし・公開アセットからの個人情報や問題漏出なし。公開先の実レスポンスヘッダーを含む動作確認であり、本人の認証や学習履歴は操作していない。

実Auth/FirestoreエミュレーターではWebKitのiPhone表示・Chromium390px/1440pxの3条件で各79問採点・60問模試・通信遮断・再読込・別端末の7件と合算146件・再送重複なし・ログアウト時削除に成功。追加9条件で実ブラウザー再起動、期限切れ、破損、未承認拒否、保存削除時の未同期保持、専門許可解除後の通常ログイン、一時同期失敗後の回復を確認。WebKitのPlaywright固有のoffline設定問題は実際の接続拒否で確認し、エミュレーターの接続切断警告は別集計した。実iPhone端末のホーム画面インストールと本人の本番ログイン・学習保存は未操作。

最終の小修正で、明示的な退会時は本人に紐付く機内ジャーナルも既存の端末データ削除対象へ含めるようにした。ログアウトや機内用保存データの削除では未同期の学習履歴を保持する。対応する回帰テストを追加し、cloud62/62・機内20/20、データエラー0/既存警告22が成功。engine53/53・配信/模擬タイムアウト5/5・キャッシュ21/21・権限164件・公開ビルド設定18ページ＋機内1ページの検証も成功。

問題原本・タグ79問/全269問・他15資格・Firestoreルール/接続設定は変更していない。Sales Cloudの本番配信も再取得で一致を確認済み。通常画面でオンラインの利用確認をして「JPN79を機内用に保存」→「機内学習を開く」を押し、その後に機内モードで開き直せることを本人のiPhoneで確認して利用する。保存から72時間利用でき、ホーム画面追加後は追加したアイコンからログイン・保存する。通信が戻ったら機内画面のオンライン復帰ボタンで履歴を同期する。

証跡: Apex学習アプリ/source-review/flight-app-20261219/。公開・テスト用コードは専用チェックアウトC:/Users/PC_User/.codex/worktrees/offline-flight-20261219/sf-examで管理し、元の作業中ファイルを復元/上書きしていない。今回の完了記録と退会時の削除対象の小修正を含む最終CI/Pagesは追って照合する。


## 2026-12-19 機内学習をadmin専用に変更（v222・告知なし）

利用者の指定により、機内学習の入口・保存・機内起動・履歴同期をadminに限定した。一般アカウントでは専門資格の許可があっても入口を表示せず、処理の直接呼び出しも拒否する。保存・同期時には既存のFirestoreルールがadminだけに許可するversion文書のサーバー読取で確認し、フラグだけで許可しない。ルール・接続設定・本番問題配信は変更せず、新たなFirestore書込もない。

新保存schema 2は確認済みadminのUIDと紐付ける。新版では旧schema 1やUID不一致の起動を拒否し、一般アカウントの通常ログイン時は旧問題保存だけを削除する。未同期の履歴を削除せず、admin以外では自動同期しない。adminもオンラインで一度保存し直す必要がある。既に旧版をオフラインで使っている端末へは変更を即時配信できず、旧保存の72時間期限までの残存利用を遠隔で止めることはできない。

検証はデータエラー0/既存警告22（前版と全22件同文・内容確認済み）、engine53/53・cloud62/62・機内23/23・模擬タイムアウト5/5・キャッシュ21/21・取得順/利用許可・実エミュレーター権限170件・公開設定18ページ＋機内1ページが終了コード0。実Auth/Firestoreエミュレーターの固定admin UIDでWebKit iPhone表示・Chromium390px/1440pxの3条件において各79問採点・60問模試・通信遮断・再読込・他端末履歴合算146件・再送重複なし・ログアウト時削除を確認した。

さらに11条件で未ログイン/承認待ち/一般承認/専門許可の入口非表示・保存拒否、フラグだけでのサーバー許可越えの拒否、旧保存/別UID拒否、一般のオンライン学習継続、未同期履歴保持、実ブラウザー終了後のadminオフライン再起動を確認。最初の役割テストは専門許可のないアカウントにSalesの問題表示を期待してタイムアウトしたため、既存の専門資格ロック仕様に合わせて承認状態と非表示を検査するよう修正し全件成功した。WebKitエミュレーター接続切断警告14件は既知の試験環境警告として別集計し、未知のアプリ例外は0。実iPhone本体・本人の本番認証/履歴は未操作。

証跡はApex学習アプリ/source-review/flight-admin-20261219/。問題原本・JPN79の79件/全269問・他資格・changelog/既読お知らせID・元チェックアウトの記録以外の追跡ファイルは不変。告知・broadcast・個別通知は追加しない。公開CI・Pages・実HTTPの最終照合はこれから行う。


## 2026-12-19 機内学習の保存をSales Cloud全問題へ拡張（v223・告知なし）

利用者の「セールスコンサルタントの全問題取得」に対応し、機内用保存のJPN79タグ絞り込みを外し、認証・照合済みのSales Cloud全269問を保存するよう変更した。admin専用の表示・保存・同期、Firestoreのadmin権限確認、本人UID照合、72時間の期限を維持する。新保存にscope=allを記録し、保存後は出典をすべてにする。機内でJPN79などに絞り込んだ選択は再読込後も維持する。既存schema 2のadmin向けJPN79保存は期限内なら79問として継続利用でき、通常画面には全問題の再保存案内を表示する。schema 1・一般アカウント・別UIDは引き続き拒否する。

原本指定の検証はエラー0/既存警告22（前版と全22件同文、選択肢件数・用語重複・未整備資格の模試在庫不足として内容確認済み）、engine53/53・cloud62/62・機内25/25・配信/模擬タイムアウト5/5・キャッシュ21/21・取得順/利用許可・実Firestoreエミュレーター権限170件・公開設定18ページ＋機内1ページが成功。

実Auth/Firestoreエミュレーターと実IndexedDB/Cache Storage/Service Workerを使い、WebKit iPhone表示・Chromium390px/1440pxの3条件において全269問の保存ID一致・269問採点・60問模試・通信遮断再起動・JPN79の79問絞り込みと再読込保持・全問題への復帰・他端末7件と合算336件・二重同期なし・ログアウト削除を確認した。追加12条件で非admin拒否、旧形式拒否、旧admin用79問保存の継続と全269問への更新、ブラウザー終了後のadmin起動を確認。既知のWebKit試験ドライバーのoffline制約は配信元の接続拒否で確認し、エミュレーター接続切断警告は別集計、未知のアプリ例外0。実iPhone本体と本人の本番認証・学習履歴は未操作。

問題原本・269問の内容/タグ・他資格・採点エンジン・同期実装・権限ルール・接続設定・changelog/お知らせIDは変更していない。本番Firebaseへの書込はなく、元の2リポジトリの記録以外の追跡ファイルは作業前ハッシュ不変。告知・broadcast・個別通知は追加しない。証跡はApex学習アプリ/source-review/flight-all-20261219/。公開CI・Pages・実HTTPの照合はこれから行う。

初回の全問ブラウザー検証では、認証復元の完了前に控えたadmin判定をIndexedDB読取後も使う競合により、adminの保存を誤削除する問題を再現した。読取完了後に最新のadmin判定を取得し直す修正と、認証復元を保存読取の間に完了させる再発テストを追加した。修正確認中のネイティブクリック全問試験は所要時間を見直して中断し、完走の扱いにはしない。最終3条件の試験は代表的な単答/多答/非JPN問題をポインターで操作し、残りも実DOMの選択・採点ボタンのクリック処理で全269問を採点して完走した。


## 2026-12-19 adminホームを前回の学習へ変更（v224・告知なし）

利用者の画像と指定に合わせ、adminホームの「最初の資格を開く」を廃止し、この端末の通常キャッシュに残る資格名・保存件数と「前回の学習を続ける」を表示するよう変更した。通常キャッシュがない場合だけ、有効な本人用の機内保存から「機内学習を続ける」へ進む。どちらもなければ資格カードの選択へ案内し、先頭資格へ固定しない。資格数の固定表示8も実数16へ直した。一般アカウントの取得順と入口は維持する。

通常キャッシュは現在の本人と利用状態、全件数・本文ハッシュを照合し、資格と件数だけを返す読取専用APIを追加した。再開先表示のための問題再取得は行わず、通常画面の表示では従来どおりサーバーの権限/manifestを確認する。機内保存も本人・期限・本文・画面キャッシュを確認する。遅い確認がログアウトや新しい表示の後で完了しても破棄し、未知の資格や外部URLは再開先にしない。

検証はデータエラー0/既存警告22（前版と全件同文、内容確認済み）、engine53/53・cloud62/62・機内26/26・通常キャッシュ26/26・再開先10/10・タイムアウト5/5・取得順/利用許可・実Firestoreエミュレーター権限170件・公開設定18ページ＋機内1ページが成功。CIにも再開先10件を追加した。

実Auth/Firestoreエミュレーターと実IndexedDB/Cache Storage/Service Workerを使い、WebKit iPhone表示・Chromium390/1440pxの3条件で、取得済み3/16資格のadminホームにセールス269問の再開先を表示し、リンクから回答履歴1件を保持して再開できた。デベロッパー522問へ学習先を切り替えると次のホームはデベロッパーへ更新された。通常キャッシュ削除時は保存済み機内269問へ移り、通信遮断後も起動でき、保存期限は変わらない。保存なしでは16資格の選択へ、一般アカウントへ切り替えると従来のコア資格の順路へ戻ることを確認した。未知のアプリ例外0・はみ出し0、WebKitのエミュレーター切断警告30件は別集計した。

初期のWebKit試験は資格切替後の待機でタイムアウトしたため、状態確認と100msポーリングで待機を確認し最終3条件を完走した。またgatewayでclient専用のログイン要素を待った誤った試験セレクターは、実際のgatewayログイン画面へ修正した。途中の失敗・中断分は完走の扱いにしない。実iPhone本体と本人の本番認証/履歴は未操作。

問題原本・配信・タグ、採点/同期/権限ルール/接続設定、機内のadmin制限と72時間期限、changelog/既読お知らせIDは不変。告知・broadcast・個別通知は追加しない。元の2リポジトリの記録以外の追跡ファイルは作業前ハッシュ不変。証跡はApex学習アプリ/source-review/admin-resume-20261219/。公開CI・Pages・実HTTPの照合はこれから行う。


## 2026-12-19 Sales Cloud教材を拡充（v224・お知らせなし）

利用者の公開指示に基づく教材更新。用語67→97（追加30語・既存10語補強）、Sales Cloud図6→14（追加8点）、授業0→8本32スライド、比較表11→17、直前まとめ10→12、設定マップ12→13。顧客/人物/案件、商品/価格表/見積、数値で読む予測、共有3層、重複管理、テリトリー、営業AIを具体例・見分け方・自己確認で学べる。既存用語2件のquestions未設定を補い、教科書一覧の描画を修復。縦長図は拡大時も表示域へ収めた。既存67語のタイトル・定義・元ポイント・問題参照と学習履歴キーを保持。

基準は公開mainの27fa2d9（v223）。Sales Cloud269問・JPN79タグ79件、全問の機内保存と出典選択、admin専用制御、認証・同期・権限ルール・接続設定・他資格教材を保持。問題原本・本番問題配信・Firebaseは変更しない。changelog.jsの全内容と既存お知らせIDを保持し、アプリのお知らせ・broadcast・個別通知を追加しない。

公開前検証はデータエラー0/既存警告17（基準と全件一致）、engine53/53・cloud62/62・機内25/25・配信/模擬タイムアウト5/5・キャッシュ21/21・資格利用許可/取得順、ビルド18ページ＋生成機内画面が成功。独立Edge1440/390px・明暗両テーマで97語、追加30用語の詳細、図24参照、全32スライド、図拡大/Escape、授業修了と用語習得の再読み込み保持、比較17/まとめ12/マップ13、横はみ出し/例外0を確認。UIは架空問題と認証/進行の模擬応答による教材表示確認であり、本人の本番認証・実端末・Salesforce実組織の確認ではない。

専用公開コピーはApex学習アプリ/source-review/sales-cloud-materials-20261219/publication/sf-exam。元の作業中チェックアウトを上書きせず保持した。初回の機内単体検査は独立コピーの依存未配置で失敗し、既存のfake-indexeddbをNODE_PATHで読取参照して25/25成功。公開後のCI・Pages・実HTTPの照合記録は同publication/配下へ保存する。全試験範囲の網羅・既存全教材の再監査を意味しない。


## 2026-12-19 admin前回学習v225をSales教材更新と統合

公開直前にmainへ入ったSales Cloud教材v224（f46683bc03f7fd1282b818c4979a59875caaf44d）を通常のmergeで保持した。README・進捗・検証の末尾競合は両方の記録を残して解消し、版数をv225へ繰り上げた。用語97語・授業8本32スライドと図を含む教材6ファイルはupstreamの内容と完全一致し、adminの前回キャッシュ再開、機内保存へのフォールバック、保存なしの資格選択も維持する。force pushは使わない。

統合後に原本指定検証を再実行し、エラー0/前版と同じ既存警告22、engine53/53・cloud62/62・機内26/26・通常キャッシュ26/26・再開先10/10・模擬タイムアウト5/5・取得順/利用許可・権限170件・公開設定18ページ＋機内1ページが成功。3ブラウザー条件も統合後のビルドで再実行し、前回のセールス269問と回答1件保持、次のデベロッパー522問への更新、機内269問の起動/期限保持、保存なしの選択、一般アカウントの従来順路、はみ出し/未知の例外0を確認した。告知は追加せず、公開CI・Pages・実HTTPを最後に照合する。

統合後のブラウザー再試験では外部SDK取得とローカルエミュレーター通信の待ちが出たため、Firebase 10.12.2の公式配信3ファイルを同一バイトで試験用に保存し再利用し、独立条件の間でタブを閉じて同じ端末保存を開き直した。SDKそのもの・認証・Firestoreを模擬応答へ置き換えていない。最終WebKitの試験環境に限定した切断警告はListen/Write 14件とbatchGet 1件を正確なlocalhost URLで別集計し、その他の例外は0。これらの試験側の調整を公開コードへ入れていない。


## 2026-12-19 Sales Cloudを公式比率の500問へ拡充（v226・お知らせなし）

本人が「全体も公式比率にそろえる：500問に増やす」を選択。公式日本語/英語試験ガイドの導入戦略25%・製品知識24%・営業ライフサイクル20%・データ18%・AI13%に合わせ、既存269問を残して独自練習問題231問を追加した。分野別は60/116/41/36/16→125/120/100/90/65。新規は65/4/59/54/49問、ID293〜523、生成は計240問、JPN79は79問を維持。既存269問の全フィールドと履歴キーは不変。原本・作成資料・解説と公式根拠の監査は非公開sf-exam-dataへ保存。

模試の重み自体は既に公式比率だったため変更しない。60問は最大剰余法で15/14/12/11/8問となる。新規検証で1,000回の抽出比率・ID重複なし・全500問が抽出対象になることを確認。500問の全体構成比と、60問への整数丸めを区別する。新規231問は独立してシナリオ全文を含み、4択以上・45問は2答式、公式URLと解説を備える。関連しない誤答47箇所を近接する概念へ修正。同一シナリオの2計算問題の類似候補1組は対象カテゴリと結果が異なるため保持した。

データエラー0/既存警告22（基準と全文一致）、engine53/53・cloud62/62・機内26/26・配信/タイムアウト5/5・キャッシュ26/26・資格利用許可/取得順・公開18ページ＋機内画面のビルドが成功。engineの初回は旧総数269というテスト期待値で失敗し、500へ更新後に成功。UIテストの初回は出典の複数選択と履歴の加算を見落とした期待値、及び不足する模擬ストア初期化で失敗し、既存の仕様に合わせて修正後に完走した。アプリの採点・共有・認証・同期コードは変更していない。

独立Edge1440/390pxで追加231問の正答採点・誤答拒否、60問の全問正答と分野配分、生成240問・JPN79の79問・和集合319問、元の学習履歴/メモ/用語状態の保持、97用語・授業8本、再読み込み・例外0・横はみ出し0を確認。機内保存も実IndexedDB/Cache Storage/Service Workerで500問を保存し、通信遮断後の再読込・追加231問採点・図/97用語/8授業の参照を確認。UIの認証と配信は模擬応答。本番本人ログイン・実端末・Salesforce組織の動作確認とは区別する。

前回の公開方針に従い、お知らせ・broadcast・個別通知は追加しない。changelogと既読お知らせID、他15資格、原本の既存問題、教材97語/図14点/授業8本、機内学習のadmin制限を保持。公開後のFirebase配信・CI・Pages・実HTTPの検証記録はApex学習アプリ/source-review/sales-cloud-balance-20261219/に保存する。


## 2026-12-19 機内学習をマイページへ移動（v227・お知らせなし）

ホーム上部の機内学習カードをマイページ下部へ移動した。オンラインと機内画面で共通。動的に再描画されるmypage-bodyの外へ配置し、設定変更・アカウント表示更新・画面往復でもカードと保存状態・操作のイベントを保持する。admin専用、72時間、既存保存形式、500問、図/用語/授業、採点、履歴、認証、Firebase配信・ルールは変更していない。再取得用のアセット版数はv227。新規お知らせなし。

機内26/26、engine53/53、npm test（配信、タイムアウト5/5、キャッシュ26/26）、データ検証エラー0/既存警告22、18ページ＋機内HTMLのビルドを確認。新しいチェックアウトの初回npm testはfake-indexeddbの解決不可で失敗し、既存依存をNODE_PATHで指定して成功。Edge起動は制限実行環境で失敗し、承認された隔離実行で成功。独立Edge1440/390pxでホーム0件・マイページ1件・末尾配置・admin切替・再描画・画面往復・メモ保持・実IndexedDB/Cache Storage/Service Workerによる500問保存と通信遮断再起動・オンライン復帰リンク・97用語・授業図・横はみ出し0/例外0を確認。認証/問題配信は模擬応答であり本人の本番ログインや実端末の検証ではない。Salesforce実組織は未操作。公開後のCI・Pages・実HTTPの結果は作業元source-review/flight-mypage-20261219/へ保存する。
