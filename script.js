// ========== カードセット定義 ==========
const CARD_SETS = {
    emoji: ['🎮', '🎯', '🎨', '🎭', '🎪', '🎸', '🎹', '🎺', '🎲', '🎰', '🎳', '🎱', '🏀', '⚽', '🏈', '⚾', '🎾', '🏐', '🏉', '🎿', '🛹', '🏂', '⛷️', '🏄', '🏇'],
    animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴'],
    food: ['🍕', '🍔', '🍟', '🌭', '🍿', '🧂', '🥓', '🥚', '🍳', '🧇', '🥞', '🧈', '🍞', '🥐', '🥨', '🥯', '🧀', '🥗', '🍗', '🍖', '🌮', '🌯', '🥙', '🥪', '🍤'],
    sports: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🥅', '🏒', '🏑', '🥍', '🏏', '🥊', '🥋', '🥇', '🥈', '🥉', '🏆', '🏅', '🎖️', '⛳'],
    music: ['🎵', '🎶', '🎤', '🎧', '🎼', '🎹', '🥁', '🎷', '🎺', '🎸', '🪕', '🎻', '🪘', '🎬', '🎭', '🎪', '🎨', '🎰', '🎲', '🎯', '🎳', '🎮', '🎴', '🀄', '🎩'],
    nature: ['🌸', '🌺', '🌻', '🌷', '🌹', '🥀', '🌼', '🌱', '🌲', '🌳', '🌴', '🌵', '🌾', '🌿', '☘️', '🍀', '🍁', '🍂', '🍃', '🌊', '🌬️', '🌀', '🌈', '⚡', '⭐']
};

// ========== 難易度設定 ==========
const DIFFICULTY_CONFIG = {
    easy: { size: 4, pairs: 8, timeBonus: 1000, perfectMoves: 12 },
    normal: { size: 6, pairs: 18, timeBonus: 2000, perfectMoves: 25 },
    hard: { size: 8, pairs: 32, timeBonus: 3000, perfectMoves: 45 },
    expert: { size: 10, pairs: 50, timeBonus: 5000, perfectMoves: 70 }
};

// ========== アチーブメント定義 ==========
const ACHIEVEMENTS = [
    { id: 'first_win', name: '初勝利', desc: '初めてゲームをクリア', icon: '🎉', check: (stats) => stats.totalGamesPlayed >= 1 },
    { id: 'speed_demon', name: 'スピードデーモン', desc: '60秒以内にクリア', icon: '⚡', check: (stats) => stats.fastestTime > 0 && stats.fastestTime <= 60 },
    { id: 'perfect_game', name: 'パーフェクトゲーム', desc: 'ミスなしでクリア', icon: '⭐', check: (stats) => stats.perfectGames >= 1 },
    { id: 'combo_master', name: 'コンボマスター', desc: '5連続コンボ達成', icon: '🔥', check: (stats) => stats.maxCombo >= 5 },
    { id: 'memory_king', name: '記憶王', desc: '10回勝利', icon: '👑', check: (stats) => stats.totalWins >= 10 },
    { id: 'grind_master', name: 'グラインドマスター', desc: '50ゲームプレイ', icon: '🎮', check: (stats) => stats.totalGamesPlayed >= 50 },
    { id: 'high_scorer', name: 'ハイスコアラー', desc: '10000点獲得', icon: '💯', check: (stats) => stats.highestScore >= 10000 },
    { id: 'hard_difficulty', name: 'ハード達人', desc: 'ハード難易度クリア', icon: '💪', check: (stats) => stats.hardWins >= 1 },
    { id: 'expert_difficulty', name: 'エキスパート', desc: 'エキスパート難易度クリア', icon: '🏆', check: (stats) => stats.expertWins >= 1 },
    { id: 'marathon_player', name: 'マラソンプレイヤー', desc: '累計プレイ時間1時間', icon: '⏰', check: (stats) => stats.totalPlayTime >= 3600 },
    { id: 'powerup_user', name: 'パワーアップ使用者', desc: 'パワーアップを10回使用', icon: '💡', check: (stats) => stats.powerupsUsed >= 10 },
    { id: 'story_complete', name: 'ストーリーマスター', desc: 'ストーリーモード全クリア', icon: '📖', check: (stats) => stats.storyLevelsCompleted >= 15 },
    { id: 'multiplayer_win', name: 'マルチプレイヤー勝者', desc: 'マルチプレイヤーで勝利', icon: '👥', check: (stats) => stats.multiplayerWins >= 1 },
    { id: 'challenge_master', name: 'チャレンジマスター', desc: '全チャレンジクリア', icon: '⚔️', check: (stats) => stats.challengesCompleted >= 4 },
    { id: 'theme_collector', name: 'テーマコレクター', desc: '全テーマを試す', icon: '🎨', check: (stats) => stats.themesUsed >= 5 },
    { id: 'card_collector', name: 'カードコレクター', desc: '全カードセットを試す', icon: '🃏', check: (stats) => stats.cardSetsUsed >= 6 },
    { id: 'dedicated_player', name: '献身的プレイヤー', desc: '7日連続プレイ', icon: '📅', check: (stats) => stats.consecutiveDays >= 7 },
    { id: 'quick_fingers', name: 'クイックフィンガー', desc: '30秒以内にクリア', icon: '👆', check: (stats) => stats.fastestTime > 0 && stats.fastestTime <= 30 },
    { id: 'lucky_seven', name: 'ラッキー7', desc: '7連勝', icon: '🍀', check: (stats) => stats.winStreak >= 7 },
    { id: 'century_club', name: '100ゲームクラブ', desc: '100ゲームプレイ', icon: '💯', check: (stats) => stats.totalGamesPlayed >= 100 }
];

