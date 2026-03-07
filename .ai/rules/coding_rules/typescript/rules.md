# TypeScript コーディング規約

## 1. 全般的な原則

- **インデント**: **スペース4つ** (`tabSize: 4`) を使用してください。
- **厳格性 (Strictness)**: `tsconfig.json` で `strict: true`
  を有効にしています。厳格な Null チェックや暗黙の `any`
  エラーを回避しないでください。
- **可読性 (Readability)**:
  コード自体がドキュメントになるように心がけてください。変数名や関数名には説明的な名前を使用してください。
- **現代性 (Modernity)**: 最新の ES 機能 (ES2020+) や React パターン (Hooks)
  を使用してください。
- **関数定義**: 基本的に **アロー関数** (`const func = () => {}`)
  を使用してください。
- **エクスポート**: 全面的に **Named Export** (`export const ...`)
  を使用してください。Default Export は避けてください。

## 2. 命名規則

### 2.1. 基本ルール

- **記述的であること**:
  変数名や関数名は短すぎず、実態を正確に表す名前にしてください。詳細な命名規則は
  [共通規約: 命名と基礎](../common/naming_and_basics.md) に準拠します。

### 2.2. 配列の命名

- 配列を表す変数は、複数形 (`items`) ではなく **`List` という接尾辞**
  (`itemList`) を使用してください。

| 項目                          | 形式                     | 例                                              |
| :---------------------------- | :----------------------- | :---------------------------------------------- |
| **ファイル** (コンポーネント) | PascalCase               | `AudioPlayer.tsx`                               |
| **ファイル** (ユーティリティ) | camelCase                | `audioUtils.ts`                                 |
| **コンポーネント**            | PascalCase               | `const AudioPlayer = () => {}`                  |
| **インターフェース / 型**     | PascalCase               | `interface UserProfile {}`                      |
| **関数**                      | camelCase                | `const calculateDuration = () => {}`            |
| **変数**                      | camelCase                | `isEnabled`, `fileList`                         |
| **変数 (Boolean)**            | camelCase                | `isValid`, `hasData`, `shouldUpdate`, `canEdit` |
| **定数**                      | UPPER_SNAKE_CASE         | `MAX_RETRY_COUNT`                               |
| **Hooks**                     | camelCase (`use` 接頭辞) | `const useAudioContext = () => {}`              |

### 2.3. Boolean変数の命名

- **接頭辞を必須**とします: 詳細な命名規則は
  [共通規約: 命名と基礎](../common/naming_and_basics.md) に準拠します。

### 2.4. マジックナンバーの禁止

- コード内に直接数値を書かず、必ず定数として宣言してください。詳細な規則は
  [共通規約: 命名と基礎](../common/naming_and_basics.md) に準拠します。

### 2.5. 文字列操作

- 文字列結合には `+` 演算子ではなく、**テンプレートリテラル**
  (`` `${a}-${b}` ``) を優先してください。

## 3. TypeScript ルール

### 3.1. Types vs Interfaces

- **`interface`**: パブリックなオブジェクトの形状や Props
  の定義に使用します（拡張性のため）。
- **`type`**: Union 型、Intersection 型、プリミティブ、タプルなどに使用します。
- **`any` の回避**: 型が本当に不明な場合は `unknown`
  を使用しますが、可能な限り厳密な型付けを行ってください。
- **明示的な戻り値の型**:
  エクスポートされる関数には、明示的に戻り値の型を記述してください。

```typescript
// Good
interface ButtonProps {
    label: string;
    onClick: () => void;
}

// Good
type Status = "loading" | "success" | "error";
```

### 3.2. Null & Undefined

- 厳格な Null チェックに準拠してください。
- オプショナルチェーン (`?.`) や Null 合体演算子 (`??`) を活用してください。

### 3.3. 関数の引数

- **分割代入 (Destructuring) の推奨**:
  引数の順序依存を避けるため、基本的にオブジェクトの分割代入を使用してください。
  - 第一引数のみの場合など、明らかに順序依存が問題にならない場合は除きます。

  ```typescript
  // Bad
  const createUser = (name: string, age: number, isAdmin: boolean) => { ... };

  // Good
  const createUser = ({ name, age, isAdmin }: CreateUserProps) => { ... };
  ```

### 3.4. 例外（Error）ハンドリング

- **原則禁止**:
  エラーを黙って握りつぶす（catchブロックを空にするなど）行為は原則禁止です。
- **許可される場合**:
  あえて握りつぶすことが要件として正しい場合は、必ず**その理由と意図をコメントで明記**した上で許可されます。

### 3.5. 型アサーション（`as`）の禁止

- **原則禁止**: `as any` や `as SomeType`
  による強制的な型キャストは原則として禁止します。型の絞り込み（Type
  Guards）を活用してください。
- **許可される場合**:
  どうしても避けられない場合は使用できますが、その際は必ず**なぜ型アサーションが必要なのかをコメントで明記**することを徹底してください。

## 4. モジュールとインポート

### 4.1. パス解決

- **絶対パス**: 基本的に `@/` エイリアスを使用した絶対パス推奨です（例:
  `@/components/Button`）。
- **相対パス**:
  同一ディレクトリ以下や密結合なサブモジュール（「一つのパッケージとして固めている」ような場合）に限り、相対パス
  (`./SubComponent`) を使用してください。

### 4.2. インポート順序

以下の順序で記述し、グループ間は空行で区切ってください。

1. **React**: `react`, `react-dom` など
2. **ライブラリ**: サードパーティライブラリ (`jszip`, `lucide-react` など)
3. **内部モジュール (絶対パス)**: `@/` で始まるもの
4. **内部モジュール (相対パス)**: `./`, `../` で始まるもの

## 5. 関数呼び出しの可読性

- **関数の引数に関数の実行結果を直接渡さない**:
  - 可読性を高めるため、一度変数に格納してから渡してください。

  ```typescript
  // Bad
  processData(getData());

  // Good
  const data = getData();
  processData(data);
  ```

## 6. コメントとドキュメンテーション

- **言語と内容**:
  コメントは**日本語**で記述し、「なぜそうしているか（理由・意図）」を記述してください。詳細な規則は
  [共通規約: 命名と基礎](../common/naming_and_basics.md) に準拠します。
- **関数コメント**: 関数には**必ずコメント**を記述してください。
