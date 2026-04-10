// 블록 정의 (2차원 배열 형태)
// 1 = 차단된 위치, 0 = 빈 공간
const BLOCK_SHAPES = [
    // 1x1
    { shape: [[1]], color: '#FF6B6B', name: '1x1' },
    // 1x2
    { shape: [[1, 1]], color: '#4ECDC4', name: '1x2' },
    // 2x1
    { shape: [[1], [1]], color: '#45B7D1', name: '2x1' },
    // 2x2
    { shape: [[1, 1], [1, 1]], color: '#FFA502', name: '2x2' },
    // 1x3
    { shape: [[1, 1, 1]], color: '#95E1D3', name: '1x3' },
    // 3x1
    { shape: [[1], [1], [1]], color: '#F38181', name: '3x1' },
    // L자 모양
    { shape: [[1, 0], [1, 1]], color: '#AA96DA', name: 'L' },
    // 역L자 모양
    { shape: [[0, 1], [1, 1]], color: '#FCBAD3', name: 'RL' },
    // T자 모양
    { shape: [[1, 1, 1], [0, 1, 0]], color: '#A8D8EA', name: 'T' },
    // 짜깍이 모양
    { shape: [[1, 1], [0, 1], [0, 1]], color: '#7B68EE', name: 'Z' }
];

// 게임 상태
const gameState = {
    score: 0,
    highScore: localStorage.getItem('blockBlastHighScore') || 0,
    board: Array(100).fill(null), // 10x10 = 100개 셀
    waitingBlocks: [null, null, null],
    gameOver: false,
    combo: 0
};

// 보드 초기화
function initializeBoard() {
    const boardElement = document.getElementById('board');
    
    // 기존 셀 제거
    boardElement.innerHTML = '';
    
    // 100개의 셀 생성
    for (let i = 0; i < 100; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.index = i;
        cell.addEventListener('dragover', handleDragOver);
        cell.addEventListener('dragleave', handleDragLeave);
        cell.addEventListener('drop', handleDrop);
        boardElement.appendChild(cell);
    }
    
    updateBoardDisplay();
}

// 보드 화면 업데이트
function updateBoardDisplay() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach((cell, index) => {
        if (gameState.board[index]) {
            cell.classList.add('occupied');
            cell.textContent = gameState.board[index];
        } else {
            cell.classList.remove('occupied');
            cell.textContent = '';
        }
    });
}

// 랜덤 블록 생성 (Feature 12)
function generateRandomBlock() {
    const randomIndex = Math.floor(Math.random() * BLOCK_SHAPES.length);
    return { ...BLOCK_SHAPES[randomIndex], id: Math.random() };
}

// 대기 블록 초기화 (Feature 12)
function initializeWaitingBlocks() {
    for (let i = 0; i < 3; i++) {
        gameState.waitingBlocks[i] = generateRandomBlock();
    }
    renderWaitingBlocks();
}

// 대기 블록 렌더링 (Feature 13)
function renderWaitingBlocks() {
    for (let i = 0; i < 3; i++) {
        const slot = document.getElementById(`block-${i + 1}`);
        slot.innerHTML = '';
        
        if (gameState.waitingBlocks[i]) {
            const block = gameState.waitingBlocks[i];
            const blockContainer = document.createElement('div');
            blockContainer.style.display = 'grid';
            blockContainer.style.gridTemplateColumns = `repeat(${block.shape[0].length}, 20px)`;
            blockContainer.style.gap = '2px';
            blockContainer.style.padding = '10px';
            blockContainer.draggable = true;
            blockContainer.dataset.blockIndex = i;
            blockContainer.addEventListener('dragstart', handleBlockDragStart);
            blockContainer.addEventListener('dragend', handleBlockDragEnd);
            
            // 블록 셀 렌더링
            for (let row = 0; row < block.shape.length; row++) {
                for (let col = 0; col < block.shape[row].length; col++) {
                    const cell = document.createElement('div');
                    if (block.shape[row][col] === 1) {
                        cell.style.width = '20px';
                        cell.style.height = '20px';
                        cell.style.backgroundColor = block.color;
                        cell.style.borderRadius = '3px';
                    } else {
                        cell.style.width = '20px';
                        cell.style.height = '20px';
                    }
                    blockContainer.appendChild(cell);
                }
            }
            
            slot.appendChild(blockContainer);
        }
    }
}

