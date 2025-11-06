// カードの絵文字
const cardEmojis = ['🎮', '🎯', '🎨', '🎭', '🎪', '🎸', '🎹', '🎺'];

// ゲームの状態
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval = null;
let isProcessing = false;

// DOM要素
const gameBoard = document.getElementById('game-board');
const movesElement = document.getElementById('moves');
const matchesElement = document.getElementById('matches');
const timerElement = document.getElementById('timer');
const restartBtn = document.getElementById('restart-btn');
const victoryModal = document.getElementById('victory-modal');
const playAgainBtn = document.getElementById('play-again-btn');
const finalMovesElement = document.getElementById('final-moves');
const finalTimeElement = document.getElementById('final-time');

// ゲームの初期化
function initGame() {
    // リセット
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    isProcessing = false;

    // タイマーのクリア
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    // カードのペアを作成
    const cardPairs = [...cardEmojis, ...cardEmojis];

    // シャッフル
    cards = shuffleArray(cardPairs);

    // UIの更新
    updateUI();
    renderCards();

    // モーダルを非表示
    victoryModal.classList.remove('show');
}

// 配列をシャッフル
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// カードをレンダリング
function renderCards() {
    gameBoard.innerHTML = '';

    cards.forEach((emoji, index) => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.dataset.index = index;

        cardElement.innerHTML = `
            <div class="card-back">❓</div>
            <div class="card-face">${emoji}</div>
        `;

        cardElement.addEventListener('click', handleCardClick);
        gameBoard.appendChild(cardElement);
    });
}

// カードクリックのハンドラ
function handleCardClick(e) {
    if (isProcessing) return;

    const cardElement = e.currentTarget;
    const index = parseInt(cardElement.dataset.index);

    // 既にめくられているカードまたはマッチしたカードはクリックできない
    if (cardElement.classList.contains('flipped') ||
        cardElement.classList.contains('matched')) {
        return;
    }

    // タイマーの開始（最初のクリック時）
    if (moves === 0 && !timerInterval) {
        startTimer();
    }

    // カードをめくる
    cardElement.classList.add('flipped');
    flippedCards.push({ element: cardElement, index: index });

    // 2枚めくったら判定
    if (flippedCards.length === 2) {
        isProcessing = true;
        moves++;
        updateUI();
        checkMatch();
    }
}

// マッチング判定
function checkMatch() {
    const [card1, card2] = flippedCards;

    if (cards[card1.index] === cards[card2.index]) {
        // マッチ成功
        setTimeout(() => {
            card1.element.classList.add('matched');
            card2.element.classList.add('matched');
            matchedPairs++;
            updateUI();
            flippedCards = [];
            isProcessing = false;

            // 全てのペアがマッチしたか確認
            if (matchedPairs === cardEmojis.length) {
                endGame();
            }
        }, 500);
    } else {
        // マッチ失敗
        setTimeout(() => {
            card1.element.classList.remove('flipped');
            card2.element.classList.remove('flipped');
            flippedCards = [];
            isProcessing = false;
        }, 1000);
    }
}

// タイマーの開始
function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        updateUI();
    }, 1000);
}

// UIの更新
function updateUI() {
    movesElement.textContent = moves;
    matchesElement.textContent = `${matchedPairs} / ${cardEmojis.length}`;

    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// ゲーム終了
function endGame() {
    clearInterval(timerInterval);

    // 最終スコアを表示
    finalMovesElement.textContent = moves;
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    finalTimeElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    // 勝利モーダルを表示
    setTimeout(() => {
        victoryModal.classList.add('show');
    }, 500);
}

// イベントリスナー
restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// ゲームの開始
initGame();