// ========== ストーリーレベル定義 ==========
const STORY_LEVELS = [
    { number: 1, name: '始まりの地', difficulty: 'easy', timeLimit: null, moveLimit: null },
    { number: 2, name: '記憶の森', difficulty: 'easy', timeLimit: 120, moveLimit: null },
    { number: 3, name: '挑戦の塔', difficulty: 'easy', timeLimit: null, moveLimit: 15 },
    { number: 4, name: '集中の間', difficulty: 'normal', timeLimit: null, moveLimit: null },
    { number: 5, name: '速度の試練', difficulty: 'normal', timeLimit: 90, moveLimit: null },
    { number: 6, name: '完璧への道', difficulty: 'normal', timeLimit: null, moveLimit: 30 },
    { number: 7, name: '記憶の迷宮', difficulty: 'normal', timeLimit: 120, moveLimit: 35 },
    { number: 8, name: '困難な選択', difficulty: 'hard', timeLimit: null, moveLimit: null },
    { number: 9, name: '時間との戦い', difficulty: 'hard', timeLimit: 180, moveLimit: null },
    { number: 10, name: '精密さの証明', difficulty: 'hard', timeLimit: null, moveLimit: 50 },
    { number: 11, name: '究極の試練', difficulty: 'hard', timeLimit: 200, moveLimit: 55 },
    { number: 12, name: 'エキスパートへの道', difficulty: 'expert', timeLimit: null, moveLimit: null },
    { number: 13, name: '達人の挑戦', difficulty: 'expert', timeLimit: 300, moveLimit: null },
    { number: 14, name: 'マスターの証', difficulty: 'expert', timeLimit: null, moveLimit: 80 },
    { number: 15, name: '伝説の記憶', difficulty: 'expert', timeLimit: 350, moveLimit: 85 }
];

// ========== ゲーム状態 ==========
class GameState {
    constructor() {
        this.mode = 'classic'; // classic, challenge, story, multiplayer
        this.difficulty = 'easy';
        this.challengeType = null;
        this.storyLevel = 0;
        this.cards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.score = 0;
        this.combo = 1;
        this.maxCombo = 1;
        this.timer = 0;
        this.timerInterval = null;
        this.isProcessing = false;
        this.isPaused = false;
        this.specialCards = new Set();
        this.settings = this.loadSettings();
        this.stats = this.loadStats();
        this.powerups = {
            hint: 3,
            freeze: 2,
            peek: 1,
            shuffle: 2
        };
        this.currentPlayers = [];
        this.currentPlayerIndex = 0;
        this.audioContext = null;
        this.initAudio();
    }

    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
        }
    }

    playSound(frequency, duration, type = 'sine') {
        if (!this.settings.soundEnabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    loadSettings() {
        const defaults = {
            theme: 'classic',
            cardSet: 'emoji',
            soundEnabled: true,
            musicEnabled: true,
            particlesEnabled: true,
            animationsEnabled: true
        };
        const saved = localStorage.getItem('gameSettings');
        return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    }

    saveSettings() {
        localStorage.setItem('gameSettings', JSON.stringify(this.settings));
    }

    loadStats() {
        const defaults = {
            totalGamesPlayed: 0,
            totalWins: 0,
            totalPlayTime: 0,
            fastestTime: 0,
            highestScore: 0,
            maxCombo: 0,
            perfectGames: 0,
            hardWins: 0,
            expertWins: 0,
            powerupsUsed: 0,
            storyLevelsCompleted: 0,
            multiplayerWins: 0,
            challengesCompleted: 0,
            themesUsed: 0,
            cardSetsUsed: 0,
            consecutiveDays: 0,
            lastPlayDate: null,
            winStreak: 0,
            achievements: []
        };
        const saved = localStorage.getItem('gameStats');
        return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    }

    saveStats() {
        localStorage.setItem('gameStats', JSON.stringify(this.stats));
    }

    updateStats(gameResult) {
        this.stats.totalGamesPlayed++;
        this.stats.totalPlayTime += this.timer;

        if (gameResult.won) {
            this.stats.totalWins++;
            this.stats.winStreak++;

            if (this.difficulty === 'hard') this.stats.hardWins++;
            if (this.difficulty === 'expert') this.stats.expertWins++;

            if (gameResult.perfect) this.stats.perfectGames++;

            if (!this.stats.fastestTime || this.timer < this.stats.fastestTime) {
                this.stats.fastestTime = this.timer;
            }

            if (this.score > this.stats.highestScore) {
                this.stats.highestScore = this.score;
            }

            if (this.maxCombo > this.stats.maxCombo) {
                this.stats.maxCombo = this.maxCombo;
            }
        } else {
            this.stats.winStreak = 0;
        }

        this.updateConsecutiveDays();
        this.saveStats();
        return this.checkNewAchievements();
    }

    updateConsecutiveDays() {
        const today = new Date().toDateString();
        const lastPlay = this.stats.lastPlayDate;

        if (lastPlay !== today) {
            if (lastPlay) {
                const lastDate = new Date(lastPlay);
                const todayDate = new Date(today);
                const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));

                if (diffDays === 1) {
                    this.stats.consecutiveDays++;
                } else if (diffDays > 1) {
                    this.stats.consecutiveDays = 1;
                }
            } else {
                this.stats.consecutiveDays = 1;
            }
            this.stats.lastPlayDate = today;
        }
    }

    checkNewAchievements() {
        const newAchievements = [];

        for (const achievement of ACHIEVEMENTS) {
            if (!this.stats.achievements.includes(achievement.id)) {
                if (achievement.check(this.stats)) {
                    this.stats.achievements.push(achievement.id);
                    newAchievements.push(achievement);
                }
            }
        }

        if (newAchievements.length > 0) {
            this.saveStats();
        }

        return newAchievements;
    }

    getHighScores(difficulty) {
        const key = `highscores_${difficulty}`;
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : [];
    }

    addHighScore(difficulty, score, moves, time) {
        const scores = this.getHighScores(difficulty);
        scores.push({ score, moves, time, date: new Date().toISOString() });
        scores.sort((a, b) => b.score - a.score);
        const topScores = scores.slice(0, 10);
        localStorage.setItem(`highscores_${difficulty}`, JSON.stringify(topScores));
        return scores[0].score === score; // Returns true if it's a new high score
    }
}

