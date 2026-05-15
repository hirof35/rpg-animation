# 2D Sprite Animation & Movement Demo

HTML5 Canvas と TypeScript（JavaScript）を使用した、2Dミニゲーム風のキャラクター移動・スプライトアニメーションのデモプログラムです。

キーボードの矢印キーを押すことで、キャラクターがその方向を向き、足をアニメーションさせながら滑らかに移動します。

---
<img width="1917" height="1026" alt="スクリーンショット 2026-05-15 172243" src="https://github.com/user-attachments/assets/86e3393e-0f26-4c41-80fe-4bbbe0f4494f" />

## 🚀 特徴

* **滑らかなグリッドフリー移動**: `Set` を用いたキー入力管理により、斜め移動やキーの同時押しにもスムーズに対応。
* **方向連動アニメーション**: スプライトシートから「上・下・左・右」の向きに応じた最適な行をリアルタイムに切り出し描画。
* **ドット絵の最適化**: 拡大時も画像がぼやけないよう、ピクセルアートに最適なスケーリング（`imageSmoothingEnabled = false`）を適用。
* **自己完結型**: 外部ライブラリを一切使わず、標準の Web API (`requestAnimationFrame`, `Canvas 2D`) のみで軽量・高速に動作。

---

## 🎮 操作方法

ブラウザの画面をクリックしてアクティブにした後、キーボードの以下のキーで操作します。

| キー | 動作 |
| :--- | :--- |
| **`↑` (ArrowUp)** | 上に移動 ＋ 上向きアニメーション |
| **`↓` (ArrowDown)** | 下に移動 ＋ 下向きアニメーション |
| **`←` (ArrowLeft)** | 左に移動 ＋ 左向きアニメーション |
| **`→` (ArrowRight)** | 右に移動 ＋ 右向きアニメーション |
| **キーを離す** | その場に直立（アニメーションが最初のコマで停止） |

---

## 🛠️ 開発環境・技術スタック

* **Language:** TypeScript / JavaScript (ES2020)
* **Graphics API:** HTML5 Canvas API
* **Running Environment:** Web Browser (Chrome, Edge, Safari, Firefox)
* **Editor:** Visual Studio Code

---

## 📁 フォルダ構成

```text
.
├── index.html       # ゲーム画面（HTML5 Canvas・プログラム本体を内蔵）
├── unnamed.png      # 4行×4マスの歩行スプライトシート画像
└── README.md        # 本説明書（このファイル）
⚙️ スプライトシートの設定について
プログラム内の設定値を変更することで、お使いの画像サイズやコマ数に柔軟に合わせることができます（index.html 内の script タグ内を参照）。

COLUMNS: 横方向のアニメーション枚数（初期値: 4）

COL_WIDTH / COL_HEIGHT: 1コマあたりの幅と高さ（初期値: 32px）

SCALE: 画面に描画する際のデザイン倍率（初期値: 4.0倍）

ANIM_SPEED: アニメーションが切り替わる速度（ミリ秒単位）