// 드래그 관련 변수
let currentDragIndex = null;
let draggedBlock = null;

// 인덱스를 행/열로 변환
function indexToRowCol(index) {
    return {
        row: Math.floor(index / 10),
        col: index % 10
    };
}

// 행/열을 인덱스로 변환
function rowColToIndex(row, col) {
    return row * 10 + col;
}

// 블록을 특정 위치에 배치할 수 있는지 확인 (Feature 16 일부)
function canPlaceBlock(blockIndex, startIndex) {
    const block = gameState.waitingBlocks[blockIndex];
    if (!block) return false;
    
    const startRowCol = indexToRowCol(startIndex);
    
    // 각 블록 셀에 대해 확인
    for (let row = 0; row < block.shape.length; row++) {
        for (let col = 0; col < block.shape[row].length; col++) {
            if (block.shape[row][col] === 1) {
                const boardRow = startRowCol.row + row;
                const boardCol = startRowCol.col + col;
                
                // 보드 경계 확인
                if (boardRow >= 10 || boardCol >= 10) {
                    return false;
                }
                
                // 이미 점유된 셀 확인
                const boardIndex = rowColToIndex(boardRow, boardCol);
                if (gameState.board[boardIndex] !== null) {
                    return false;
                }
            }
        }
    }
    return true;
}

// 드래그 오버 (Feature 16)
function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const blockIndex = e.dataTransfer.getData('blockIndex');
    const cellIndex = parseInt(e.target.dataset.index);
    
    // 배치 가능한지 확인
    if (canPlaceBlock(parseInt(blockIndex), cellIndex)) {
        e.target.classList.add('preview');
    } else {
        e.target.classList.remove('preview');
    }
}

// 드래그 리브 (시각화 제거)
function handleDragLeave(e) {
    if (e.target.classList.contains('cell')) {
        e.target.classList.remove('preview');
    }
}

// 블록 드래그 시작 (Feature 15)
function handleBlockDragStart(e) {
    const blockIndex = e.currentTarget.dataset.blockIndex;
    currentDragIndex = parseInt(blockIndex);
    draggedBlock = gameState.waitingBlocks[currentDragIndex];
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('blockIndex', blockIndex);
    e.currentTarget.style.opacity = '0.5';
}

// 블록 드래그 끝
function handleBlockDragEnd(e) {
    currentDragIndex = null;
    draggedBlock = null;
    e.currentTarget.style.opacity = '1';
}

// 가로 줄 완성 검사 (Feature 18)
function checkCompletedRows() {
    const completedRows = [];
    for (let row = 0; row < 10; row++) {
        let isComplete = true;
        for (let col = 0; col < 10; col++) {
            const index = rowColToIndex(row, col);
            if (gameState.board[index] === null) {
                isComplete = false;
                break;
            }
        }
        if (isComplete) {
            completedRows.push(row);
        }
    }
    return completedRows;
}

// 세로 줄 완성 검사 (Feature 19)
function checkCompletedCols() {
    const completedCols = [];
    for (let col = 0; col < 10; col++) {
        let isComplete = true;
        for (let row = 0; row < 10; row++) {
            const index = rowColToIndex(row, col);
            if (gameState.board[index] === null) {
                isComplete = false;
                break;
            }
        }
        if (isComplete) {
            completedCols.push(col);
        }
    }
    return completedCols;
}

// 완성된 줄 제거 및 점수 계산 (Feature 20)
function removeCompletedLines() {
    const completedRows = checkCompletedRows();
    const completedCols = checkCompletedCols();
    
    if (completedRows.length === 0 && completedCols.length === 0) {
        gameState.combo = 0;
        return;
    }
    
    // 제거할 셀 표시
    const cellsToRemove = new Set();
    
    // 완성된 행 제거
    completedRows.forEach(row => {
        for (let col = 0; col < 10; col++) {
            const index = rowColToIndex(row, col);
            cellsToRemove.add(index);
        }
    });
    
    // 완성된 열 제거
    completedCols.forEach(col => {
        for (let row = 0; row < 10; row++) {
            const index = rowColToIndex(row, col);
            cellsToRemove.add(index);
        }
    });
    
    // 보드에서 제거
    cellsToRemove.forEach(index => {
        gameState.board[index] = null;
    });
    
    // 점수 계산 (Feature 20, 21)
    const linesCleared = completedRows.length + completedCols.length;
    const basePoints = linesCleared * 10;
    const comboMultiplier = gameState.combo + 1;
    const points = basePoints * comboMultiplier;
    
    gameState.score += points;
    gameState.combo++;
    
    // 최고 점수 업데이트
    if (gameState.score > gameState.highScore) {
        gameState.highScore = gameState.score;
        localStorage.setItem('blockBlastHighScore', gameState.highScore);
    }
}

