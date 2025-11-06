// ゲームの状態
let gameState = {
    isPlaying: false,
    currentText: '',
    currentIndex: 0,
    score: 0,
    timeLeft: 60,
    startTime: null,
    correctChars: 0,
    incorrectChars: 0,
    totalChars: 0,
    timerInterval: null
};

// サンプルテキスト
const sampleTexts = [
    'プログラミングは楽しい作業です。',
    '素早い茶色のキツネが怠け者の犬を飛び越える。',
    'タイピングの練習をすることで、入力速度が向上します。',
    'コンピュータは現代社会において不可欠なツールです。',
    '毎日少しずつ練習することが上達への近道です。',
    'キーボードを見ずに入力できるようになりましょう。',
    '正確さとスピードのバランスが重要です。',
    '継続は力なり。諦めずに頑張りましょう。',
    'ウェブ開発には様々な技術が必要です。',
    '努力は必ず報われる時が来ます。'
];

// DOM要素
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const inputField = document.getElementById('input-field');
const targetText = document.getElementById('target-text');
const timerDisplay = document.getElementById('timer');
const scoreDisplay = document.getElementById('score');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const resultDiv = document.getElementById('result');
const finalScore = document.getElementById('final-score');
const finalWpm = document.getElementById('final-wpm');
const finalAccuracy = document.getElementById('final-accuracy');

// イベントリスナー
startBtn.addEventListener('click', startGame);
resetBtn.addEventListener('click', resetGame);
inputField.addEventListener('input', handleInput);

// ゲーム開始
function startGame() {
    gameState.isPlaying = true;
    gameState.currentText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    gameState.currentIndex = 0;
    gameState.score = 0;
    gameState.timeLeft = 60;
    gameState.startTime = Date.now();
    gameState.correctChars = 0;
    gameState.incorrectChars = 0;
    gameState.totalChars = 0;

    // UI更新
    inputField.value = '';
    inputField.disabled = false;
    inputField.focus();
    startBtn.disabled = true;
    resultDiv.classList.add('hidden');

    displayTargetText();
    startTimer();
}

// タイマー開始
function startTimer() {
    gameState.timerInterval = setInterval(() => {
        gameState.timeLeft--;
        timerDisplay.textContent = gameState.timeLeft;

        if (gameState.timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

// ターゲットテキストの表示
function displayTargetText() {
    const chars = gameState.currentText.split('');
    let html = '';

    chars.forEach((char, index) => {
        if (index < gameState.currentIndex) {
            const inputChar = inputField.value[index];
            if (inputChar === char) {
                html += `<span class="correct">${char}</span>`;
            } else {
                html += `<span class="incorrect">${char}</span>`;
            }
        } else if (index === gameState.currentIndex) {
            html += `<span class="current">${char}</span>`;
        } else {
            html += char;
        }
    });

    targetText.innerHTML = html;
}

// 入力処理
function handleInput(e) {
    if (!gameState.isPlaying) return;

    const inputValue = e.target.value;
    const currentChar = gameState.currentText[gameState.currentIndex];

    if (inputValue.length > gameState.currentIndex) {
        const typedChar = inputValue[gameState.currentIndex];
        gameState.totalChars++;

        if (typedChar === currentChar) {
            gameState.correctChars++;
            gameState.score += 10;
            gameState.currentIndex++;
        } else {
            gameState.incorrectChars++;
            gameState.score = Math.max(0, gameState.score - 5);
        }

        updateStats();
        displayTargetText();

        // テキスト完了チェック
        if (gameState.currentIndex >= gameState.currentText.length) {
            // 新しいテキストを選択
            gameState.currentText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
            gameState.currentIndex = 0;
            inputField.value = '';
            displayTargetText();
        }
    }
}

// 統計情報の更新
function updateStats() {
    scoreDisplay.textContent = gameState.score;

    // WPM計算（Words Per Minute）
    const timeElapsed = (Date.now() - gameState.startTime) / 1000 / 60; // 分単位
    const words = gameState.correctChars / 5; // 1単語=5文字として計算
    const wpm = timeElapsed > 0 ? Math.round(words / timeElapsed) : 0;
    wpmDisplay.textContent = wpm;

    // 正確度計算
    const accuracy = gameState.totalChars > 0
        ? Math.round((gameState.correctChars / gameState.totalChars) * 100)
        : 100;
    accuracyDisplay.textContent = accuracy;
}

// ゲーム終了
function endGame() {
    gameState.isPlaying = false;
    clearInterval(gameState.timerInterval);

    inputField.disabled = true;
    startBtn.disabled = false;

    // 最終結果の表示
    const timeElapsed = (Date.now() - gameState.startTime) / 1000 / 60;
    const words = gameState.correctChars / 5;
    const wpm = timeElapsed > 0 ? Math.round(words / timeElapsed) : 0;
    const accuracy = gameState.totalChars > 0
        ? Math.round((gameState.correctChars / gameState.totalChars) * 100)
        : 100;

    finalScore.textContent = gameState.score;
    finalWpm.textContent = wpm;
    finalAccuracy.textContent = accuracy;

    resultDiv.classList.remove('hidden');
}

// ゲームリセット
function resetGame() {
    gameState.isPlaying = false;
    clearInterval(gameState.timerInterval);

    gameState.currentIndex = 0;
    gameState.score = 0;
    gameState.timeLeft = 60;
    gameState.correctChars = 0;
    gameState.incorrectChars = 0;
    gameState.totalChars = 0;

    inputField.value = '';
    inputField.disabled = true;
    startBtn.disabled = false;
    targetText.innerHTML = '';

    timerDisplay.textContent = '60';
    scoreDisplay.textContent = '0';
    wpmDisplay.textContent = '0';
    accuracyDisplay.textContent = '100';

    resultDiv.classList.add('hidden');
}

// 初期表示
targetText.textContent = 'スタートボタンを押してゲームを始めましょう！';
