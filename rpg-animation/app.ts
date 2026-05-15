// 1. 設定値の定義
const IMAGE_PATH: string = "unnamed.png"; // 画像ファイル名
const COLUMNS: number = 4;    // アニメーションのコマ数（横に何枚か）
const COL_WIDTH: number = 32;  // 1コマの幅(px)
const COL_HEIGHT: number = 32; // 1コマの高さ(px)
const SCALE: number = 4.0;     // 表示倍率

const ANIM_SPEED: number = 150; // アニメーションの更新間隔（ミリ秒）
const MOVE_SPEED: number = 3.0; // キャラクターの移動速度(px)

const ROW_DOWN: number = 0;
const ROW_LEFT: number = 1;
const ROW_RIGHT: number = 2;
const ROW_UP: number = 3;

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
let charX: number = 100;
let charY: number = 100;
let currentRow: number = ROW_DOWN;
let frameIndex: number = 0;
let isMoving: boolean = false;

// 5. キー入力を保持するセット
const inputKeys: Set<string> = new Set();

window.addEventListener("keydown", (e: KeyboardEvent) => {
    inputKeys.add(e.key);
});

window.addEventListener("keyup", (e: KeyboardEvent) => {
    inputKeys.delete(e.key);
});

// 6. メインループの制御用変数
let lastAnimTime: number = 0;

// 7. ゲームループ
function gameLoop(now: number): void {
    let dx: number = 0;
    let dy: number = 0;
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
    } else {
        frameIndex = 0;
    }

    ctx!.clearRect(0, 0, canvas.width, canvas.height);

    const viewX: number = frameIndex * COL_WIDTH;
    const viewY: number = currentRow * COL_HEIGHT;

    ctx!.drawImage(
        spriteSheet,
        viewX, viewY, COL_WIDTH, COL_HEIGHT,
        charX, charY, COL_WIDTH * SCALE, COL_HEIGHT * SCALE
    );

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);