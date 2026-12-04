# 検証記録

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
