# 検証記録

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
