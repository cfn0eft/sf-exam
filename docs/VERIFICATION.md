# 検証記録

## 2026-12-31 保存・到達度・構造／読み込み改善（未公開）

npm test（保存12、指標、並列教材、engine53、cloud61、進行、Sales比率1000抽出、配信／模擬timeout5／cache26、flight26、再開10）、npm run test:ui（17HTML／ID3643／操作1546、未変更553関数の境界）、npm run build（接続18ページと原本除外）、npm run test:e2eが成功、すべてexit 0。validate-dataはエラー0／既存警告18。

E2EはChrome、1440×960と390×844の6件／43.0秒。loopbackのAuth9199／Firestore8189、demo-sfq-bank、架空3問・架空アカウントを使用。回答直後ログアウト→再ログイン、独立コンテキスト間の並行回答合算、合格圏の誤表示がないこと、教材失敗中の問題演習と再取得、横はみ出し0、pageerror0を確認。実機2台／本番回答保存とは区別する。エミュレーター終了も正常。

途中失敗: 0カウンター欠落、試験導線、同期管理の予約フィールド名、試験サーバー終了待ち、CLI設定領域へのアクセスを修正して再検証。6件成功後もCLIがexit2となった実行は成功扱いせず、試験専用設定領域へ分離した最終実行のexit0を確認。依存取得はネットワーク不通で失敗し、Playwrightの既存ロックエントリーと読取参照を使用。クリーンnpm ci／リモートCIは未実行。

実機iPhone／Android、実2端末、本番保存、旧版混在、全問題の正誤再監査は未実施。採点結果の比較式・出題抽出は保持し、Salesforce実組織への配置・採点は行っていない。公開／push／本番Firebase設定変更なし。設計はRELIABILITY.md、外側のconsultant-audit-20261231/IMPLEMENTED.mdとreliability-*.logに証跡。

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


## 2026-12-14 v216公開・本番配信の最終照合

完了記録commit0180e6dのCI49275060934と非公開完了記録CI49275082999は成功。一方、記録のみのPages再配置49275223617は、初回はアップロード済みartifactが取得APIから0件として返り失敗し、同じ実行の再試行では同名artifactが2件として返り失敗した。稼働中のv216は元のPages49274587366で公開済みで、その後の実HTTP23件一致/4件404も維持している。GitHubの配布artifact解決の失敗をアプリや問題配信の失敗と混同しない。同名artifactを保持する実行への追加再試行は行わず、この検証記録を含む新しい実行から再配置する。