// ========== ゲームマネージャー ==========
class GameManager {
    constructor() {
        this.state = new GameState();
        this.initElements();
        this.initEventListeners();
        this.applySettings();
        this.showScreen('main-menu');
    }

    initElements() {
        // Screens
        this.screens = {
            mainMenu: document.getElementById('main-menu'),
            difficulty: document.getElementById('difficulty-screen'),
            game: document.getElementById('game-screen'),
            story: document.getElementById('story-screen'),
            challenge: document.getElementById('challenge-screen'),
            multiplayer: document.getElementById('multiplayer-screen'),
            settings: document.getElementById('settings-screen'),
            achievements: document.getElementById('achievements-screen'),
            leaderboard: document.getElementById('leaderboard-screen'),
            stats: document.getElementById('stats-screen')
        };

        // Game elements
        this.gameBoard = document.getElementById('game-board');
        this.scoreElement = document.getElementById('score');
        this.movesElement = document.getElementById('moves');
        this.timerElement = document.getElementById('timer');
        this.matchesElement = document.getElementById('matches');
        this.comboElement = document.getElementById('combo');
        this.modeTitleElement = document.getElementById('mode-title');

        // Modals
        this.victoryModal = document.getElementById('victory-modal');
        this.pauseModal = document.getElementById('pause-modal');

        // Particles
        this.particlesContainer = document.getElementById('particles-container');
    }

