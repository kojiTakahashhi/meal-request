動的 import（dynamic import）っていうのは、**モジュールを「必要になったタイミング」で読み込む仕組み**のことです。

---

## 静的 import と動的 import の違い

### 静的 import（普通の import）

```ts
import { jwtVerify } from "jose";  // 起動時に必ず読み込む

// コードのどこでも使える
```

* モジュールは**関数開始前に必ずロードされる**。
* その結果、**コールドスタート時に全部の依存をまとめて評価**することになる。

---

### 動的 import

```ts
async function verifyToken(token: string) {
  const { jwtVerify } = await import("jose");  // 呼ばれたときだけ読み込む
  return await jwtVerify(token, /* ... */);
}
```

* **呼び出したときだけ読み込む**。
* つまり、「普段は使わないけど、特定のリクエストでだけ必要」なライブラリを遅らせられる。
* コールドスタート時はこのモジュールをまだ評価しないので、**初期化コストを削れる**。

---

## 具体例（Supabase Functions でありがちなケース）

* **重いライブラリ**

  * 例: `jose`（JWT）、`zod`（バリデーション）、画像処理系
* これを `@shared` に静的 import すると、全関数が起動時に必ず読み込む → コールドスタート増大。
* そこで controller 内で動的 import にする：

```ts
export async function verifyJwt(token: string) {
  const jose = await import("jose");  // 初めて呼んだときにだけ評価される
  return jose.jwtVerify(token, /* ... */);
}
```

---

## 注意点

* **await 必須** → 動的 import は Promise を返すので `await import(...)` で使う。
* **型は静的に解決できない** → TypeScript では `typeof import("...")` で型を拾うか、`as` で指定する。
* **頻繁に使う関数に多用すると逆に遅い** → 毎回 import するとオーバーヘッドになるので、「めったに使わないもの」に向いている。

---

👉 まとめ
動的 import = **“必要なときだけライブラリを読み込む”**仕組み。
Supabase Edge Functions のように**コールドスタートが気になる環境**では、重い依存は controller 側で動的 import にするとメリット大。

---
