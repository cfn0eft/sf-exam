# 他資格の問題精査と現行試験対応

開始: 2026-12-04。Agentforce Specialistを除く15資格・2,465問が対象。

## 完了条件

1. 各問の設問・全選択肢・正答・解説・唯一解・現行条件・公式根拠・分野を逐問照合する。
2. 現行の公式試験ガイドと日本語版の条件に設定・関連教材を合わせる。試験ガイド対象リリースと製品の最新仕様を混同しない。
3. 問題ID、出典情報、storageKey、本人の履歴・ブックマーク・認証、既存の未追跡作業を保持する。
4. 全16資格のデータ検証と配信コンパイル、エンジン・同期・進行・問題配信・公開ビルド・ローカルUIを検証する。
5. 修正資格だけの問題配信を原本照合して切り替え、CI・Pages・公開HTTPを実際に確認する。追加予定資格はアクセス制御を変更せず追加予定のまま扱う。

## 現在の状態

2026-12-06 18:05 JST、他15資格2465問と関連教材の精査・v213公開を完了。選択15資格の問題は原本hashを照合して本番へ一括切替し、再取得でも全manifest/chunk一致。アプリの公開CI [47631123128](https://github.com/cfn0eft/sf-exam/actions/runs/47631123128)、非公開原本CI 47631161871、[Pages 47631207604](https://github.com/cfn0eft/sf-exam/actions/runs/47631207604)が成功。公開CIのFirestore模擬権限検査は162件成功。実HTTPでv213のHTML・JS・CSS・教材等116ファイルがローカルビルドと一致し、生問題・question-catalog・内部ツールは404を確認。コンテンツcommitはdb338ec4e980b5d89ed1eada9db9575fb5891ed9、原本commitはf2b6c277280660406c76d7e1c009cac905b98837。[アプリ](https://cfn0eft.github.io/sf-exam/)で反映済み。

対象15資格・全既存問題の逐問確認は完了。既存7資格の教材を現行化し、追加予定8資格には収録範囲と不足を示した学習補助を追加した。追加予定のアクセス制御は維持。検証の20警告（既存4・予定資格の在庫/反復16）は後述の制約として残り、公開失敗を意味しない。

### 公開前のローカル最終検証

2026-12-06 v213ローカル最終検証: 15資格2465問の逐問照合・全75教材ファイル・非Agentforce図解73点の現行差分確認を完了。全問hash/採点/出典/ID/分野map、試験条件、storageKey・用語title・授業ID、既存アクセス制御の保持を確認。engine46/46、cloud61/61、question-bank、progression、build-site、test-built-siteがexit0。データ検証はエラー0/警告20（既存の短い選択肢と用語title重複4、追加予定8資格の在庫不足/反復16）。PC1440px/スマホ390pxで全15資格30通りの教材表示・進捗/ブックマーク/用語進捗・旧時間/新prefix保存と再読込を確認。初回UIで図解2点と長い比較見出しの横はみ出しを修正、折畳み本文のテストを修正し再実行成功。UIは認証・問題配信の模擬を使ったloopback検証で、本人のSalesforce組織実行は未実施。配信切替・CI・Pagesの実確認は未完了。

### 中間記録（各作業時点の状態）

- 公式ガイド15件と2027年廃止リスト24件を確認。対象15資格は当該廃止一覧に含まれない。
- 管理者の合格68%、Salesの73%、Developer比率27/28/25/20へ修正。追加予定8資格の仮examNと合格点・時間を正し、欠けた分野・教材ディレクトリを作成。
- Experienceは日本語公式65%、英語公式62%という差があるため、日本語アプリは65%を保持。
- JavaScript2問・Integration16問・IAM26問・Data Architect30問・Lifecycle33問・Platform Developer II41問・Administrator II59問・Field Service64問・Sharing/Visibility200問・Experience Cloud200問・Service Cloud200問・Sales Cloud全213問・管理者全437問・App Builder全445問・Developer全499問を逐問照合済み（2465/2465）。確認後ハッシュと根拠は非公開sf-exam-data/audits/other-certifications-review-2026-12-04.json。
- Experience CloudではAura/拡張LWRの違い、Knowledgeのカテゴリ共有と標準共有、外部委任・CMS権限の継承、現行Enhanced Chat、SKU別のオブジェクト上限、移行後の手動設定などを照合。既存200問のID・出典を保持。
- 2026-12-05中間検証: 671問の確認後ハッシュ・正答・全15資格の既存出典/ID不変条件が一致。engine46/46・npm test成功、16資格をローカル再コンパイルしdataエラー0/警告38（Experienceの文長偏り4件解消）。
- Service CloudではAutolaunched Approvalの開始方法、期限後も動くMilestone Success Action、旧Chat/Open CTI/Botsの現状、Classic専用のKnowledge挿入マクロ、Case Team/FLS、Data Action→Platform Event→Flowの経路などを修正。
- 2026-12-05 Service1–84問照合後: 755問の確認後ハッシュ・正答と全15資格の既存ID/出典を確認。engine46/46・npm test成功、16資格2830問を再コンパイルしdataエラー0/警告38。正解文長の新規警告2件は補正後に解消。
- 2026-12-05 Service全200問照合後: engine46/46・npm test成功、15資格のID/既存出典保持・871問の確認後ハッシュ/正答/選択肢整合を確認。16資格2830問再コンパイル後dataエラー0/警告38、Service警告0。private diff --check成功。
- 2026-12-05 Sales1–86問照合後: engine46/46・npm test成功、全15資格ID/既存出典保持・957問の確認後hash/正答整合を確認。16資格2830問再生成後dataエラー0/警告38、Sales/Service警告0。Data Loader Bulk API 2.0の現行上限により#72採点を補正。
- 問題の未確認は0問。教材全体・最終検証・公開は未完了。公開版はv212のまま。

- 2026-12-05 Sales1–128問照合後: engine46/46・npm test exit0。全15資格ID/既存出典保持、999問の確認後hash/正答/選択肢/multi/分野/根拠が一致。16資格2830問再生成後dataエラー0/警告38、Sales/Service警告0。正答文長の偏り2問を調整。原本比較は出力バッファ不足で一度中断し、16MiBへ拡大した再実行で成功。private diff --check exit0（改行正規化警告のみ）。

- 2026-12-06 Sales全213問照合後: 非公開原本を指定してengine46/46・npm test exit0。全15資格ID/既存source/source_id/originを保持し、確認済み1084問のhash/正答/選択肢/multi/分野/公式根拠が一致。16資格2830問をローカル再生成（Sales3チャンク）後、validate-dataはエラー0/警告38、Sales/Service警告0。private diff --check exit0（改行正規化警告のみ）。
- Sales Cloudでは廃止Social Accounts/旧Salesforce for Outlook/Email-to-Case Agent、Flowへの現行化、ACMとレポート通貨、取引先階層・共有・活動のWho/What、標準見積のAmount↔TotalPrice同期、Contact活動ロールアップ、移行順の複数正解、KCSの品質評価を補正。Data LoaderのBulk API 2.0上限に伴う採点修正も含む。

- 2026-12-06 管理者1〜55問照合後: engine46/46・npm test exit0。全15資格ID/既存出典、確認済み1139問のhash/正答/選択肢/multi/分野/根拠の整合と管理者437問のdomain map一致を確認。16資格2830問のローカル再生成後dataエラー0/警告38、Admin/Sales/Service警告0。MFAの現行必須条件、動的タブ、TextAreaのコンパクトレイアウト非対応、関連リスト10列、ConvertedLead検索例外、旧ProcessBuilder正答、カスタムオブジェクトへの標準BusinessProcess適用という誤りを修正。管理者の分野別旧学習時間を保持するprefix/legacy定義を追加し、実画面確認は最終UI検証で行う。

- 2026-12-06 管理者105問照合後: 非公開原本指定engine46/46・npm test exit0。全15資格ID/既存出典と確認済み1189問のhash/正答/選択肢/multi/分野/根拠が整合、管理者437問domain map一致。16資格2830問再生成後dataエラー0/警告38（Admin/Sales/Service0）。公開/非公開のdiff --check exit0、改行正規化警告のみ。IP信頼範囲とログイン拒否の区別、TestModeの組織設定と対象Flow、保存前CustomError対応、PSLicenseとPS割当の違い、所有者移管時の親取引先条件、大規模商談の金額+確度、うるう年の既定日付、Viewer以外の権限、Classic代理承認の制約を補正。既確認問題のFlowデバッグ記載も横断確認した。

- 2026-12-06 管理者155問照合後: 原本指定engine46/46・npm test exit0、全15資格のID/既存出典保持と確認済み1239問の整合、管理者437問domain map一致。16資格2830問再生成後data初回エラー0/警告39のうちAdmin154の正答文長を調整し、再生成・再検証でエラー0/警告38（Admin/Sales/Service0）。両repo diff --check exit0。Admin129はFormula/VF両参照の2正答へ、Admin148は共通LeadProcess1つ+3RTへ採点補正。ROIとroleの誤訳、外部IDと一意、Lead選択リストの非制限条件、階層と独立フォルダーの共有、親数式越しの可視性、CurrencyLocale、モバイルアクション配置先も補正した。

- 2026-12-06 管理者205問（ID1〜206、74欠番）照合後: 原本指定engine46/46・npm test exit0。全15資格のID/既存出典保持、確認済み1289問のhash/正答/選択肢/multi/分野/公式根拠整合と管理者437問domain map一致。16資格2830問再生成後dataエラー0/警告38（Admin/Sales/Service0）、両repo diff --check exit0。予定パスの日時変更時の再設定、保存前CustomError、Setup with Agentforceの承認付き項目作成、サブエージェント名称、ServiceAgent実行コンテキスト、Contract有効化後のStatus制約、現行MFA強制条件を反映。残り1176問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 管理者255問（ID1〜257、74・215欠番）照合後: 原本指定engine46/46・npm test exit0。全15資格のID/既存出典保持、確認済み1339問のhash/正答/選択肢/multi/分野/公式根拠整合、管理者437問domain map一致。16資格2830問再生成後data初回エラー0/警告39のうちAdmin225の文長偏りを補正し、再生成・再検証でエラー0/警告38（Admin/Sales/Service0）。両repo diff --check exit0。Lightningダッシュボード5フィルター、Field Audit Trail200項目、Flow Trigger Order1〜2000と同値/未指定の順序、保存全体の順序、Data Loader Bulk2最大150m、変換済Lead編集権限例外、有人転送のoutboundOmniFlow、Agentforce Engagementの現行名称を反映。残り1126問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 管理者305問（ID1〜307、74・215欠番）照合後: 原本指定engine46/46・question-bankとnpm test exit0。全15資格のID/既存出典保持、確認済み1389問のhash/正答/選択肢/multi/分野/公式根拠整合、管理者437問domain map一致。16資格2830問再生成後data初回エラー0/警告39のうちAdmin307の文長偏りを補正し、再生成・再検証でエラー0/警告38（Admin/Sales/Service0）。両repo diff --check exit0。AgentforceのLLM向けmask無効、Knowledgeカテゴリ共有/標準共有の違い、QuickTextの差込・共有、CRT主含む4object、JoinedChartのDashboard対応、日次CSV出力、最大25widgets、商談StageHistory自動追跡、DLの全自動化skip不可、購読CSV添付の上限を補正。残り1076問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 管理者355問（ID1〜357、74・215欠番）照合後: 原本指定engine46/46・npm test exit0。全15資格のID/既存出典保持、確認済み1439問のhash/正答/選択肢/multi/分野/公式根拠整合、管理者437問domain map一致。16資格2830問再生成後data初回エラー0/警告44のうち新規文長偏り6問を補正し、再生成・再検証でエラー0/警告38（Admin/Sales/Service0）。両repo diff --check exit0。LoginAsと本人認証の違い、MyDomain既定有効、モバイルAppPage、TaskQueueとPublicGroup、Chatter通知設定、SalesCoach誤訳、ECA推奨、2026レポート出力step-up、Partial最大1万件、NetworkAccess、翻訳対象、SOAP/受信EmailService/Fromの混同を補正。残り1026問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 管理者405問（ID1〜411のうち既存405問）照合後: 原本指定engine46/46・npm test exit0。全15資格のID/既存出典保持、確認済み1489問のhash/正答/選択肢/multi/分野/公式根拠整合、管理者437問domain map一致。16資格2830問再生成後data初回エラー0/警告39のうちAdmin386文長を補正し、再生成・再検証でエラー0/警告38（Admin/Sales/Service0）。両repo diff --check exit0。承認の固定実行順という誤り、Flow一括作成、Apexも制限対象、Lightning KnowledgeのRecordType、Enhanced Omniと容量設定、最小アクセスprofileのLightning権限の誤前提、Entitlement誤訳、OWD本人限定の追加条件を補正。残り976問・教材・最終画面/ビルド・配信/CI/Pagesは未実施。

- 2026-12-06 管理者全437問照合後: 原本指定engine46/46・cloud-sync61/61・progression・question-bank・npm test exit0。全15資格ID/既存出典保持、確認済み1521問hash/正答/選択肢/multi/分野/根拠整合、管理者437問domain map一致。16資格2830問再生成後dataエラー0/警告38（Admin/Sales/Service0）、両repo diff --check exit0。CaseLifecycleへの採点修正、Unlisted/Privateの区別、MobileHomeの個人PinnedReport、Agent実行権限、FAPとClassic、発話例で再学習する誤正答、CaseAssignmentRuleによる無効化阻止、UsageApp性能指標、Recall既定Unlockを補正。公式AgentExchange新名称を確認し既確認1521問を横断、関連29問中27問に旧称との対応を補足。残りApp Builder445問・Developer499問・全15教材・最終UI/build/配信/CI/Pagesは未実施。

- 2026-12-06 App Builder先頭50問照合後: 原本指定engine46/46・question-bank・npm test exit0。全15資格ID/既存出典を保持、1571問の確認後hash/正答/選択肢一意/multi/公式根拠を照合。16資格2830問再生成後dataエラー0/警告38、新規問題警告0。両repo diff --check exit0。Account→Opp積み上げ不可の誤り、採用日初回入力を阻止する式、手動共有を誤答とする採点、作成利用者と商談Ownerの混同、Picklist削除/無効化、外部Privateだけで本人Account限定という誤り、現行UAP付与を修正。ChatterExternalのgroup manager招待例外を確認し既確認1571問を横断、他の誤記載は検出なし。残りApp395/Dev499・全15教材・最終UI/build/配信/CI/Pages未実施。

## 次の作業

Developer401問目（配列offset400）以降99問を順に逐問照合。旧問題の廃止機能・権限・API版・数値・唯一解・重複と、関連する教材・図解も点検する。未確認の問題は台帳でpendingを保持する。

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

- 2026-12-06 Developer先頭450問照合後: 原本指定engine46/46・npm test成功。15資格ID/既存出典・全mapと確認済み2416問hash/採点/分野/根拠の整合を確認。16資格2830問再生成、data初回警告38→83/502の出典重複を異なる論点へ整理しエラー0/警告37。補正後502hash/採点と両repo diff --check成功。残りDev49問、全15教材・最終UI/build・配信/CI/Pagesは未実施。公開v212維持。

- 2026-12-06 全15資格2465問の逐問照合完了。全問の確認後hash/採点/選択肢/multi/分野/根拠と、全15資格ID/既存出典/全domain mapの整合を確認。engine46/46・question-bank・cloud-sync61/61・progression成功。16資格2830問再生成後dataエラー0/警告36。残る36警告は資料形式等の選択肢数・既存用語title重複4、追加予定8資格の空navmap/compare16、プール不足/反復16。全15資格教材と共通図解の現行差分照合・最終UI/build・配信/CI/Pagesは未実施。公開版はv212。
