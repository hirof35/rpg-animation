"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1. 設定値の定義
const IMAGE_PATH = "unnamed.png"; // 画像ファイル名
const COLUMNS = 4; // アニメーションのコマ数（横に何枚か）
const COL_WIDTH = 32; // 1コマの幅(px)
const COL_HEIGHT = 32; // 1コマの高さ(px)
const SCALE = 4.0; // 表示倍率
const ANIM_SPEED = 150; // アニメーションの更新間隔（ミリ秒）
const MOVE_SPEED = 3.0; // キャラクターの移動速度(px)
const ROW_DOWN = 0;
const ROW_LEFT = 1;
const ROW_RIGHT = 2;
const ROW_UP = 3;
// 2. HTML5 Canvasのセットアップ
const canvas = document.createElement("canvas");
canvas.width = 500;
canvas.height = 500;
canvas.style.backgroundColor = "#f0f0f0";
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d");
if (!ctx) {
    throw new Error("Canvas 2Dコンテキストを取得できませんでした。");
}
ctx.imageSmoothingEnabled = false;
// 3. 画像の読み込み
const spriteSheet = new Image();
spriteSheet.src = IMAGE_PATH;
// 4. キャラクターの位置と状態の管理
let charX = 100;
let charY = 100;
let currentRow = ROW_DOWN;
let frameIndex = 0;
let isMoving = false;
// 5. キー入力を保持するセット
const inputKeys = new Set();
window.addEventListener("keydown", (e) => {
    inputKeys.add(e.key);
});
window.addEventListener("keyup", (e) => {
    inputKeys.delete(e.key);
});
// 6. メインループの制御用変数
let lastAnimTime = 0;
// 7. ゲームループ
function gameLoop(now) {
    let dx = 0;
    let dy = 0;
    isMoving = false;
    if (inputKeys.has("ArrowUp")) {
        dy -= MOVE_SPEED;
        currentRow = ROW_UP;
        isMoving = true;
    }
    if (inputKeys.has("ArrowDown")) {
        dy += MOVE_SPEED;
        currentRow = ROW_DOWN;
        isMoving = true;
    }
    if (inputKeys.has("ArrowLeft")) {
        dx -= MOVE_SPEED;
        currentRow = ROW_LEFT;
        isMoving = true;
    }
    if (inputKeys.has("ArrowRight")) {
        dx += MOVE_SPEED;
        currentRow = ROW_RIGHT;
        isMoving = true;
    }
    charX += dx;
    charY += dy;
    if (isMoving) {
        if (now - lastAnimTime >= ANIM_SPEED) {
            frameIndex = (frameIndex + 1) % COLUMNS;
            lastAnimTime = now;
        }
    }
    else {
        frameIndex = 0;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const viewX = frameIndex * COL_WIDTH;
    const viewY = currentRow * COL_HEIGHT;
    ctx.drawImage(spriteSheet, viewX, viewY, COL_WIDTH, COL_HEIGHT, charX, charY, COL_WIDTH * SCALE, COL_HEIGHT * SCALE);
    requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);
//# sourceMappingURL=app.js.map