# 命名規則と基礎規約 (Naming & Basics)

**適用対象**: すべてのコードファイル (`.ts`, `.tsx`, `.php` など) **読者**: AI
エージェント / 開発者

言語やフレームワークに関わらず、本プロジェクト全体で共通して守るべき命名規則および基礎的な規約です。

## Rule 1: 命名の基本姿勢 (厳格)

- **記述的であること**:
  変数名や関数名は長くなっても構わないので、**実態を正確に表す名前**にしてください。
  - Bad: `data`, `item`, `flag`
  - Good: `isActive`, `addNewLineCodeToArrayItems`, `userProfileData`

## Rule 2: 状態・Boolean 変数の命名 (厳格)

- **接頭辞を必須**とします: `is`, `has`, `should`, `can`
  のいずれかから始めてください。
  - Bad: `valid`, `dataExists`
  - Good: `isValid`, `hasData`

## Rule 3: イベントの命名規則 (UI全般)

- **イベント Props (受け取る側)**: `on` + `[Target (対象要素/意味)]` +
  `[Event (イベント名)]` の形式を推奨します（例: `onEditButtonClick`,
  `onTitleChange`）。「何が」「どうされたか」を明確にするためです。
- **イベント Handler (定義する側)**: `handle` 接頭辞を使用してください (例:
  `handleClick`, `handleOrganizationChange`, `handleEditButtonClick`)

## Rule 4: マジックナンバーの禁止

- コード内に直接数値を書かず、必ず定数として宣言してください。
  - Bad: `if (count > 100)`
  - Good: `const MAX_ITEMS = 100; if (count > MAX_ITEMS)`

## Rule 5: コメントとドキュメンテーション

- **言語**: コメントは**日本語**で記述してください。
- **内容**:
  「何をしているか」ではなく、「**なぜそうしているか（理由・意図）**」を記述してください。
- **インラインコメント**:
  コードが複雑な箇所の解説にダブルスラッシュ等を使用してください。