    initEventListeners() {
        // Menu buttons
        document.querySelectorAll('[data-mode]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mode = e.target.dataset.mode;
                this.selectMode(mode);
            });
        });

        // Difficulty buttons
        document.querySelectorAll('[data-difficulty]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const difficulty = e.target.dataset.difficulty;
                this.startGame(difficulty);
            });
        });

        // Challenge buttons
        document.querySelectorAll('[data-challenge]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const challenge = e.target.dataset.challenge;
                this.startChallenge(challenge);
            });
        });

        // Back buttons
        document.querySelectorAll('.back-btn').forEach(btn => {
            btn.addEventListener('click', () => this.showScreen('main-menu'));
        });

        // Game buttons
        document.getElementById('restart-btn').addEventListener('click', () => this.restartGame());
        document.getElementById('quit-btn').addEventListener('click', () => this.quitGame());
        document.getElementById('pause-btn').addEventListener('click', () => this.pauseGame());
        document.getElementById('menu-btn').addEventListener('click', () => this.pauseGame());

        // Pause modal buttons
        document.getElementById('resume-btn').addEventListener('click', () => this.resumeGame());
        document.getElementById('pause-restart-btn').addEventListener('click', () => {
            this.hideModal(this.pauseModal);
            this.restartGame();
        });
        document.getElementById('pause-quit-btn').addEventListener('click', () => {
            this.hideModal(this.pauseModal);
            this.quitGame();
        });

        // Victory modal buttons
        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.hideModal(this.victoryModal);
            this.restartGame();
        });
        document.getElementById('return-menu-btn').addEventListener('click', () => {
            this.hideModal(this.victoryModal);
            this.showScreen('main-menu');
        });

        // Powerup buttons
        document.getElementById('hint-btn').addEventListener('click', () => this.usePowerup('hint'));
        document.getElementById('freeze-btn').addEventListener('click', () => this.usePowerup('freeze'));
        document.getElementById('peek-btn').addEventListener('click', () => this.usePowerup('peek'));
        document.getElementById('shuffle-btn').addEventListener('click', () => this.usePowerup('shuffle'));

        // Settings
        document.getElementById('settings-btn').addEventListener('click', () => this.showSettings());
        document.getElementById('theme-select').addEventListener('change', (e) => this.changeTheme(e.target.value));
        document.getElementById('cardset-select').addEventListener('change', (e) => this.changeCardSet(e.target.value));
        document.getElementById('sound-toggle').addEventListener('change', (e) => {
            this.state.settings.soundEnabled = e.target.checked;
            this.state.saveSettings();
        });
        document.getElementById('music-toggle').addEventListener('change', (e) => {
            this.state.settings.musicEnabled = e.target.checked;
            this.state.saveSettings();
        });
        document.getElementById('particles-toggle').addEventListener('change', (e) => {
            this.state.settings.particlesEnabled = e.target.checked;
            this.state.saveSettings();
        });
        document.getElementById('animations-toggle').addEventListener('change', (e) => {
            this.state.settings.animationsEnabled = e.target.checked;
            this.state.saveSettings();
        });
        document.getElementById('reset-data-btn').addEventListener('click', () => this.resetData());

        // Achievements
        document.getElementById('achievements-btn').addEventListener('click', () => this.showAchievements());

        // Leaderboard
        document.getElementById('leaderboard-btn').addEventListener('click', () => this.showLeaderboard());
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.showLeaderboardTab(e.target.dataset.tab));
        });

        // Stats
        document.getElementById('stats-btn').addEventListener('click', () => this.showStats());

        // Player count change
        document.getElementById('player-count').addEventListener('change', (e) => {
            this.updatePlayerNameInputs(parseInt(e.target.value));
        });

        // Start multiplayer
        document.getElementById('start-multiplayer-btn').addEventListener('click', () => {
            this.startMultiplayer();
        });
    }

    showScreen(screenName) {
        Object.values(this.screens).forEach(screen => screen.classList.add('hidden'));
        this.screens[screenName].classList.remove('hidden');
    }

    selectMode(mode) {
        this.state.mode = mode;

        switch (mode) {
            case 'classic':
                this.showScreen('difficulty');
                break;
            case 'challenge':
                this.showScreen('challenge');
                break;
            case 'story':
                this.renderStoryLevels();
                this.showScreen('story');
                break;
            case 'multiplayer':
                this.updatePlayerNameInputs(2);
                this.showScreen('multiplayer');
                break;
        }
    }

    startGame(difficulty) {
        this.state.difficulty = difficulty;
        this.state.challengeType = null;
        this.initGame();
        this.showScreen('game');
    }

    startChallenge(challengeType) {
        this.state.challengeType = challengeType;
        this.state.mode = 'challenge';

        switch (challengeType) {
            case 'time-attack':
                this.state.difficulty = 'normal';
                this.state.timeLimit = 60;
                break;
            case 'move-limit':
                this.state.difficulty = 'normal';
                this.state.moveLimit = 25;
                break;
            case 'memory-master':
                this.state.difficulty = 'normal';
                this.state.memoryTime = 3;
                break;
            case 'perfect-run':
                this.state.difficulty = 'hard';
                this.state.perfectRequired = true;
                break;
        }

        this.initGame();
        this.showScreen('game');
    }

    startStoryLevel(levelNumber) {
        const level = STORY_LEVELS[levelNumber - 1];
        this.state.mode = 'story';
        this.state.storyLevel = levelNumber;
        this.state.difficulty = level.difficulty;
        this.state.timeLimit = level.timeLimit;
        this.state.moveLimit = level.moveLimit;

        this.initGame();
        this.showScreen('game');
    }

    startMultiplayer() {
        const playerCount = parseInt(document.getElementById('player-count').value);
        const players = [];

        for (let i = 1; i <= playerCount; i++) {
            const input = document.querySelector(`input[data-player="${i}"]`);
            players.push({
                name: input.value || `プレイヤー ${i}`,
                score: 0,
                matches: 0
            });
        }

        this.state.currentPlayers = players;
        this.state.currentPlayerIndex = 0;
        this.state.mode = 'multiplayer';
        this.state.difficulty = 'normal';

        this.initGame();
        this.renderPlayerCards();
        this.showScreen('game');
    }

    initGame() {
        // Reset state
        this.state.cards = [];
        this.state.flippedCards = [];
        this.state.matchedPairs = 0;
        this.state.moves = 0;
        this.state.score = 0;
        this.state.combo = 1;
        this.state.maxCombo = 1;
        this.state.timer = 0;
        this.state.isProcessing = false;
        this.state.isPaused = false;
        this.state.specialCards = new Set();

        // Clear timer
        if (this.state.timerInterval) {
            clearInterval(this.state.timerInterval);
            this.state.timerInterval = null;
        }

        // Reset powerups
        if (this.state.mode === 'classic' || this.state.mode === 'challenge') {
            this.state.powerups = { hint: 3, freeze: 2, peek: 1, shuffle: 2 };
        }

        // Generate cards
        this.generateCards();

        // Update UI
        this.updateUI();
        this.updatePowerups();
        this.renderCards();

        // Set mode title
        let modeTitle = 'クラシックモード';
        if (this.state.mode === 'challenge') {
            const challenges = {
                'time-attack': 'タイムアタック',
                'move-limit': 'ムーブリミット',
                'memory-master': '記憶の達人',
                'perfect-run': 'パーフェクトラン'
            };
            modeTitle = challenges[this.state.challengeType] || 'チャレンジモード';
        } else if (this.state.mode === 'story') {
            const level = STORY_LEVELS[this.state.storyLevel - 1];
            modeTitle = `レベル ${level.number}: ${level.name}`;
        } else if (this.state.mode === 'multiplayer') {
            modeTitle = 'マルチプレイヤー';
        }
        this.modeTitleElement.textContent = modeTitle;

        // Handle memory master challenge
        if (this.state.challengeType === 'memory-master') {
            this.showAllCardsTemporarily();
        }

        // Show/hide multiplayer info
        const playersInfo = document.getElementById('players-info');
        if (this.state.mode === 'multiplayer') {
            playersInfo.classList.remove('hidden');
        } else {
            playersInfo.classList.add('hidden');
        }
    }

    generateCards() {
        const config = DIFFICULTY_CONFIG[this.state.difficulty];
        const cardSet = CARD_SETS[this.state.settings.cardSet];

        // Get required number of unique cards
        const uniqueCards = cardSet.slice(0, config.pairs);

        // Create pairs
        const cardPairs = [...uniqueCards, ...uniqueCards];

        // Add special cards (5% chance)
        for (let i = 0; i < cardPairs.length; i++) {
            if (Math.random() < 0.05) {
                this.state.specialCards.add(i);
            }
        }

        // Shuffle
        this.state.cards = this.shuffleArray(cardPairs);
    }

    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    renderCards() {
        this.gameBoard.innerHTML = '';
        const config = DIFFICULTY_CONFIG[this.state.difficulty];
        this.gameBoard.className = `game-board size-${config.size}`;

        this.state.cards.forEach((emoji, index) => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('card');
            if (this.state.specialCards.has(index)) {
                cardElement.classList.add('special');
            }
            cardElement.dataset.index = index;

            cardElement.innerHTML = `
                <div class="card-back">❓</div>
                <div class="card-face">${emoji}</div>
            `;

            cardElement.addEventListener('click', () => this.handleCardClick(cardElement, index));
            this.gameBoard.appendChild(cardElement);
        });
    }

    handleCardClick(cardElement, index) {
        if (this.state.isProcessing || this.state.isPaused) return;
        if (cardElement.classList.contains('flipped') || cardElement.classList.contains('matched')) return;

        // Start timer on first click
        if (this.state.moves === 0 && !this.state.timerInterval) {
            this.startTimer();
        }

        // Flip card
        cardElement.classList.add('flipped');
        this.state.flippedCards.push({ element: cardElement, index: index });
        this.state.playSound(523.25, 0.1);

        // Check for match when two cards are flipped
        if (this.state.flippedCards.length === 2) {
            this.state.isProcessing = true;
            this.state.moves++;
            this.updateUI();

            setTimeout(() => this.checkMatch(), 500);
        }
    }

    checkMatch() {
        const [card1, card2] = this.state.flippedCards;

        if (this.state.cards[card1.index] === this.state.cards[card2.index]) {
            // Match success
            card1.element.classList.add('matched');
            card2.element.classList.add('matched');
            this.state.matchedPairs++;
            this.state.combo++;

            // Calculate score
            let matchScore = 100 * this.state.combo;

            // Special card bonus
            if (this.state.specialCards.has(card1.index)) {
                matchScore *= 2;
            }

            this.state.score += matchScore;

            // Track max combo
            if (this.state.combo > this.state.maxCombo) {
                this.state.maxCombo = this.state.combo;
            }

            // Show combo notification
            if (this.state.combo >= 3) {
                this.showComboNotification();
            }

            // Create particles
            if (this.state.settings.particlesEnabled) {
                this.createParticles(card1.element);
                this.createParticles(card2.element);
            }

            // Play success sound
            this.state.playSound(659.25, 0.2);

            // Multiplayer scoring
            if (this.state.mode === 'multiplayer') {
                this.state.currentPlayers[this.state.currentPlayerIndex].score += matchScore;
                this.state.currentPlayers[this.state.currentPlayerIndex].matches++;
                this.renderPlayerCards();
            }

            this.updateUI();
            this.state.flippedCards = [];
            this.state.isProcessing = false;

            // Check for win
            const config = DIFFICULTY_CONFIG[this.state.difficulty];
            if (this.state.matchedPairs === config.pairs) {
                setTimeout(() => this.endGame(true), 500);
            }
        } else {
            // Match failed
            this.state.combo = 1;
            this.state.playSound(200, 0.3);

            setTimeout(() => {
                card1.element.classList.remove('flipped');
                card2.element.classList.remove('flipped');
                this.state.flippedCards = [];
                this.state.isProcessing = false;

                // Switch player in multiplayer
                if (this.state.mode === 'multiplayer') {
                    this.state.currentPlayerIndex =
                        (this.state.currentPlayerIndex + 1) % this.state.currentPlayers.length;
                    this.renderPlayerCards();
                }
            }, 1000);
        }

        // Check challenge conditions
        if (this.state.mode === 'challenge') {
            this.checkChallengeConditions();
        }
    }

    startTimer() {
        this.state.timerInterval = setInterval(() => {
            this.state.timer++;
            this.updateUI();

            // Check time limit
            if (this.state.timeLimit && this.state.timer >= this.state.timeLimit) {
                this.endGame(false);
            }
        }, 1000);
    }

    updateUI() {
        const config = DIFFICULTY_CONFIG[this.state.difficulty];

        this.scoreElement.textContent = this.state.score;
        this.movesElement.textContent = this.state.moves;
        this.matchesElement.textContent = `${this.state.matchedPairs} / ${config.pairs}`;
        this.comboElement.textContent = `×${this.state.combo}`;

        const minutes = Math.floor(this.state.timer / 60);
        const seconds = this.state.timer % 60;
        this.timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

        // Update combo color
        if (this.state.combo >= 5) {
            this.comboElement.style.color = '#f56565';
        } else if (this.state.combo >= 3) {
            this.comboElement.style.color = '#ed8936';
        } else {
            this.comboElement.style.color = '#667eea';
        }
    }

    updatePowerups() {
        const powerups = ['hint', 'freeze', 'peek', 'shuffle'];
        powerups.forEach(powerup => {
            const btn = document.getElementById(`${powerup}-btn`);
            const count = btn.querySelector('.powerup-count');
            count.textContent = this.state.powerups[powerup];
            btn.disabled = this.state.powerups[powerup] <= 0;
        });
    }

    usePowerup(type) {
        if (this.state.powerups[type] <= 0 || this.state.isPaused) return;

        this.state.powerups[type]--;
        this.state.stats.powerupsUsed++;
        this.updatePowerups();
        this.state.playSound(880, 0.2);

        switch (type) {
            case 'hint':
                this.showHint();
                break;
            case 'freeze':
                this.freezeTime();
                break;
            case 'peek':
                this.peekAllCards();
                break;
            case 'shuffle':
                this.shuffleCards();
                break;
        }
    }

    showHint() {
        const unmatchedCards = Array.from(document.querySelectorAll('.card:not(.matched)'));
        if (unmatchedCards.length < 2) return;

        // Find a matching pair
        const indices = unmatchedCards.map(card => parseInt(card.dataset.index));
        let pair = null;

        for (let i = 0; i < indices.length; i++) {
            for (let j = i + 1; j < indices.length; j++) {
                if (this.state.cards[indices[i]] === this.state.cards[indices[j]]) {
                    pair = [indices[i], indices[j]];
                    break;
                }
            }
            if (pair) break;
        }

        if (pair) {
            pair.forEach(index => {
                const card = document.querySelector(`[data-index="${index}"]`);
                card.classList.add('hint-highlight');
                setTimeout(() => card.classList.remove('hint-highlight'), 3000);
            });
        }
    }

    freezeTime() {
        if (this.state.timerInterval) {
            clearInterval(this.state.timerInterval);
            this.state.timerInterval = null;

            setTimeout(() => {
                if (!this.state.isPaused) {
                    this.startTimer();
                }
            }, 10000);
        }
    }

    peekAllCards() {
        const cards = document.querySelectorAll('.card:not(.matched)');
        cards.forEach(card => card.classList.add('flipped'));

        setTimeout(() => {
            cards.forEach(card => card.classList.remove('flipped'));
        }, 2000);
    }

    shuffleCards() {
        // Get unmatched cards data
        const unmatchedIndices = [];
        const unmatchedValues = [];

        document.querySelectorAll('.card:not(.matched)').forEach(card => {
            const index = parseInt(card.dataset.index);
            unmatchedIndices.push(index);
            unmatchedValues.push(this.state.cards[index]);
        });

        // Shuffle values
        const shuffled = this.shuffleArray(unmatchedValues);

        // Reassign values
        unmatchedIndices.forEach((index, i) => {
            this.state.cards[index] = shuffled[i];
        });

        // Re-render
        this.renderCards();
    }

    showAllCardsTemporarily() {
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => card.classList.add('flipped'));

        setTimeout(() => {
            cards.forEach(card => card.classList.remove('flipped'));
        }, 3000);
    }

    showComboNotification() {
        const notification = document.getElementById('combo-notification');
        notification.textContent = `${this.state.combo}× コンボ!`;
        notification.classList.remove('hidden');

        setTimeout(() => {
            notification.classList.add('hidden');
        }, 1000);
    }

    createParticles(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.textContent = ['✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 4)];
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            particle.style.fontSize = (Math.random() * 20 + 10) + 'px';

            const angle = (Math.PI * 2 * i) / 10;
            const velocity = Math.random() * 100 + 50;
            particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
            particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');

            this.particlesContainer.appendChild(particle);

            setTimeout(() => particle.remove(), 2000);
        }
    }

    checkChallengeConditions() {
        if (this.state.moveLimit && this.state.moves >= this.state.moveLimit) {
            this.endGame(false);
        }
    }

    endGame(won) {
        clearInterval(this.state.timerInterval);
        this.state.timerInterval = null;

        const config = DIFFICULTY_CONFIG[this.state.difficulty];
        const perfect = this.state.moves <= config.perfectMoves;

        // Calculate final score
        if (won) {
            const timeBonus = Math.max(0, config.timeBonus - this.state.timer * 10);
            const moveBonus = Math.max(0, (config.perfectMoves - this.state.moves) * 50);
            this.state.score += timeBonus + moveBonus;
        }

        // Update stats
        const newAchievements = this.state.updateStats({ won, perfect });

        // Show results
        document.getElementById('final-score').textContent = this.state.score;
        document.getElementById('final-moves').textContent = this.state.moves;
        document.getElementById('final-combo').textContent = `×${this.state.maxCombo}`;

        const minutes = Math.floor(this.state.timer / 60);
        const seconds = this.state.timer % 60;
        document.getElementById('final-time').textContent =
            `${minutes}:${seconds.toString().padStart(2, '0')}`;

        // Show new achievements
        if (newAchievements.length > 0) {
            const achievementsList = document.getElementById('new-achievements-list');
            achievementsList.innerHTML = newAchievements.map(a =>
                `<div>${a.icon} ${a.name}</div>`
            ).join('');
            document.getElementById('new-achievements').classList.remove('hidden');
        } else {
            document.getElementById('new-achievements').classList.add('hidden');
        }

        // Check for high score
        const isHighScore = this.state.addHighScore(
            this.state.difficulty,
            this.state.score,
            this.state.moves,
            this.state.timer
        );

        if (isHighScore && won) {
            document.getElementById('high-score-notification').classList.remove('hidden');
        } else {
            document.getElementById('high-score-notification').classList.add('hidden');
        }

        // Handle multiplayer
        if (this.state.mode === 'multiplayer') {
            const winner = this.state.currentPlayers.reduce((max, player) =>
                player.score > max.score ? player : max
            );
            document.querySelector('.modal-content h2').textContent =
                `🎉 ${winner.name} の勝利！ 🎉`;
        } else if (won) {
            document.querySelector('.modal-content h2').textContent =
                '🎉 おめでとうございます！ 🎉';
        } else {
            document.querySelector('.modal-content h2').textContent =
                '😢 ゲームオーバー 😢';
        }

        this.showModal(this.victoryModal);
        this.state.playSound(won ? 784 : 392, 0.5);
    }

    restartGame() {
        this.initGame();
    }

    quitGame() {
        if (this.state.timerInterval) {
            clearInterval(this.state.timerInterval);
            this.state.timerInterval = null;
        }
        this.showScreen('main-menu');
    }

    pauseGame() {
        this.state.isPaused = true;
        if (this.state.timerInterval) {
            clearInterval(this.state.timerInterval);
            this.state.timerInterval = null;
        }
        this.showModal(this.pauseModal);
    }

    resumeGame() {
        this.state.isPaused = false;
        if (this.state.moves > 0) {
            this.startTimer();
        }
        this.hideModal(this.pauseModal);
    }

    showModal(modal) {
        modal.classList.add('show');
    }

    hideModal(modal) {
        modal.classList.remove('show');
    }

    applySettings() {
        // Apply theme
        this.changeTheme(this.state.settings.theme);

        // Update settings UI
        document.getElementById('theme-select').value = this.state.settings.theme;
        document.getElementById('cardset-select').value = this.state.settings.cardSet;
        document.getElementById('sound-toggle').checked = this.state.settings.soundEnabled;
        document.getElementById('music-toggle').checked = this.state.settings.musicEnabled;
        document.getElementById('particles-toggle').checked = this.state.settings.particlesEnabled;
        document.getElementById('animations-toggle').checked = this.state.settings.animationsEnabled;
    }

    changeTheme(theme) {
        document.body.className = `theme-${theme}`;
        this.state.settings.theme = theme;
        this.state.saveSettings();

        // Track theme usage
        const themeSet = new Set(this.state.stats.themesUsed || []);
        themeSet.add(theme);
        this.state.stats.themesUsed = themeSet.size;
        this.state.saveStats();
    }

    changeCardSet(cardSet) {
        this.state.settings.cardSet = cardSet;
        this.state.saveSettings();

        // Track card set usage
        const cardSetSet = new Set(this.state.stats.cardSetsUsed || []);
        cardSetSet.add(cardSet);
        this.state.stats.cardSetsUsed = cardSetSet.size;
        this.state.saveStats();
    }

    showSettings() {
        this.applySettings();
        this.showScreen('settings');
    }

    resetData() {
        if (confirm('本当に全データをリセットしますか？この操作は取り消せません。')) {
            localStorage.clear();
            location.reload();
        }
    }

    showAchievements() {
        const grid = document.getElementById('achievements-grid');
        grid.innerHTML = ACHIEVEMENTS.map(achievement => {
            const unlocked = this.state.stats.achievements.includes(achievement.id);
            return `
                <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-name">${achievement.name}</div>
                    <div class="achievement-desc">${achievement.desc}</div>
                </div>
            `;
        }).join('');
        this.showScreen('achievements');
    }

    showLeaderboard() {
        this.showLeaderboardTab('easy');
        this.showScreen('leaderboard');
    }

    showLeaderboardTab(difficulty) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === difficulty);
        });

        // Show scores
        const scores = this.state.getHighScores(difficulty);
        const content = document.getElementById('leaderboard-content');

        if (scores.length === 0) {
            content.innerHTML = '<p style="text-align: center; padding: 40px;">まだスコアがありません</p>';
        } else {
            content.innerHTML = scores.map((score, index) => `
                <div class="leaderboard-entry">
                    <span class="leaderboard-rank">#${index + 1}</span>
                    <span>スコア: ${score.score}</span>
                    <span>移動: ${score.moves}</span>
                    <span>時間: ${Math.floor(score.time / 60)}:${(score.time % 60).toString().padStart(2, '0')}</span>
                </div>
            `).join('');
        }
    }

    showStats() {
        const stats = this.state.stats;
        const grid = document.getElementById('stats-grid');

        const statsData = [
            { label: 'プレイ回数', value: stats.totalGamesPlayed },
            { label: '勝利数', value: stats.totalWins },
            { label: '勝率', value: stats.totalGamesPlayed ?
                `${Math.round(stats.totalWins / stats.totalGamesPlayed * 100)}%` : '0%' },
            { label: '総プレイ時間', value: `${Math.floor(stats.totalPlayTime / 60)}分` },
            { label: '最速タイム', value: stats.fastestTime ?
                `${Math.floor(stats.fastestTime / 60)}:${(stats.fastestTime % 60).toString().padStart(2, '0')}` : '-' },
            { label: '最高スコア', value: stats.highestScore },
            { label: '最大コンボ', value: stats.maxCombo },
            { label: 'パーフェクトゲーム', value: stats.perfectGames },
            { label: 'ハード勝利数', value: stats.hardWins },
            { label: 'エキスパート勝利数', value: stats.expertWins },
            { label: 'パワーアップ使用', value: stats.powerupsUsed },
            { label: '連続プレイ日数', value: stats.consecutiveDays },
            { label: '連勝記録', value: stats.winStreak },
            { label: 'アチーブメント', value: `${stats.achievements.length}/${ACHIEVEMENTS.length}` }
        ];

        grid.innerHTML = statsData.map(stat => `
            <div class="stat-card">
                <div class="stat-value">${stat.value}</div>
                <div class="stat-label">${stat.label}</div>
            </div>
        `).join('');

        this.showScreen('stats');
    }

    renderStoryLevels() {
        const container = document.getElementById('story-levels');
        const completed = this.state.stats.storyLevelsCompleted || 0;

        container.innerHTML = STORY_LEVELS.map((level, index) => {
            const isLocked = index > 0 && index > completed;
            const isCompleted = index < completed;

            return `
                <div class="level-card ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}"
                     onclick="${isLocked ? '' : `game.startStoryLevel(${level.number})`}">
                    <div class="level-number">レベル ${level.number}</div>
                    <div class="level-name">${level.name}</div>
                    <div style="font-size: 0.85rem; margin-top: 10px;">
                        難易度: ${level.difficulty}
                    </div>
                    ${level.timeLimit ? `<div style="font-size: 0.85rem;">⏱️ ${level.timeLimit}秒</div>` : ''}
                    ${level.moveLimit ? `<div style="font-size: 0.85rem;">🎯 ${level.moveLimit}手</div>` : ''}
                </div>
            `;
        }).join('');
    }

    updatePlayerNameInputs(count) {
        const container = document.getElementById('player-names');
        container.innerHTML = '';

        for (let i = 1; i <= count; i++) {
            const input = document.createElement('input');
            input.type = 'text';
            input.placeholder = `プレイヤー ${i} の名前`;
            input.dataset.player = i;
            container.appendChild(input);
        }
    }

    renderPlayerCards() {
        const container = document.getElementById('players-info');
        container.innerHTML = this.state.currentPlayers.map((player, index) => `
            <div class="player-card ${index === this.state.currentPlayerIndex ? 'active' : ''}"
                 id="player${index + 1}-card">
                <span class="player-name">${player.name}</span>
                <span class="player-score">${player.score}点</span>
            </div>
        `).join('');
    }
}

// ========== ゲーム開始 ==========
let game;
document.addEventListener('DOMContentLoaded', () => {
    game = new GameManager();
});
