// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializePlayers();
    initializeMatches();
    initializeQualifiedAreas();
    setupEventListeners();
});

// 初始化选手展示
function initializePlayers() {
    const playersGrid = document.getElementById('players-grid');
    playersGrid.innerHTML = '';

    players.forEach(player => {
        const playerCard = document.createElement('div');
        playerCard.className = 'player-card';
        playerCard.setAttribute('data-player-id', player.id);
        playerCard.setAttribute('draggable', 'true');
        playerCard.innerHTML = `
            <img src="${player.avatar}" class="avatar-image" alt="${player.name}">
            <div class="player-name">${player.name}${player.tag}</div>
        `;
        playersGrid.appendChild(playerCard);
    });
}

// 初始化比赛结构
function initializeMatches() {
    // 初始化第一轮比赛（空）
    const matches1 = document.getElementById('matches-1');
    matches1.innerHTML = '';

    // 初始化第二轮比赛（空）
    const matches2 = document.getElementById('matches-2');
    matches2.innerHTML = '';

    // 初始化第三轮比赛（空）
    const matches3 = document.getElementById('matches-3');
    matches3.innerHTML = '';

    // 初始化决赛（空）
    const matches4 = document.getElementById('matches-4');
    matches4.innerHTML = '';
}

// 初始化晋级区域
// 在初始化晋级区域时也添加人数统计
function initializeQualifiedAreas() {
    // 初始化第二轮晋级区域
    const qualifiedGrid2 = document.getElementById('qualified-grid-2');
    qualifiedGrid2.innerHTML = '';
    updateQualifiedCount(qualifiedGrid2);

    // 初始化第三轮晋级区域
    const qualifiedGrid3 = document.getElementById('qualified-grid-3');
    qualifiedGrid3.innerHTML = '';
    updateQualifiedCount(qualifiedGrid3);

    // 初始化决赛晋级区域
    const qualifiedGrid4 = document.getElementById('qualified-grid-4');
    qualifiedGrid4.innerHTML = '';
    updateQualifiedCount(qualifiedGrid4);
}

// 设置事件监听器
function setupEventListeners() {
    // 随机匹配按钮
    document.querySelectorAll('.randomize-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const round = parseInt(this.getAttribute('data-round'));
            randomizeRound(round);
        });
    });

    // 设置拖拽事件
    setupDragAndDrop();
}

// 随机匹配指定轮次
function randomizeRound(round) {
    let qualifiedPlayers = [];

    switch(round) {
        case 1: // 1/8决赛 - 从所有选手中随机
            qualifiedPlayers = [...players];
            break;
        case 2: // 1/4决赛 - 从第二轮晋级区中获取
            qualifiedPlayers = getQualifiedPlayers(2);
            if (qualifiedPlayers.length !== 8) {
                alert('请先拖拽8名选手到晋级区！');
                return;
            }
            break;
        case 3: // 半决赛 - 从第三轮晋级区中获取
            qualifiedPlayers = getQualifiedPlayers(3);
            if (qualifiedPlayers.length !== 4) {
                alert('请先拖拽4名选手到晋级区！');
                return;
            }
            break;
        case 4: // 决赛 - 从决赛晋级区中获取
            qualifiedPlayers = getQualifiedPlayers(4);
            if (qualifiedPlayers.length !== 2) {
                alert('请先拖拽2名选手到晋级区！');
                return;
            }
            break;
    }

    if (qualifiedPlayers.length === 0) {
        alert('没有可用的选手进行匹配！');
        return;
    }

    // 随机排序选手
    const shuffledPlayers = [...qualifiedPlayers].sort(() => Math.random() - 0.5);

    // 更新比赛显示
    updateRoundMatches(round, shuffledPlayers);

    // 更新比赛状态
    updateRoundState(round, shuffledPlayers);

    // 如果是第一轮，启用第二轮按钮
    if (round === 1) {
        document.querySelector('.randomize-btn[data-round="2"]').disabled = false;
    }

    // 重新设置拖拽事件
    setupDragAndDrop();
}

// 获取晋级区选手
function getQualifiedPlayers(round) {
    const qualifiedGrid = document.getElementById(`qualified-grid-${round}`);
    const playerElements = qualifiedGrid.querySelectorAll('.qualified-player');
    const qualifiedPlayers = [];

    playerElements.forEach(element => {
        const playerId = parseInt(element.getAttribute('data-player-id'));
        const player = players.find(p => p.id === playerId);
        if (player) {
            qualifiedPlayers.push(player);
        }
    });

    return qualifiedPlayers;
}