// 드롭 후 줄 제거 및 블록 생성 처리
function afterBlockPlaced() {
    removeCompletedLines();
    
    // 사용된 블록 자리에 새 블록 생성 (Feature 22)
    for (let i = 0; i < 3; i++) {
        if (gameState.waitingBlocks[i] === null) {
            gameState.waitingBlocks[i] = generateRandomBlock();
        }
    }
    
    renderWaitingBlocks();
    updateBoardDisplay();
    updateUI();
    
    // Game Over 체크 (Feature 23)
    if (checkGameOver()) {
        showGameOver(); // Feature 25
    }
}

// 드롭 (Feature 17)
function handleDrop(e) {
    e.preventDefault();
    const blockIndex = parseInt(e.dataTransfer.getData('blockIndex'));
    const cellIndex = parseInt(e.target.dataset.index);
    
    // 배치 가능 여부 확인
    if (!canPlaceBlock(blockIndex, cellIndex)) {
        e.target.classList.remove('preview');
        return;
    }
    
    // 블록 배치
    const block = gameState.waitingBlocks[blockIndex];
    const startRowCol = indexToRowCol(cellIndex);
    
    for (let row = 0; row < block.shape.length; row++) {
        for (let col = 0; col < block.shape[row].length; col++) {
            if (block.shape[row][col] === 1) {
                const boardRow = startRowCol.row + row;
                const boardCol = startRowCol.col + col;
                const boardIndex = rowColToIndex(boardRow, boardCol);
                gameState.board[boardIndex] = block.color;
            }
        }
    }
    
    // 블록 사용 처리
    gameState.waitingBlocks[blockIndex] = null;
    
    // UI 업데이트 및 줄 제거 처리
    updateBoardDisplay();
    afterBlockPlaced();
    e.target.classList.remove('preview');
}

// UI 업데이트 (Feature 14 기본)
function updateUI() {
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('highScore').textContent = gameState.highScore;
}

// Game Over 판정 (Feature 23)
function checkGameOver() {
    // 3개의 대기 블록 중 하나라도 놓을 수 있는 자리가 없으면 Game Over
    for (let blockIndex = 0; blockIndex < 3; blockIndex++) {
        if (gameState.waitingBlocks[blockIndex] === null) continue;
        
        // 모든 셀에 대해 이 블록을 놓을 수 있는지 체크
        for (let cellIndex = 0; cellIndex < 100; cellIndex++) {
            if (canPlaceBlock(blockIndex, cellIndex)) {
                return false; // 놓을 수 있는 자리가 있음
            }
        }
    }
    return true; // 놓을 수 있는 자리가 없음
}

// Game Over 표시 (Feature 25)
function showGameOver() {
    gameState.gameOver = true;
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('finalHighScore').textContent = gameState.highScore;
    document.getElementById('gameOverModal').classList.remove('hidden');
}

// 게임 재시작 (Feature 25)
function restartGame() {
    gameState.score = 0;
    gameState.combo = 0;
    gameState.board = Array(100).fill(null);
    gameState.gameOver = false;
    
    document.getElementById('gameOverModal').classList.add('hidden');
    initializeBoard();
    initializeWaitingBlocks();
    updateUI();
}

// 초기화 시작
document.addEventListener('DOMContentLoaded', () => {
    initializeBoard();
    initializeWaitingBlocks(); // Feature 12, 13
    updateUI();
    
    // 다시 시작 버튼 이벤트 리스너
    document.getElementById('restartBtn').addEventListener('click', restartGame);
});
