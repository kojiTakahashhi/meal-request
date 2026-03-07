# React Hooks Conventions

**適用対象**: `**/*.tsx` および `**/*Hooks.ts` などの React Hooks ファイル
**読者**: AI エージェント / 開発者

このルール群は、本プロジェクトにおける React Hooks の実装および利用に関する厳格な規約を定義します。

## Rule 1: Hooks の基本ルール (厳格)
- **MUST**: [Hooks のルール](https://ja.reactjs.org/docs/hooks-rules.html) を厳守してください。ループ、条件判定、あるいはネストされた関数の内部でフックを呼び出さないでください。
- **MUST**: 再利用可能なロジックはカスタムフックとして切り出してください。

## Rule 2: useState の型指定 (厳格)
- **MUST**: `useState` を使用する際は、推論可能な場合であっても**必ず明示的に型指定 (Generics) を行ってください**。
    - Bad: `const [isLoading, setIsLoading] = useState(false);`
    - Good: `const [isLoading, setIsLoading] = useState<boolean>(false);`

## Rule 3: カスタム Hooks の命名規則
- **MUST**: カスタム Hooks はコンポーネントの規約に従い、`use[Role]Hooks` (例: `useVideoOrderDataHooks`) という命名としてください。