// 更新轮次比赛显示
function updateRoundMatches(round, players) {
    const matchesContainer = document.getElementById(`matches-${round}`);
    matchesContainer.innerHTML = '';

    const matchesCount = getMatchesCount(round);

    for (let i = 0; i < matchesCount; i++) {
        const player1 = players[i * 2];
        const player2 = players[i * 2 + 1];

        let match;
        if (round === 1) {
            match = createPlayerMatch(round, i, player1, player2);
        } else {
            match = createWinnerMatch(round, i, player1, player2);
            if (round === 4) {
                match.classList.add('glow');
            }
        }

        matchesContainer.appendChild(match);
    }
}

// 获取轮次比赛数量
function getMatchesCount(round) {
    switch(round) {
        case 1: return 8; // 1/8决赛
        case 2: return 4; // 1/4决赛
        case 3: return 2; // 半决赛
        case 4: return 1; // 决赛
        default: return 0;
    }
}

// 创建选手比赛
function createPlayerMatch(round, index, player1, player2) {
    const match = document.createElement('div');
    match.className = 'match';
    match.setAttribute('data-round', round);
    match.setAttribute('data-match', index);

    match.innerHTML = `
        <div class="player-slot" data-slot="1" data-round="${round}" data-match="${index}" data-player-id="${player1.id}">
            <img src="${player1.avatar}" class="player-avatar" alt="${player1.name}">
            <div class="player-info">
                <div class="player-nickname">${player1.name}</div>
                <div class="player-id">${player1.tag}</div>
            </div>
        </div>
        <div class="vs">VS</div>
        <div class="player-slot" data-slot="2" data-round="${round}" data-match="${index}" data-player-id="${player2.id}">
            <img src="${player2.avatar}" class="player-avatar" alt="${player2.name}">
            <div class="player-info">
                <div class="player-nickname">${player2.name}</div>
                <div class="player-id">${player2.tag}</div>
            </div>
        </div>
    `;

    return match;
}

// 创建胜者比赛
function createWinnerMatch(round, index, player1, player2) {
    const match = document.createElement('div');
    match.className = 'match';
    match.setAttribute('data-round', round);
    match.setAttribute('data-match', index);

    match.innerHTML = `
        <div class="winner-slot" data-slot="1" data-round="${round}" data-match="${index}" data-player-id="${player1.id}">
            <img src="${player1.avatar}" class="player-avatar" alt="${player1.name}">
            <div class="winner-info">
                <div class="winner-label">${player1.name}</div>
                <div class="winner-id">${player1.tag}</div>
            </div>
        </div>
        <div class="vs">VS</div>
        <div class="winner-slot" data-slot="2" data-round="${round}" data-match="${index}" data-player-id="${player2.id}">
            <img src="${player2.avatar}" class="player-avatar" alt="${player2.name}">
            <div class="winner-info">
                <div class="winner-label">${player2.name}</div>
                <div class="winner-id">${player2.tag}</div>
            </div>
        </div>
    `;

    return match;
}

// 更新轮次状态
function updateRoundState(round, players) {
    if (!tournamentState.matches[round]) {
        tournamentState.matches[round] = [];
    }

    const matchesCount = getMatchesCount(round);

    for (let i = 0; i < matchesCount; i++) {
        const player1 = players[i * 2];
        const player2 = players[i * 2 + 1];

        tournamentState.matches[round][i] = {
            player1: player1 ? player1.id : null,
            player2: player2 ? player2.id : null,
            winner: null
        };
    }

    tournamentState.currentRound = Math.max(tournamentState.currentRound, round);

    // 如果这一轮完成了匹配，启用下一轮的按钮
    if (round < 4) {
        const nextRoundBtn = document.querySelector(`.randomize-btn[data-round="${round + 1}"]`);
        nextRoundBtn.disabled = false;
    }
}