- Sharing and Visibility 200→274問、JPN74の74問と独立タグ選択を公開。3チャンクの本番データを全件照合後に原子的切替し、--verifyでも原本hash一致を再確認。既存200問・他資格原本・先行PDI522問/タグ132問を保持。認証設定/Firestoreルール/利用者/学習履歴への変更なし。
- アプリcommit f487ca4ff6e9634f3271ebe1bfa399e20495aa64。[公開CI](https://github.com/cfn0eft/sf-exam/actions/runs/49274452071)、非公開原本CI49274471111、[Pages](https://github.com/cfn0eft/sf-exam/actions/runs/49274587366)が成功。CIのFirestore模擬権限検証も成功。
- 2026/12/14 20:23 JSTに公開URLからHTML19＋主要JS4の23ファイルを匿名GETし、検証済みビルドのGit LF形式と全件バイト一致。JPN74のボタン、LP274問、PDIとJPN74双方のタグ登録、v216参照を確認。原本JSON・question-catalog・内部テスト・監査資料は4URLとも404。
- 初回の実HTTP比較はWindows CRLFのローカル成果物と直接バイト比較したため22件不一致。受信HTTPは変換せず、Linux Pagesと同じGit LF形式の期待値へ合わせた再比較で全23件一致。初回結果も非公開audits/jpn74-public-http-worktree-crlf-2026-12-14.jsonに保持。最終結果はaudits/jpn74-public-http-2026-12-14.json。
- 画面の学習・模試・解答保存確認は独立loopbackの認証/配信模擬によるもの。本番の問題配信照合とは区別し、本人アカウントでの解答保存・実Salesforce実行は未実施。以下の未公開記録は経過履歴。

## 2026-12-14 v216・先行PDI公開との統合後検証

- 最初の公開側/非公開側pushはnon-fast-forwardで拒否。並行して公開されたPDIのmain（アプリ0b3562c・原本bf8ad58）を通常mergeし、PDIタグ/522問/132件と今回JPN74を保持。ソース配布物はv216へ統一した。
- 統合後の原本指定validateはエラー0/警告21、engine48/48、PDIタグ、cloud61/61、progression、npm test（配信と模擬タイムアウト5/5）、build-site/test-built-site（18ページ）が成功。最終ビルドでEdge1440/390pxのJPN74選択・74件学習・60件模試・採点6問・再読込保持・全件復帰が成功、横はみ出し/例外0。
- Sharingの既存200問は取り込み前とJSON一致。他15資格は統合した最新mainとJSON一致し、Developer522問を保持。Git blobのLFとWindows checkoutのCRLFによるバイト比較の初回不一致はJSON比較へ直して内容保持を確認。記録は非公開audits/jpn74-merged-integrity-2026-12-14.json。
- 本番問題配信はSharingだけを274問/3チャンクへ全件照合後に切替済み。--verifyでも公開中の全チャンク/原本hash一致。復旧用manifestは非公開releases/history/2026-12-14T11-14-51-918Z.json。アカウント・学習履歴・Firestoreルールへの書き込みなし。
- GitHub CI・Pages・公開HTTPの一致確認はこの記録時点で未完了。以下v215候補は先行PDI公開との統合前の経過記録。

## 2026-12-14 JPN74追加・v215公開前検証

- Sharing and VisibilityへJPN74資料74問（ID201〜274）を追加し計274問。既存200問の内容と他15資格原本のバイトhashを保持。新タグの単独・複数出典選択、保存・復帰、PC/スマホ学習・60問模試・単答/複数答の採点表示を確認。
- 全74件の資料番号1〜74、三択222件、正解が選択肢に実在、multi（資料6/7）との一致、個別監査hashを全件確認。三択は資料形式を維持し、意味が類似する設問も資料番号と独立タグ選択のため保持。元資料と取り込み・補正・保持証跡は非公開原本audits/jpn74-{source,intake,integrity,ui}-2026-12-14.*。
- 公式資料で主要論点と41件の誤り/必要条件を補正。API66以前と67以降、Portal/Partner Super User、監査最小権限、Partner Communityの共有セット対応、項目条件の共有、暗号化同期等。全74問の唯一解を一問ずつ完全監査したとの主張はしない。
- 原本指定validate-data終了0、エラー0/警告21。編集前20に三択74問の集計1件が追加。初回の正解文長2警告は意味を維持した簡潔化で解消し再生成。既存20は他資格の三択3・用語title重複1・追加予定8資格の在庫不足/反復16。
- engine47/47、cloud61/61、progression、npm test（取得検証＋模擬時計/通信のタイムアウト5/5）、build-site/test-built-site（18ページ）が終了0。
- Edge1440px/390pxでJPN74の74件、60件模試の重複なし、学習74件、資料1/6/7/33/56/67の採点と解説、フィルター/6解答の再読込保持、他出典との和集合、全274件への復帰を確認。横はみ出し/ブラウザー例外0。初回は検証コードが再読込でもsfq_srcをallに初期化し失敗。初回のみ設定するよう検証コードを直して両幅で成功。アプリ修正は不要。
- 画面確認はloopbackと認証/配信/利用順の模擬を使用。本人のアカウントでの動作や実Salesforce実行の確認ではない。公開と本番配信はこの記録時点では未実施。

## 2026-12-06 他15資格・v213の公開実確認

2026-12-06 18:05 JST、他15資格2465問と関連教材の精査・v213公開を完了。選択15資格の問題は原本hashを照合して本番へ一括切替し、再取得でも全manifest/chunk一致。アプリの公開CI [47631123128](https://github.com/cfn0eft/sf-exam/actions/runs/47631123128)、非公開原本CI 47631161871、[Pages 47631207604](https://github.com/cfn0eft/sf-exam/actions/runs/47631207604)が成功。公開CIのFirestore模擬権限検査は162件成功。実HTTPでv213のHTML・JS・CSS・教材等116ファイルがローカルビルドと一致し、生問題・question-catalog・内部ツールは404を確認。コンテンツcommitはdb338ec4e980b5d89ed1eada9db9575fb5891ed9、原本commitはf2b6c277280660406c76d7e1c009cac905b98837。[アプリ](https://cfn0eft.github.io/sf-exam/)で反映済み。

- engine46/46・cloud61/61・question-bank・progression・公開ビルド/18ページ設定埋込検査を通過。
- UIはローカル模擬認証/問題配信を使い、1440px/390pxの全15資格30通りで本文表示、横はみ出し、履歴・用語進捗・旧分類時間の保持を確認。
- 旧履歴、認証、Firebaseルール、資格の利用順は変更していない。本人のSalesforce実組織実行は未実施。
- データ検証の警告20件: Agentforceの既存JPN154三択、App Builderの1問、Administrator IIの2問、既存用語title重複で4集計警告、追加予定8資格の在庫不足/反復で16警告。追加予定は本番範囲を満たす問題集として提供開始していない。

## 2026-12-06 他15資格・v213の最終ローカル検証

2026-12-06 v213ローカル最終検証: 15資格2465問の逐問照合・全75教材ファイル・非Agentforce図解73点の現行差分確認を完了。全問hash/採点/出典/ID/分野map、試験条件、storageKey・用語title・授業ID、既存アクセス制御の保持を確認。engine46/46、cloud61/61、question-bank、progression、build-site、test-built-siteがexit0。データ検証はエラー0/警告20（既存の短い選択肢と用語title重複4、追加予定8資格の在庫不足/反復16）。PC1440px/スマホ390pxで全15資格30通りの教材表示・進捗/ブックマーク/用語進捗・旧時間/新prefix保存と再読込を確認。初回UIで図解2点と長い比較見出しの横はみ出しを修正、折畳み本文のテストを修正し再実行成功。UIは認証・問題配信の模擬を使ったloopback検証で、本人のSalesforce組織実行は未実施。配信切替・CI・Pagesの実確認は未完了。

## 2026-12-04 他15資格の精査（進行中・未公開）

- 全15資格2465問の原本・現行設定を棚卸し。15件の公式試験ガイドを確認し、日本語ガイドとの差も保持。公開済みAgentforceは今回の対象外。
- JavaScript2問/Integration16問/IAM26問/Data Architect30問/Lifecycle33問/Platform Developer II41問/Administrator II59問/Field Service64問/Sharing/Visibility200問・Experience Cloud200問・Service Cloud200問・Sales Cloud全213問・管理者全437問・App Builder全445問を逐問照合し、非公開台帳に根拠URLと確認後ハッシュを保存。ID・source_idを保持して不足source/originを補完。Developer全499問も照合済み（計2465問）、未確認問題は0問。
- 追加予定8資格は元から分野・教材ディレクトリがなく仮examN/合格点だった。ガイドに合わせた設定と分野を作成。問題の分野割当ては逐問精査時に実施する。追加予定のアクセス制御と既存storageKeyは変更しない。
- 2026-12-05中間検証: engine46/46、cloud-sync61/61、progression、npm test（question-bank）は成功。15資格のIDと既存出典情報は基準commitと一致、確認済み471問のハッシュ・正答所属も一致。
- validate-data初回は未再生成カタログ9件の不一致でexit1/警告47。文長偏り5問を補正し16資格をローカル再コンパイル後、exit0/警告42（既存10、追加予定の空教材16、追加予定プール不足・反復16）。空教材・全問精査の残りは未完了のまま記録。
- 2026-12-05 Experience全200問照合後の中間検証: 全15資格のID・既存source/source_id/originは基準commitと一致、確認済み671問のハッシュ・正答所属・選択肢一意・multiが一致。engine46/46・npm test成功。16資格2830問をローカル再コンパイルし、validate-dataはexit0/警告38（Experienceの文長偏り4件を解消、既存の資料三択/重複6、追加予定の空教材16、追加予定プール不足/反復16）。private git diff --check成功（改行正規化の警告のみ）。
- 2026-12-05 Service1–84問照合後: 全15資格のID/既存出典を基準commitと比較し保持を確認、確認済み755問のハッシュ・正答・選択肢/multi整合を確認。engine46/46・npm test（question-bank）exit0。16資格2830問をローカル再コンパイル。data初回exit0/警告40のうちServiceの正解文長2件（#47/#63）を補正・確認後hashを更新し、再生成後exit0/警告38、Service警告0。private diff --check成功（改行正規化の警告のみ）。
- 2026-12-05 Service全200問照合後: engine46/46・npm test exit0。全15資格のIDと既存出典が基準commitと一致し、確認済み871問のhash/正答所属/選択肢一意/multi/分野/根拠記録が一致。16資格2830問再コンパイル後validate-data exit0/警告38（Service警告0、既存の資料三択/重複6、追加予定の空教材16、追加予定プール不足/反復16）。private git diff --check exit0（改行正規化警告のみ）。
- 2026-12-05 Sales1–86問照合後: engine46/46・npm test exit0。15資格の既存ID/source/source_id/originを保持、確認済み957問のhash/正答/選択肢/multi/分野/根拠記録が一致。16資格2830問再コンパイル後validate-data exit0/警告38、Sales/Service警告0。private diff --check exit0（改行正規化警告のみ）。#72はData LoaderのBulk API 2.0対応上限を踏まえて採点補正。
- 2026-12-05 Sales1–128問照合後: engine46/46・npm test exit0。全15資格ID/既存出典保持、999問の確認後hash/正答/選択肢/multi/分野/根拠が一致。16資格2830問再生成後dataエラー0/警告38、Sales/Service警告0。正答文長の偏り2問を調整。原本比較は出力バッファ不足で一度中断し、16MiBへ拡大した再実行で成功。private diff --check exit0（改行正規化警告のみ）。
- 2026-12-06 Sales全213問照合後: 非公開原本を指定してengine46/46・npm test exit0。全15資格ID/既存source/source_id/originを保持し、確認済み1084問のhash/正答/選択肢/multi/分野/公式根拠が一致。16資格2830問をローカル再生成（Sales3チャンク）後、validate-dataはエラー0/警告38、Sales/Service警告0。private diff --check exit0（改行正規化警告のみ）。
- 2026-12-06 管理者1〜55問照合後: 非公開原本指定engine46/46・npm test exit0。全15資格のID/既存出典保持、1139問の確認後hash/正答所属/選択肢一意/multi/分野/公式根拠整合、管理者437問のdomain map一致を確認。16資格2830問をローカル再生成後、validate-data exit0/エラー0/警告38、Admin/Sales/Service警告0。admin2612:と旧8分野の時間定義を保持し、再分類で学習時間キーを混同しない設定を追加。実画面の履歴保持確認は未実施。
- 2026-12-06 管理者105問照合後: 非公開原本指定engine46/46・npm test exit0。全15資格の既存ID/source/source_id/origin保持、確認済み1189問のhash/正答所属/選択肢一意/multi/分野/公式根拠が整合。管理者全437問domain map一致、admin2612:と旧8分野の定義を確認。16資格2830問をローカル再生成しvalidate-data exit0/エラー0/警告38（Admin/Sales/Service0）。公開・非公開git diff --check exit0、改行正規化の警告のみ。TestMode対象Flowと設定の現行ヘルプを確認し、既確認問題のFlowデバッグ記載も横断点検。最終UIや本人のSalesforce組織での実行は未実施。
- 2026-12-06 管理者155問照合後: 原本指定engine46/46・npm test exit0。15資格の既存ID/source/source_id/origin保持と、確認済み1239問のhash/正答/選択肢一意/multi/分野/根拠整合、管理者全437問domain map一致。Admin129の複数正答と148の共通LeadProcess構成も検査。16資格2830問をローカル再生成後data初回exit0/警告39、Admin154の文長偏りを補正しhash更新・再生成した結果exit0/エラー0/警告38（Admin/Sales/Service0）。補正後1239問のhash/正答所属を再確認。両repo diff --check exit0、改行正規化警告のみ。最終UI・公開ビルド・本番配信とSalesforce実組織での実行は未実施。
- ここまでの結果は中間確認。残り1226問・教材・最終ビルド・画面・本番配信・CI・Pagesは未実施。公開済みv212の成功を今回の変更の検証として流用しない。


- 2026-12-06 管理者205問（ID1〜206、74欠番）照合後: 原本指定engine46/46・npm test exit0。全15資格のID/既存出典保持、確認済み1289問のhash/正答/選択肢/multi/分野/公式根拠整合と管理者437問domain map一致。16資格2830問再生成後dataエラー0/警告38（Admin/Sales/Service0）、両repo diff --check exit0。予定パスの日時変更時の再設定、保存前CustomError、Setup with Agentforceの承認付き項目作成、サブエージェント名称、ServiceAgent実行コンテキスト、Contract有効化後のStatus制約、現行MFA強制条件を反映。残り1176問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 管理者255問（ID1〜257、74・215欠番）照合後: 原本指定engine46/46・npm test exit0。全15資格のID/既存出典保持、確認済み1339問のhash/正答/選択肢/multi/分野/公式根拠整合、管理者437問domain map一致。16資格2830問再生成後data初回エラー0/警告39のうちAdmin225の文長偏りを補正し、再生成・再検証でエラー0/警告38（Admin/Sales/Service0）。両repo diff --check exit0。Lightningダッシュボード5フィルター、Field Audit Trail200項目、Flow Trigger Order1〜2000と同値/未指定の順序、保存全体の順序、Data Loader Bulk2最大150m、変換済Lead編集権限例外、有人転送のoutboundOmniFlow、Agentforce Engagementの現行名称を反映。残り1126問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 管理者305問（ID1〜307、74・215欠番）照合後: 原本指定engine46/46・question-bankとnpm test exit0。全15資格のID/既存出典保持、確認済み1389問のhash/正答/選択肢/multi/分野/公式根拠整合、管理者437問domain map一致。16資格2830問再生成後data初回エラー0/警告39のうちAdmin307の文長偏りを補正し、再生成・再検証でエラー0/警告38（Admin/Sales/Service0）。両repo diff --check exit0。AgentforceのLLM向けmask無効、Knowledgeカテゴリ共有/標準共有の違い、QuickTextの差込・共有、CRT主含む4object、JoinedChartのDashboard対応、日次CSV出力、最大25widgets、商談StageHistory自動追跡、DLの全自動化skip不可、購読CSV添付の上限を補正。残り1076問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 管理者355問（ID1〜357、74・215欠番）照合後: 原本指定engine46/46・npm test exit0。全15資格のID/既存出典保持、確認済み1439問のhash/正答/選択肢/multi/分野/公式根拠整合、管理者437問domain map一致。16資格2830問再生成後data初回エラー0/警告44のうち新規文長偏り6問を補正し、再生成・再検証でエラー0/警告38（Admin/Sales/Service0）。両repo diff --check exit0。LoginAsと本人認証の違い、MyDomain既定有効、モバイルAppPage、TaskQueueとPublicGroup、Chatter通知設定、SalesCoach誤訳、ECA推奨、2026レポート出力step-up、Partial最大1万件、NetworkAccess、翻訳対象、SOAP/受信EmailService/Fromの混同を補正。残り1026問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 Developer先頭450問照合後: 原本指定engine46/46・npm test成功。15資格ID/既存出典・全mapと確認済み2416問hash/採点/分野/根拠の整合を確認。16資格2830問再生成、data初回警告38→83/502の出典重複を異なる論点へ整理しエラー0/警告37。補正後502hash/採点と両repo diff --check成功。残りDev49問、全15教材・最終UI/build・配信/CI/Pagesは未実施。公開v212維持。

- 2026-12-06 全15資格2465問の逐問照合完了。全問の確認後hash/採点/選択肢/multi/分野/根拠と、全15資格ID/既存出典/全domain mapの整合を確認。engine46/46・question-bank・cloud-sync61/61・progression成功。16資格2830問再生成後dataエラー0/警告36。残る36警告は資料形式等の選択肢数・既存用語title重複4、追加予定8資格の空navmap/compare16、プール不足/反復16。全15資格教材と共通図解の現行差分照合・最終UI/build・配信/CI/Pagesは未実施。公開版はv212。

## 2026-12-04 Agentforce全問精査・v212公開

- 公式試験ガイド005298924の現行本文はSpring26、採点60問/非採点最大5問、105分、72%、6分野35/20/20/10/10/5。旧5分野メモを訂正。最新製品変更とガイド対象リリースを区別。
- JPN154全154問と既存211問、合計365問の設問・全選択肢・正答・解説・唯一解・現行条件・分類を逐問照合。278問を修正、41問の分野を変更。根拠URL・判断・確認後ハッシュは非公開sf-exam-data/audits/agentforce-review-2026-12-04.json。
- ID365件、JPN154出典154件・資料番号・既存キーワード・全出典originを維持。用語title26キーを維持、SOMAは正しいjaNameで表示。他15資格の原本ハッシュとカタログは変更なし。
- 正解文長・出典横断類似のAgentforce警告を解消。validate-dataはexit0/警告9（Agentforceは資料形式の三択154問の集計1件、他資格の既存8件）。既存validatorの原本検証対象は従来8資格で、全16資格の配信コンパイルは成功。
- engine46/46（Agentforce再分類前の学習時間保持を追加、旧新分類の表示テストも拡張）、cloud-sync61/61、progression/question-bank exit0。原本・出典・確認ハッシュ・他15銀行・用語キーの不変条件チェック成功。
- cram10件・vocab26語・navmap8件・compare14件を更新。新旧Testing APIとStudio画面の対応差、Agent Scriptのelse if/reset条件、マスキング適用範囲、SOMA、v68移送を整理。設定マップは既存レンダラーが表示する表形式へ修正。
- build-site/test-built-site exit0。18ページで設定埋込みと原本除外を確認。v212の全HTMLアセットとsw RELEASE整合。画面は1440/390pxでJPN154154問/模試60問、SOMAへのリンク・用語習得/ブックマーク保持、合格72%、比較表・設定マップ8表8リンク・直前まとめの本文表示と横はみ出しなし、ブラウザー例外0を確認。
- 画面検証の初回は検証コードの関数名renderNavmap誤記で失敗。renderNavMapへ修正して成功。その後本文表示の検証を強化し再度成功。ローカル模擬配信・認証スタブで、本番ログイン・Salesforce組織での実行成功ではない。
- 本番配信はAgentforceのみ（--slugs agentforce）。365問/3チャンクを原本と全内容照合後にmanifestを原子的に切替え、--verifyでも一致。版v-04609c41e6636b5d09a9b340。復旧用manifestは非公開releases/historyへ保存。進捗・認証・Firestoreルールへの本番書込みはなし。
- 原本commit3147d7b4386c8e5398b3c810481e8ce11d3bf8e3、公開アプリcommite1e8a2b2ba9d49e15689f05e25523bad2effb78c。公開CI #47342505648は全ステップ成功（Firestoreエミュレータ権限テストを含む）、Deploy Pages #47342609166成功。
- 非公開CI #47342410478の初回は、公開側が旧カタログの間に実行され原本との不一致で失敗。公開側push後に失敗ジョブを再実行して成功。初回を成功とは扱わない。
- 2026-12-04 22:20 JSTの公開HTTP: 資格ページ/LP/エンジンは_site成果物と一致、更新案内・sw・教材5JSONはローカル原本と一致し200。JPN154、v212、合格72%を確認。公開対象外のルートカタログと問題原本questions.jsonは404（意図した構成）。初回HTTPスクリプトはカタログを配信対象と誤判定したため全更新フラグfalse。build-siteの仕様へ判定を合わせて全確認成功。結果は非公開audits/agentforce-review-public-http-2026-12-04.json。
- 実際の利用者アカウントでのログイン・解答保存やSalesforce実組織での動作確認は実施していない。公開済み問題の原本照合とローカル画面検証を区別。

## 2026-12-04 JPN154追加・v211公開

- 非公開原本: Agentforce 211→365問。既存211問は追加前Git原本とdeepEqual一致。追加154問はID212〜365、選択肢462件、全回答が選択肢に実在し、資料番号・解説・JPN154出典を全件保持。
- 公式資料で主要論点と補正箇所を確認。型名の誤記、標準操作への限定、Agent Scriptの遷移・run、既存Web検索の適用条件を補正。全154問の唯一解を一問ずつ完全監査したとは扱わない。詳細と資料本文は非公開 sf-exam-data の audits/jpn154-intake-2026-12-04.json / jpn154-source-2026-12-04.md。
- SFQ_PRIVATE_DATA_ROOT指定の validate-data: exit 0、警告21件。既存8件に、新規13件（正解文長6件、三択154問の集計1件、出典横断類似6組）が追加。三択は資料を維持。類似6組は意味と正解が一致し、資料154問をタグで独立選択する目的で既存IDを変更せず保持。長さの偏りは資料由来として記録し、正解以外の選択肢を創作して水増ししていない。
- test-engine: 45/45。JPN154の単独選択・複数出典との併用・保存・件数・全件復帰を追加。
- test-cloud-sync: 61/61。test-progression / test-question-bank: exit 0。
- build-site / test-built-site: exit 0。18ページの接続設定を検証し、問題原本が公開物に含まれないことを確認。git diff --check: exit 0。
- ローカルEdge 1440/390px: JPN154ボタンから対象154問、学習154問、模試抽出60問が全てJPN154。横はみ出し・ブラウザー例外0。認証・問題配信はテスト用スタブで、本番認証の成功ではない。
- 画面検証の初回は初回ツアーがクリックを遮り失敗。ツアーを閉じる手順を追加した2回目は検証コードのtextContent未呼出で失敗。検証コード修正後の3回目に両画面幅とも成功。アプリ側の追加修正は不要だった。
- 本番問題配信: Agentforceだけを --slugs agentforce で更新。365問・4チャンクの全内容をアップロード後に照合し、manifestを原子的に切り替え。--verifyでも公開中の原本SHA-256一致を確認。学習履歴・アカウント・Firestoreルールへの書き込みはなし。
- 公開アプリcommit: 7cf91c60735340f6e1e4727f89be1bd282d89d37。GitHub CI #47329206019（権限ルール検証を含む）・Deploy Pages #47329328340成功。
- 非公開原本commit: a55d083be57c6b188c535c0befb39cd75463f12f。Private data validation #47329157609は初回、公開側が更新前の211問メタデータだったため不一致で失敗。公開側push後に失敗ジョブを再実行し成功。初回を成功とは扱わない。
- 2026-12-04 20:54 JSTの公開HTTP取得: 資格ページのJPN154ボタン、v211のJS、LPの365問表示、更新案内、swのv211を200応答で確認。原本 questions.json は404。確認URL: https://cfn0eft.github.io/sf-exam/certifications/agentforce/index.html 。本番アカウントでのログイン・解答保存は実施していない。
- 公開前manifestの復旧用履歴と実取得結果は非公開原本の releases/history/ および audits/jpn154-release-2026-12-04.json に保存。

- 2026-12-06 管理者405問（ID1〜411のうち既存405問）照合後: 原本指定engine46/46・npm test exit0。全15資格のID/既存出典保持、確認済み1489問のhash/正答/選択肢/multi/分野/公式根拠整合、管理者437問domain map一致。16資格2830問再生成後data初回エラー0/警告39のうちAdmin386文長を補正し、再生成・再検証でエラー0/警告38（Admin/Sales/Service0）。両repo diff --check exit0。承認の固定実行順という誤り、Flow一括作成、Apexも制限対象、Lightning KnowledgeのRecordType、Enhanced Omniと容量設定、最小アクセスprofileのLightning権限の誤前提、Entitlement誤訳、OWD本人限定の追加条件を補正。残り976問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 管理者全437問照合後: 原本指定engine46/46・cloud-sync61/61・progression・question-bank・npm test exit0。全15資格ID/既存出典保持、確認済み1521問hash/正答/選択肢/multi/分野/根拠整合、管理者437問domain map一致。16資格2830問再生成後dataエラー0/警告38（Admin/Sales/Service0）、両repo diff --check exit0。CaseLifecycleへの採点修正、Unlisted/Privateの区別、MobileHomeの個人PinnedReport、Agent実行権限、FAPとClassic、発話例で再学習する誤正答、CaseAssignmentRuleによる無効化阻止、UsageApp性能指標、Recall既定Unlockを補正。公式AgentExchange新名称を確認し既確認1521問を横断、関連29問中27問に旧称との対応を補足。残りApp Builder445問・Developer499問・全15教材・最終UI/build/配信/CI/Pagesは未実施。

- 2026-12-06 App Builder先頭50問照合後: 原本指定engine46/46・question-bank・npm test exit0。全15資格ID/既存出典を保持、1571問の確認後hash/正答/選択肢一意/multi/公式根拠を照合。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check exit0。Account→Opp積み上げ不可の誤り、採用日初回入力を阻止する式、手動共有を誤答とする採点、作成利用者と商談Ownerの混同、Picklist削除/無効化、外部Privateだけで本人Account限定という誤り、現行UAP付与を修正。ChatterExternalのgroup manager招待例外を確認し既確認1571問を横断、他の誤記載は検出なし。残りApp395/Dev499・全15教材・最終UI/build/配信/CI/Pages未実施。

- 2026-12-06 App Builder100問照合後: 原本指定engine46/46・npm test exit0。15資格ID/既存出典保持と1621問のhash/正答/選択肢/multi/分野/根拠整合を確認。16資格2830問をローカル再生成しdataエラー0/警告38、新規問題警告0。両repo diff --check exit0。LPADの切り詰め、標準取引先の階層例外、Chatter承認の追跡前提、公開画面Flow、保存後とコミット後、ADDMONTHS月末、Essentialsのインポート差を訂正。残りApp345/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。

- 2026-12-06 App Builder150問照合後: 原本指定engine46/46・npm test exit0、全15資格のID/既存出典保持と1671問のhash/正答/選択肢/multi/分野/根拠整合を確認。16資格2830問再生成後、初回dataエラー0/警告39のうちApp199文長を補正し再生成・再検証でエラー0/警告38、新規問題警告0。補正後App150問のhashと両repo diff --checkも確認。Classic承認の公開グループ正答をキューへ訂正しFlow承認と区別、出荷日入力規則の条件式、削除承認のrollback、共有特権/ボタン例外、レコードタイプとUI/APIを補正。残りApp295/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。

- 2026-12-06 App Builder200問照合後: 原本指定engine46/46・npm test exit0。15資格のID/既存出典保持と1721問のhash/正答/選択肢/multi/分野/根拠整合を確認。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check exit0。現行内部下位ロールを既確認Sharing16/44/126へ横断反映、BigObjectの標準report非対応を横断確認。Pathと入力強制、Flow正答/数式期間の採点、MyDomain必須手順の旧問題、Classic代理承認とCPQ、メール制限の例外を補正。テスト起動ラッパーの静的npm実行にNode DEP0190警告あり、コマンド成功とは分けて記録。残りApp245/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。

- 2026-12-06 App Builder250問照合後: 原本指定engine46/46・npm test exit0。15資格のID/既存出典保持、1771問のhash/正答/選択肢/multi/分野/根拠整合を確認。16資格2830問再生成後dataエラー0/警告38、新規問題警告0、両repo diff --check exit0。複数RTのinline編集設定・最大10RT・RecentlyViewed例外、ProfessionalのRecordTypes add-on、EE200/UE2000と組織hard3000、Flow順序の未指定activation順、REST Flow Actions、Unique外部ID、junction両親削除時の永久削除を確認・補正。残りApp195/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。

- 2026-12-06 App Builder300問照合後: 原本指定engine46/46・npm test exit0。15資格ID/既存出典保持、1821問のhash/正答/選択肢/multi/分野/根拠整合を確認。16資格2830問再生成後、初回dataエラー0/警告39のうちApp343文長を補正し、再生成・再検証でエラー0/警告38、新規問題警告0。補正後App300hashと両repo diff --checkも確認。DIWの#N/AによるnullとLookup例外、DL SOAP/Bulk差、AccountCampaignMemberの有効化時3対象を横断照合。架空の承認自動初期化段階、モバイルprofile別menu直接作成、FieldServiceの割当model不足、History18/24のEdition差誤説明も訂正。残りApp145/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。
- 2026-12-06 App Builder350問照合後: engine46/46・原本指定npm test exit0。15資格ID/既存出典保持、1871問のhash/正答/選択肢/multi/分野/根拠整合を確認。16資格2830問再生成後、初回dataエラー0/警告39のうちApp355文長を補正し、再生成・再検証でエラー0/警告38、新規問題警告0。補正後App350hashと両repo diff --checkも確認。一括メールの方式別上限、非公開Chatterの権限例外、主従変換、Flowのコミット後実行・移行範囲を明確化。残りApp95/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。
- 2026-12-06 App Builder400問照合後: 原本指定engine46/46・npm test exit0。15資格ID/既存出典保持、1921問のhash/正答/選択肢/multi/分野/根拠整合を確認。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check成功（改行正規化警告のみ）。活動アクションの表示先、長文履歴、Tabs/FieldSection、非アクティブ選択リストの整理、架空ModifyAllFields、DataLoader照合、必須値エラー対処などを訂正。関連論点は15資格で横断照合。残りApp45/Dev499・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。
- 2026-12-06 App Builder全445問照合後: 原本指定engine46/46・npm test exit0、cloud61/61・取得順回帰成功（ローカル模擬検証）。15資格ID/既存出典保持、1966問のhash/正答/選択肢/multi/分野/根拠整合を確認。16資格2830問再生成後、初回dataエラー0/警告40のうちApp267/417文長を補正し、再検証でエラー0/警告38、新規問題警告0。補正後App445・Admin437全hashと両repo diff --checkも確認。Assignment fault、Wait対応種別、モバイル承認、CMD取得、応募の多対多、validateと反映後rollbackの違いを訂正。MFA最新公式の延期後日程を再確認しAdmin4/206の旧6月開始記載を除去。残りDeveloper499問・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。

- 2026-12-06 Developer先頭50問照合後: 原本指定engine46/46・npm test exit0。全15資格ID/既存出典保持、2016問hash/正答/選択肢/multi/分野/根拠整合、Dev499/Admin437分野map一致。16資格2830問ローカル再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check exit0。API67のセキュリティ・finally例外・Aura移行順序・テスト分離・テストレベル別カバレッジ条件を訂正。最初のprivate側テスト起動失敗、原本未指定の構造検査は成功扱いと分け、正しいpublic側/原本指定で再検証。残りDev449・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。

- 2026-12-06 Developer先頭100問照合後: 原本指定engine46/46・npm test exit0。全15資格ID/既存出典保持、2066問hash/正答/選択肢/multi/分野/根拠整合と全domain map一致。16資格2830問再生成後dataエラー0/警告38、新規問題警告0、両repo diff --check exit0。runAsのAPI67/USER_MODE、Sandbox拡張、final/abstract、addError部分成功条件、SECURITY_ENFORCED廃止、LWC toast/navigation、QuickDeployの10日と失効条件、管理パッケージの編集範囲を訂正。関連15資格を横断しApp155の容量説明も補足。残りDev399・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。

- 2026-12-06 Developer先頭150問照合後: 原本指定engine46/46・npm test exit0。全15資格ID/既存出典保持、2116問hash/正答/選択肢/multi/分野/根拠整合と全domain map一致。16資格2830問再生成後、初回dataエラー0/警告39のうちDev145文長を補正し再検証でエラー0/警告38、新規問題警告0。補正後Developer/Appの全確認済みhash/正答と両repo diff --checkも成功。数式TEXT・型例外・merge対象Case・関係SOQLのAPI制約・LAST_N_DAYS境界・FOR UPDATE解除・MixedDML・再帰制御・wireキャッシュ・現行CLI・デバッグの観測範囲を訂正。残りDev349・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。

- 2026-12-06 Developer先頭200問照合後: 原本指定engine46/46・npm test exit0。全15資格ID/既存出典保持、2166問hash/正答/選択肢/multi/分野/根拠整合と全domain map一致。16資格2830問再生成後、初回dataエラー0/警告39のうちDev168文長を補正して再検証でエラー0/警告38、新規問題警告0。Developer全確認済みhash/正答と両repo diff --checkも成功。Date加算の誤採点・丸めモード・CMD SOQL/255字・共有理由/RowCause・Queueable上限・タイムアウト・DOM所有境界・LMS解除・Experience Builder・Stub API・Ant Spring24廃止を訂正。Ant関連は15資格を横断しpending Dev321/500を後続確認対象に記録。残りDev299・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。


- 2026-12-06 Developer先頭250問照合後: 原本指定engine46/46・npm test exit0。全15資格ID順/既存出典保持、2216問hash/正答/選択肢/multi/分野/根拠整合と全map一致。16資格2830問をローカル再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check成功。Winter27のheap10/25MB、共有の内部クラスとAPI既定値、DevHub/Sandbox、部分成功、テストAPI、Chatter通知、連結・参照関係、現行Flowを訂正。存在しないvalidate.jsへの起動は失敗として記録し、validate-data.jsで再実行成功。残りDev249・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。


- 2026-12-06 Developer先頭300問照合後: 原本指定engine46/46・npm test exit0。全15資格ID順/既存出典保持、2266問hash/正答/選択肢/multi/分野/根拠整合と全map一致。16資格2830問再生成後、初回dataエラー0/警告39のうちDev376文長を補正し再生成・再検証でエラー0/警告38、新規問題警告0。補正後Dev300hash/正答、両repo diff --checkも成功。外部参照の親子対応・with sharing/API67・StandardSetController・TestVisible・getter/setter・SVG・ltng:require・外部IDの一意制約を訂正。残りDev199・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。


- 2026-12-06 Developer先頭350問照合後: 原本指定engine46/46・npm test exit0。全15資格ID順/既存出典保持、2316問hash/正答/選択肢/multi/分野/根拠整合と全map一致。16資格2830問再生成後dataエラー0/警告37、新規問題警告0。両repo diff --check成功。Postman・動的SOQLのバインド・テストレベル・Invocable要件・after未コミット・10万件のページング・共有既定値を訂正。397のDML条件明示で551との重複疑い警告は消えたが551自体はpending。残りDev149・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。


- 2026-12-06 Developer先頭400問照合後: 原本指定engine46/46・npm test exit0。全15資格ID順/既存出典保持、2366問hash/正答/選択肢/multi/分野/根拠整合と全map一致。16資格2830問再生成後dataエラー0/警告37、新規問題警告0。両repo diff --check成功。446の部分成功後の全体rollbackを0件へ採点訂正、458のコード不要要件を保存前Flowへ更新。RUS参照方向・例外テスト・TestSetup・RunSpecified・Heroku世代・LWC設定綴り・イベントとFlexQueue用途等も訂正。残りDev99・全15教材・最終UI/build・配信/CI/Pages未実施。公開v212維持。

## 2026-12-14 PDI解説拡充の統合後検証（v217）

統合後v217の最終検証：原本指定validateエラー0/警告21（既存20＋先行JPN74三択形式1、解説由来0）。engine48/48・cloud61/61・配信/模擬タイムアウト5/5・タグ・進行・ビルド18ページ成功。132問×1440/390pxの解答・長文表示を確認、横はみ出し/本文切詰め/例外0。Developer522問の解説以外と他390問、最新origin/mainの他15資格原本/catalog、JPN74の74問/計274問を保持。

本番Developerは5チャンクを再取得し、132問の具体例・誤答比較を含め原本一致を確認済み。他15資格の本番manifestは不変。GitHub公開の別更新を通常マージで保持し、Pages反映はこの後に確認する。

## v217公開・実配信の最終確認

2026-12-14 23:25 JST | release完了 | PDI学習ブック132問の解説拡充をv217で公開。平均250→585字、具体例・処理順・誤答比較を追加。設問/選択肢/正答/ID/履歴キーと他390問を保持、先行JPN74の74問/計274問と出典選択も保持 | [CI49308351950](https://github.com/cfn0eft/sf-exam/actions/runs/49308351950)・[Pages49308560166](https://github.com/cfn0eft/sf-exam/actions/runs/49308560166)・非公開原本CI49308372709成功。実Firestore522問/5チャンクが原本一致、拡充132問、他15資格manifest不変。実HTTP24/24一致・非公開対象3件404。アプリec6565f11313e710c651eb2fc8c3463d4a218c88、原本d2c353a1727c394a12f5728ada2c7f49e0eba46c。次は画面を再読み込みしてPDIタグの解説を確認する。

統合後の検証はengine48/48、cloud61/61、配信/模擬タイムアウト5/5、データエラー0/既存警告21、ビルド18ページ、PC1440/390pxの全132問表示が成功。本人の実ログイン・実学習保存は今回操作していない。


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