// 设置拖拽功能
function setupDragAndDrop() {
    const slots = document.querySelectorAll('.player-slot, .winner-slot');
    const playerCards = document.querySelectorAll('.player-card');
    const qualifiedAreas = document.querySelectorAll('.qualified-grid');

    // 设置选手卡片的拖拽
    playerCards.forEach(card => {
        card.removeEventListener('dragstart', handlePlayerCardDragStart);
        card.addEventListener('dragstart', handlePlayerCardDragStart);
    });

    // 设置比赛槽位的拖拽
    slots.forEach(slot => {
        slot.removeEventListener('dragstart', handleSlotDragStart);
        slot.addEventListener('dragstart', handleSlotDragStart);
    });

    // 设置晋级区域的拖拽
    qualifiedAreas.forEach(area => {
        area.removeEventListener('dragover', handleQualifiedAreaDragOver);
        area.removeEventListener('drop', handleQualifiedAreaDrop);
        area.removeEventListener('dragenter', handleQualifiedAreaDragEnter);
        area.removeEventListener('dragleave', handleQualifiedAreaDragLeave);

        area.addEventListener('dragover', handleQualifiedAreaDragOver);
        area.addEventListener('drop', handleQualifiedAreaDrop);
        area.addEventListener('dragenter', handleQualifiedAreaDragEnter);
        area.addEventListener('dragleave', handleQualifiedAreaDragLeave);
    });

    // 设置移除按钮事件
    document.querySelectorAll('.qualified-player-remove').forEach(btn => {
        btn.removeEventListener('click', handleRemoveQualifiedPlayer);
        btn.addEventListener('click', handleRemoveQualifiedPlayer);
    });

    // 为现有的晋级选手添加拖拽事件
    document.querySelectorAll('.qualified-player').forEach(player => {
        player.removeEventListener('dragstart', handleQualifiedPlayerDragStart);
        player.addEventListener('dragstart', handleQualifiedPlayerDragStart);
    });
}

// 选手卡片拖拽开始
function handlePlayerCardDragStart(e) {
    const card = e.target.closest('.player-card');
    const playerId = card.getAttribute('data-player-id');
    const player = players.find(p => p.id == playerId);

    if (!player) {
        e.preventDefault();
        return;
    }

    e.dataTransfer.setData('text/plain', JSON.stringify({
        type: 'player',
        playerId: playerId,
        source: 'player-card'
    }));
}

// 比赛槽位拖拽开始
function handleSlotDragStart(e) {
    const slot = e.target.closest('.player-slot, .winner-slot');
    const playerId = slot.getAttribute('data-player-id');

    if (!playerId) {
        e.preventDefault();
        return;
    }

    const player = players.find(p => p.id == playerId);
    if (!player) {
        e.preventDefault();
        return;
    }

    e.dataTransfer.setData('text/plain', JSON.stringify({
        type: 'player',
        playerId: playerId,
        source: 'slot',
        round: slot.getAttribute('data-round'),
        match: slot.getAttribute('data-match'),
        slot: slot.getAttribute('data-slot')
    }));

    slot.classList.add('dragging');
}

// 晋级区域拖拽事件
function handleQualifiedAreaDragOver(e) {
    e.preventDefault();
}

function handleQualifiedAreaDrop(e) {
    e.preventDefault();

    const qualifiedGrid = e.target.closest('.qualified-grid');
    if (!qualifiedGrid) return;

    const round = parseInt(qualifiedGrid.id.split('-')[2]); // 从 qualified-grid-2 中提取2

    const data = JSON.parse(e.dataTransfer.getData('text/plain'));

    if (data.type !== 'player') return;

    const draggedPlayerId = data.playerId;
    const draggedPlayer = players.find(p => p.id == draggedPlayerId);

    if (!draggedPlayer) return;

    // 检查是否已存在该选手
    const existingPlayer = qualifiedGrid.querySelector(`[data-player-id="${draggedPlayerId}"]`);
    if (existingPlayer) {
        alert('该选手已在晋级区中！');
        return;
    }

    // 检查晋级区是否已满
    const maxPlayers = getMaxQualifiedPlayers(round);
    const currentPlayers = qualifiedGrid.querySelectorAll('.qualified-player').length;

    if (currentPlayers >= maxPlayers) {
        alert(`晋级区最多只能放置${maxPlayers}名选手！`);
        return;
    }

    // 添加选手到晋级区
    addPlayerToQualifiedArea(qualifiedGrid, draggedPlayer);

    // 移除拖拽样式
    document.querySelectorAll('.qualified-players').forEach(area => {
        area.classList.remove('drop-zone-active');
    });

    document.querySelectorAll('.player-slot, .winner-slot').forEach(s => {
        s.classList.remove('dragging');
    });
}

function handleQualifiedAreaDragEnter(e) {
    const qualifiedArea = e.target.closest('.qualified-players');
    if (qualifiedArea) {
        qualifiedArea.classList.add('drop-zone-active');
    }
}

function handleQualifiedAreaDragLeave(e) {
    const qualifiedArea = e.target.closest('.qualified-players');
    if (qualifiedArea) {
        qualifiedArea.classList.remove('drop-zone-active');
    }
}

// 更新晋级区人数统计
function updateQualifiedCount(qualifiedGrid) {
    const round = parseInt(qualifiedGrid.id.split('-')[2]);
    const qualifiedPlayers = qualifiedGrid.querySelectorAll('.qualified-player');
    const maxPlayers = getMaxQualifiedPlayers(round);

    // 移除现有的人数统计
    const existingCount = qualifiedGrid.parentNode.querySelector('.qualified-count');
    if (existingCount) {
        existingCount.remove();
    }

    // 添加新的人数统计
    const countElement = document.createElement('div');
    countElement.className = 'qualified-count';
    countElement.textContent = `${qualifiedPlayers.length}/${maxPlayers}`;

    qualifiedGrid.parentNode.appendChild(countElement);
}
// 移除晋级选手
// 移除晋级选手
function handleRemoveQualifiedPlayer(e) {
    const removeBtn = e.target.closest('.qualified-player-remove');
    const qualifiedPlayer = removeBtn.closest('.qualified-player');
    const qualifiedGrid = qualifiedPlayer.closest('.qualified-grid');

    qualifiedPlayer.remove();

    // 更新人数统计
    updateQualifiedCount(qualifiedGrid);
}

// 获取晋级区最大选手数
function getMaxQualifiedPlayers(round) {
    switch(round) {
        case 2: return 8; // 1/4决赛
        case 3: return 4; // 半决赛
        case 4: return 2; // 决赛
        default: return 0;
    }
}

// 添加选手到晋级区
// 添加选手到晋级区
function addPlayerToQualifiedArea(qualifiedGrid, player) {
    const qualifiedPlayer = document.createElement('div');
    qualifiedPlayer.className = 'qualified-player';
    qualifiedPlayer.setAttribute('data-player-id', player.id);
    qualifiedPlayer.setAttribute('draggable', 'true');
    qualifiedPlayer.setAttribute('title', `${player.name}${player.tag}`);

    qualifiedPlayer.innerHTML = `
        <img src="${player.avatar}" class="qualified-player-avatar" alt="${player.name}">
        <button class="qualified-player-remove" title="移除">×</button>
        <div class="qualified-player-tooltip">${player.name}${player.tag}</div>
    `;

    qualifiedGrid.appendChild(qualifiedPlayer);

    // 为移除按钮添加事件
    const removeBtn = qualifiedPlayer.querySelector('.qualified-player-remove');
    removeBtn.addEventListener('click', handleRemoveQualifiedPlayer);

    // 为晋级选手添加拖拽事件
    qualifiedPlayer.addEventListener('dragstart', handleQualifiedPlayerDragStart);

    // 更新人数统计
    updateQualifiedCount(qualifiedGrid);
}

// 晋级选手拖拽开始
function handleQualifiedPlayerDragStart(e) {
    const qualifiedPlayer = e.target.closest('.qualified-player');
    const playerId = qualifiedPlayer.getAttribute('data-player-id');
    const player = players.find(p => p.id == playerId);

    if (!player) {
        e.preventDefault();
        return;
    }

    e.dataTransfer.setData('text/plain', JSON.stringify({
        type: 'player',
        playerId: playerId,
        source: 'qualified-player'
    }));

    qualifiedPlayer.classList.add('dragging');
}

// 重置比赛
function resetTournament() {
    // 重置比赛状态
    tournamentState = {
        currentRound: 0,
        matches: { 1: [], 2: [], 3: [], 4: [] },
        winners: { 1: [], 2: [], 3: [] }
    };

    // 重置比赛显示
    initializeMatches();
    initializeQualifiedAreas();

    // 禁用所有随机匹配按钮（除了第一轮）
    document.querySelectorAll('.randomize-btn').forEach(btn => {
        const round = parseInt(btn.getAttribute('data-round'));
        btn.disabled = round !== 1;
    });

    // 重置冠军展示
    const championSection = document.querySelector('.champion-section');
    championSection.innerHTML = `
        <div class="champion-title">恭喜冠军</div>
        <div class="champion-content">
            <div class="winner-avatar">MAX</div>
            <div class="champion-info">
                <div class="champion-name">待定</div>
                <div class="champion-id">待定</div>
                <span class="champion-badge">🏆 冠军</span>
            </div>
        </div>
    `;

    // 重新设置拖拽事件
    setupDragAndDrop();
}
