<script>
let snakePaused=false, dodgePaused=false, flappyPaused=false, doodlePaused=false, pongPaused=false, breakoutPaused=false, memoryPaused=false, grid2048Paused=false, tttPaused=false;

/* ---------- NEON SNAKE ---------- */
let snakeInterval=null, snake=[], snakeDir={x:1,y:0}, snakeNextDir={x:1,y:0}, snakeFood={x:10,y:10}, snakeScore=0, snakeOver=false, snakeCanvas=null, snakeCtx=null;
const SNAKE_SIZE=20;
function startSnake() {
    clearInterval(snakeInterval); window.removeEventListener('keydown',snakeKeyHandler); snakePaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🐍 Neon Snake</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="snake-score">${t('score')}: <span class="score" id="snakeScore">0</span></div>
            <canvas id="snakeCanvas" width="400" height="400"></canvas>
            <p class="hint" id="snakeHint">Стрелки или WASD. Свайп по полю. Через стены можно проходить!</p>
            <div class="controls"><button class="control-btn" onclick="changeSnakeDir(0,-1)">↑</button></div>
            <div class="controls"><button class="control-btn" onclick="changeSnakeDir(-1,0)">←</button><button class="control-btn" onclick="changeSnakeDir(0,1)">↓</button><button class="control-btn" onclick="changeSnakeDir(1,0)">→</button></div>
            <button class="btn" onclick="startSnake()">${t('restart')}</button>
            <button class="btn secondary" id="snakePauseBtn" onclick="toggleSnakePause()">${t('pause')}</button>
        </div>`;
    snakeCanvas = $('snakeCanvas'); snakeCtx = snakeCanvas.getContext('2d');
    snake = [{x:8,y:10},{x:7,y:10},{x:6,y:10}];
    snakeDir = {x:1,y:0}; snakeNextDir = {x:1,y:0}; snakeScore = 0; snakeOver = false;
    placeSnakeFood(); $('snakeScore').textContent = 0; drawSnake();
    addSwipe(snakeCanvas, dir => {
        const map = { up: [0,-1], down: [0,1], left: [-1,0], right: [1,0] };
        changeSnakeDir(...map[dir]);
    });
    snakeInterval = setInterval(stepSnake,115);
    cleanupGame = () => { clearInterval(snakeInterval); window.removeEventListener('keydown',snakeKeyHandler); };
    window.addEventListener('keydown',snakeKeyHandler);
}
function toggleSnakePause() {
    if (snakeOver) return;
    snakePaused=!snakePaused;
    clearInterval(snakeInterval);
    if (!snakePaused) snakeInterval=setInterval(stepSnake,115);
    const b=$('snakePauseBtn'); if (b) b.textContent = snakePaused?t('resume'):t('pause');
    Haptic.light();
}
function snakeKeyHandler(event) {
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggleSnakePause(); return; }
    const keys = {ArrowUp:[0,-1],w:[0,-1],W:[0,-1],ArrowDown:[0,1],s:[0,1],S:[0,1],ArrowLeft:[-1,0],a:[-1,0],A:[-1,0],ArrowRight:[1,0],d:[1,0],D:[1,0]};
    if (keys[event.key]) { event.preventDefault(); changeSnakeDir(...keys[event.key]); }
}
function changeSnakeDir(x,y){ if (x === -snakeDir.x && y === -snakeDir.y) return; snakeNextDir = {x,y}; }
function placeSnakeFood(){ do { snakeFood = {x:Math.floor(Math.random()*SNAKE_SIZE),y:Math.floor(Math.random()*SNAKE_SIZE)}; } while (snake.some(p => p.x===snakeFood.x && p.y===snakeFood.y)); }
function stepSnake() {
    if (snakeOver || snakePaused) return;
    snakeDir = {...snakeNextDir};
    const head = {x:(snake[0].x+snakeDir.x+SNAKE_SIZE)%SNAKE_SIZE,y:(snake[0].y+snakeDir.y+SNAKE_SIZE)%SNAKE_SIZE};
    const eating = head.x === snakeFood.x && head.y === snakeFood.y;
    const bodyToCheck = eating ? snake : snake.slice(0,-1);
    if (bodyToCheck.some(p => p.x===head.x && p.y===head.y)) {
        snakeOver = true; clearInterval(snakeInterval);
        $('snakeHint').textContent = t('gameOver')+'! '+t('score')+': '+snakeScore;
        updateRecord('snake',snakeScore); Sound.gameover(); Haptic.heavy(); drawSnake(); return;
    }
    snake.unshift(head);
    if (eating) { snakeScore++; $('snakeScore').textContent = snakeScore; Sound.eat(); Haptic.light(); placeSnakeFood(); } else snake.pop();
    drawSnake();
}
function drawSnake() {
    if (!snakeCtx) return;
    const ctx = snakeCtx;
    ctx.clearRect(0,0,400,400);
    ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(0,0,400,400);
    ctx.strokeStyle = 'rgba(255,255,255,.035)'; ctx.lineWidth = 1;
    for (let i=0;i<=20;i++){ ctx.beginPath(); ctx.moveTo(i*20,0); ctx.lineTo(i*20,400); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0,i*20); ctx.lineTo(400,i*20); ctx.stroke(); }
    ctx.fillStyle = '#ff647c'; ctx.shadowColor = '#ff647c'; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(snakeFood.x*20+10,snakeFood.y*20+10,7,0,Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
    snake.forEach((part,index) => { ctx.fillStyle = index===0?'#b5fff1':'#42d6b7'; ctx.shadowColor='#42d6b7'; ctx.shadowBlur=index===0?13:7; ctx.beginPath(); ctx.roundRect(part.x*20+2,part.y*20+2,16,16,5); ctx.fill(); });
    ctx.shadowBlur = 0;
    if (snakePaused && !snakeOver) { ctx.fillStyle='rgba(0,0,0,.55)'; ctx.fillRect(0,0,400,400); ctx.fillStyle='white'; ctx.font='bold 27px Arial'; ctx.textAlign='center'; ctx.fillText(t('pause').toUpperCase(),200,200); }
    if (snakeOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,400,400); ctx.fillStyle='white'; ctx.font='bold 27px Arial'; ctx.textAlign='center'; ctx.fillText('GAME OVER',200,190); }
}

/* ---------- 2048 ---------- */
let grid2048=[], score2048=0, gameOver2048=false;
function start2048() {
    window.removeEventListener('keydown',key2048); grid2048Paused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🔢 2048</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <p>${t('score')}: <b class="score" id="score2048">0</b></p>
            <div class="board2048" id="board2048"></div>
            <div class="controls"><button class="control-btn" onclick="move2048('up')">↑</button></div>
            <div class="controls"><button class="control-btn" onclick="move2048('left')">←</button><button class="control-btn" onclick="move2048('down')">↓</button><button class="control-btn" onclick="move2048('right')">→</button></div>
            <p class="hint" id="hint2048">Стрелки или свайпы.</p>
            <button class="btn" onclick="start2048()">${t('newGame')}</button>
            <button class="btn secondary" id="2048PauseBtn" onclick="toggle2048Pause()">${t('pause')}</button>
        </div>`;
    grid2048 = Array.from({length:4},()=>[0,0,0,0]); score2048 = 0; gameOver2048 = false;
    addTile2048(); addTile2048(); render2048();
    addSwipe($('board2048'), dir => move2048(dir));
    cleanupGame = () => window.removeEventListener('keydown',key2048);
    window.addEventListener('keydown',key2048);
}
function toggle2048Pause() { grid2048Paused=!grid2048Paused; const b=$('2048PauseBtn'); if (b) b.textContent = grid2048Paused?t('resume'):t('pause'); Haptic.light(); }
function addTile2048() { const e=[]; for(let r=0;r<4;r++)for(let c=0;c<4;c++) if(grid2048[r][c]===0) e.push([r,c]); if(!e.length)return; const [r,c]=e[Math.floor(Math.random()*e.length)]; grid2048[r][c]=Math.random()<.9?2:4; }
function render2048() { const b=$('board2048'); if(!b)return; b.innerHTML=''; grid2048.flat().forEach(v=>{ const tile=document.createElement('div'); tile.className='tile2048'; tile.textContent=v||''; if(v)tile.dataset.v=v; b.appendChild(tile); }); const sc=$('score2048'); if (sc) sc.textContent = score2048; }
function key2048(event) {
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggle2048Pause(); return; }
    const map = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
    if (map[event.key]) { event.preventDefault(); move2048(map[event.key]); }
}
function move2048(dir) {
    if (gameOver2048 || grid2048Paused) return;
    const old = JSON.stringify(grid2048); let merged=false;
    for (let i=0;i<4;i++) {
        let line=[]; for(let j=0;j<4;j++) line.push(dir==='left'||dir==='right'?grid2048[i][j]:grid2048[j][i]);
        if (dir==='right'||dir==='down') line.reverse();
        line = line.filter(v => v!==0);
        for (let j=0;j<line.length-1;j++) if (line[j]===line[j+1]) { line[j]*=2; score2048+=line[j]; line.splice(j+1,1); merged=true; }
        while (line.length<4) line.push(0);
        if (dir==='right'||dir==='down') line.reverse();
        for (let j=0;j<4;j++) { if (dir==='left'||dir==='right') grid2048[i][j]=line[j]; else grid2048[j][i]=line[j]; }
    }
    if (old !== JSON.stringify(grid2048)) {
        addTile2048(); render2048(); if (merged) { Sound.score(); Haptic.light(); } else Haptic.light();
        if (grid2048.flat().includes(2048)) { $('hint2048').textContent = 'Победа! 2048!'; updateRecord('2048',score2048); }
        else if (is2048GameOver()) { gameOver2048 = true; $('hint2048').textContent = t('gameOver')+': '+score2048; updateRecord('2048',score2048); Sound.gameover(); Haptic.heavy(); }
    }
}
function is2048GameOver() { for(let r=0;r<4;r++)for(let c=0;c<4;c++){ if(grid2048[r][c]===0)return false; if(r<3&&grid2048[r][c]===grid2048[r+1][c])return false; if(c<3&&grid2048[r][c]===grid2048[r][c+1])return false; } return true; }

/* ---------- MEMORY ---------- */
const memoryEmojis = ['🚀','🐱','🎮','🌙','🍕','⚽','🎧','⭐','🦊','🍀','🎸','🌈','🐼','🍉','🏀','🛸','🦄','🍩','🎲','🌻','🐸','🧩','🍓','🚲','🐙','🎯','🪁','🦋','🥝','🎹','🌍','🧸'];
let memoryDeck=[], memoryOpen=[], memoryMoves=0, memoryMatched=0, memorySeconds=0, memoryTimer=null, memoryFlipTimeout=null, memoryLock=false, memoryStarted=false, memoryPairsTotal=8, memoryLevel=4;
function startMemory(level=4) {
    stopMemory(); memoryLevel=[4,6,8].includes(level)?level:4; memoryPairsTotal=memoryLevel*memoryLevel/2; memoryPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🧠 Memory Match</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="memory-levels">
                <button class="btn ${memoryLevel===4?'':'secondary'}" onclick="startMemory(4)">4×4</button>
                <button class="btn ${memoryLevel===6?'':'secondary'}" onclick="startMemory(6)">6×6</button>
                <button class="btn ${memoryLevel===8?'':'secondary'}" onclick="startMemory(8)">8×8</button>
            </div>
            <div class="memory-info">
                <span>Ходы: <b class="score" id="memoryMoves">0</b></span>
                <span>Пары: <b class="score" id="memoryPairs">0/${memoryPairsTotal}</b></span>
                <span>Время: <b class="score" id="memoryTime">00:00</b></span>
            </div>
            <div class="memory-board level-${memoryLevel}" id="memoryBoard"></div>
            <p class="hint" id="memoryHint">Найди все ${memoryPairsTotal} пар</p>
            <button class="btn" onclick="startMemory(${memoryLevel})">${t('newGame')}</button>
            <button class="btn secondary" id="memoryPauseBtn" onclick="toggleMemoryPause()">${t('pause')}</button>
        </div>`;
    memoryDeck = memoryEmojis.slice(0,memoryPairsTotal); memoryDeck = [...memoryDeck,...memoryDeck].sort(()=>Math.random()-.5);
    memoryOpen=[]; memoryMoves=0; memoryMatched=0; memorySeconds=0; memoryLock=false; memoryStarted=false;
    renderMemory(); cleanupGame = stopMemory;
}
function toggleMemoryPause() { memoryPaused=!memoryPaused; if (memoryPaused) clearInterval(memoryTimer); else if (memoryStarted) { memoryTimer = setInterval(() => { memorySeconds++; const tt=$('memoryTime'); if (tt) tt.textContent = String(Math.floor(memorySeconds/60)).padStart(2,'0')+':'+String(memorySeconds%60).padStart(2,'0'); },1000); } const b=$('memoryPauseBtn'); if (b) b.textContent = memoryPaused?t('resume'):t('pause'); Haptic.light(); }
function renderMemory() { const board=$('memoryBoard'); if(!board)return; board.innerHTML=''; memoryDeck.forEach((emoji,index)=>{ const c=document.createElement('button'); c.className='memory-card'; c.type='button'; c.textContent='?'; c.addEventListener('click',()=>flipMemoryCard(index,c)); board.appendChild(c); }); }
function flipMemoryCard(index,card) {
    if (memoryPaused || memoryLock || card.classList.contains('flipped') || card.classList.contains('matched')) return;
    Haptic.light();
    if (!memoryStarted) { memoryStarted = true; memoryTimer = setInterval(() => { memorySeconds++; const tt=$('memoryTime'); if (tt) tt.textContent = String(Math.floor(memorySeconds/60)).padStart(2,'0')+':'+String(memorySeconds%60).padStart(2,'0'); },1000); }
    card.classList.add('flipped'); card.textContent = memoryDeck[index]; Sound.flip();
    memoryOpen.push({index,card});
    if (memoryOpen.length < 2) return;
    memoryMoves++; $('memoryMoves').textContent = memoryMoves;
    const first = memoryOpen[0], second = memoryOpen[1];
    if (memoryDeck[first.index] === memoryDeck[second.index]) {
        first.card.classList.add('matched'); second.card.classList.add('matched'); first.card.disabled=true; second.card.disabled=true;
        memoryMatched++; $('memoryPairs').textContent = memoryMatched+'/'+memoryPairsTotal; Sound.match(); Haptic.medium(); memoryOpen=[];
        if (memoryMatched === memoryPairsTotal) { clearInterval(memoryTimer); $('memoryHint').textContent = 'Win! '+memoryMoves+' '+t('moves'); updateMemoryRecord(memoryMoves); Sound.score(); }
    } else {
        memoryLock = true;
        memoryFlipTimeout = setTimeout(() => { first.card.classList.remove('flipped'); second.card.classList.remove('flipped'); first.card.textContent='?'; second.card.textContent='?'; memoryOpen=[]; memoryLock=false; memoryFlipTimeout=null; },750);
    }
}
function stopMemory(){ clearInterval(memoryTimer); memoryTimer=null; clearTimeout(memoryFlipTimeout); memoryFlipTimeout=null; memoryOpen=[]; memoryLock=false; }

/* ---------- ORBIT DODGE ---------- */
let dodgeCanvas=null, dodgeCtx=null, dodgeAnimation=null, dodgeLastTime=0, dodgePlayer={x:250,y:350}, dodgeObstacles=[], dodgeScore=0, dodgeOver=false, dodgeKeys={}, dodgeSpawn=0;
function startDodge() {
    cancelAnimationFrame(dodgeAnimation); window.removeEventListener('keydown',dodgeKeyDown); window.removeEventListener('keyup',dodgeKeyUp); dodgePaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🪐 Orbit Dodge</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <p>${t('score')}: <b class="score" id="dodgeScore">0</b></p>
            <canvas id="dodgeCanvas" width="600" height="400"></canvas>
            <p class="hint" id="dodgeHint">Уклоняйся от препятствий!</p>
            <div class="dodge-controls">
                <button class="control-btn" onpointerdown="setDodgeDirection('left',true)" onpointerup="setDodgeDirection('left',false)" onpointercancel="setDodgeDirection('left',false)" onpointerleave="setDodgeDirection('left',false)">←</button>
                <button class="control-btn" onpointerdown="setDodgeDirection('right',true)" onpointerup="setDodgeDirection('right',false)" onpointercancel="setDodgeDirection('right',false)" onpointerleave="setDodgeDirection('right',false)">→</button>
            </div>
            <button class="btn" onclick="startDodge()">${t('restart')}</button>
            <button class="btn secondary" id="dodgePauseBtn" onclick="toggleDodgePause()">${t('pause')}</button>
        </div>`;
    dodgeCanvas = $('dodgeCanvas'); dodgeCtx = dodgeCanvas.getContext('2d');
    dodgePlayer = {x:300,y:350}; dodgeObstacles=[]; dodgeScore=0; dodgeOver=false; dodgeSpawn=0; dodgeLastTime=0; dodgeKeys={};
    $('dodgeScore').textContent = 0;
    cleanupGame = () => { cancelAnimationFrame(dodgeAnimation); window.removeEventListener('keydown',dodgeKeyDown); window.removeEventListener('keyup',dodgeKeyUp); dodgeKeys={}; };
    window.addEventListener('keydown',dodgeKeyDown); window.addEventListener('keyup',dodgeKeyUp);
    dodgeAnimation = requestAnimationFrame(dodgeLoop);
}
function toggleDodgePause() { if (dodgeOver) return; dodgePaused=!dodgePaused; if (dodgePaused) cancelAnimationFrame(dodgeAnimation); else { dodgeLastTime=0; dodgeAnimation=requestAnimationFrame(dodgeLoop); } const b=$('dodgePauseBtn'); if (b) b.textContent = dodgePaused?t('resume'):t('pause'); drawDodge(); Haptic.light(); }
function setDodgeDirection(direction,pressed){ dodgeKeys[direction] = pressed; }
function dodgeKeyDown(event){
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggleDodgePause(); return; }
    const map = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'};
    if (map[event.key]) { event.preventDefault(); dodgeKeys[map[event.key]] = true; }
}
function dodgeKeyUp(event){ const map = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (map[event.key]) dodgeKeys[map[event.key]] = false; }
function dodgeLoop(time) {
    if (activeGame !== 'dodge' || dodgeOver || dodgePaused) return;
    if (!dodgeLastTime) dodgeLastTime = time;
    const delta = Math.min((time-dodgeLastTime)/16.67,2); dodgeLastTime = time;
    updateDodge(delta); drawDodge(); dodgeAnimation = requestAnimationFrame(dodgeLoop);
}
function updateDodge(delta) {
    const speed = 5*delta;
    if (dodgeKeys.left) dodgePlayer.x -= speed;
    if (dodgeKeys.right) dodgePlayer.x += speed;
    dodgePlayer.x = Math.max(13,Math.min(587,dodgePlayer.x));
    dodgeSpawn += delta;
    if (dodgeSpawn > 30) { dodgeSpawn = 0; dodgeObstacles.push({x:Math.random()*580+10,y:-20,r:Math.random()*10+8,speed:2.5+Math.random()*2+dodgeScore*.015}); }
    dodgeObstacles.forEach(o => o.y += o.speed*delta);
    dodgeObstacles = dodgeObstacles.filter(o => o.y < 430);
    dodgeScore += delta*.08; $('dodgeScore').textContent = Math.floor(dodgeScore);
    for (const o of dodgeObstacles) {
        const dx = dodgePlayer.x-o.x, dy = dodgePlayer.y-o.y;
        if (Math.sqrt(dx*dx+dy*dy) < o.r+10) { dodgeOver=true; $('dodgeHint').textContent = t('gameOver')+': '+Math.floor(dodgeScore); updateRecord('dodge',Math.floor(dodgeScore)); Sound.gameover(); Haptic.heavy(); break; }
    }
}
function drawDodge() {
    const ctx = dodgeCtx; ctx.clearRect(0,0,600,400);
    ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(0,0,600,400);
    for (let i=0;i<45;i++){ ctx.fillStyle='rgba(255,255,255,.35)'; ctx.fillRect((i*97)%600,(i*53)%400,2,2); }
    dodgeObstacles.forEach(o => { ctx.beginPath(); ctx.fillStyle='#ff647c'; ctx.shadowColor='#ff647c'; ctx.shadowBlur=12; ctx.arc(o.x,o.y,o.r,0,Math.PI*2); ctx.fill(); });
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.fillStyle='#63e5d0'; ctx.shadowColor='#63e5d0'; ctx.shadowBlur=16;
    ctx.moveTo(dodgePlayer.x,dodgePlayer.y-13); ctx.lineTo(dodgePlayer.x-11,dodgePlayer.y+11); ctx.lineTo(dodgePlayer.x+11,dodgePlayer.y+11); ctx.closePath(); ctx.fill(); ctx.shadowBlur=0;
    if (dodgePaused && !dodgeOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,600,400); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),300,190); }
    if (dodgeOver) { ctx.fillStyle='rgba(0,0,0,.65)'; ctx.fillRect(0,0,600,400); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText('GAME OVER',300,190); ctx.font='17px Arial'; ctx.fillText(t('score')+': '+Math.floor(dodgeScore),300,225); }
}

/* ---------- FLAPPY ---------- */
let flappyCanvas=null, flappyCtx=null, flappyAnimation=null, flappyLastTime=0, flappyBird={x:95,y:170,velocity:0}, flappyPipes=[], flappyScore=0, flappyStarted=false, flappyOver=false, flappySpawn=0;
const FLAPPY_GRAVITY=.26, FLAPPY_FLAP=-5.2;
function startFlappy() {
    cancelAnimationFrame(flappyAnimation); window.removeEventListener('keydown',flappyKeyHandler); flappyPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🐤 Flappy Bird</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats"><span>${t('score')}: <b class="score" id="flappyScore">0</b></span><span>${t('record')}: <b class="score" id="flappyBest">${profile.records.flappy||0}</b></span></div>
            <canvas id="flappyCanvas" width="480" height="300"></canvas>
            <p class="hint" id="flappyHint">Нажми на экран, кнопку или пробел.</p>
            <div class="controls"><button class="btn" onclick="flappyAction()">Взмах!</button></div>
            <button class="btn secondary" onclick="startFlappy()">${t('restart')}</button>
            <button class="btn secondary" id="flappyPauseBtn" onclick="toggleFlappyPause()">${t('pause')}</button>
        </div>`;
    flappyCanvas = $('flappyCanvas'); flappyCtx = flappyCanvas.getContext('2d');
    flappyBird = {x:95,y:150,velocity:0}; flappyPipes=[]; flappyScore=0; flappyStarted=false; flappyOver=false; flappySpawn=0; flappyLastTime=0;
    flappyCanvas.addEventListener('pointerdown',flappyPointerHandler);
    cleanupGame = () => { cancelAnimationFrame(flappyAnimation); window.removeEventListener('keydown',flappyKeyHandler); if (flappyCanvas) flappyCanvas.removeEventListener('pointerdown',flappyPointerHandler); };
    window.addEventListener('keydown',flappyKeyHandler); drawFlappy();
}
function toggleFlappyPause() { if (flappyOver) return; if (!flappyStarted) return; flappyPaused=!flappyPaused; if (flappyPaused) cancelAnimationFrame(flappyAnimation); else { flappyLastTime=0; flappyAnimation=requestAnimationFrame(flappyLoop); } const b=$('flappyPauseBtn'); if (b) b.textContent = flappyPaused?t('resume'):t('pause'); drawFlappy(); Haptic.light(); }
function flappyPointerHandler(event){ event.preventDefault(); flappyAction(); }
function flappyKeyHandler(event){
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggleFlappyPause(); return; }
    if (event.code==='Space'||event.key==='ArrowUp') { event.preventDefault(); if (activeGame==='flappy') flappyAction(); }
}
function flappyAction() {
    if (activeGame !== 'flappy' || flappyOver) return;
    if (flappyPaused) flappyPaused = false;
    if (!flappyStarted) { flappyStarted=true; flappyLastTime=0; flappyAnimation = requestAnimationFrame(flappyLoop); }
    flappyBird.velocity = FLAPPY_FLAP; Sound.flap(); Haptic.light();
}
function flappyLoop(time) {
    if (activeGame !== 'flappy' || flappyOver || flappyPaused) return;
    if (!flappyLastTime) flappyLastTime = time;
    const delta = Math.min((time-flappyLastTime)/16.67,1.6); flappyLastTime = time;
    updateFlappy(delta); drawFlappy(); if (!flappyOver) flappyAnimation = requestAnimationFrame(flappyLoop);
}
function updateFlappy(delta) {
    flappyBird.velocity += FLAPPY_GRAVITY*delta; flappyBird.y += flappyBird.velocity*delta;
    flappySpawn += delta;
    if (flappySpawn > 110) { flappySpawn=0; const gap=140; const top=35+Math.random()*105; flappyPipes.push({x:500,top,gap,passed:false}); }
    flappyPipes.forEach(p => p.x -= 2.2*delta); flappyPipes = flappyPipes.filter(p => p.x > -65);
    for (const p of flappyPipes) {
        if (!p.passed && p.x+55 < flappyBird.x) { p.passed=true; flappyScore++; $('flappyScore').textContent = flappyScore; Sound.score(); Haptic.medium(); }
        const wX = flappyBird.x+13 > p.x && flappyBird.x-13 < p.x+55;
        const oG = flappyBird.y-11 < p.top || flappyBird.y+11 > p.top+p.gap;
        if (wX && oG) endFlappy();
    }
    if (flappyBird.y < 0 || flappyBird.y > 300) endFlappy();
}
function endFlappy() { if (flappyOver) return; flappyOver=true; $('flappyHint').textContent = t('gameOver')+': '+flappyScore; updateRecord('flappy',flappyScore); $('flappyBest').textContent = profile.records.flappy||0; Sound.gameover(); Haptic.heavy(); cancelAnimationFrame(flappyAnimation); }
function drawFlappy() {
    const ctx = flappyCtx; ctx.clearRect(0,0,480,300);
    const sky = ctx.createLinearGradient(0,0,0,300); sky.addColorStop(0,'#83d8f5'); sky.addColorStop(1,'#d7f4ff');
    ctx.fillStyle = sky; ctx.fillRect(0,0,480,300);
    ctx.fillStyle='rgba(255,255,255,.75)';
    [[65,55],[220,90],[390,45]].forEach(([x,y]) => { ctx.beginPath(); ctx.arc(x,y,17,0,Math.PI*2); ctx.arc(x+18,y+4,13,0,Math.PI*2); ctx.arc(x-16,y+7,12,0,Math.PI*2); ctx.fill(); });
    flappyPipes.forEach(p => { ctx.fillStyle='#36a85b'; ctx.fillRect(p.x,0,55,p.top-8); ctx.fillRect(p.x-5,p.top-8,65,8); ctx.fillRect(p.x,p.top+p.gap+8,55,300-(p.top+p.gap+8)); ctx.fillRect(p.x-5,p.top+p.gap,65,8); });
    ctx.fillStyle='#e6b83f'; ctx.strokeStyle='#9b6b22'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.ellipse(flappyBird.x,flappyBird.y,14,11,0,0,Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle='white'; ctx.beginPath(); ctx.arc(flappyBird.x+5,flappyBird.y-4,4,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(flappyBird.x+6,flappyBird.y-4,1.8,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ef8b32'; ctx.beginPath(); ctx.moveTo(flappyBird.x+12,flappyBird.y); ctx.lineTo(flappyBird.x+22,flappyBird.y+3); ctx.lineTo(flappyBird.x+12,flappyBird.y+6); ctx.fill();
    ctx.fillStyle='#c9a45b'; ctx.fillRect(0,286,480,14);
    if (!flappyStarted) { ctx.fillStyle='rgba(0,0,0,.45)'; ctx.fillRect(0,0,480,300); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 23px Arial'; ctx.fillText('Нажми, чтобы начать',240,150); }
    if (flappyPaused && !flappyOver) { ctx.fillStyle='rgba(0,0,0,.55)'; ctx.fillRect(0,0,480,300); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),240,155); }
    if (flappyOver) { ctx.fillStyle='rgba(0,0,0,.45)'; ctx.fillRect(0,0,480,300); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText('GAME OVER',240,145); ctx.font='18px Arial'; ctx.fillText(t('score')+': '+flappyScore,240,178); }
}

/* ---------- TETRIS ---------- */
const TETRIS_COLS=10, TETRIS_ROWS=15, TETRIS_BLOCK=24;
const TETRIS_SHAPES = [
    {matrix:[[1,1,1,1]],color:'#55d6c2'},{matrix:[[1,1],[1,1]],color:'#f4d35e'},{matrix:[[0,1,0],[1,1,1]],color:'#b58cff'},
    {matrix:[[1,0,0],[1,1,1]],color:'#5da9ff'},{matrix:[[0,0,1],[1,1,1]],color:'#ff9f5a'},{matrix:[[0,1,1],[1,1,0]],color:'#70d68a'},{matrix:[[1,1,0],[0,1,1]],color:'#ff718b'}
];
let tetrisCanvas=null, tetrisCtx=null, tetrisBoard=[], tetrisPiece=null, tetrisNext=null, tetrisScore=0, tetrisLines=0, tetrisLevel=1, tetrisOver=false, tetrisPaused=false, tetrisAnimation=null, tetrisLastTime=0, tetrisDropCounter=0;
function randomTetrisPiece() { const s = TETRIS_SHAPES[Math.floor(Math.random()*TETRIS_SHAPES.length)]; return {matrix:s.matrix.map(r=>[...r]),color:s.color,x:Math.floor(TETRIS_COLS/2)-Math.ceil(s.matrix[0].length/2),y:0}; }
function startTetris() {
    cancelAnimationFrame(tetrisAnimation); window.removeEventListener('keydown',tetrisKeyHandler); tetrisPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🧱 Tetris</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="tetris-layout">
                <canvas id="tetrisCanvas" width="240" height="360"></canvas>
                <div class="tetris-next-wrap">
                    <p class="hint" style="margin:0 0 6px;">Следующая:</p>
                    <canvas class="tetris-next" id="tetrisNext" width="100" height="100"></canvas>
                    <button class="btn secondary tetris-pause" onclick="toggleTetrisPause()" id="tetrisPause">${t('pause')}</button>
                </div>
            </div>
            <div class="controls tetris-controls">
                <button class="control-btn" onclick="moveTetris(-1)">←</button>
                <button class="control-btn" onclick="rotateTetris()">↻</button>
                <button class="control-btn" onclick="softDropTetris()">↓</button>
                <button class="control-btn" onclick="moveTetris(1)">→</button>
            </div>
            <div class="tetris-stats">
                <span>${t('score')}: <b id="tetrisScore">0</b></span>
                <span>Линии: <b id="tetrisLines">0</b></span>
                <span>Уровень: <b id="tetrisLevel">1</b></span>
            </div>
            <p class="hint" id="tetrisHint" style="margin:6px 0 4px;">← → · ↑ · ↓ · Space · Свайпы</p>
            <button class="btn tetris-newgame" onclick="startTetris()">${t('newGame')}</button>
        </div>`;
    tetrisCanvas = $('tetrisCanvas'); tetrisCtx = tetrisCanvas.getContext('2d');
    tetrisBoard = Array.from({length:TETRIS_ROWS},()=>Array(TETRIS_COLS).fill(0));
    tetrisScore=0; tetrisLines=0; tetrisLevel=1; tetrisOver=false; tetrisPaused=false; tetrisLastTime=0; tetrisDropCounter=0;
    tetrisPiece = randomTetrisPiece(); tetrisNext = randomTetrisPiece(); updateTetrisStats();
    addSwipe(tetrisCanvas, dir => {
        if (dir === 'left') moveTetris(-1);
        else if (dir === 'right') moveTetris(1);
        else if (dir === 'down') hardDropTetris();
        else if (dir === 'up') rotateTetris();
    });
    cleanupGame = () => { cancelAnimationFrame(tetrisAnimation); window.removeEventListener('keydown',tetrisKeyHandler); };
    window.addEventListener('keydown',tetrisKeyHandler); tetrisAnimation = requestAnimationFrame(tetrisLoop);
}
function tetrisCollides(piece,offsetX=0,offsetY=0,matrix=piece.matrix) {
    for (let y=0;y<matrix.length;y++) for (let x=0;x<matrix[y].length;x++) {
        if (!matrix[y][x]) continue;
        const bx = piece.x+x+offsetX, by = piece.y+y+offsetY;
        if (bx<0 || bx>=TETRIS_COLS || by>=TETRIS_ROWS) return true;
        if (by>=0 && tetrisBoard[by][bx]) return true;
    }
    return false;
}
function getGhostY() { let g = tetrisPiece.y; while (!tetrisCollides(tetrisPiece,0,g - tetrisPiece.y + 1)) g++; return g; }
function moveTetris(dir) { if (tetrisOver||tetrisPaused) return; if (!tetrisCollides(tetrisPiece,dir,0)) { tetrisPiece.x += dir; Sound.move(); Haptic.light(); } drawTetris(); }
function rotateMatrix(m) { return m[0].map((_,i)=>m.map(row=>row[i]).reverse()); }
function rotateTetris() {
    if (tetrisOver||tetrisPaused) return;
    const r = rotateMatrix(tetrisPiece.matrix);
    if (!tetrisCollides(tetrisPiece,0,0,r)) tetrisPiece.matrix = r;
    else if (!tetrisCollides(tetrisPiece,-1,0,r)) { tetrisPiece.x--; tetrisPiece.matrix = r; }
    else if (!tetrisCollides(tetrisPiece,1,0,r)) { tetrisPiece.x++; tetrisPiece.matrix = r; }
    Sound.move(); Haptic.light(); drawTetris();
}
function softDropTetris() { if (tetrisOver||tetrisPaused) return; if (!tetrisCollides(tetrisPiece,0,1)) { tetrisPiece.y++; tetrisScore++; Sound.move(); } else lockTetrisPiece(); updateTetrisStats(); drawTetris(); }
function hardDropTetris() { if (tetrisOver||tetrisPaused) return; while (!tetrisCollides(tetrisPiece,0,1)) { tetrisPiece.y++; tetrisScore+=2; } lockTetrisPiece(); updateTetrisStats(); drawTetris(); Haptic.medium(); }
function lockTetrisPiece() {
    tetrisPiece.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v && tetrisPiece.y+y>=0) tetrisBoard[tetrisPiece.y+y][tetrisPiece.x+x] = tetrisPiece.color; }));
    clearTetrisLines();
    tetrisPiece = tetrisNext; tetrisPiece.x = Math.floor(TETRIS_COLS/2)-Math.ceil(tetrisPiece.matrix[0].length/2); tetrisPiece.y = 0;
    tetrisNext = randomTetrisPiece();
    if (tetrisCollides(tetrisPiece)) { tetrisOver=true; $('tetrisHint').textContent = t('gameOver')+': '+tetrisScore; updateRecord('tetris',tetrisScore); Sound.gameover(); Haptic.heavy(); cancelAnimationFrame(tetrisAnimation); }
}
function clearTetrisLines() {
    let cleared = 0;
    for (let y=TETRIS_ROWS-1;y>=0;y--) { if (tetrisBoard[y].every(Boolean)) { tetrisBoard.splice(y,1); tetrisBoard.unshift(Array(TETRIS_COLS).fill(0)); cleared++; y++; } }
    if (cleared) { tetrisLines += cleared; tetrisScore += [0,100,300,500,800][cleared]*tetrisLevel; tetrisLevel = Math.floor(tetrisLines/10)+1; Sound.line(); Haptic.medium(); }
    updateTetrisStats();
}
function updateTetrisStats() { if ($('tetrisScore')) $('tetrisScore').textContent = tetrisScore; if ($('tetrisLines')) $('tetrisLines').textContent = tetrisLines; if ($('tetrisLevel')) $('tetrisLevel').textContent = tetrisLevel; }
function drawTetrisCell(ctx,x,y,color,size) { ctx.fillStyle = color; ctx.fillRect(x*size+1,y*size+1,size-2,size-2); ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect(x*size+3,y*size+3,size-6,3); }
function drawTetris() {
    if (!tetrisCtx) return;
    const ctx = tetrisCtx; const H = TETRIS_ROWS*TETRIS_BLOCK;
    ctx.clearRect(0,0,240,H); ctx.fillStyle='rgba(0,0,0,.22)'; ctx.fillRect(0,0,240,H);
    ctx.strokeStyle='rgba(255,255,255,.07)';
    for (let x=0;x<=TETRIS_COLS;x++){ ctx.beginPath(); ctx.moveTo(x*TETRIS_BLOCK,0); ctx.lineTo(x*TETRIS_BLOCK,H); ctx.stroke(); }
    for (let y=0;y<=TETRIS_ROWS;y++){ ctx.beginPath(); ctx.moveTo(0,y*TETRIS_BLOCK); ctx.lineTo(240,y*TETRIS_BLOCK); ctx.stroke(); }
    tetrisBoard.forEach((row,y)=>row.forEach((c,x)=>{ if (c) drawTetrisCell(ctx,x,y,c,TETRIS_BLOCK); }));
    if (tetrisPiece) {
        if (!tetrisOver && !tetrisPaused) {
            const g = getGhostY(); ctx.globalAlpha=.5; ctx.strokeStyle=tetrisPiece.color; ctx.lineWidth=2;
            tetrisPiece.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v) { const gy=g+y; if (gy>=0) ctx.strokeRect((tetrisPiece.x+x)*TETRIS_BLOCK+1,gy*TETRIS_BLOCK+1,TETRIS_BLOCK-2,TETRIS_BLOCK-2); } }));
            ctx.globalAlpha = 1;
        }
        tetrisPiece.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v && tetrisPiece.y+y>=0) drawTetrisCell(ctx,tetrisPiece.x+x,tetrisPiece.y+y,tetrisPiece.color,TETRIS_BLOCK); }));
    }
    const nc = $('tetrisNext');
    if (nc && tetrisNext) { const nctx = nc.getContext('2d'); nctx.clearRect(0,0,100,100); const size=20; const ox=(5-tetrisNext.matrix[0].length)/2, oy=(5-tetrisNext.matrix.length)/2; tetrisNext.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v) drawTetrisCell(nctx,ox+x,oy+y,tetrisNext.color,size); })); }
    if (tetrisPaused || tetrisOver) { ctx.fillStyle='rgba(0,0,0,.62)'; ctx.fillRect(0,0,240,H); ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.font='bold 23px Arial'; ctx.fillText(tetrisOver?'GAME OVER':t('pause').toUpperCase(),120,H/2); }
}
function tetrisLoop(time) {
    if (activeGame !== 'tetris' || tetrisOver) return;
    if (!tetrisLastTime) tetrisLastTime = time;
    const delta = Math.min(time-tetrisLastTime,50); tetrisLastTime = time;
    if (!tetrisPaused) {
        tetrisDropCounter += delta;
        const interval = Math.max(90,800-(tetrisLevel-1)*65);
        if (tetrisDropCounter > interval) { tetrisDropCounter=0; if (!tetrisCollides(tetrisPiece,0,1)) tetrisPiece.y++; else lockTetrisPiece(); }
    }
    drawTetris(); tetrisAnimation = requestAnimationFrame(tetrisLoop);
}
function tetrisKeyHandler(event) {
    if (activeGame !== 'tetris') return;
    if (['ArrowLeft','ArrowRight','ArrowDown','ArrowUp',' '].includes(event.key) || event.code==='Space') event.preventDefault();
    if (event.key==='ArrowLeft') moveTetris(-1);
    if (event.key==='ArrowRight') moveTetris(1);
    if (event.key==='ArrowDown') softDropTetris();
    if (event.key==='ArrowUp') rotateTetris();
    if (event.code==='Space') hardDropTetris();
    if (event.key==='p'||event.key==='P'||event.key==='Escape') toggleTetrisPause();
}
function toggleTetrisPause() { if (tetrisOver) return; tetrisPaused = !tetrisPaused; const b=$('tetrisPause'); if (b) b.textContent = tetrisPaused?t('resume'):t('pause'); drawTetris(); Haptic.light(); }

/* ---------- DOODLE JUMP ---------- */
let doodleCanvas=null, doodleCtx=null, doodleAnimation=null, doodleLastTime=0;
let doodlePlayer={x:170,y:420,vx:0,vy:0,w:28,h:30}, doodlePlatforms=[], doodleCamera=0, doodleScore=0, doodleOver=false, doodleKeys={};
let doodlePropeller=0;
const DOODLE_W=340, DOODLE_H=560, DOODLE_GRAVITY=.55, DOODLE_JUMP=-13, DOODLE_MOVE=5.5;
function startDoodle() {
    cancelAnimationFrame(doodleAnimation); window.removeEventListener('keydown',doodleKeyDown); window.removeEventListener('keyup',doodleKeyUp); doodlePaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🦘 Doodle Jump</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats"><span>Высота: <b class="score" id="doodleScore">0</b></span></div>
            <canvas id="doodleCanvas" width="340" height="560"></canvas>
            <p class="hint" id="doodleHint">Стрелки или A/D. Пружины и пропеллер помогают!</p>
            <div class="dodge-controls">
                <button class="control-btn" onpointerdown="setDoodleKey('left',true)" onpointerup="setDoodleKey('left',false)" onpointercancel="setDoodleKey('left',false)" onpointerleave="setDoodleKey('left',false)">←</button>
                <button class="control-btn" onpointerdown="setDoodleKey('right',true)" onpointerup="setDoodleKey('right',false)" onpointercancel="setDoodleKey('right',false)" onpointerleave="setDoodleKey('right',false)">→</button>
            </div>
            <button class="btn" onclick="startDoodle()">${t('restart')}</button>
            <button class="btn secondary" id="doodlePauseBtn" onclick="toggleDoodlePause()">${t('pause')}</button>
        </div>`;
    doodleCanvas = $('doodleCanvas'); doodleCtx = doodleCanvas.getContext('2d');
    doodlePlayer = {x:DOODLE_W/2-14,y:DOODLE_H-90,vx:0,vy:DOODLE_JUMP,w:28,h:30};
    doodlePlatforms=[]; doodleCamera=0; doodleScore=0; doodleOver=false; doodleKeys={}; doodleLastTime=0; doodlePropeller=0;
    for (let i=0;i<10;i++) doodlePlatforms.push(makeDoodlePlatform(DOODLE_H-40-i*55));
    $('doodleScore').textContent = 0;
    cleanupGame = () => { cancelAnimationFrame(doodleAnimation); window.removeEventListener('keydown',doodleKeyDown); window.removeEventListener('keyup',doodleKeyUp); doodleKeys={}; };
    window.addEventListener('keydown',doodleKeyDown); window.addEventListener('keyup',doodleKeyUp);
    doodleAnimation = requestAnimationFrame(doodleLoop);
}
function toggleDoodlePause() { if (doodleOver) return; doodlePaused=!doodlePaused; if (doodlePaused) cancelAnimationFrame(doodleAnimation); else { doodleLastTime=0; doodleAnimation=requestAnimationFrame(doodleLoop); } const b=$('doodlePauseBtn'); if (b) b.textContent = doodlePaused?t('resume'):t('pause'); drawDoodle(); Haptic.light(); }
function makeDoodlePlatform(y) {
    const r = Math.random(); let type='normal', hasSpring=false, hasPropeller=false;
    if (y < DOODLE_H - 200) {
        if (r<0.22) type='moving'; else if (r<0.36) type='breaking'; else if (r<0.46) type='disappearing';
        if (Math.random()<0.12) hasSpring=true; if (Math.random()<0.03) hasPropeller=true;
    }
    return {x:Math.random()*(DOODLE_W-70), y, w:70, h:12, type, dir: Math.random()<.5?-1:1, speed:.8+Math.random()*.9, broken:false, breakTimer:0, used:false, hasSpring, hasPropeller, propellerTaken:false};
}
function setDoodleKey(k,pressed){ doodleKeys[k] = pressed; }
function doodleKeyDown(e){ if (e.key==='p'||e.key==='P'||e.key==='Escape'){ e.preventDefault(); toggleDoodlePause(); return; } const m={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (m[e.key]) { e.preventDefault(); doodleKeys[m[e.key]]=true; } }
function doodleKeyUp(e){ const m={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (m[e.key]) doodleKeys[m[e.key]]=false; }
function doodleLoop(time) {
    if (activeGame !== 'doodle' || doodleOver || doodlePaused) return;
    if (!doodleLastTime) doodleLastTime = time;
    const delta = Math.min((time-doodleLastTime)/16.67,1.6); doodleLastTime = time;
    updateDoodle(delta); drawDoodle(); doodleAnimation = requestAnimationFrame(doodleLoop);
}
function updateDoodle(delta) {
    if (doodleKeys.left) doodlePlayer.vx = -DOODLE_MOVE; else if (doodleKeys.right) doodlePlayer.vx = DOODLE_MOVE; else doodlePlayer.vx = 0;
    doodlePlayer.x += doodlePlayer.vx*delta;
    if (doodlePlayer.x < -doodlePlayer.w) doodlePlayer.x = DOODLE_W;
    if (doodlePlayer.x > DOODLE_W) doodlePlayer.x = -doodlePlayer.w;
    if (doodlePropeller > 0) { doodlePropeller -= delta; doodlePlayer.vy = -7; }
    else doodlePlayer.vy += DOODLE_GRAVITY*delta;
    doodlePlayer.y += doodlePlayer.vy*delta;
    for (const p of doodlePlatforms) {
        if (p.type==='moving' && !p.broken) { p.x += p.dir*p.speed*delta; if (p.x<0){p.x=0;p.dir=1;} if (p.x+p.w>DOODLE_W){p.x=DOODLE_W-p.w;p.dir=-1;} }
        if (p.broken) p.breakTimer -= delta;
    }
    if (doodlePlayer.vy > 0 && doodlePropeller <= 0) {
        for (const p of doodlePlatforms) {
            if (p.broken || p.used) continue;
            if (doodlePlayer.x+doodlePlayer.w > p.x && doodlePlayer.x < p.x+p.w && doodlePlayer.y+doodlePlayer.h > p.y && doodlePlayer.y+doodlePlayer.h < p.y+p.h+15) {
                if (p.type==='disappearing') { p.used=true; doodlePlayer.vy = DOODLE_JUMP; Sound.flap(); }
                else if (p.type==='breaking') { p.broken=true; p.breakTimer=18; Sound.move(); }
                else if (p.hasSpring) { doodlePlayer.vy = DOODLE_JUMP*1.6; Sound.spring(); Haptic.medium(); }
                else { doodlePlayer.vy = DOODLE_JUMP; Sound.flap(); }
            }
        }
    }
    for (const p of doodlePlatforms) {
        if (p.hasPropeller && !p.propellerTaken && !p.broken) {
            if (doodlePlayer.x+doodlePlayer.w > p.x && doodlePlayer.x < p.x+p.w && doodlePlayer.y+doodlePlayer.h > p.y-20 && doodlePlayer.y < p.y+p.h) {
                p.propellerTaken = true; doodlePropeller = 180; Sound.propeller(); Haptic.heavy();
            }
        }
    }
    if (doodlePlayer.y < DOODLE_H*0.35) {
        const shift = DOODLE_H*0.35 - doodlePlayer.y;
        doodlePlayer.y += shift; doodlePlatforms.forEach(p => p.y += shift); doodleCamera += shift;
        doodleScore = Math.floor(doodleCamera/10); $('doodleScore').textContent = doodleScore;
    }
    doodlePlatforms = doodlePlatforms.filter(p => p.y < DOODLE_H+40 && !(p.broken && p.breakTimer <= 0));
    while (doodlePlatforms.length < 10) { const topY = Math.min(...doodlePlatforms.map(p=>p.y), DOODLE_H); doodlePlatforms.push(makeDoodlePlatform(topY-55)); }
    if (doodlePlayer.y > DOODLE_H+50) { doodleOver=true; updateRecord('doodle',doodleScore); Sound.gameover(); Haptic.heavy(); $('doodleHint').textContent = t('gameOver')+': '+doodleScore; }
}
function drawDoodle() {
    const ctx = doodleCtx; ctx.clearRect(0,0,DOODLE_W,DOODLE_H);
    const g = ctx.createLinearGradient(0,0,0,DOODLE_H); g.addColorStop(0,'#0e2a42'); g.addColorStop(1,'#17486a');
    ctx.fillStyle = g; ctx.fillRect(0,0,DOODLE_W,DOODLE_H);
    for (let i=0;i<30;i++){ ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect((i*73)%DOODLE_W,(i*47)%DOODLE_H,2,2); }
    doodlePlatforms.forEach(p => {
        if (p.broken) { const a = Math.max(0,p.breakTimer/18); ctx.globalAlpha=a; ctx.fillStyle='#ff647c'; ctx.shadowColor='#ff647c'; ctx.shadowBlur=10; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; ctx.globalAlpha=1; }
        else if (p.used) { ctx.globalAlpha=.35; ctx.fillStyle='#c1afd9'; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.globalAlpha=1; }
        else if (p.type==='disappearing') { ctx.fillStyle='#c1afd9'; ctx.shadowColor='#c1afd9'; ctx.shadowBlur=6; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        else if (p.type==='moving') { ctx.fillStyle='#5da9ff'; ctx.shadowColor='#5da9ff'; ctx.shadowBlur=8; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        else if (p.type==='breaking') { ctx.fillStyle='#ff647c'; ctx.shadowColor='#ff647c'; ctx.shadowBlur=6; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        else { ctx.fillStyle='#55d6c2'; ctx.shadowColor='#55d6c2'; ctx.shadowBlur=8; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        if (p.hasSpring && !p.broken) { ctx.fillStyle='#f4d35e'; ctx.fillRect(p.x+p.w/2-4,p.y-8,8,8); ctx.strokeStyle='#f4d35e'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(p.x+p.w/2-4,p.y-8); ctx.lineTo(p.x+p.w/2+4,p.y-4); ctx.lineTo(p.x+p.w/2-4,p.y); ctx.stroke(); }
        if (p.hasPropeller && !p.propellerTaken && !p.broken) { ctx.fillStyle='#a78bfa'; ctx.shadowColor='#a78bfa'; ctx.shadowBlur=10; ctx.beginPath(); ctx.arc(p.x+p.w/2,p.y-14,7,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#a78bfa'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(p.x+p.w/2-9,p.y-18); ctx.lineTo(p.x+p.w/2+9,p.y-18); ctx.stroke(); ctx.shadowBlur=0; }
    });
    ctx.fillStyle='#f4d35e'; ctx.shadowColor='#f4d35e'; ctx.shadowBlur=12;
    ctx.beginPath(); ctx.roundRect(doodlePlayer.x,doodlePlayer.y,doodlePlayer.w,doodlePlayer.h,8); ctx.fill(); ctx.shadowBlur=0;
    ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(doodlePlayer.x+9,doodlePlayer.y+10,2.5,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(doodlePlayer.x+19,doodlePlayer.y+10,2.5,0,Math.PI*2); ctx.fill();
    if (doodlePropeller > 0) { ctx.strokeStyle='#a78bfa'; ctx.lineWidth=3; const w = Math.sin(Date.now()/60)*6; ctx.beginPath(); ctx.moveTo(doodlePlayer.x+doodlePlayer.w/2-10+w,doodlePlayer.y-8); ctx.lineTo(doodlePlayer.x+doodlePlayer.w/2+10-w,doodlePlayer.y-8); ctx.stroke(); }
    if (doodlePaused && !doodleOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,DOODLE_W,DOODLE_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 26px Arial'; ctx.fillText(t('pause').toUpperCase(),DOODLE_W/2,DOODLE_H/2); }
    if (doodleOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,DOODLE_W,DOODLE_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 26px Arial'; ctx.fillText('GAME OVER',DOODLE_W/2,DOODLE_H/2-10); ctx.font='18px Arial'; ctx.fillText(t('score')+': '+doodleScore,DOODLE_W/2,DOODLE_H/2+22); }
}

/* ---------- TIC-TAC-TOE ---------- */
let tttBoardArr=[], tttHuman='X', tttAI='O', tttLevel='medium', tttOver=false, tttWins=0, tttBusy=false;
function startTTT() {
    tttBoardArr=Array(9).fill(''); tttOver=false; tttBusy=false; tttPaused=false; tttWins=0;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>❌⭕ Крестики-нолики</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="ttt-levels">
                <button class="btn ${tttLevel==='easy'?'':'secondary'}" onclick="setTTTLevel('easy')">Лёгкий</button>
                <button class="btn ${tttLevel==='medium'?'':'secondary'}" onclick="setTTTLevel('medium')">Средний</button>
                <button class="btn ${tttLevel==='hard'?'':'secondary'}" onclick="setTTTLevel('hard')">Сложный</button>
            </div>
            <p>Ты: <b class="score">X</b> · ИИ: <b class="score">O</b></p>
            <div id="tttBoard"></div>
            <p class="hint" id="tttHint">Твой ход!</p>
            <button class="btn" onclick="startTTT()">${t('newGame')}</button>
            <button class="btn secondary" id="tttPauseBtn" onclick="toggleTTTPause()">${t('pause')}</button>
        </div>`;
    renderTTT(); cleanupGame = () => {};
}
function toggleTTTPause() { tttPaused=!tttPaused; const b=$('tttPauseBtn'); if (b) b.textContent = tttPaused?t('resume'):t('pause'); Haptic.light(); }
function setTTTLevel(level){ tttLevel = level; startTTT(); Haptic.light(); }
function renderTTT() { const b = $('tttBoard'); if (!b) return; b.innerHTML=''; tttBoardArr.forEach((v,i)=>{ const c=document.createElement('button'); c.className='ttt-cell'+(v==='X'?' x':v==='O'?' o':''); c.textContent=v; c.disabled=!!v||tttOver||tttBusy; c.onclick=()=>tttHumanMove(i); b.appendChild(c); }); }
function tttHumanMove(i) { if (tttOver||tttBusy||tttPaused||tttBoardArr[i]) return; tttBusy=true; tttBoardArr[i]=tttHuman; Sound.click(); Haptic.light(); const w = tttWinner(tttBoardArr); if (w) { tttFinish(w); return; } if (tttBoardArr.every(Boolean)) { tttFinish('draw'); return; } renderTTT(); setTimeout(tttAIMove,320); }
function tttAIMove() {
    if (tttOver||tttPaused) { tttBusy=false; return; }
    let idx;
    const smart = profile.settings.smartAI;
    if (tttLevel==='easy') idx=tttRandomMove();
    else if (tttLevel==='medium') idx=smart ? tttBestMove() : tttHeuristicMove();
    else idx=tttBestMove();
    if (idx==null){tttBusy=false;return;}
    tttBoardArr[idx]=tttAI; Sound.move(); Haptic.light();
    const w = tttWinner(tttBoardArr); if (w) { tttFinish(w); return; } if (tttBoardArr.every(Boolean)) { tttFinish('draw'); return; } tttBusy=false; renderTTT();
}
function tttRandomMove() { const e = tttBoardArr.map((v,i)=>v?null:i).filter(v=>v!=null); return e.length ? e[Math.floor(Math.random()*e.length)] : null; }
function tttHeuristicMove() { for (const who of [tttAI,tttHuman]) for (let i=0;i<9;i++) if (!tttBoardArr[i]) { tttBoardArr[i]=who; const w=tttWinner(tttBoardArr); tttBoardArr[i]=''; if (w===who) return i; } if (!tttBoardArr[4]) return 4; return tttRandomMove(); }
function tttBestMove() { let bs=-Infinity,b=null; for (let i=0;i<9;i++) if (!tttBoardArr[i]) { tttBoardArr[i]=tttAI; const s = tttMinimax(tttBoardArr,false); tttBoardArr[i]=''; if (s>bs) { bs=s; b=i; } } return b; }
function tttMinimax(board,isMax) { const w = tttWinner(board); if (w===tttAI) return 10; if (w===tttHuman) return -10; if (board.every(Boolean)) return 0; if (isMax) { let b=-Infinity; for(let i=0;i<9;i++) if(!board[i]){ board[i]=tttAI; b=Math.max(b,tttMinimax(board,false)); board[i]=''; } return b; } else { let b=Infinity; for(let i=0;i<9;i++) if(!board[i]){ board[i]=tttHuman; b=Math.min(b,tttMinimax(board,true)); board[i]=''; } return b; } }
function tttWinner(b) { const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; for (const [a,c,d] of L) if (b[a] && b[a]===b[c] && b[a]===b[d]) return b[a]; return null; }
function tttFinish(r) { tttOver=true; tttBusy=false; renderTTT(); if (r===tttHuman) { $('tttHint').textContent = 'Ты победил! 🎉'; tttWins++; updateRecord('ttt',tttWins); Sound.score(); Haptic.heavy(); } else if (r===tttAI) { $('tttHint').textContent = 'ИИ победил. Попробуй ещё!'; Sound.gameover(); Haptic.heavy(); } else { $('tttHint').textContent = 'Ничья!'; Sound.flip(); Haptic.medium(); } }

/* ---------- PONG ---------- */
let pongCanvas=null, pongCtx=null, pongAnimation=null, pongLastTime=0;
let pongPlayer={y:150,h:70}, pongAI={y:150,h:70}, pongBall={x:280,y:180,vx:3.2,vy:2.2,r:9}, pongPlayerScore=0, pongAIScore=0, pongOver=false, pongKeys={}, pongInvert=false, pongStreak=0;
const PONG_W=560, PONG_H=360, PONG_PADDLE_W=12, PONG_MAX=7;
function startPong() {
    cancelAnimationFrame(pongAnimation); window.removeEventListener('keydown',pongKeyDown); window.removeEventListener('keyup',pongKeyUp); pongPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🏓 Пинг понг</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats"><span>Ты: <b class="score" id="pongPlayer">0</b></span><span>ИИ: <b class="score" id="pongAI">0</b></span></div>
            <canvas id="pongCanvas" width="560" height="360"></canvas>
            <p class="hint" id="pongHint">Стрелки или кнопки. Первый до ${PONG_MAX} побеждает.</p>
            <div class="pong-controls">
                <button class="control-btn" id="pongBtnUp" onpointerdown="setPongKey('up',true)" onpointerup="setPongKey('up',false)" onpointercancel="setPongKey('up',false)" onpointerleave="setPongKey('up',false)">↑</button>
                <button class="control-btn" id="pongBtnDown" onpointerdown="setPongKey('down',true)" onpointerup="setPongKey('down',false)" onpointercancel="setPongKey('down',false)" onpointerleave="setPongKey('down',false)">↓</button>
            </div>
            <div class="controls"><button class="btn secondary" id="pongInvertBtn" onclick="togglePongInvert()">Управление: обычное</button></div>
            <button class="btn" onclick="startPong()">${t('restart')}</button>
            <button class="btn secondary" id="pongPauseBtn" onclick="togglePongPause()">${t('pause')}</button>
        </div>`;
    pongCanvas = $('pongCanvas'); pongCtx = pongCanvas.getContext('2d');
    pongPlayer = {y:PONG_H/2-35,h:70}; pongAI = {y:PONG_H/2-35,h:70}; pongBall = {x:PONG_W/2,y:PONG_H/2,vx:3.2,vy:2.2,r:9};
    pongPlayerScore=0; pongAIScore=0; pongOver=false; pongKeys={}; pongLastTime=0;
    try { pongInvert = localStorage.getItem('flade-pong-invert') === '1'; } catch(e){ pongInvert = false; }
    $('pongPlayer').textContent = 0; $('pongAI').textContent = 0; updatePongInvertBtn();
    addSwipe(pongCanvas, dir => { if (dir === 'up') pongKeys.up = true; else if (dir === 'down') pongKeys.down = true; });
    cleanupGame = () => { cancelAnimationFrame(pongAnimation); window.removeEventListener('keydown',pongKeyDown); window.removeEventListener('keyup',pongKeyUp); pongKeys={}; };
    window.addEventListener('keydown',pongKeyDown); window.addEventListener('keyup',pongKeyUp);
    pongAnimation = requestAnimationFrame(pongLoop);
}
function togglePongPause() { if (pongOver) return; pongPaused=!pongPaused; if (pongPaused) cancelAnimationFrame(pongAnimation); else { pongLastTime=0; pongAnimation=requestAnimationFrame(pongLoop); } const b=$('pongPauseBtn'); if (b) b.textContent = pongPaused?t('resume'):t('pause'); drawPong(); Haptic.light(); }
function updatePongInvertBtn() { const b=$('pongInvertBtn'); if (b) b.textContent = pongInvert ? 'Управление: инвертированное' : 'Управление: обычное'; const u=$('pongBtnUp'); const d=$('pongBtnDown'); if (u) u.textContent = pongInvert?'↓':'↑'; if (d) d.textContent = pongInvert?'↑':'↓'; }
function togglePongInvert() { pongInvert = !pongInvert; try { localStorage.setItem('flade-pong-invert', pongInvert?'1':'0'); } catch(e){} pongKeys={}; updatePongInvertBtn(); Sound.click(); Haptic.light(); }
function setPongKey(k,pressed){ pongKeys[k]=pressed; }
function pongKeyDown(e){
    if (e.key==='p'||e.key==='P'||e.key==='Escape'){ e.preventDefault(); togglePongPause(); return; }
    const m = pongInvert ? {ArrowUp:'down',w:'down',W:'down',ArrowDown:'up',s:'up',S:'up'} : {ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down'};
    if (m[e.key]) { e.preventDefault(); pongKeys[m[e.key]] = true; }
}
function pongKeyUp(e){ const m = pongInvert ? {ArrowUp:'down',w:'down',W:'down',ArrowDown:'up',s:'up',S:'up'} : {ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down'}; if (m[e.key]) pongKeys[m[e.key]] = false; }
function pongLoop(time) {
    if (activeGame !== 'pong' || pongOver || pongPaused) return;
    if (!pongLastTime) pongLastTime = time;
    const delta = Math.min((time-pongLastTime)/16.67,2); pongLastTime = time;
    updatePong(delta); drawPong(); pongAnimation = requestAnimationFrame(pongLoop);
}
function updatePong(delta) {
    const speed = 6*delta;
    const upKey = pongInvert?'down':'up'; const downKey = pongInvert?'up':'down';
    if (pongKeys[upKey]) pongPlayer.y -= speed;
    if (pongKeys[downKey]) pongPlayer.y += speed;
    pongPlayer.y = Math.max(0,Math.min(PONG_H-pongPlayer.h,pongPlayer.y));
    const c = pongAI.y + pongAI.h/2; const target = pongBall.y; const sp = 3.4*delta;
    if (profile.settings.smartAI) { if (c < target-2) pongAI.y += sp*1.5; else if (c > target+2) pongAI.y -= sp*1.5; }
    else { if (c < target-8) pongAI.y += sp; else if (c > target+8) pongAI.y -= sp; }
    pongAI.y = Math.max(0,Math.min(PONG_H-pongAI.h,pongAI.y));
    pongBall.x += pongBall.vx*delta; pongBall.y += pongBall.vy*delta;
    if (pongBall.y-pongBall.r < 0) { pongBall.y = pongBall.r; pongBall.vy *= -1; Sound.move(); }
    if (pongBall.y+pongBall.r > PONG_H) { pongBall.y = PONG_H-pongBall.r; pongBall.vy *= -1; Sound.move(); }
    const px = 20;
    if (pongBall.x-pongBall.r < px+PONG_PADDLE_W && pongBall.x > px && pongBall.y > pongPlayer.y && pongBall.y < pongPlayer.y+pongPlayer.h) { pongBall.x = px+PONG_PADDLE_W+pongBall.r; pongBall.vx = Math.abs(pongBall.vx)*1.03; pongBall.vy += (pongBall.y-(pongPlayer.y+pongPlayer.h/2))*0.08; Sound.flip(); Haptic.light(); }
    const ax = PONG_W-px-PONG_PADDLE_W;
    if (pongBall.x+pongBall.r > ax && pongBall.x < ax+PONG_PADDLE_W && pongBall.y > pongAI.y && pongBall.y < pongAI.y+pongAI.h) { pongBall.x = ax-pongBall.r; pongBall.vx = -Math.abs(pongBall.vx)*1.03; pongBall.vy += (pongBall.y-(pongAI.y+pongAI.h/2))*0.08; Sound.flip(); Haptic.light(); }
    if (pongBall.x < -20) { pongAIScore++; $('pongAI').textContent = pongAIScore; pongStreak = 0; Sound.gameover(); Haptic.heavy(); resetPongBall(); }
    if (pongBall.x > PONG_W+20) { pongPlayerScore++; $('pongPlayer').textContent = pongPlayerScore; Sound.score(); Haptic.medium(); resetPongBall(); }
    if (pongPlayerScore >= PONG_MAX || pongAIScore >= PONG_MAX) {
        pongOver = true;
        const win = pongPlayerScore >= PONG_MAX;
        $('pongHint').textContent = win ? 'Ты победил! 🎉' : 'ИИ победил. Попробуй ещё!';
        if (win) { Sound.score(); pongStreak++; updateRecord('pong', pongStreak); } else { pongStreak = 0; Sound.gameover(); }
        Haptic.heavy();
    }
}
function resetPongBall() { pongBall = {x:PONG_W/2,y:PONG_H/2,vx:(Math.random()<.5?-1:1)*3.2,vy:(Math.random()*2-1)*2.2,r:9}; }
function drawPong() {
    const ctx = pongCtx; ctx.clearRect(0,0,PONG_W,PONG_H);
    ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(0,0,PONG_W,PONG_H);
    ctx.strokeStyle='rgba(255,255,255,.15)'; ctx.setLineDash([8,10]); ctx.beginPath(); ctx.moveTo(PONG_W/2,0); ctx.lineTo(PONG_W/2,PONG_H); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#55d6c2'; ctx.shadowColor='#55d6c2'; ctx.shadowBlur=12; ctx.fillRect(20,pongPlayer.y,PONG_PADDLE_W,pongPlayer.h);
    ctx.fillStyle='#5da9ff'; ctx.shadowColor='#5da9ff'; ctx.fillRect(PONG_W-20-PONG_PADDLE_W,pongAI.y,PONG_PADDLE_W,pongAI.h); ctx.shadowBlur=0;
    ctx.fillStyle='#fff'; ctx.shadowColor='#fff'; ctx.shadowBlur=14; ctx.beginPath(); ctx.arc(pongBall.x,pongBall.y,pongBall.r,0,Math.PI*2); ctx.fill(); ctx.shadowBlur=0;
    if (pongPaused && !pongOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,PONG_W,PONG_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),PONG_W/2,PONG_H/2); }
    if (pongOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,PONG_W,PONG_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText(pongPlayerScore>=PONG_MAX?'YOU WIN!':'GAME OVER',PONG_W/2,PONG_H/2); }
}

/* ---------- ARKANOID ---------- */
let breakoutCanvas=null, breakoutCtx=null, breakoutAnimation=null, breakoutLastTime=0;
let breakoutPaddle={x:230,w:100,h:14}, breakoutBall={x:280,y:300,vx:3.5,vy:-3.5,r:8}, breakoutBricks=[], breakoutScore=0, breakoutLives=3, breakoutOver=false, breakoutStarted=false, breakoutKeys={}, breakoutWon=false;
const BREAKOUT_W=560, BREAKOUT_H=360;
function startBreakout() {
    cancelAnimationFrame(breakoutAnimation); window.removeEventListener('keydown',breakoutKeyDown); window.removeEventListener('keyup',breakoutKeyUp); breakoutPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🧱 Arkanoid</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats">
                <span>${t('score')}: <b class="score" id="breakoutScore">0</b></span>
                <span>Жизни: <b class="score" id="breakoutLives">3</b></span>
            </div>
            <canvas id="breakoutCanvas" width="560" height="360"></canvas>
            <p class="hint" id="breakoutHint">Стрелки или кнопки. Тапни по полю — запуск.</p>
            <div class="breakout-controls">
                <button class="control-btn" onpointerdown="setBreakoutKey('left',true)" onpointerup="setBreakoutKey('left',false)" onpointercancel="setBreakoutKey('left',false)" onpointerleave="setBreakoutKey('left',false)">←</button>
                <button class="control-btn" onpointerdown="setBreakoutKey('right',true)" onpointerup="setBreakoutKey('right',false)" onpointercancel="setBreakoutKey('right',false)" onpointerleave="setBreakoutKey('right',false)">→</button>
            </div>
            <button class="btn" onclick="startBreakout()">${t('restart')}</button>
            <button class="btn secondary" id="breakoutPauseBtn" onclick="toggleBreakoutPause()">${t('pause')}</button>
        </div>`;
    breakoutCanvas = $('breakoutCanvas'); breakoutCtx = breakoutCanvas.getContext('2d');
    breakoutPaddle = {x:BREAKOUT_W/2-50,w:100,h:14}; breakoutBall = {x:BREAKOUT_W/2,y:BREAKOUT_H-40,vx:3.5,vy:-3.5,r:8};
    breakoutScore=0; breakoutLives=3; breakoutOver=false; breakoutStarted=false; breakoutKeys={}; breakoutLastTime=0; breakoutWon=false;
    buildBreakoutBricks(); $('breakoutScore').textContent = 0; $('breakoutLives').textContent = 3;
    const tapHandler = (e) => { e.preventDefault(); if (!breakoutStarted && !breakoutOver && !breakoutPaused) { breakoutStarted = true; Haptic.light(); } };
    breakoutCanvas.addEventListener('pointerdown', tapHandler);
    addSwipe(breakoutCanvas, dir => { if (dir === 'left') breakoutKeys.left = true; else if (dir === 'right') breakoutKeys.right = true; });
    cleanupGame = () => { cancelAnimationFrame(breakoutAnimation); window.removeEventListener('keydown',breakoutKeyDown); window.removeEventListener('keyup',breakoutKeyUp); if (breakoutCanvas) breakoutCanvas.removeEventListener('pointerdown',tapHandler); breakoutKeys={}; };
    window.addEventListener('keydown',breakoutKeyDown); window.addEventListener('keyup',breakoutKeyUp);
    breakoutAnimation = requestAnimationFrame(breakoutLoop);
}
function toggleBreakoutPause() { if (breakoutOver) return; breakoutPaused=!breakoutPaused; if (breakoutPaused) cancelAnimationFrame(breakoutAnimation); else { breakoutLastTime=0; breakoutAnimation=requestAnimationFrame(breakoutLoop); } const b=$('breakoutPauseBtn'); if (b) b.textContent = breakoutPaused?t('resume'):t('pause'); drawBreakout(); Haptic.light(); }
function buildBreakoutBricks() {
    breakoutBricks = [];
    const cols=8, rows=5, bw=62, bh=20, gap=6, offsetTop=40, offsetLeft=(BREAKOUT_W - (cols*bw + (cols-1)*gap))/2;
    const colors = ['#ff647c','#ff9f5a','#f4d35e','#70d68a','#5da9ff'];
    for (let r=0;r<rows;r++) for (let c=0;c<cols;c++) breakoutBricks.push({x:offsetLeft + c*(bw+gap), y:offsetTop + r*(bh+gap), w:bw, h:bh, color:colors[r%colors.length], alive:true});
}
function setBreakoutKey(k,pressed){ breakoutKeys[k]=pressed; }
function breakoutKeyDown(e) {
    if (e.key==='p'||e.key==='P'||e.key==='Escape'){ e.preventDefault(); toggleBreakoutPause(); return; }
    const m = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'};
    if (m[e.key]) { e.preventDefault(); breakoutKeys[m[e.key]] = true; }
    if (e.code==='Space' || e.key===' ') { e.preventDefault(); if (!breakoutStarted && !breakoutOver && !breakoutPaused && activeGame==='breakout') breakoutStarted = true; }
}
function breakoutKeyUp(e){ const m = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (m[e.key]) breakoutKeys[m[e.key]] = false; }
function breakoutLoop(time) {
    if (activeGame !== 'breakout' || breakoutOver || breakoutPaused) return;
    if (!breakoutLastTime) breakoutLastTime = time;
    const delta = Math.min((time-breakoutLastTime)/16.67,2); breakoutLastTime = time;
    updateBreakout(delta); drawBreakout(); breakoutAnimation = requestAnimationFrame(breakoutLoop);
}
function updateBreakout(delta) {
    const speed = 7*delta;
    if (breakoutKeys.left) breakoutPaddle.x -= speed;
    if (breakoutKeys.right) breakoutPaddle.x += speed;
    breakoutPaddle.x = Math.max(0,Math.min(BREAKOUT_W-breakoutPaddle.w,breakoutPaddle.x));
    if (!breakoutStarted) { breakoutBall.x = breakoutPaddle.x + breakoutPaddle.w/2; breakoutBall.y = BREAKOUT_H-40; return; }
    breakoutBall.x += breakoutBall.vx*delta; breakoutBall.y += breakoutBall.vy*delta;
    if (breakoutBall.x-breakoutBall.r < 0) { breakoutBall.x = breakoutBall.r; breakoutBall.vx *= -1; Sound.bounce(); }
    if (breakoutBall.x+breakoutBall.r > BREAKOUT_W) { breakoutBall.x = BREAKOUT_W-breakoutBall.r; breakoutBall.vx *= -1; Sound.bounce(); }
    if (breakoutBall.y-breakoutBall.r < 0) { breakoutBall.y = breakoutBall.r; breakoutBall.vy *= -1; Sound.bounce(); }
    if (breakoutBall.y+breakoutBall.r > BREAKOUT_H-breakoutPaddle.h && breakoutBall.x > breakoutPaddle.x && breakoutBall.x < breakoutPaddle.x+breakoutPaddle.w) {
        breakoutBall.y = BREAKOUT_H-breakoutPaddle.h-breakoutBall.r;
        const rel = (breakoutBall.x-(breakoutPaddle.x+breakoutPaddle.w/2))/(breakoutPaddle.w/2);
        breakoutBall.vx = rel*5; breakoutBall.vy = -Math.abs(breakoutBall.vy); Sound.bounce(); Haptic.light();
    }
    if (breakoutBall.y-breakoutBall.r > BREAKOUT_H) {
        breakoutLives--; $('breakoutLives').textContent = breakoutLives; Sound.gameover(); Haptic.heavy();
        if (breakoutLives <= 0) { breakoutOver=true; updateRecord('breakout',breakoutScore); $('breakoutHint').textContent = t('gameOver')+': '+breakoutScore; }
        else { breakoutStarted=false; breakoutBall.x = breakoutPaddle.x+breakoutPaddle.w/2; breakoutBall.y = BREAKOUT_H-40; breakoutBall.vx = 3.5*(Math.random()<.5?-1:1); breakoutBall.vy = -3.5; }
    }
    for (const b of breakoutBricks) {
        if (!b.alive) continue;
        if (breakoutBall.x+breakoutBall.r > b.x && breakoutBall.x-breakoutBall.r < b.x+b.w && breakoutBall.y+breakoutBall.r > b.y && breakoutBall.y-breakoutBall.r < b.y+b.h) {
            b.alive = false; breakoutScore += 10; $('breakoutScore').textContent = breakoutScore; Sound.brick(); Haptic.light();
            const oL = breakoutBall.x+breakoutBall.r-b.x, oR = (b.x+b.w)-(breakoutBall.x-breakoutBall.r);
            const oT = breakoutBall.y+breakoutBall.r-b.y, oB = (b.y+b.h)-(breakoutBall.y-breakoutBall.r);
            const m = Math.min(oL,oR,oT,oB);
            if (m===oL||m===oR) breakoutBall.vx *= -1; else breakoutBall.vy *= -1;
            break;
        }
    }
    const aliveCount = breakoutBricks.filter(b=>b.alive).length;
    if (aliveCount === 0 && !breakoutOver && !breakoutWon) {
        breakoutWon = true; breakoutOver = true;
        updateRecord('breakout', breakoutScore);
        $('breakoutHint').textContent = 'Победа! '+t('score')+': '+breakoutScore;
        Sound.win(); Haptic.heavy();
    }
}
function drawBreakout() {
    const ctx = breakoutCtx; ctx.clearRect(0,0,BREAKOUT_W,BREAKOUT_H);
    ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H);
    for (const b of breakoutBricks) { if (!b.alive) continue; ctx.fillStyle=b.color; ctx.shadowColor=b.color; ctx.shadowBlur=8; ctx.beginPath(); ctx.roundRect(b.x,b.y,b.w,b.h,5); ctx.fill(); }
    ctx.shadowBlur = 0;
    ctx.fillStyle='#55d6c2'; ctx.shadowColor='#55d6c2'; ctx.shadowBlur=12; ctx.beginPath(); ctx.roundRect(breakoutPaddle.x,BREAKOUT_H-breakoutPaddle.h-5,breakoutPaddle.w,breakoutPaddle.h,7); ctx.fill();
    ctx.fillStyle='#fff'; ctx.shadowColor='#fff'; ctx.shadowBlur=14; ctx.beginPath(); ctx.arc(breakoutBall.x,breakoutBall.y,breakoutBall.r,0,Math.PI*2); ctx.fill(); ctx.shadowBlur=0;
    if (!breakoutStarted && !breakoutOver && !breakoutPaused) { ctx.fillStyle='rgba(0,0,0,.5)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 22px Arial'; ctx.fillText('Тапни по полю или нажми Пробел',BREAKOUT_W/2,BREAKOUT_H/2); }
    if (breakoutPaused && !breakoutOver) { ctx.fillStyle='rgba(0,0,0,.65)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),BREAKOUT_W/2,BREAKOUT_H/2); }
    if (breakoutOver) { ctx.fillStyle='rgba(0,0,0,.65)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText(breakoutWon?'YOU WIN!':'GAME OVER',BREAKOUT_W/2,BREAKOUT_H/2); }
}

/* ---------- 15-PUZZLE (ПЯТНАШКИ) ---------- */
let p15Board=[], p15Moves=0, p15Started=false, p15Timer=null, p15Seconds=0, p15Over=false;
function startPuzzle15() {
    clearInterval(p15Timer); p15Moves=0; p15Seconds=0; p15Started=false; p15Over=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🔢 Пятнашки</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats">
                <span>Ходы: <b class="score" id="p15Moves">0</b></span>
                <span>Время: <b class="score" id="p15Time">00:00</b></span>
            </div>
            <div id="p15Board" style="width:min(100%,340px);aspect-ratio:1;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:20px auto;background:rgba(0,0,0,.2);padding:8px;border-radius:16px;border:1px solid var(--line)"></div>
            <p class="hint" id="p15Hint">Нажми на плитку рядом с пустой клеткой, чтобы поменять их местами.</p>
            <button class="btn" onclick="startPuzzle15()">${t('newGame')}</button>
        </div>`;
    p15Board = [...Array(15).keys()].map(i=>i+1); p15Board.push(0);
    for (let i=0;i<100;i++) {
        const emptyIdx = p15Board.indexOf(0);
        const valid = p15GetValidMoves(emptyIdx);
        const move = valid[Math.floor(Math.random()*valid.length)];
        [p15Board[emptyIdx], p15Board[move]] = [p15Board[move], p15Board[emptyIdx]];
    }
    if (isP15Solved()) startPuzzle15();
    renderP15();
    cleanupGame = () => clearInterval(p15Timer);
}
function p15GetValidMoves(emptyIdx) {
    const moves = [];
    const r = Math.floor(emptyIdx/4), c = emptyIdx%4;
    if (r > 0) moves.push(emptyIdx - 4);
    if (r < 3) moves.push(emptyIdx + 4);
    if (c > 0) moves.push(emptyIdx - 1);
    if (c < 3) moves.push(emptyIdx + 1);
    return moves;
}
function renderP15() {
    const board = $('p15Board'); if (!board) return;
    board.innerHTML = '';
    p15Board.forEach((num, i) => {
        const tile = document.createElement('button');
        tile.className = 'p15-tile';
        tile.style.cssText = 'aspect-ratio:1;border-radius:10px;font-size:clamp(18px,5vw,28px);font-weight:900;cursor:pointer;border:none;transition:all .15s;display:grid;place-items:center;';
        if (num === 0) {
            tile.style.background = 'rgba(0,0,0,.3)'; tile.style.boxShadow = 'inset 0 0 10px rgba(0,0,0,.5)';
            tile.style.cursor = 'default';
        } else {
            tile.style.background = 'linear-gradient(135deg,var(--accent),var(--accent2))';
            tile.style.color = '#071321';
            tile.style.boxShadow = '0 2px 6px rgba(0,0,0,.3)';
        }
        tile.textContent = num || '';
        if (num !== 0) tile.onclick = () => p15Move(i);
        board.appendChild(tile);
    });
    if ($('p15Moves')) $('p15Moves').textContent = p15Moves;
}
function p15Move(idx) {
    if (p15Over) return;
    const emptyIdx = p15Board.indexOf(0);
    if (!p15GetValidMoves(emptyIdx).includes(idx)) return;
    [p15Board[emptyIdx], p15Board[idx]] = [p15Board[idx], p15Board[emptyIdx]];
    p15Moves++;
    Sound.move(); Haptic.light();
    if (!p15Started) {
        p15Started = true;
        p15Timer = setInterval(() => {
            p15Seconds++;
            if ($('p15Time')) $('p15Time').textContent = String(Math.floor(p15Seconds/60)).padStart(2,'0')+':'+String(p15Seconds%60).padStart(2,'0');
        }, 1000);
    }
    renderP15();
    if (isP15Solved()) {
        p15Over = true; clearInterval(p15Timer);
        Sound.win(); Haptic.heavy(); spawnConfetti();
        $('p15Hint').textContent = `🎉 Победа! ${p15Moves} ходов за ${p15Seconds} сек.`;
        const currentRecord = profile.records.puzzle15;
        if (!currentRecord || p15Moves < currentRecord) {
            profile.records.puzzle15 = p15Moves;
            saveProfile();
            showToast('Новый рекорд!', `Пятнашки — ${p15Moves} ходов`);
        }
    }
}
function isP15Solved() {
    for (let i=0;i<15;i++) if (p15Board[i] !== i+1) return false;
    return true;
}
            </script>
            <script>
let snakePaused=false, dodgePaused=false, flappyPaused=false, doodlePaused=false, pongPaused=false, breakoutPaused=false, memoryPaused=false, grid2048Paused=false, tttPaused=false;

/* ---------- NEON SNAKE ---------- */
let snakeInterval=null, snake=[], snakeDir={x:1,y:0}, snakeNextDir={x:1,y:0}, snakeFood={x:10,y:10}, snakeScore=0, snakeOver=false, snakeCanvas=null, snakeCtx=null;
const SNAKE_SIZE=20;
function startSnake() {
    clearInterval(snakeInterval); window.removeEventListener('keydown',snakeKeyHandler); snakePaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🐍 Neon Snake</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="snake-score">${t('score')}: <span class="score" id="snakeScore">0</span></div>
            <canvas id="snakeCanvas" width="400" height="400"></canvas>
            <p class="hint" id="snakeHint">Стрелки или WASD. Свайп по полю. Через стены можно проходить!</p>
            <div class="controls"><button class="control-btn" onclick="changeSnakeDir(0,-1)">↑</button></div>
            <div class="controls"><button class="control-btn" onclick="changeSnakeDir(-1,0)">←</button><button class="control-btn" onclick="changeSnakeDir(0,1)">↓</button><button class="control-btn" onclick="changeSnakeDir(1,0)">→</button></div>
            <button class="btn" onclick="startSnake()">${t('restart')}</button>
            <button class="btn secondary" id="snakePauseBtn" onclick="toggleSnakePause()">${t('pause')}</button>
        </div>`;
    snakeCanvas = $('snakeCanvas'); snakeCtx = snakeCanvas.getContext('2d');
    snake = [{x:8,y:10},{x:7,y:10},{x:6,y:10}];
    snakeDir = {x:1,y:0}; snakeNextDir = {x:1,y:0}; snakeScore = 0; snakeOver = false;
    placeSnakeFood(); $('snakeScore').textContent = 0; drawSnake();
    addSwipe(snakeCanvas, dir => {
        const map = { up: [0,-1], down: [0,1], left: [-1,0], right: [1,0] };
        changeSnakeDir(...map[dir]);
    });
    snakeInterval = setInterval(stepSnake,115);
    cleanupGame = () => { clearInterval(snakeInterval); window.removeEventListener('keydown',snakeKeyHandler); };
    window.addEventListener('keydown',snakeKeyHandler);
}
function toggleSnakePause() {
    if (snakeOver) return;
    snakePaused=!snakePaused;
    clearInterval(snakeInterval);
    if (!snakePaused) snakeInterval=setInterval(stepSnake,115);
    const b=$('snakePauseBtn'); if (b) b.textContent = snakePaused?t('resume'):t('pause');
    Haptic.light();
}
function snakeKeyHandler(event) {
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggleSnakePause(); return; }
    const keys = {ArrowUp:[0,-1],w:[0,-1],W:[0,-1],ArrowDown:[0,1],s:[0,1],S:[0,1],ArrowLeft:[-1,0],a:[-1,0],A:[-1,0],ArrowRight:[1,0],d:[1,0],D:[1,0]};
    if (keys[event.key]) { event.preventDefault(); changeSnakeDir(...keys[event.key]); }
}
function changeSnakeDir(x,y){ if (x === -snakeDir.x && y === -snakeDir.y) return; snakeNextDir = {x,y}; }
function placeSnakeFood(){ do { snakeFood = {x:Math.floor(Math.random()*SNAKE_SIZE),y:Math.floor(Math.random()*SNAKE_SIZE)}; } while (snake.some(p => p.x===snakeFood.x && p.y===snakeFood.y)); }
function stepSnake() {
    if (snakeOver || snakePaused) return;
    snakeDir = {...snakeNextDir};
    const head = {x:(snake[0].x+snakeDir.x+SNAKE_SIZE)%SNAKE_SIZE,y:(snake[0].y+snakeDir.y+SNAKE_SIZE)%SNAKE_SIZE};
    const eating = head.x === snakeFood.x && head.y === snakeFood.y;
    const bodyToCheck = eating ? snake : snake.slice(0,-1);
    if (bodyToCheck.some(p => p.x===head.x && p.y===head.y)) {
        snakeOver = true; clearInterval(snakeInterval);
        $('snakeHint').textContent = t('gameOver')+'! '+t('score')+': '+snakeScore;
        updateRecord('snake',snakeScore); Sound.gameover(); Haptic.heavy(); drawSnake(); return;
    }
    snake.unshift(head);
    if (eating) { snakeScore++; $('snakeScore').textContent = snakeScore; Sound.eat(); Haptic.light(); placeSnakeFood(); } else snake.pop();
    drawSnake();
}
function drawSnake() {
    if (!snakeCtx) return;
    const ctx = snakeCtx;
    ctx.clearRect(0,0,400,400);
    ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(0,0,400,400);
    ctx.strokeStyle = 'rgba(255,255,255,.035)'; ctx.lineWidth = 1;
    for (let i=0;i<=20;i++){ ctx.beginPath(); ctx.moveTo(i*20,0); ctx.lineTo(i*20,400); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0,i*20); ctx.lineTo(400,i*20); ctx.stroke(); }
    ctx.fillStyle = '#ff647c'; ctx.shadowColor = '#ff647c'; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(snakeFood.x*20+10,snakeFood.y*20+10,7,0,Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
    snake.forEach((part,index) => { ctx.fillStyle = index===0?'#b5fff1':'#42d6b7'; ctx.shadowColor='#42d6b7'; ctx.shadowBlur=index===0?13:7; ctx.beginPath(); ctx.roundRect(part.x*20+2,part.y*20+2,16,16,5); ctx.fill(); });
    ctx.shadowBlur = 0;
    if (snakePaused && !snakeOver) { ctx.fillStyle='rgba(0,0,0,.55)'; ctx.fillRect(0,0,400,400); ctx.fillStyle='white'; ctx.font='bold 27px Arial'; ctx.textAlign='center'; ctx.fillText(t('pause').toUpperCase(),200,200); }
    if (snakeOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,400,400); ctx.fillStyle='white'; ctx.font='bold 27px Arial'; ctx.textAlign='center'; ctx.fillText('GAME OVER',200,190); }
}

/* ---------- 2048 ---------- */
let grid2048=[], score2048=0, gameOver2048=false;
function start2048() {
    window.removeEventListener('keydown',key2048); grid2048Paused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🔢 2048</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <p>${t('score')}: <b class="score" id="score2048">0</b></p>
            <div class="board2048" id="board2048"></div>
            <div class="controls"><button class="control-btn" onclick="move2048('up')">↑</button></div>
            <div class="controls"><button class="control-btn" onclick="move2048('left')">←</button><button class="control-btn" onclick="move2048('down')">↓</button><button class="control-btn" onclick="move2048('right')">→</button></div>
            <p class="hint" id="hint2048">Стрелки или свайпы.</p>
            <button class="btn" onclick="start2048()">${t('newGame')}</button>
            <button class="btn secondary" id="2048PauseBtn" onclick="toggle2048Pause()">${t('pause')}</button>
        </div>`;
    grid2048 = Array.from({length:4},()=>[0,0,0,0]); score2048 = 0; gameOver2048 = false;
    addTile2048(); addTile2048(); render2048();
    addSwipe($('board2048'), dir => move2048(dir));
    cleanupGame = () => window.removeEventListener('keydown',key2048);
    window.addEventListener('keydown',key2048);
}
function toggle2048Pause() { grid2048Paused=!grid2048Paused; const b=$('2048PauseBtn'); if (b) b.textContent = grid2048Paused?t('resume'):t('pause'); Haptic.light(); }
function addTile2048() { const e=[]; for(let r=0;r<4;r++)for(let c=0;c<4;c++) if(grid2048[r][c]===0) e.push([r,c]); if(!e.length)return; const [r,c]=e[Math.floor(Math.random()*e.length)]; grid2048[r][c]=Math.random()<.9?2:4; }
function render2048() { const b=$('board2048'); if(!b)return; b.innerHTML=''; grid2048.flat().forEach(v=>{ const tile=document.createElement('div'); tile.className='tile2048'; tile.textContent=v||''; if(v)tile.dataset.v=v; b.appendChild(tile); }); const sc=$('score2048'); if (sc) sc.textContent = score2048; }
function key2048(event) {
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggle2048Pause(); return; }
    const map = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
    if (map[event.key]) { event.preventDefault(); move2048(map[event.key]); }
}
function move2048(dir) {
    if (gameOver2048 || grid2048Paused) return;
    const old = JSON.stringify(grid2048); let merged=false;
    for (let i=0;i<4;i++) {
        let line=[]; for(let j=0;j<4;j++) line.push(dir==='left'||dir==='right'?grid2048[i][j]:grid2048[j][i]);
        if (dir==='right'||dir==='down') line.reverse();
        line = line.filter(v => v!==0);
        for (let j=0;j<line.length-1;j++) if (line[j]===line[j+1]) { line[j]*=2; score2048+=line[j]; line.splice(j+1,1); merged=true; }
        while (line.length<4) line.push(0);
        if (dir==='right'||dir==='down') line.reverse();
        for (let j=0;j<4;j++) { if (dir==='left'||dir==='right') grid2048[i][j]=line[j]; else grid2048[j][i]=line[j]; }
    }
    if (old !== JSON.stringify(grid2048)) {
        addTile2048(); render2048(); if (merged) { Sound.score(); Haptic.light(); } else Haptic.light();
        if (grid2048.flat().includes(2048)) { $('hint2048').textContent = 'Победа! 2048!'; updateRecord('2048',score2048); }
        else if (is2048GameOver()) { gameOver2048 = true; $('hint2048').textContent = t('gameOver')+': '+score2048; updateRecord('2048',score2048); Sound.gameover(); Haptic.heavy(); }
    }
}
function is2048GameOver() { for(let r=0;r<4;r++)for(let c=0;c<4;c++){ if(grid2048[r][c]===0)return false; if(r<3&&grid2048[r][c]===grid2048[r+1][c])return false; if(c<3&&grid2048[r][c]===grid2048[r][c+1])return false; } return true; }

/* ---------- MEMORY ---------- */
const memoryEmojis = ['🚀','🐱','🎮','🌙','🍕','⚽','🎧','⭐','🦊','🍀','🎸','🌈','🐼','🍉','🏀','🛸','🦄','🍩','🎲','🌻','🐸','🧩','🍓','🚲','🐙','🎯','🪁','🦋','🥝','🎹','🌍','🧸'];
let memoryDeck=[], memoryOpen=[], memoryMoves=0, memoryMatched=0, memorySeconds=0, memoryTimer=null, memoryFlipTimeout=null, memoryLock=false, memoryStarted=false, memoryPairsTotal=8, memoryLevel=4;
function startMemory(level=4) {
    stopMemory(); memoryLevel=[4,6,8].includes(level)?level:4; memoryPairsTotal=memoryLevel*memoryLevel/2; memoryPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🧠 Memory Match</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="memory-levels">
                <button class="btn ${memoryLevel===4?'':'secondary'}" onclick="startMemory(4)">4×4</button>
                <button class="btn ${memoryLevel===6?'':'secondary'}" onclick="startMemory(6)">6×6</button>
                <button class="btn ${memoryLevel===8?'':'secondary'}" onclick="startMemory(8)">8×8</button>
            </div>
            <div class="memory-info">
                <span>Ходы: <b class="score" id="memoryMoves">0</b></span>
                <span>Пары: <b class="score" id="memoryPairs">0/${memoryPairsTotal}</b></span>
                <span>Время: <b class="score" id="memoryTime">00:00</b></span>
            </div>
            <div class="memory-board level-${memoryLevel}" id="memoryBoard"></div>
            <p class="hint" id="memoryHint">Найди все ${memoryPairsTotal} пар</p>
            <button class="btn" onclick="startMemory(${memoryLevel})">${t('newGame')}</button>
            <button class="btn secondary" id="memoryPauseBtn" onclick="toggleMemoryPause()">${t('pause')}</button>
        </div>`;
    memoryDeck = memoryEmojis.slice(0,memoryPairsTotal); memoryDeck = [...memoryDeck,...memoryDeck].sort(()=>Math.random()-.5);
    memoryOpen=[]; memoryMoves=0; memoryMatched=0; memorySeconds=0; memoryLock=false; memoryStarted=false;
    renderMemory(); cleanupGame = stopMemory;
}
function toggleMemoryPause() { memoryPaused=!memoryPaused; if (memoryPaused) clearInterval(memoryTimer); else if (memoryStarted) { memoryTimer = setInterval(() => { memorySeconds++; const tt=$('memoryTime'); if (tt) tt.textContent = String(Math.floor(memorySeconds/60)).padStart(2,'0')+':'+String(memorySeconds%60).padStart(2,'0'); },1000); } const b=$('memoryPauseBtn'); if (b) b.textContent = memoryPaused?t('resume'):t('pause'); Haptic.light(); }
function renderMemory() { const board=$('memoryBoard'); if(!board)return; board.innerHTML=''; memoryDeck.forEach((emoji,index)=>{ const c=document.createElement('button'); c.className='memory-card'; c.type='button'; c.textContent='?'; c.addEventListener('click',()=>flipMemoryCard(index,c)); board.appendChild(c); }); }
function flipMemoryCard(index,card) {
    if (memoryPaused || memoryLock || card.classList.contains('flipped') || card.classList.contains('matched')) return;
    Haptic.light();
    if (!memoryStarted) { memoryStarted = true; memoryTimer = setInterval(() => { memorySeconds++; const tt=$('memoryTime'); if (tt) tt.textContent = String(Math.floor(memorySeconds/60)).padStart(2,'0')+':'+String(memorySeconds%60).padStart(2,'0'); },1000); }
    card.classList.add('flipped'); card.textContent = memoryDeck[index]; Sound.flip();
    memoryOpen.push({index,card});
    if (memoryOpen.length < 2) return;
    memoryMoves++; $('memoryMoves').textContent = memoryMoves;
    const first = memoryOpen[0], second = memoryOpen[1];
    if (memoryDeck[first.index] === memoryDeck[second.index]) {
        first.card.classList.add('matched'); second.card.classList.add('matched'); first.card.disabled=true; second.card.disabled=true;
        memoryMatched++; $('memoryPairs').textContent = memoryMatched+'/'+memoryPairsTotal; Sound.match(); Haptic.medium(); memoryOpen=[];
        if (memoryMatched === memoryPairsTotal) { clearInterval(memoryTimer); $('memoryHint').textContent = 'Win! '+memoryMoves+' '+t('moves'); updateMemoryRecord(memoryMoves); Sound.score(); }
    } else {
        memoryLock = true;
        memoryFlipTimeout = setTimeout(() => { first.card.classList.remove('flipped'); second.card.classList.remove('flipped'); first.card.textContent='?'; second.card.textContent='?'; memoryOpen=[]; memoryLock=false; memoryFlipTimeout=null; },750);
    }
}
function stopMemory(){ clearInterval(memoryTimer); memoryTimer=null; clearTimeout(memoryFlipTimeout); memoryFlipTimeout=null; memoryOpen=[]; memoryLock=false; }

/* ---------- ORBIT DODGE ---------- */
let dodgeCanvas=null, dodgeCtx=null, dodgeAnimation=null, dodgeLastTime=0, dodgePlayer={x:250,y:350}, dodgeObstacles=[], dodgeScore=0, dodgeOver=false, dodgeKeys={}, dodgeSpawn=0;
function startDodge() {
    cancelAnimationFrame(dodgeAnimation); window.removeEventListener('keydown',dodgeKeyDown); window.removeEventListener('keyup',dodgeKeyUp); dodgePaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🪐 Orbit Dodge</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <p>${t('score')}: <b class="score" id="dodgeScore">0</b></p>
            <canvas id="dodgeCanvas" width="600" height="400"></canvas>
            <p class="hint" id="dodgeHint">Уклоняйся от препятствий!</p>
            <div class="dodge-controls">
                <button class="control-btn" onpointerdown="setDodgeDirection('left',true)" onpointerup="setDodgeDirection('left',false)" onpointercancel="setDodgeDirection('left',false)" onpointerleave="setDodgeDirection('left',false)">←</button>
                <button class="control-btn" onpointerdown="setDodgeDirection('right',true)" onpointerup="setDodgeDirection('right',false)" onpointercancel="setDodgeDirection('right',false)" onpointerleave="setDodgeDirection('right',false)">→</button>
            </div>
            <button class="btn" onclick="startDodge()">${t('restart')}</button>
            <button class="btn secondary" id="dodgePauseBtn" onclick="toggleDodgePause()">${t('pause')}</button>
        </div>`;
    dodgeCanvas = $('dodgeCanvas'); dodgeCtx = dodgeCanvas.getContext('2d');
    dodgePlayer = {x:300,y:350}; dodgeObstacles=[]; dodgeScore=0; dodgeOver=false; dodgeSpawn=0; dodgeLastTime=0; dodgeKeys={};
    $('dodgeScore').textContent = 0;
    cleanupGame = () => { cancelAnimationFrame(dodgeAnimation); window.removeEventListener('keydown',dodgeKeyDown); window.removeEventListener('keyup',dodgeKeyUp); dodgeKeys={}; };
    window.addEventListener('keydown',dodgeKeyDown); window.addEventListener('keyup',dodgeKeyUp);
    dodgeAnimation = requestAnimationFrame(dodgeLoop);
}
function toggleDodgePause() { if (dodgeOver) return; dodgePaused=!dodgePaused; if (dodgePaused) cancelAnimationFrame(dodgeAnimation); else { dodgeLastTime=0; dodgeAnimation=requestAnimationFrame(dodgeLoop); } const b=$('dodgePauseBtn'); if (b) b.textContent = dodgePaused?t('resume'):t('pause'); drawDodge(); Haptic.light(); }
function setDodgeDirection(direction,pressed){ dodgeKeys[direction] = pressed; }
function dodgeKeyDown(event){
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggleDodgePause(); return; }
    const map = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'};
    if (map[event.key]) { event.preventDefault(); dodgeKeys[map[event.key]] = true; }
}
function dodgeKeyUp(event){ const map = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (map[event.key]) dodgeKeys[map[event.key]] = false; }
function dodgeLoop(time) {
    if (activeGame !== 'dodge' || dodgeOver || dodgePaused) return;
    if (!dodgeLastTime) dodgeLastTime = time;
    const delta = Math.min((time-dodgeLastTime)/16.67,2); dodgeLastTime = time;
    updateDodge(delta); drawDodge(); dodgeAnimation = requestAnimationFrame(dodgeLoop);
}
function updateDodge(delta) {
    const speed = 5*delta;
    if (dodgeKeys.left) dodgePlayer.x -= speed;
    if (dodgeKeys.right) dodgePlayer.x += speed;
    dodgePlayer.x = Math.max(13,Math.min(587,dodgePlayer.x));
    dodgeSpawn += delta;
    if (dodgeSpawn > 30) { dodgeSpawn = 0; dodgeObstacles.push({x:Math.random()*580+10,y:-20,r:Math.random()*10+8,speed:2.5+Math.random()*2+dodgeScore*.015}); }
    dodgeObstacles.forEach(o => o.y += o.speed*delta);
    dodgeObstacles = dodgeObstacles.filter(o => o.y < 430);
    dodgeScore += delta*.08; $('dodgeScore').textContent = Math.floor(dodgeScore);
    for (const o of dodgeObstacles) {
        const dx = dodgePlayer.x-o.x, dy = dodgePlayer.y-o.y;
        if (Math.sqrt(dx*dx+dy*dy) < o.r+10) { dodgeOver=true; $('dodgeHint').textContent = t('gameOver')+': '+Math.floor(dodgeScore); updateRecord('dodge',Math.floor(dodgeScore)); Sound.gameover(); Haptic.heavy(); break; }
    }
}
function drawDodge() {
    const ctx = dodgeCtx; ctx.clearRect(0,0,600,400);
    ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(0,0,600,400);
    for (let i=0;i<45;i++){ ctx.fillStyle='rgba(255,255,255,.35)'; ctx.fillRect((i*97)%600,(i*53)%400,2,2); }
    dodgeObstacles.forEach(o => { ctx.beginPath(); ctx.fillStyle='#ff647c'; ctx.shadowColor='#ff647c'; ctx.shadowBlur=12; ctx.arc(o.x,o.y,o.r,0,Math.PI*2); ctx.fill(); });
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.fillStyle='#63e5d0'; ctx.shadowColor='#63e5d0'; ctx.shadowBlur=16;
    ctx.moveTo(dodgePlayer.x,dodgePlayer.y-13); ctx.lineTo(dodgePlayer.x-11,dodgePlayer.y+11); ctx.lineTo(dodgePlayer.x+11,dodgePlayer.y+11); ctx.closePath(); ctx.fill(); ctx.shadowBlur=0;
    if (dodgePaused && !dodgeOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,600,400); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),300,190); }
    if (dodgeOver) { ctx.fillStyle='rgba(0,0,0,.65)'; ctx.fillRect(0,0,600,400); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText('GAME OVER',300,190); ctx.font='17px Arial'; ctx.fillText(t('score')+': '+Math.floor(dodgeScore),300,225); }
}

/* ---------- FLAPPY ---------- */
let flappyCanvas=null, flappyCtx=null, flappyAnimation=null, flappyLastTime=0, flappyBird={x:95,y:170,velocity:0}, flappyPipes=[], flappyScore=0, flappyStarted=false, flappyOver=false, flappySpawn=0;
const FLAPPY_GRAVITY=.26, FLAPPY_FLAP=-5.2;
function startFlappy() {
    cancelAnimationFrame(flappyAnimation); window.removeEventListener('keydown',flappyKeyHandler); flappyPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🐤 Flappy Bird</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats"><span>${t('score')}: <b class="score" id="flappyScore">0</b></span><span>${t('record')}: <b class="score" id="flappyBest">${profile.records.flappy||0}</b></span></div>
            <canvas id="flappyCanvas" width="480" height="300"></canvas>
            <p class="hint" id="flappyHint">Нажми на экран, кнопку или пробел.</p>
            <div class="controls"><button class="btn" onclick="flappyAction()">Взмах!</button></div>
            <button class="btn secondary" onclick="startFlappy()">${t('restart')}</button>
            <button class="btn secondary" id="flappyPauseBtn" onclick="toggleFlappyPause()">${t('pause')}</button>
        </div>`;
    flappyCanvas = $('flappyCanvas'); flappyCtx = flappyCanvas.getContext('2d');
    flappyBird = {x:95,y:150,velocity:0}; flappyPipes=[]; flappyScore=0; flappyStarted=false; flappyOver=false; flappySpawn=0; flappyLastTime=0;
    flappyCanvas.addEventListener('pointerdown',flappyPointerHandler);
    cleanupGame = () => { cancelAnimationFrame(flappyAnimation); window.removeEventListener('keydown',flappyKeyHandler); if (flappyCanvas) flappyCanvas.removeEventListener('pointerdown',flappyPointerHandler); };
    window.addEventListener('keydown',flappyKeyHandler); drawFlappy();
}
function toggleFlappyPause() { if (flappyOver) return; if (!flappyStarted) return; flappyPaused=!flappyPaused; if (flappyPaused) cancelAnimationFrame(flappyAnimation); else { flappyLastTime=0; flappyAnimation=requestAnimationFrame(flappyLoop); } const b=$('flappyPauseBtn'); if (b) b.textContent = flappyPaused?t('resume'):t('pause'); drawFlappy(); Haptic.light(); }
function flappyPointerHandler(event){ event.preventDefault(); flappyAction(); }
function flappyKeyHandler(event){
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggleFlappyPause(); return; }
    if (event.code==='Space'||event.key==='ArrowUp') { event.preventDefault(); if (activeGame==='flappy') flappyAction(); }
}
function flappyAction() {
    if (activeGame !== 'flappy' || flappyOver) return;
    if (flappyPaused) flappyPaused = false;
    if (!flappyStarted) { flappyStarted=true; flappyLastTime=0; flappyAnimation = requestAnimationFrame(flappyLoop); }
    flappyBird.velocity = FLAPPY_FLAP; Sound.flap(); Haptic.light();
}
function flappyLoop(time) {
    if (activeGame !== 'flappy' || flappyOver || flappyPaused) return;
    if (!flappyLastTime) flappyLastTime = time;
    const delta = Math.min((time-flappyLastTime)/16.67,1.6); flappyLastTime = time;
    updateFlappy(delta); drawFlappy(); if (!flappyOver) flappyAnimation = requestAnimationFrame(flappyLoop);
}
function updateFlappy(delta) {
    flappyBird.velocity += FLAPPY_GRAVITY*delta; flappyBird.y += flappyBird.velocity*delta;
    flappySpawn += delta;
    if (flappySpawn > 110) { flappySpawn=0; const gap=140; const top=35+Math.random()*105; flappyPipes.push({x:500,top,gap,passed:false}); }
    flappyPipes.forEach(p => p.x -= 2.2*delta); flappyPipes = flappyPipes.filter(p => p.x > -65);
    for (const p of flappyPipes) {
        if (!p.passed && p.x+55 < flappyBird.x) { p.passed=true; flappyScore++; $('flappyScore').textContent = flappyScore; Sound.score(); Haptic.medium(); }
        const wX = flappyBird.x+13 > p.x && flappyBird.x-13 < p.x+55;
        const oG = flappyBird.y-11 < p.top || flappyBird.y+11 > p.top+p.gap;
        if (wX && oG) endFlappy();
    }
    if (flappyBird.y < 0 || flappyBird.y > 300) endFlappy();
}
function endFlappy() { if (flappyOver) return; flappyOver=true; $('flappyHint').textContent = t('gameOver')+': '+flappyScore; updateRecord('flappy',flappyScore); $('flappyBest').textContent = profile.records.flappy||0; Sound.gameover(); Haptic.heavy(); cancelAnimationFrame(flappyAnimation); }
function drawFlappy() {
    const ctx = flappyCtx; ctx.clearRect(0,0,480,300);
    const sky = ctx.createLinearGradient(0,0,0,300); sky.addColorStop(0,'#83d8f5'); sky.addColorStop(1,'#d7f4ff');
    ctx.fillStyle = sky; ctx.fillRect(0,0,480,300);
    ctx.fillStyle='rgba(255,255,255,.75)';
    [[65,55],[220,90],[390,45]].forEach(([x,y]) => { ctx.beginPath(); ctx.arc(x,y,17,0,Math.PI*2); ctx.arc(x+18,y+4,13,0,Math.PI*2); ctx.arc(x-16,y+7,12,0,Math.PI*2); ctx.fill(); });
    flappyPipes.forEach(p => { ctx.fillStyle='#36a85b'; ctx.fillRect(p.x,0,55,p.top-8); ctx.fillRect(p.x-5,p.top-8,65,8); ctx.fillRect(p.x,p.top+p.gap+8,55,300-(p.top+p.gap+8)); ctx.fillRect(p.x-5,p.top+p.gap,65,8); });
    ctx.fillStyle='#e6b83f'; ctx.strokeStyle='#9b6b22'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.ellipse(flappyBird.x,flappyBird.y,14,11,0,0,Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle='white'; ctx.beginPath(); ctx.arc(flappyBird.x+5,flappyBird.y-4,4,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(flappyBird.x+6,flappyBird.y-4,1.8,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ef8b32'; ctx.beginPath(); ctx.moveTo(flappyBird.x+12,flappyBird.y); ctx.lineTo(flappyBird.x+22,flappyBird.y+3); ctx.lineTo(flappyBird.x+12,flappyBird.y+6); ctx.fill();
    ctx.fillStyle='#c9a45b'; ctx.fillRect(0,286,480,14);
    if (!flappyStarted) { ctx.fillStyle='rgba(0,0,0,.45)'; ctx.fillRect(0,0,480,300); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 23px Arial'; ctx.fillText('Нажми, чтобы начать',240,150); }
    if (flappyPaused && !flappyOver) { ctx.fillStyle='rgba(0,0,0,.55)'; ctx.fillRect(0,0,480,300); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),240,155); }
    if (flappyOver) { ctx.fillStyle='rgba(0,0,0,.45)'; ctx.fillRect(0,0,480,300); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText('GAME OVER',240,145); ctx.font='18px Arial'; ctx.fillText(t('score')+': '+flappyScore,240,178); }
}

/* ---------- TETRIS ---------- */
const TETRIS_COLS=10, TETRIS_ROWS=15, TETRIS_BLOCK=24;
const TETRIS_SHAPES = [
    {matrix:[[1,1,1,1]],color:'#55d6c2'},{matrix:[[1,1],[1,1]],color:'#f4d35e'},{matrix:[[0,1,0],[1,1,1]],color:'#b58cff'},
    {matrix:[[1,0,0],[1,1,1]],color:'#5da9ff'},{matrix:[[0,0,1],[1,1,1]],color:'#ff9f5a'},{matrix:[[0,1,1],[1,1,0]],color:'#70d68a'},{matrix:[[1,1,0],[0,1,1]],color:'#ff718b'}
];
let tetrisCanvas=null, tetrisCtx=null, tetrisBoard=[], tetrisPiece=null, tetrisNext=null, tetrisScore=0, tetrisLines=0, tetrisLevel=1, tetrisOver=false, tetrisPaused=false, tetrisAnimation=null, tetrisLastTime=0, tetrisDropCounter=0;
function randomTetrisPiece() { const s = TETRIS_SHAPES[Math.floor(Math.random()*TETRIS_SHAPES.length)]; return {matrix:s.matrix.map(r=>[...r]),color:s.color,x:Math.floor(TETRIS_COLS/2)-Math.ceil(s.matrix[0].length/2),y:0}; }
function startTetris() {
    cancelAnimationFrame(tetrisAnimation); window.removeEventListener('keydown',tetrisKeyHandler); tetrisPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🧱 Tetris</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="tetris-layout">
                <canvas id="tetrisCanvas" width="240" height="360"></canvas>
                <div class="tetris-next-wrap">
                    <p class="hint" style="margin:0 0 6px;">Следующая:</p>
                    <canvas class="tetris-next" id="tetrisNext" width="100" height="100"></canvas>
                    <button class="btn secondary tetris-pause" onclick="toggleTetrisPause()" id="tetrisPause">${t('pause')}</button>
                </div>
            </div>
            <div class="controls tetris-controls">
                <button class="control-btn" onclick="moveTetris(-1)">←</button>
                <button class="control-btn" onclick="rotateTetris()">↻</button>
                <button class="control-btn" onclick="softDropTetris()">↓</button>
                <button class="control-btn" onclick="moveTetris(1)">→</button>
            </div>
            <div class="tetris-stats">
                <span>${t('score')}: <b id="tetrisScore">0</b></span>
                <span>Линии: <b id="tetrisLines">0</b></span>
                <span>Уровень: <b id="tetrisLevel">1</b></span>
            </div>
            <p class="hint" id="tetrisHint" style="margin:6px 0 4px;">← → · ↑ · ↓ · Space · Свайпы</p>
            <button class="btn tetris-newgame" onclick="startTetris()">${t('newGame')}</button>
        </div>`;
    tetrisCanvas = $('tetrisCanvas'); tetrisCtx = tetrisCanvas.getContext('2d');
    tetrisBoard = Array.from({length:TETRIS_ROWS},()=>Array(TETRIS_COLS).fill(0));
    tetrisScore=0; tetrisLines=0; tetrisLevel=1; tetrisOver=false; tetrisPaused=false; tetrisLastTime=0; tetrisDropCounter=0;
    tetrisPiece = randomTetrisPiece(); tetrisNext = randomTetrisPiece(); updateTetrisStats();
    addSwipe(tetrisCanvas, dir => {
        if (dir === 'left') moveTetris(-1);
        else if (dir === 'right') moveTetris(1);
        else if (dir === 'down') hardDropTetris();
        else if (dir === 'up') rotateTetris();
    });
    cleanupGame = () => { cancelAnimationFrame(tetrisAnimation); window.removeEventListener('keydown',tetrisKeyHandler); };
    window.addEventListener('keydown',tetrisKeyHandler); tetrisAnimation = requestAnimationFrame(tetrisLoop);
}
function tetrisCollides(piece,offsetX=0,offsetY=0,matrix=piece.matrix) {
    for (let y=0;y<matrix.length;y++) for (let x=0;x<matrix[y].length;x++) {
        if (!matrix[y][x]) continue;
        const bx = piece.x+x+offsetX, by = piece.y+y+offsetY;
        if (bx<0 || bx>=TETRIS_COLS || by>=TETRIS_ROWS) return true;
        if (by>=0 && tetrisBoard[by][bx]) return true;
    }
    return false;
}
function getGhostY() { let g = tetrisPiece.y; while (!tetrisCollides(tetrisPiece,0,g - tetrisPiece.y + 1)) g++; return g; }
function moveTetris(dir) { if (tetrisOver||tetrisPaused) return; if (!tetrisCollides(tetrisPiece,dir,0)) { tetrisPiece.x += dir; Sound.move(); Haptic.light(); } drawTetris(); }
function rotateMatrix(m) { return m[0].map((_,i)=>m.map(row=>row[i]).reverse()); }
function rotateTetris() {
    if (tetrisOver||tetrisPaused) return;
    const r = rotateMatrix(tetrisPiece.matrix);
    if (!tetrisCollides(tetrisPiece,0,0,r)) tetrisPiece.matrix = r;
    else if (!tetrisCollides(tetrisPiece,-1,0,r)) { tetrisPiece.x--; tetrisPiece.matrix = r; }
    else if (!tetrisCollides(tetrisPiece,1,0,r)) { tetrisPiece.x++; tetrisPiece.matrix = r; }
    Sound.move(); Haptic.light(); drawTetris();
}
function softDropTetris() { if (tetrisOver||tetrisPaused) return; if (!tetrisCollides(tetrisPiece,0,1)) { tetrisPiece.y++; tetrisScore++; Sound.move(); } else lockTetrisPiece(); updateTetrisStats(); drawTetris(); }
function hardDropTetris() { if (tetrisOver||tetrisPaused) return; while (!tetrisCollides(tetrisPiece,0,1)) { tetrisPiece.y++; tetrisScore+=2; } lockTetrisPiece(); updateTetrisStats(); drawTetris(); Haptic.medium(); }
function lockTetrisPiece() {
    tetrisPiece.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v && tetrisPiece.y+y>=0) tetrisBoard[tetrisPiece.y+y][tetrisPiece.x+x] = tetrisPiece.color; }));
    clearTetrisLines();
    tetrisPiece = tetrisNext; tetrisPiece.x = Math.floor(TETRIS_COLS/2)-Math.ceil(tetrisPiece.matrix[0].length/2); tetrisPiece.y = 0;
    tetrisNext = randomTetrisPiece();
    if (tetrisCollides(tetrisPiece)) { tetrisOver=true; $('tetrisHint').textContent = t('gameOver')+': '+tetrisScore; updateRecord('tetris',tetrisScore); Sound.gameover(); Haptic.heavy(); cancelAnimationFrame(tetrisAnimation); }
}
function clearTetrisLines() {
    let cleared = 0;
    for (let y=TETRIS_ROWS-1;y>=0;y--) { if (tetrisBoard[y].every(Boolean)) { tetrisBoard.splice(y,1); tetrisBoard.unshift(Array(TETRIS_COLS).fill(0)); cleared++; y++; } }
    if (cleared) { tetrisLines += cleared; tetrisScore += [0,100,300,500,800][cleared]*tetrisLevel; tetrisLevel = Math.floor(tetrisLines/10)+1; Sound.line(); Haptic.medium(); }
    updateTetrisStats();
}
function updateTetrisStats() { if ($('tetrisScore')) $('tetrisScore').textContent = tetrisScore; if ($('tetrisLines')) $('tetrisLines').textContent = tetrisLines; if ($('tetrisLevel')) $('tetrisLevel').textContent = tetrisLevel; }
function drawTetrisCell(ctx,x,y,color,size) { ctx.fillStyle = color; ctx.fillRect(x*size+1,y*size+1,size-2,size-2); ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect(x*size+3,y*size+3,size-6,3); }
function drawTetris() {
    if (!tetrisCtx) return;
    const ctx = tetrisCtx; const H = TETRIS_ROWS*TETRIS_BLOCK;
    ctx.clearRect(0,0,240,H); ctx.fillStyle='rgba(0,0,0,.22)'; ctx.fillRect(0,0,240,H);
    ctx.strokeStyle='rgba(255,255,255,.07)';
    for (let x=0;x<=TETRIS_COLS;x++){ ctx.beginPath(); ctx.moveTo(x*TETRIS_BLOCK,0); ctx.lineTo(x*TETRIS_BLOCK,H); ctx.stroke(); }
    for (let y=0;y<=TETRIS_ROWS;y++){ ctx.beginPath(); ctx.moveTo(0,y*TETRIS_BLOCK); ctx.lineTo(240,y*TETRIS_BLOCK); ctx.stroke(); }
    tetrisBoard.forEach((row,y)=>row.forEach((c,x)=>{ if (c) drawTetrisCell(ctx,x,y,c,TETRIS_BLOCK); }));
    if (tetrisPiece) {
        if (!tetrisOver && !tetrisPaused) {
            const g = getGhostY(); ctx.globalAlpha=.5; ctx.strokeStyle=tetrisPiece.color; ctx.lineWidth=2;
            tetrisPiece.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v) { const gy=g+y; if (gy>=0) ctx.strokeRect((tetrisPiece.x+x)*TETRIS_BLOCK+1,gy*TETRIS_BLOCK+1,TETRIS_BLOCK-2,TETRIS_BLOCK-2); } }));
            ctx.globalAlpha = 1;
        }
        tetrisPiece.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v && tetrisPiece.y+y>=0) drawTetrisCell(ctx,tetrisPiece.x+x,tetrisPiece.y+y,tetrisPiece.color,TETRIS_BLOCK); }));
    }
    const nc = $('tetrisNext');
    if (nc && tetrisNext) { const nctx = nc.getContext('2d'); nctx.clearRect(0,0,100,100); const size=20; const ox=(5-tetrisNext.matrix[0].length)/2, oy=(5-tetrisNext.matrix.length)/2; tetrisNext.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v) drawTetrisCell(nctx,ox+x,oy+y,tetrisNext.color,size); })); }
    if (tetrisPaused || tetrisOver) { ctx.fillStyle='rgba(0,0,0,.62)'; ctx.fillRect(0,0,240,H); ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.font='bold 23px Arial'; ctx.fillText(tetrisOver?'GAME OVER':t('pause').toUpperCase(),120,H/2); }
}
function tetrisLoop(time) {
    if (activeGame !== 'tetris' || tetrisOver) return;
    if (!tetrisLastTime) tetrisLastTime = time;
    const delta = Math.min(time-tetrisLastTime,50); tetrisLastTime = time;
    if (!tetrisPaused) {
        tetrisDropCounter += delta;
        const interval = Math.max(90,800-(tetrisLevel-1)*65);
        if (tetrisDropCounter > interval) { tetrisDropCounter=0; if (!tetrisCollides(tetrisPiece,0,1)) tetrisPiece.y++; else lockTetrisPiece(); }
    }
    drawTetris(); tetrisAnimation = requestAnimationFrame(tetrisLoop);
}
function tetrisKeyHandler(event) {
    if (activeGame !== 'tetris') return;
    if (['ArrowLeft','ArrowRight','ArrowDown','ArrowUp',' '].includes(event.key) || event.code==='Space') event.preventDefault();
    if (event.key==='ArrowLeft') moveTetris(-1);
    if (event.key==='ArrowRight') moveTetris(1);
    if (event.key==='ArrowDown') softDropTetris();
    if (event.key==='ArrowUp') rotateTetris();
    if (event.code==='Space') hardDropTetris();
    if (event.key==='p'||event.key==='P'||event.key==='Escape') toggleTetrisPause();
}
function toggleTetrisPause() { if (tetrisOver) return; tetrisPaused = !tetrisPaused; const b=$('tetrisPause'); if (b) b.textContent = tetrisPaused?t('resume'):t('pause'); drawTetris(); Haptic.light(); }

/* ---------- DOODLE JUMP ---------- */
let doodleCanvas=null, doodleCtx=null, doodleAnimation=null, doodleLastTime=0;
let doodlePlayer={x:170,y:420,vx:0,vy:0,w:28,h:30}, doodlePlatforms=[], doodleCamera=0, doodleScore=0, doodleOver=false, doodleKeys={};
let doodlePropeller=0;
const DOODLE_W=340, DOODLE_H=560, DOODLE_GRAVITY=.55, DOODLE_JUMP=-13, DOODLE_MOVE=5.5;
function startDoodle() {
    cancelAnimationFrame(doodleAnimation); window.removeEventListener('keydown',doodleKeyDown); window.removeEventListener('keyup',doodleKeyUp); doodlePaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🦘 Doodle Jump</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats"><span>Высота: <b class="score" id="doodleScore">0</b></span></div>
            <canvas id="doodleCanvas" width="340" height="560"></canvas>
            <p class="hint" id="doodleHint">Стрелки или A/D. Пружины и пропеллер помогают!</p>
            <div class="dodge-controls">
                <button class="control-btn" onpointerdown="setDoodleKey('left',true)" onpointerup="setDoodleKey('left',false)" onpointercancel="setDoodleKey('left',false)" onpointerleave="setDoodleKey('left',false)">←</button>
                <button class="control-btn" onpointerdown="setDoodleKey('right',true)" onpointerup="setDoodleKey('right',false)" onpointercancel="setDoodleKey('right',false)" onpointerleave="setDoodleKey('right',false)">→</button>
            </div>
            <button class="btn" onclick="startDoodle()">${t('restart')}</button>
            <button class="btn secondary" id="doodlePauseBtn" onclick="toggleDoodlePause()">${t('pause')}</button>
        </div>`;
    doodleCanvas = $('doodleCanvas'); doodleCtx = doodleCanvas.getContext('2d');
    doodlePlayer = {x:DOODLE_W/2-14,y:DOODLE_H-90,vx:0,vy:DOODLE_JUMP,w:28,h:30};
    doodlePlatforms=[]; doodleCamera=0; doodleScore=0; doodleOver=false; doodleKeys={}; doodleLastTime=0; doodlePropeller=0;
    for (let i=0;i<10;i++) doodlePlatforms.push(makeDoodlePlatform(DOODLE_H-40-i*55));
    $('doodleScore').textContent = 0;
    cleanupGame = () => { cancelAnimationFrame(doodleAnimation); window.removeEventListener('keydown',doodleKeyDown); window.removeEventListener('keyup',doodleKeyUp); doodleKeys={}; };
    window.addEventListener('keydown',doodleKeyDown); window.addEventListener('keyup',doodleKeyUp);
    doodleAnimation = requestAnimationFrame(doodleLoop);
}
function toggleDoodlePause() { if (doodleOver) return; doodlePaused=!doodlePaused; if (doodlePaused) cancelAnimationFrame(doodleAnimation); else { doodleLastTime=0; doodleAnimation=requestAnimationFrame(doodleLoop); } const b=$('doodlePauseBtn'); if (b) b.textContent = doodlePaused?t('resume'):t('pause'); drawDoodle(); Haptic.light(); }
function makeDoodlePlatform(y) {
    const r = Math.random(); let type='normal', hasSpring=false, hasPropeller=false;
    if (y < DOODLE_H - 200) {
        if (r<0.22) type='moving'; else if (r<0.36) type='breaking'; else if (r<0.46) type='disappearing';
        if (Math.random()<0.12) hasSpring=true; if (Math.random()<0.03) hasPropeller=true;
    }
    return {x:Math.random()*(DOODLE_W-70), y, w:70, h:12, type, dir: Math.random()<.5?-1:1, speed:.8+Math.random()*.9, broken:false, breakTimer:0, used:false, hasSpring, hasPropeller, propellerTaken:false};
}
function setDoodleKey(k,pressed){ doodleKeys[k] = pressed; }
function doodleKeyDown(e){ if (e.key==='p'||e.key==='P'||e.key==='Escape'){ e.preventDefault(); toggleDoodlePause(); return; } const m={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (m[e.key]) { e.preventDefault(); doodleKeys[m[e.key]]=true; } }
function doodleKeyUp(e){ const m={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (m[e.key]) doodleKeys[m[e.key]]=false; }
function doodleLoop(time) {
    if (activeGame !== 'doodle' || doodleOver || doodlePaused) return;
    if (!doodleLastTime) doodleLastTime = time;
    const delta = Math.min((time-doodleLastTime)/16.67,1.6); doodleLastTime = time;
    updateDoodle(delta); drawDoodle(); doodleAnimation = requestAnimationFrame(doodleLoop);
}
function updateDoodle(delta) {
    if (doodleKeys.left) doodlePlayer.vx = -DOODLE_MOVE; else if (doodleKeys.right) doodlePlayer.vx = DOODLE_MOVE; else doodlePlayer.vx = 0;
    doodlePlayer.x += doodlePlayer.vx*delta;
    if (doodlePlayer.x < -doodlePlayer.w) doodlePlayer.x = DOODLE_W;
    if (doodlePlayer.x > DOODLE_W) doodlePlayer.x = -doodlePlayer.w;
    if (doodlePropeller > 0) { doodlePropeller -= delta; doodlePlayer.vy = -7; }
    else doodlePlayer.vy += DOODLE_GRAVITY*delta;
    doodlePlayer.y += doodlePlayer.vy*delta;
    for (const p of doodlePlatforms) {
        if (p.type==='moving' && !p.broken) { p.x += p.dir*p.speed*delta; if (p.x<0){p.x=0;p.dir=1;} if (p.x+p.w>DOODLE_W){p.x=DOODLE_W-p.w;p.dir=-1;} }
        if (p.broken) p.breakTimer -= delta;
    }
    if (doodlePlayer.vy > 0 && doodlePropeller <= 0) {
        for (const p of doodlePlatforms) {
            if (p.broken || p.used) continue;
            if (doodlePlayer.x+doodlePlayer.w > p.x && doodlePlayer.x < p.x+p.w && doodlePlayer.y+doodlePlayer.h > p.y && doodlePlayer.y+doodlePlayer.h < p.y+p.h+15) {
                if (p.type==='disappearing') { p.used=true; doodlePlayer.vy = DOODLE_JUMP; Sound.flap(); }
                else if (p.type==='breaking') { p.broken=true; p.breakTimer=18; Sound.move(); }
                else if (p.hasSpring) { doodlePlayer.vy = DOODLE_JUMP*1.6; Sound.spring(); Haptic.medium(); }
                else { doodlePlayer.vy = DOODLE_JUMP; Sound.flap(); }
            }
        }
    }
    for (const p of doodlePlatforms) {
        if (p.hasPropeller && !p.propellerTaken && !p.broken) {
            if (doodlePlayer.x+doodlePlayer.w > p.x && doodlePlayer.x < p.x+p.w && doodlePlayer.y+doodlePlayer.h > p.y-20 && doodlePlayer.y < p.y+p.h) {
                p.propellerTaken = true; doodlePropeller = 180; Sound.propeller(); Haptic.heavy();
            }
        }
    }
    if (doodlePlayer.y < DOODLE_H*0.35) {
        const shift = DOODLE_H*0.35 - doodlePlayer.y;
        doodlePlayer.y += shift; doodlePlatforms.forEach(p => p.y += shift); doodleCamera += shift;
        doodleScore = Math.floor(doodleCamera/10); $('doodleScore').textContent = doodleScore;
    }
    doodlePlatforms = doodlePlatforms.filter(p => p.y < DOODLE_H+40 && !(p.broken && p.breakTimer <= 0));
    while (doodlePlatforms.length < 10) { const topY = Math.min(...doodlePlatforms.map(p=>p.y), DOODLE_H); doodlePlatforms.push(makeDoodlePlatform(topY-55)); }
    if (doodlePlayer.y > DOODLE_H+50) { doodleOver=true; updateRecord('doodle',doodleScore); Sound.gameover(); Haptic.heavy(); $('doodleHint').textContent = t('gameOver')+': '+doodleScore; }
}
function drawDoodle() {
    const ctx = doodleCtx; ctx.clearRect(0,0,DOODLE_W,DOODLE_H);
    const g = ctx.createLinearGradient(0,0,0,DOODLE_H); g.addColorStop(0,'#0e2a42'); g.addColorStop(1,'#17486a');
    ctx.fillStyle = g; ctx.fillRect(0,0,DOODLE_W,DOODLE_H);
    for (let i=0;i<30;i++){ ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect((i*73)%DOODLE_W,(i*47)%DOODLE_H,2,2); }
    doodlePlatforms.forEach(p => {
        if (p.broken) { const a = Math.max(0,p.breakTimer/18); ctx.globalAlpha=a; ctx.fillStyle='#ff647c'; ctx.shadowColor='#ff647c'; ctx.shadowBlur=10; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; ctx.globalAlpha=1; }
        else if (p.used) { ctx.globalAlpha=.35; ctx.fillStyle='#c1afd9'; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.globalAlpha=1; }
        else if (p.type==='disappearing') { ctx.fillStyle='#c1afd9'; ctx.shadowColor='#c1afd9'; ctx.shadowBlur=6; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        else if (p.type==='moving') { ctx.fillStyle='#5da9ff'; ctx.shadowColor='#5da9ff'; ctx.shadowBlur=8; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        else if (p.type==='breaking') { ctx.fillStyle='#ff647c'; ctx.shadowColor='#ff647c'; ctx.shadowBlur=6; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        else { ctx.fillStyle='#55d6c2'; ctx.shadowColor='#55d6c2'; ctx.shadowBlur=8; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        if (p.hasSpring && !p.broken) { ctx.fillStyle='#f4d35e'; ctx.fillRect(p.x+p.w/2-4,p.y-8,8,8); ctx.strokeStyle='#f4d35e'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(p.x+p.w/2-4,p.y-8); ctx.lineTo(p.x+p.w/2+4,p.y-4); ctx.lineTo(p.x+p.w/2-4,p.y); ctx.stroke(); }
        if (p.hasPropeller && !p.propellerTaken && !p.broken) { ctx.fillStyle='#a78bfa'; ctx.shadowColor='#a78bfa'; ctx.shadowBlur=10; ctx.beginPath(); ctx.arc(p.x+p.w/2,p.y-14,7,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#a78bfa'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(p.x+p.w/2-9,p.y-18); ctx.lineTo(p.x+p.w/2+9,p.y-18); ctx.stroke(); ctx.shadowBlur=0; }
    });
    ctx.fillStyle='#f4d35e'; ctx.shadowColor='#f4d35e'; ctx.shadowBlur=12;
    ctx.beginPath(); ctx.roundRect(doodlePlayer.x,doodlePlayer.y,doodlePlayer.w,doodlePlayer.h,8); ctx.fill(); ctx.shadowBlur=0;
    ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(doodlePlayer.x+9,doodlePlayer.y+10,2.5,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(doodlePlayer.x+19,doodlePlayer.y+10,2.5,0,Math.PI*2); ctx.fill();
    if (doodlePropeller > 0) { ctx.strokeStyle='#a78bfa'; ctx.lineWidth=3; const w = Math.sin(Date.now()/60)*6; ctx.beginPath(); ctx.moveTo(doodlePlayer.x+doodlePlayer.w/2-10+w,doodlePlayer.y-8); ctx.lineTo(doodlePlayer.x+doodlePlayer.w/2+10-w,doodlePlayer.y-8); ctx.stroke(); }
    if (doodlePaused && !doodleOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,DOODLE_W,DOODLE_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 26px Arial'; ctx.fillText(t('pause').toUpperCase(),DOODLE_W/2,DOODLE_H/2); }
    if (doodleOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,DOODLE_W,DOODLE_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 26px Arial'; ctx.fillText('GAME OVER',DOODLE_W/2,DOODLE_H/2-10); ctx.font='18px Arial'; ctx.fillText(t('score')+': '+doodleScore,DOODLE_W/2,DOODLE_H/2+22); }
}

/* ---------- TIC-TAC-TOE ---------- */
let tttBoardArr=[], tttHuman='X', tttAI='O', tttLevel='medium', tttOver=false, tttWins=0, tttBusy=false;
function startTTT() {
    tttBoardArr=Array(9).fill(''); tttOver=false; tttBusy=false; tttPaused=false; tttWins=0;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>❌⭕ Крестики-нолики</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="ttt-levels">
                <button class="btn ${tttLevel==='easy'?'':'secondary'}" onclick="setTTTLevel('easy')">Лёгкий</button>
                <button class="btn ${tttLevel==='medium'?'':'secondary'}" onclick="setTTTLevel('medium')">Средний</button>
                <button class="btn ${tttLevel==='hard'?'':'secondary'}" onclick="setTTTLevel('hard')">Сложный</button>
            </div>
            <p>Ты: <b class="score">X</b> · ИИ: <b class="score">O</b></p>
            <div id="tttBoard"></div>
            <p class="hint" id="tttHint">Твой ход!</p>
            <button class="btn" onclick="startTTT()">${t('newGame')}</button>
            <button class="btn secondary" id="tttPauseBtn" onclick="toggleTTTPause()">${t('pause')}</button>
        </div>`;
    renderTTT(); cleanupGame = () => {};
}
function toggleTTTPause() { tttPaused=!tttPaused; const b=$('tttPauseBtn'); if (b) b.textContent = tttPaused?t('resume'):t('pause'); Haptic.light(); }
function setTTTLevel(level){ tttLevel = level; startTTT(); Haptic.light(); }
function renderTTT() { const b = $('tttBoard'); if (!b) return; b.innerHTML=''; tttBoardArr.forEach((v,i)=>{ const c=document.createElement('button'); c.className='ttt-cell'+(v==='X'?' x':v==='O'?' o':''); c.textContent=v; c.disabled=!!v||tttOver||tttBusy; c.onclick=()=>tttHumanMove(i); b.appendChild(c); }); }
function tttHumanMove(i) { if (tttOver||tttBusy||tttPaused||tttBoardArr[i]) return; tttBusy=true; tttBoardArr[i]=tttHuman; Sound.click(); Haptic.light(); const w = tttWinner(tttBoardArr); if (w) { tttFinish(w); return; } if (tttBoardArr.every(Boolean)) { tttFinish('draw'); return; } renderTTT(); setTimeout(tttAIMove,320); }
function tttAIMove() {
    if (tttOver||tttPaused) { tttBusy=false; return; }
    let idx;
    const smart = profile.settings.smartAI;
    if (tttLevel==='easy') idx=tttRandomMove();
    else if (tttLevel==='medium') idx=smart ? tttBestMove() : tttHeuristicMove();
    else idx=tttBestMove();
    if (idx==null){tttBusy=false;return;}
    tttBoardArr[idx]=tttAI; Sound.move(); Haptic.light();
    const w = tttWinner(tttBoardArr); if (w) { tttFinish(w); return; } if (tttBoardArr.every(Boolean)) { tttFinish('draw'); return; } tttBusy=false; renderTTT();
}
function tttRandomMove() { const e = tttBoardArr.map((v,i)=>v?null:i).filter(v=>v!=null); return e.length ? e[Math.floor(Math.random()*e.length)] : null; }
function tttHeuristicMove() { for (const who of [tttAI,tttHuman]) for (let i=0;i<9;i++) if (!tttBoardArr[i]) { tttBoardArr[i]=who; const w=tttWinner(tttBoardArr); tttBoardArr[i]=''; if (w===who) return i; } if (!tttBoardArr[4]) return 4; return tttRandomMove(); }
function tttBestMove() { let bs=-Infinity,b=null; for (let i=0;i<9;i++) if (!tttBoardArr[i]) { tttBoardArr[i]=tttAI; const s = tttMinimax(tttBoardArr,false); tttBoardArr[i]=''; if (s>bs) { bs=s; b=i; } } return b; }
function tttMinimax(board,isMax) { const w = tttWinner(board); if (w===tttAI) return 10; if (w===tttHuman) return -10; if (board.every(Boolean)) return 0; if (isMax) { let b=-Infinity; for(let i=0;i<9;i++) if(!board[i]){ board[i]=tttAI; b=Math.max(b,tttMinimax(board,false)); board[i]=''; } return b; } else { let b=Infinity; for(let i=0;i<9;i++) if(!board[i]){ board[i]=tttHuman; b=Math.min(b,tttMinimax(board,true)); board[i]=''; } return b; } }
function tttWinner(b) { const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; for (const [a,c,d] of L) if (b[a] && b[a]===b[c] && b[a]===b[d]) return b[a]; return null; }
function tttFinish(r) { tttOver=true; tttBusy=false; renderTTT(); if (r===tttHuman) { $('tttHint').textContent = 'Ты победил! 🎉'; tttWins++; updateRecord('ttt',tttWins); Sound.score(); Haptic.heavy(); } else if (r===tttAI) { $('tttHint').textContent = 'ИИ победил. Попробуй ещё!'; Sound.gameover(); Haptic.heavy(); } else { $('tttHint').textContent = 'Ничья!'; Sound.flip(); Haptic.medium(); } }

/* ---------- PONG ---------- */
let pongCanvas=null, pongCtx=null, pongAnimation=null, pongLastTime=0;
let pongPlayer={y:150,h:70}, pongAI={y:150,h:70}, pongBall={x:280,y:180,vx:3.2,vy:2.2,r:9}, pongPlayerScore=0, pongAIScore=0, pongOver=false, pongKeys={}, pongInvert=false, pongStreak=0;
const PONG_W=560, PONG_H=360, PONG_PADDLE_W=12, PONG_MAX=7;
function startPong() {
    cancelAnimationFrame(pongAnimation); window.removeEventListener('keydown',pongKeyDown); window.removeEventListener('keyup',pongKeyUp); pongPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🏓 Пинг понг</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats"><span>Ты: <b class="score" id="pongPlayer">0</b></span><span>ИИ: <b class="score" id="pongAI">0</b></span></div>
            <canvas id="pongCanvas" width="560" height="360"></canvas>
            <p class="hint" id="pongHint">Стрелки или кнопки. Первый до ${PONG_MAX} побеждает.</p>
            <div class="pong-controls">
                <button class="control-btn" id="pongBtnUp" onpointerdown="setPongKey('up',true)" onpointerup="setPongKey('up',false)" onpointercancel="setPongKey('up',false)" onpointerleave="setPongKey('up',false)">↑</button>
                <button class="control-btn" id="pongBtnDown" onpointerdown="setPongKey('down',true)" onpointerup="setPongKey('down',false)" onpointercancel="setPongKey('down',false)" onpointerleave="setPongKey('down',false)">↓</button>
            </div>
            <div class="controls"><button class="btn secondary" id="pongInvertBtn" onclick="togglePongInvert()">Управление: обычное</button></div>
            <button class="btn" onclick="startPong()">${t('restart')}</button>
            <button class="btn secondary" id="pongPauseBtn" onclick="togglePongPause()">${t('pause')}</button>
        </div>`;
    pongCanvas = $('pongCanvas'); pongCtx = pongCanvas.getContext('2d');
    pongPlayer = {y:PONG_H/2-35,h:70}; pongAI = {y:PONG_H/2-35,h:70}; pongBall = {x:PONG_W/2,y:PONG_H/2,vx:3.2,vy:2.2,r:9};
    pongPlayerScore=0; pongAIScore=0; pongOver=false; pongKeys={}; pongLastTime=0;
    try { pongInvert = localStorage.getItem('flade-pong-invert') === '1'; } catch(e){ pongInvert = false; }
    $('pongPlayer').textContent = 0; $('pongAI').textContent = 0; updatePongInvertBtn();
    addSwipe(pongCanvas, dir => { if (dir === 'up') pongKeys.up = true; else if (dir === 'down') pongKeys.down = true; });
    cleanupGame = () => { cancelAnimationFrame(pongAnimation); window.removeEventListener('keydown',pongKeyDown); window.removeEventListener('keyup',pongKeyUp); pongKeys={}; };
    window.addEventListener('keydown',pongKeyDown); window.addEventListener('keyup',pongKeyUp);
    pongAnimation = requestAnimationFrame(pongLoop);
}
function togglePongPause() { if (pongOver) return; pongPaused=!pongPaused; if (pongPaused) cancelAnimationFrame(pongAnimation); else { pongLastTime=0; pongAnimation=requestAnimationFrame(pongLoop); } const b=$('pongPauseBtn'); if (b) b.textContent = pongPaused?t('resume'):t('pause'); drawPong(); Haptic.light(); }
function updatePongInvertBtn() { const b=$('pongInvertBtn'); if (b) b.textContent = pongInvert ? 'Управление: инвертированное' : 'Управление: обычное'; const u=$('pongBtnUp'); const d=$('pongBtnDown'); if (u) u.textContent = pongInvert?'↓':'↑'; if (d) d.textContent = pongInvert?'↑':'↓'; }
function togglePongInvert() { pongInvert = !pongInvert; try { localStorage.setItem('flade-pong-invert', pongInvert?'1':'0'); } catch(e){} pongKeys={}; updatePongInvertBtn(); Sound.click(); Haptic.light(); }
function setPongKey(k,pressed){ pongKeys[k]=pressed; }
function pongKeyDown(e){
    if (e.key==='p'||e.key==='P'||e.key==='Escape'){ e.preventDefault(); togglePongPause(); return; }
    const m = pongInvert ? {ArrowUp:'down',w:'down',W:'down',ArrowDown:'up',s:'up',S:'up'} : {ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down'};
    if (m[e.key]) { e.preventDefault(); pongKeys[m[e.key]] = true; }
}
function pongKeyUp(e){ const m = pongInvert ? {ArrowUp:'down',w:'down',W:'down',ArrowDown:'up',s:'up',S:'up'} : {ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down'}; if (m[e.key]) pongKeys[m[e.key]] = false; }
function pongLoop(time) {
    if (activeGame !== 'pong' || pongOver || pongPaused) return;
    if (!pongLastTime) pongLastTime = time;
    const delta = Math.min((time-pongLastTime)/16.67,2); pongLastTime = time;
    updatePong(delta); drawPong(); pongAnimation = requestAnimationFrame(pongLoop);
}
function updatePong(delta) {
    const speed = 6*delta;
    const upKey = pongInvert?'down':'up'; const downKey = pongInvert?'up':'down';
    if (pongKeys[upKey]) pongPlayer.y -= speed;
    if (pongKeys[downKey]) pongPlayer.y += speed;
    pongPlayer.y = Math.max(0,Math.min(PONG_H-pongPlayer.h,pongPlayer.y));
    const c = pongAI.y + pongAI.h/2; const target = pongBall.y; const sp = 3.4*delta;
    if (profile.settings.smartAI) { if (c < target-2) pongAI.y += sp*1.5; else if (c > target+2) pongAI.y -= sp*1.5; }
    else { if (c < target-8) pongAI.y += sp; else if (c > target+8) pongAI.y -= sp; }
    pongAI.y = Math.max(0,Math.min(PONG_H-pongAI.h,pongAI.y));
    pongBall.x += pongBall.vx*delta; pongBall.y += pongBall.vy*delta;
    if (pongBall.y-pongBall.r < 0) { pongBall.y = pongBall.r; pongBall.vy *= -1; Sound.move(); }
    if (pongBall.y+pongBall.r > PONG_H) { pongBall.y = PONG_H-pongBall.r; pongBall.vy *= -1; Sound.move(); }
    const px = 20;
    if (pongBall.x-pongBall.r < px+PONG_PADDLE_W && pongBall.x > px && pongBall.y > pongPlayer.y && pongBall.y < pongPlayer.y+pongPlayer.h) { pongBall.x = px+PONG_PADDLE_W+pongBall.r; pongBall.vx = Math.abs(pongBall.vx)*1.03; pongBall.vy += (pongBall.y-(pongPlayer.y+pongPlayer.h/2))*0.08; Sound.flip(); Haptic.light(); }
    const ax = PONG_W-px-PONG_PADDLE_W;
    if (pongBall.x+pongBall.r > ax && pongBall.x < ax+PONG_PADDLE_W && pongBall.y > pongAI.y && pongBall.y < pongAI.y+pongAI.h) { pongBall.x = ax-pongBall.r; pongBall.vx = -Math.abs(pongBall.vx)*1.03; pongBall.vy += (pongBall.y-(pongAI.y+pongAI.h/2))*0.08; Sound.flip(); Haptic.light(); }
    if (pongBall.x < -20) { pongAIScore++; $('pongAI').textContent = pongAIScore; pongStreak = 0; Sound.gameover(); Haptic.heavy(); resetPongBall(); }
    if (pongBall.x > PONG_W+20) { pongPlayerScore++; $('pongPlayer').textContent = pongPlayerScore; Sound.score(); Haptic.medium(); resetPongBall(); }
    if (pongPlayerScore >= PONG_MAX || pongAIScore >= PONG_MAX) {
        pongOver = true;
        const win = pongPlayerScore >= PONG_MAX;
        $('pongHint').textContent = win ? 'Ты победил! 🎉' : 'ИИ победил. Попробуй ещё!';
        if (win) { Sound.score(); pongStreak++; updateRecord('pong', pongStreak); } else { pongStreak = 0; Sound.gameover(); }
        Haptic.heavy();
    }
}
function resetPongBall() { pongBall = {x:PONG_W/2,y:PONG_H/2,vx:(Math.random()<.5?-1:1)*3.2,vy:(Math.random()*2-1)*2.2,r:9}; }
function drawPong() {
    const ctx = pongCtx; ctx.clearRect(0,0,PONG_W,PONG_H);
    ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(0,0,PONG_W,PONG_H);
    ctx.strokeStyle='rgba(255,255,255,.15)'; ctx.setLineDash([8,10]); ctx.beginPath(); ctx.moveTo(PONG_W/2,0); ctx.lineTo(PONG_W/2,PONG_H); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#55d6c2'; ctx.shadowColor='#55d6c2'; ctx.shadowBlur=12; ctx.fillRect(20,pongPlayer.y,PONG_PADDLE_W,pongPlayer.h);
    ctx.fillStyle='#5da9ff'; ctx.shadowColor='#5da9ff'; ctx.fillRect(PONG_W-20-PONG_PADDLE_W,pongAI.y,PONG_PADDLE_W,pongAI.h); ctx.shadowBlur=0;
    ctx.fillStyle='#fff'; ctx.shadowColor='#fff'; ctx.shadowBlur=14; ctx.beginPath(); ctx.arc(pongBall.x,pongBall.y,pongBall.r,0,Math.PI*2); ctx.fill(); ctx.shadowBlur=0;
    if (pongPaused && !pongOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,PONG_W,PONG_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),PONG_W/2,PONG_H/2); }
    if (pongOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,PONG_W,PONG_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText(pongPlayerScore>=PONG_MAX?'YOU WIN!':'GAME OVER',PONG_W/2,PONG_H/2); }
}

/* ---------- ARKANOID ---------- */
let breakoutCanvas=null, breakoutCtx=null, breakoutAnimation=null, breakoutLastTime=0;
let breakoutPaddle={x:230,w:100,h:14}, breakoutBall={x:280,y:300,vx:3.5,vy:-3.5,r:8}, breakoutBricks=[], breakoutScore=0, breakoutLives=3, breakoutOver=false, breakoutStarted=false, breakoutKeys={}, breakoutWon=false;
const BREAKOUT_W=560, BREAKOUT_H=360;
function startBreakout() {
    cancelAnimationFrame(breakoutAnimation); window.removeEventListener('keydown',breakoutKeyDown); window.removeEventListener('keyup',breakoutKeyUp); breakoutPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🧱 Arkanoid</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats">
                <span>${t('score')}: <b class="score" id="breakoutScore">0</b></span>
                <span>Жизни: <b class="score" id="breakoutLives">3</b></span>
            </div>
            <canvas id="breakoutCanvas" width="560" height="360"></canvas>
            <p class="hint" id="breakoutHint">Стрелки или кнопки. Тапни по полю — запуск.</p>
            <div class="breakout-controls">
                <button class="control-btn" onpointerdown="setBreakoutKey('left',true)" onpointerup="setBreakoutKey('left',false)" onpointercancel="setBreakoutKey('left',false)" onpointerleave="setBreakoutKey('left',false)">←</button>
                <button class="control-btn" onpointerdown="setBreakoutKey('right',true)" onpointerup="setBreakoutKey('right',false)" onpointercancel="setBreakoutKey('right',false)" onpointerleave="setBreakoutKey('right',false)">→</button>
            </div>
            <button class="btn" onclick="startBreakout()">${t('restart')}</button>
            <button class="btn secondary" id="breakoutPauseBtn" onclick="toggleBreakoutPause()">${t('pause')}</button>
        </div>`;
    breakoutCanvas = $('breakoutCanvas'); breakoutCtx = breakoutCanvas.getContext('2d');
    breakoutPaddle = {x:BREAKOUT_W/2-50,w:100,h:14}; breakoutBall = {x:BREAKOUT_W/2,y:BREAKOUT_H-40,vx:3.5,vy:-3.5,r:8};
    breakoutScore=0; breakoutLives=3; breakoutOver=false; breakoutStarted=false; breakoutKeys={}; breakoutLastTime=0; breakoutWon=false;
    buildBreakoutBricks(); $('breakoutScore').textContent = 0; $('breakoutLives').textContent = 3;
    const tapHandler = (e) => { e.preventDefault(); if (!breakoutStarted && !breakoutOver && !breakoutPaused) { breakoutStarted = true; Haptic.light(); } };
    breakoutCanvas.addEventListener('pointerdown', tapHandler);
    addSwipe(breakoutCanvas, dir => { if (dir === 'left') breakoutKeys.left = true; else if (dir === 'right') breakoutKeys.right = true; });
    cleanupGame = () => { cancelAnimationFrame(breakoutAnimation); window.removeEventListener('keydown',breakoutKeyDown); window.removeEventListener('keyup',breakoutKeyUp); if (breakoutCanvas) breakoutCanvas.removeEventListener('pointerdown',tapHandler); breakoutKeys={}; };
    window.addEventListener('keydown',breakoutKeyDown); window.addEventListener('keyup',breakoutKeyUp);
    breakoutAnimation = requestAnimationFrame(breakoutLoop);
}
function toggleBreakoutPause() { if (breakoutOver) return; breakoutPaused=!breakoutPaused; if (breakoutPaused) cancelAnimationFrame(breakoutAnimation); else { breakoutLastTime=0; breakoutAnimation=requestAnimationFrame(breakoutLoop); } const b=$('breakoutPauseBtn'); if (b) b.textContent = breakoutPaused?t('resume'):t('pause'); drawBreakout(); Haptic.light(); }
function buildBreakoutBricks() {
    breakoutBricks = [];
    const cols=8, rows=5, bw=62, bh=20, gap=6, offsetTop=40, offsetLeft=(BREAKOUT_W - (cols*bw + (cols-1)*gap))/2;
    const colors = ['#ff647c','#ff9f5a','#f4d35e','#70d68a','#5da9ff'];
    for (let r=0;r<rows;r++) for (let c=0;c<cols;c++) breakoutBricks.push({x:offsetLeft + c*(bw+gap), y:offsetTop + r*(bh+gap), w:bw, h:bh, color:colors[r%colors.length], alive:true});
}
function setBreakoutKey(k,pressed){ breakoutKeys[k]=pressed; }
function breakoutKeyDown(e) {
    if (e.key==='p'||e.key==='P'||e.key==='Escape'){ e.preventDefault(); toggleBreakoutPause(); return; }
    const m = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'};
    if (m[e.key]) { e.preventDefault(); breakoutKeys[m[e.key]] = true; }
    if (e.code==='Space' || e.key===' ') { e.preventDefault(); if (!breakoutStarted && !breakoutOver && !breakoutPaused && activeGame==='breakout') breakoutStarted = true; }
}
function breakoutKeyUp(e){ const m = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (m[e.key]) breakoutKeys[m[e.key]] = false; }
function breakoutLoop(time) {
    if (activeGame !== 'breakout' || breakoutOver || breakoutPaused) return;
    if (!breakoutLastTime) breakoutLastTime = time;
    const delta = Math.min((time-breakoutLastTime)/16.67,2); breakoutLastTime = time;
    updateBreakout(delta); drawBreakout(); breakoutAnimation = requestAnimationFrame(breakoutLoop);
}
function updateBreakout(delta) {
    const speed = 7*delta;
    if (breakoutKeys.left) breakoutPaddle.x -= speed;
    if (breakoutKeys.right) breakoutPaddle.x += speed;
    breakoutPaddle.x = Math.max(0,Math.min(BREAKOUT_W-breakoutPaddle.w,breakoutPaddle.x));
    if (!breakoutStarted) { breakoutBall.x = breakoutPaddle.x + breakoutPaddle.w/2; breakoutBall.y = BREAKOUT_H-40; return; }
    breakoutBall.x += breakoutBall.vx*delta; breakoutBall.y += breakoutBall.vy*delta;
    if (breakoutBall.x-breakoutBall.r < 0) { breakoutBall.x = breakoutBall.r; breakoutBall.vx *= -1; Sound.bounce(); }
    if (breakoutBall.x+breakoutBall.r > BREAKOUT_W) { breakoutBall.x = BREAKOUT_W-breakoutBall.r; breakoutBall.vx *= -1; Sound.bounce(); }
    if (breakoutBall.y-breakoutBall.r < 0) { breakoutBall.y = breakoutBall.r; breakoutBall.vy *= -1; Sound.bounce(); }
    if (breakoutBall.y+breakoutBall.r > BREAKOUT_H-breakoutPaddle.h && breakoutBall.x > breakoutPaddle.x && breakoutBall.x < breakoutPaddle.x+breakoutPaddle.w) {
        breakoutBall.y = BREAKOUT_H-breakoutPaddle.h-breakoutBall.r;
        const rel = (breakoutBall.x-(breakoutPaddle.x+breakoutPaddle.w/2))/(breakoutPaddle.w/2);
        breakoutBall.vx = rel*5; breakoutBall.vy = -Math.abs(breakoutBall.vy); Sound.bounce(); Haptic.light();
    }
    if (breakoutBall.y-breakoutBall.r > BREAKOUT_H) {
        breakoutLives--; $('breakoutLives').textContent = breakoutLives; Sound.gameover(); Haptic.heavy();
        if (breakoutLives <= 0) { breakoutOver=true; updateRecord('breakout',breakoutScore); $('breakoutHint').textContent = t('gameOver')+': '+breakoutScore; }
        else { breakoutStarted=false; breakoutBall.x = breakoutPaddle.x+breakoutPaddle.w/2; breakoutBall.y = BREAKOUT_H-40; breakoutBall.vx = 3.5*(Math.random()<.5?-1:1); breakoutBall.vy = -3.5; }
    }
    for (const b of breakoutBricks) {
        if (!b.alive) continue;
        if (breakoutBall.x+breakoutBall.r > b.x && breakoutBall.x-breakoutBall.r < b.x+b.w && breakoutBall.y+breakoutBall.r > b.y && breakoutBall.y-breakoutBall.r < b.y+b.h) {
            b.alive = false; breakoutScore += 10; $('breakoutScore').textContent = breakoutScore; Sound.brick(); Haptic.light();
            const oL = breakoutBall.x+breakoutBall.r-b.x, oR = (b.x+b.w)-(breakoutBall.x-breakoutBall.r);
            const oT = breakoutBall.y+breakoutBall.r-b.y, oB = (b.y+b.h)-(breakoutBall.y-breakoutBall.r);
            const m = Math.min(oL,oR,oT,oB);
            if (m===oL||m===oR) breakoutBall.vx *= -1; else breakoutBall.vy *= -1;
            break;
        }
    }
    const aliveCount = breakoutBricks.filter(b=>b.alive).length;
    if (aliveCount === 0 && !breakoutOver && !breakoutWon) {
        breakoutWon = true; breakoutOver = true;
        updateRecord('breakout', breakoutScore);
        $('breakoutHint').textContent = 'Победа! '+t('score')+': '+breakoutScore;
        Sound.win(); Haptic.heavy();
    }
}
function drawBreakout() {
    const ctx = breakoutCtx; ctx.clearRect(0,0,BREAKOUT_W,BREAKOUT_H);
    ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H);
    for (const b of breakoutBricks) { if (!b.alive) continue; ctx.fillStyle=b.color; ctx.shadowColor=b.color; ctx.shadowBlur=8; ctx.beginPath(); ctx.roundRect(b.x,b.y,b.w,b.h,5); ctx.fill(); }
    ctx.shadowBlur = 0;
    ctx.fillStyle='#55d6c2'; ctx.shadowColor='#55d6c2'; ctx.shadowBlur=12; ctx.beginPath(); ctx.roundRect(breakoutPaddle.x,BREAKOUT_H-breakoutPaddle.h-5,breakoutPaddle.w,breakoutPaddle.h,7); ctx.fill();
    ctx.fillStyle='#fff'; ctx.shadowColor='#fff'; ctx.shadowBlur=14; ctx.beginPath(); ctx.arc(breakoutBall.x,breakoutBall.y,breakoutBall.r,0,Math.PI*2); ctx.fill(); ctx.shadowBlur=0;
    if (!breakoutStarted && !breakoutOver && !breakoutPaused) { ctx.fillStyle='rgba(0,0,0,.5)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 22px Arial'; ctx.fillText('Тапни по полю или нажми Пробел',BREAKOUT_W/2,BREAKOUT_H/2); }
    if (breakoutPaused && !breakoutOver) { ctx.fillStyle='rgba(0,0,0,.65)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),BREAKOUT_W/2,BREAKOUT_H/2); }
    if (breakoutOver) { ctx.fillStyle='rgba(0,0,0,.65)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText(breakoutWon?'YOU WIN!':'GAME OVER',BREAKOUT_W/2,BREAKOUT_H/2); }
}

/* ---------- 15-PUZZLE (ПЯТНАШКИ) ---------- */
let p15Board=[], p15Moves=0, p15Started=false, p15Timer=null, p15Seconds=0, p15Over=false;
function startPuzzle15() {
    clearInterval(p15Timer); p15Moves=0; p15Seconds=0; p15Started=false; p15Over=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🔢 Пятнашки</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats">
                <span>Ходы: <b class="score" id="p15Moves">0</b></span>
                <span>Время: <b class="score" id="p15Time">00:00</b></span>
            </div>
            <div id="p15Board" style="width:min(100%,340px);aspect-ratio:1;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:20px auto;background:rgba(0,0,0,.2);padding:8px;border-radius:16px;border:1px solid var(--line)"></div>
            <p class="hint" id="p15Hint">Нажми на плитку рядом с пустой клеткой, чтобы поменять их местами.</p>
            <button class="btn" onclick="startPuzzle15()">${t('newGame')}</button>
        </div>`;
    p15Board = [...Array(15).keys()].map(i=>i+1); p15Board.push(0);
    for (let i=0;i<100;i++) {
        const emptyIdx = p15Board.indexOf(0);
        const valid = p15GetValidMoves(emptyIdx);
        const move = valid[Math.floor(Math.random()*valid.length)];
        [p15Board[emptyIdx], p15Board[move]] = [p15Board[move], p15Board[emptyIdx]];
    }
    if (isP15Solved()) startPuzzle15();
    renderP15();
    cleanupGame = () => clearInterval(p15Timer);
}
function p15GetValidMoves(emptyIdx) {
    const moves = [];
    const r = Math.floor(emptyIdx/4), c = emptyIdx%4;
    if (r > 0) moves.push(emptyIdx - 4);
    if (r < 3) moves.push(emptyIdx + 4);
    if (c > 0) moves.push(emptyIdx - 1);
    if (c < 3) moves.push(emptyIdx + 1);
    return moves;
}
function renderP15() {
    const board = $('p15Board'); if (!board) return;
    board.innerHTML = '';
    p15Board.forEach((num, i) => {
        const tile = document.createElement('button');
        tile.className = 'p15-tile';
        tile.style.cssText = 'aspect-ratio:1;border-radius:10px;font-size:clamp(18px,5vw,28px);font-weight:900;cursor:pointer;border:none;transition:all .15s;display:grid;place-items:center;';
        if (num === 0) {
            tile.style.background = 'rgba(0,0,0,.3)'; tile.style.boxShadow = 'inset 0 0 10px rgba(0,0,0,.5)';
            tile.style.cursor = 'default';
        } else {
            tile.style.background = 'linear-gradient(135deg,var(--accent),var(--accent2))';
            tile.style.color = '#071321';
            tile.style.boxShadow = '0 2px 6px rgba(0,0,0,.3)';
        }
        tile.textContent = num || '';
        if (num !== 0) tile.onclick = () => p15Move(i);
        board.appendChild(tile);
    });
    if ($('p15Moves')) $('p15Moves').textContent = p15Moves;
}
function p15Move(idx) {
    if (p15Over) return;
    const emptyIdx = p15Board.indexOf(0);
    if (!p15GetValidMoves(emptyIdx).includes(idx)) return;
    [p15Board[emptyIdx], p15Board[idx]] = [p15Board[idx], p15Board[emptyIdx]];
    p15Moves++;
    Sound.move(); Haptic.light();
    if (!p15Started) {
        p15Started = true;
        p15Timer = setInterval(() => {
            p15Seconds++;
            if ($('p15Time')) $('p15Time').textContent = String(Math.floor(p15Seconds/60)).padStart(2,'0')+':'+String(p15Seconds%60).padStart(2,'0');
        }, 1000);
    }
    renderP15();
    if (isP15Solved()) {
        p15Over = true; clearInterval(p15Timer);
        Sound.win(); Haptic.heavy(); spawnConfetti();
        $('p15Hint').textContent = `🎉 Победа! ${p15Moves} ходов за ${p15Seconds} сек.`;
        const currentRecord = profile.records.puzzle15;
        if (!currentRecord || p15Moves < currentRecord) {
            profile.records.puzzle15 = p15Moves;
            saveProfile();
            showToast('Новый рекорд!', `Пятнашки — ${p15Moves} ходов`);
        }
    }
}
function isP15Solved() {
    for (let i=0;i<15;i++) if (p15Board[i] !== i+1) return false;
    return true;
}
</script>
<script>
/* ===== ПОКЕР (ТЕХАССКИЙ ХОЛДЕМ) ===== */
let pokerState = null;
const POKER_START = 1000, POKER_SB = 10, POKER_BB = 20;
const POKER_SEATS = ['Ты','Алиса','Боб','Карл'];

function startPoker() {
    pokerState = {
        players: POKER_SEATS.map((name,i)=>({ name, isHuman:i===0, stack:POKER_START, hand:[], bet:0, folded:false, allin:false, acted:false })),
        deck:[], community:[], pot:0, currentBet:0, dealer:0, turn:0, phase:'preflop', over:false, handOver:false, winnerText:''
    };
    renderPoker();
    nextPokerHand();
    cleanupGame = () => { pokerState = null; };
}
function nextPokerHand() {
    const st = pokerState; if (!st) return;
    const alive = st.players.filter(p=>p.stack>0);
    if (alive.length < 2) { st.over = true; renderPoker(); return; }
    st.deck = shuffle(makeDeck(RANKS52));
    st.community = []; st.pot = 0; st.currentBet = 0;
    st.phase = 'preflop'; st.handOver = false; st.winnerText = '';
    st.players.forEach(p=>{ p.hand=[]; p.bet=0; p.folded=p.stack<=0; p.allin=false; p.acted=false; });
    st.dealer = (st.dealer+1) % st.players.length;
    while (st.players[st.dealer].stack<=0) st.dealer = (st.dealer+1) % st.players.length;
    const sbIdx = nextActiveSeat(st, st.dealer);
    const bbIdx = nextActiveSeat(st, sbIdx);
    postBlind(st, sbIdx, POKER_SB);
    postBlind(st, bbIdx, POKER_BB);
    st.currentBet = POKER_BB;
    for (let i=0;i<2;i++) st.players.forEach(p=>{ if (!p.folded) p.hand.push(st.deck.pop()); });
    st.turn = nextActiveSeat(st, bbIdx);
    renderPoker();
    if (st.turn === 0) setTimeout(()=>showPokerActions(), 200);
    else setTimeout(pokerAITurn, 700);
}
function nextActiveSeat(st, from) {
    let i = from;
    for (let k=0;k<st.players.length;k++) {
        i = (i+1) % st.players.length;
        if (st.players[i].stack>0 && !st.players[i].folded) return i;
    }
    return from;
}
function postBlind(st, idx, amt) {
    const p = st.players[idx];
    const v = Math.min(amt, p.stack);
    p.stack -= v; p.bet += v; st.pot += v;
    if (p.stack === 0) p.allin = true;
}
function activePlayers(st) { return st.players.filter(p=>!p.folded); }
function pokerAITurn() {
    const st = pokerState; if (!st || st.handOver || st.over) return;
    if (st.turn === 0) return;
    const p = st.players[st.turn];
    if (p.folded || p.stack<=0) { st.turn = nextActiveSeat(st, st.turn); return pokerAITurn(); }
    const toCall = st.currentBet - p.bet;
    const strength = pokerAIStrength(p, st);
    const smart = profile.settings.smartAI;
    let action;
    if (toCall <= 0) {
        if (strength > (smart?0.6:0.7) && Math.random()<(smart?0.7:0.5)) action = {type:'raise', amt: Math.min(p.stack, st.currentBet + POKER_BB*(smart?3:2))};
        else if (strength > 0.5 && Math.random()<(smart?0.4:0.3)) action = {type:'raise', amt: Math.min(p.stack, st.currentBet + POKER_BB)};
        else action = {type:'check'};
    } else {
        const potOdds = toCall / (st.pot + toCall);
        if (strength < potOdds*(smart?0.9:0.8) && Math.random()<(smart?0.8:0.7)) action = {type:'fold'};
        else if (strength > (smart?0.65:0.75) && Math.random()<(smart?0.5:0.35)) action = {type:'raise', amt: Math.min(p.stack, st.currentBet*(smart?3:2) + POKER_BB)};
        else action = {type:'call'};
    }
    applyPokerAction(st.turn, action);
}
function pokerAIStrength(p, st) {
    const known = [...p.hand, ...st.community];
    if (known.length < 5) {
        if (known.length === 2) {
            const [a,b] = p.hand;
            const hi = Math.max(rankValue(a.r), rankValue(b.r));
            const pair = a.r===b.r;
            let base = pair ? 0.55 : Math.max(0.15, (hi-1)/16);
            if (a.s===b.s) base += 0.05;
            return base;
        }
        return 0.4;
    }
    const hand = evaluatePokerHand(known);
    return [0.15,0.35,0.45,0.55,0.65,0.75,0.85,0.95,1][hand.rank];
}
function rankValue(r) { return ['2','3','4','5','6','7','8','9','10','J','Q','K','A'].indexOf(r)+1; }
function evaluatePokerHand(cards) {
    if (cards.length < 5) {
        if (cards.length===2 && cards[0].r===cards[1].r) return {rank:1, name:'Пара'};
        return {rank:0, name:'Старшая карта'};
    }
    const combos = [];
    const n = cards.length;
    for (let a=0;a<n-4;a++) for (let b=a+1;b<n-3;b++) for (let c=b+1;c<n-2;c++) for (let d=c+1;d<n-1;d++) for (let e=d+1;e<n;e++) combos.push([cards[a],cards[b],cards[c],cards[d],cards[e]]);
    let best = null;
    combos.forEach(c=>{ const ev = eval5(c); if (!best || compareEval(ev,best)>0) best = ev; });
    return best;
}
function eval5(c) {
    const ranks = c.map(x=>rankValue(x.r)).sort((a,b)=>b-a);
    const suits = c.map(x=>x.s);
    const flush = suits.every(s=>s===suits[0]);
    const uniq = [...new Set(ranks)];
    let straight = false, straightHigh = 0;
    if (uniq.length===5) {
        if (uniq[0]-uniq[4]===4) { straight = true; straightHigh = uniq[0]; }
        if (uniq.join(',')==='14,5,4,3,2') { straight = true; straightHigh = 5; }
    }
    const counts = {}; ranks.forEach(r=>counts[r]=(counts[r]||0)+1);
    const groups = Object.entries(counts).map(([r,c])=>({r:+r,c})).sort((a,b)=> b.c-a.c || b.r-a.r);
    if (flush && straight) return {rank:8, name:'Стрит-флеш', tie:[straightHigh]};
    if (groups[0].c===4) return {rank:7, name:'Каре', tie:[groups[0].r, groups[1].r]};
    if (groups[0].c===3 && groups[1].c===2) return {rank:6, name:'Фулл-хаус', tie:[groups[0].r, groups[1].r]};
    if (flush) return {rank:5, name:'Флеш', tie:ranks};
    if (straight) return {rank:4, name:'Стрит', tie:[straightHigh]};
    if (groups[0].c===3) return {rank:3, name:'Тройка', tie:[groups[0].r, ...groups.slice(1).map(g=>g.r)]};
    if (groups[0].c===2 && groups[1].c===2) return {rank:2, name:'Две пары', tie:[groups[0].r, groups[1].r, groups[2].r]};
    if (groups[0].c===2) return {rank:1, name:'Пара', tie:[groups[0].r, ...groups.slice(1).map(g=>g.r)]};
    return {rank:0, name:'Старшая карта', tie:ranks};
}
function compareEval(a, b) {
    if (a.rank !== b.rank) return a.rank - b.rank;
    const ta = a.tie || [], tb = b.tie || [];
    for (let i=0;i<Math.max(ta.length,tb.length);i++) {
        const x = ta[i]||0, y = tb[i]||0;
        if (x!==y) return x-y;
    }
    return 0;
}
function applyPokerAction(seatIdx, action) {
    const st = pokerState; if (!st || st.handOver) return;
    const p = st.players[seatIdx];
    if (action.type==='fold') { p.folded = true; Sound.move(); }
    else if (action.type==='check') { Sound.move(); }
    else if (action.type==='call') {
        const toCall = Math.min(st.currentBet - p.bet, p.stack);
        p.stack -= toCall; p.bet += toCall; st.pot += toCall;
        if (p.stack === 0) p.allin = true;
        Sound.chip(); Haptic.light();
    } else if (action.type==='raise') {
        const target = Math.min(action.amt, p.stack + p.bet);
        const add = target - p.bet;
        p.stack -= add; p.bet = target; st.pot += add;
        st.currentBet = Math.max(st.currentBet, target);
        if (p.stack === 0) p.allin = true;
        Sound.chip(); Haptic.medium();
    }
    p.acted = true;
    st.turn = nextActiveSeat(st, seatIdx);
    renderPoker();
    setTimeout(checkPokerRoundEnd, 300);
}
function checkPokerRoundEnd() {
    const st = pokerState; if (!st || st.handOver || st.over) return;
    const alive = activePlayers(st);
    if (alive.length === 1) { endPokerHand(alive[0]); return; }
    const allActed = alive.every(p => p.acted && (p.bet === st.currentBet || p.allin));
    if (allActed) {
        if (st.phase === 'preflop') { st.phase = 'flop'; st.community.push(st.deck.pop(), st.deck.pop(), st.deck.pop()); }
        else if (st.phase === 'flop') { st.phase = 'turn'; st.community.push(st.deck.pop()); }
        else if (st.phase === 'turn') { st.phase = 'river'; st.community.push(st.deck.pop()); }
        else if (st.phase === 'river') { endPokerHand(null); return; }
        st.players.forEach(p=>{ p.bet=0; p.acted=false; });
        st.currentBet = 0;
        st.turn = nextActiveSeat(st, st.dealer);
        renderPoker();
        if (st.turn === 0) setTimeout(()=>showPokerActions(), 400);
        else setTimeout(pokerAITurn, 700);
    } else {
        if (st.turn === 0) setTimeout(()=>showPokerActions(), 300);
        else setTimeout(pokerAITurn, 600);
    }
}
function endPokerHand(singleWinner) {
    const st = pokerState; if (!st) return;
    st.handOver = true;
    let winners = [];
    if (singleWinner) { winners = [singleWinner]; }
    else {
        const alive = activePlayers(st);
        const evals = alive.map(p=>({p, ev: evaluatePokerHand([...p.hand, ...st.community])}));
        evals.sort((a,b)=>compareEval(b.ev,a.ev));
        const best = evals[0].ev;
        winners = evals.filter(e=>compareEval(e.ev,best)===0).map(e=>e.p);
    }
    const share = Math.floor(st.pot / winners.length);
    winners.forEach(w=>{ w.stack += share; });
    st.pot -= share * winners.length;
    if (winners.length === 1) {
        const w = winners[0];
        const ev = evaluatePokerHand([...w.hand, ...st.community]);
        st.winnerText = `${w.name} — ${ev.name}`;
        if (w.isHuman) { Sound.win(); Haptic.heavy(); updateRecord('poker', w.stack); }
        else { Sound.gameover(); Haptic.heavy(); }
    } else {
        st.winnerText = t('splitPot');
        Sound.score(); Haptic.medium();
    }
    renderPoker();
    setTimeout(() => { if (pokerState === st) nextPokerHand(); }, 2500);
}
function showPokerActions() {
    const st = pokerState; if (!st || st.handOver || st.over) return;
    if (st.turn !== 0) return;
    const p = st.players[0];
    const toCall = st.currentBet - p.bet;
    const bar = $('pokerActions');
    if (!bar) return;
    const canCheck = toCall <= 0;
    const canCall = toCall > 0 && toCall < p.stack;
    const canRaise = p.stack > toCall + POKER_BB;
    bar.innerHTML = `
        <button class="btn danger" onclick="pokerHumanAction('fold')">${t('fold')}</button>
        ${canCheck ? `<button class="btn secondary" onclick="pokerHumanAction('check')">${t('check')}</button>` : ''}
        ${canCall ? `<button class="btn secondary" onclick="pokerHumanAction('call')">${t('call')} ${toCall}</button>` : ''}
        ${canRaise ? `<button class="btn" onclick="pokerHumanAction('raise')">${t('raise')}</button>` : ''}
        ${p.stack <= toCall ? `<button class="btn" onclick="pokerHumanAction('call')">${t('allin')}</button>` : ''}
    `;
}
function pokerHumanAction(type) {
    const st = pokerState; if (!st) return;
    const p = st.players[0];
    if (type === 'raise') {
        const min = st.currentBet + POKER_BB;
        const max = p.stack + p.bet;
        const val = prompt(`${t('raise')}: ${min}–${max}`, String(Math.min(max, st.currentBet + POKER_BB*2)));
        if (val === null) return;
        const amt = Math.max(min, Math.min(max, parseInt(val) || min));
        applyPokerAction(0, {type:'raise', amt});
    } else {
        applyPokerAction(0, {type:type});
    }
    const bar = $('pokerActions'); if (bar) bar.innerHTML = '';
    Haptic.light();
}
function renderPoker() {
    const st = pokerState; if (!st) return;
    const panel = $('gamePanel'); if (!panel) return;
    if (!panel.querySelector('.cards-table')) {
        panel.innerHTML = `
            <div class="gamehead"><h2>♠️ Покер (Холдем)</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
            <div class="cards-table" id="pokerTable">
                <div class="pot">${t('pot')}: <b id="pokerPot">0</b></div>
                <div class="seat-row" id="pokerSeatsTop"></div>
                <div class="community" id="pokerCommunity"></div>
                <div class="hand-label" id="pokerHandLabel"></div>
                <div class="seat-row" id="pokerSeatsBottom"></div>
                <div class="action-bar" id="pokerActions"></div>
            </div>
            <div class="controls"><button class="btn secondary" onclick="startPoker()">${t('newGame')}</button></div>
        `;
    }
    const potEl = $('pokerPot'); if (potEl) potEl.textContent = st.pot;
    const top = $('pokerSeatsTop'), bottom = $('pokerSeatsBottom');
    if (top) top.innerHTML = ''; if (bottom) bottom.innerHTML = '';
    st.players.forEach((p,i)=>{
        const seat = document.createElement('div');
        seat.className = 'seat' + (st.turn===i && !st.handOver ? ' active' : '') + (p.folded ? ' folded' : '');
        const showCards = p.isHuman || st.handOver;
        const cardsHTML = p.hand.map(c=>cardHTML(c, true, !showCards)).join('');
        seat.innerHTML = `
            <div class="seat-name">${p.name}${i===st.dealer?' 🎩':''}</div>
            <div class="seat-stack">${p.stack} 🪙</div>
            <div class="seat-bet">${p.bet>0?p.bet+' 🪙':''}</div>
            <div class="seat-cards">${cardsHTML}</div>
        `;
        if (top && (i===1 || i===2)) top.appendChild(seat);
        else if (bottom) bottom.appendChild(seat);
    });
    const commEl = $('pokerCommunity'); if (commEl) commEl.innerHTML = st.community.map(c=>cardHTML(c)).join('');
    const p0 = st.players[0];
    const labelEl = $('pokerHandLabel');
    if (labelEl) {
        if (st.handOver && st.winnerText) labelEl.textContent = st.winnerText;
        else if (p0.hand.length) {
            const known = [...p0.hand, ...st.community];
            if (known.length >= 2) {
                const ev = evaluatePokerHand(known);
                labelEl.textContent = `${t('hand')}: ${ev.name}`;
            }
        } else labelEl.textContent = '';
    }
    if (st.handOver) { const bar = $('pokerActions'); if (bar) bar.innerHTML = ''; }
}

/* ===== ДУРАК (ПОДКИДНОЙ, 36 КАРТ) ===== */
let durakState = null;

function startDurak() {
    const deck = shuffle(makeDeck(RANKS36));
    const trumpCard = deck[0];
    const trump = trumpCard.s;
    const hands = { human: [], ai: [] };
    for (let i = 0; i < 6; i++) { hands.human.push(deck.pop()); hands.ai.push(deck.pop()); }
    durakState = { deck, trumpCard, trump, hands, table: [], discard: [], turn: 'human', phase: 'attack', over: false, message: '', trumpTaken: false };
    renderDurak();
    cleanupGame = () => { durakState = null; };
}
function durakCanBeat(attack, defend) {
    if (attack.s === defend.s) return rankValue(defend.r) > rankValue(attack.r);
    if (defend.s === durakState.trump && attack.s !== durakState.trump) return true;
    return false;
}
function durakDrawToSix(who) {
    const st = durakState;
    while (st.hands[who].length < 6 && st.deck.length > 0) st.hands[who].push(st.deck.pop());
    if (st.deck.length === 0 && !st.trumpTaken && st.hands[who].length < 6) {
        st.hands[who].push(st.trumpCard); st.trumpTaken = true;
    }
}
function renderDurak() {
    const st = durakState; if (!st) return;
    const panel = $('gamePanel'); if (!panel) return;
    const humanCards = st.hands.human.map((c, i) => `
        <div class="playing-card ${SUIT_COLORS[c.s]==='red'?'red':''}" onclick="durakHumanPlay(${i})" style="cursor:pointer">
            <span class="rank">${c.r}</span><span class="suit">${c.s}</span>
        </div>`).join('');
    const aiCards = st.hands.ai.map(() => `<div class="playing-card hidden small"></div>`).join('');
    const tableHTML = st.table.map((pair) => `
        <div style="display:inline-flex;gap:4px;padding:4px;border-radius:10px;background:rgba(0,0,0,.2);margin:2px">
            ${cardHTML(pair.attack)}
            ${pair.defend ? cardHTML(pair.defend) : '<div style="width:38px;height:52px;border:1px dashed var(--line);border-radius:6px"></div>'}
        </div>`).join('');
    const trumpLabel = st.trumpTaken ? '(в игре)' : `${st.trump} ${st.trumpCard.r}`;
    panel.innerHTML = `
        <div class="gamehead"><h2>🃏 Дурак</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="cards-table">
            <div class="pot">${t('trump')}: <b style="color:${SUIT_COLORS[st.trump]==='red'?'#ff647c':'#edf6ff'}">${trumpLabel}</b> · ${t('deck')}: <b>${st.deck.length}</b></div>
            <div class="seat-row">
                <div class="seat" style="flex:2">
                    <div class="seat-name">ИИ (${st.hands.ai.length})</div>
                    <div class="seat-cards">${aiCards}</div>
                </div>
            </div>
            <div class="community" style="min-height:70px">${tableHTML || '<span style="color:var(--muted);align-self:center">Стол пуст</span>'}</div>
            <div class="hand-label">${st.message || (st.turn==='human' ? (st.phase==='attack'?'Твой ход: атакуй':'Твой ход: отбивайся') : 'Ход ИИ...')}</div>
            <div class="seat-row">
                <div class="seat" style="flex:2">
                    <div class="seat-name">Ты</div>
                    <div class="seat-cards">${humanCards}</div>
                </div>
            </div>
            <div class="action-bar">
                ${st.phase==='attack' && st.turn==='human' && st.table.length>0 ? `<button class="btn" onclick="durakHumanDone()">${t('done')}</button>` : ''}
                ${st.phase==='defend' && st.turn==='human' ? `<button class="btn secondary" onclick="durakHumanTake()">${t('take')}</button>` : ''}
                ${st.phase==='attack' && st.turn==='human' && st.table.length>0 ? `<button class="btn secondary" onclick="durakHumanTake()">${t('take')}</button>` : ''}
            </div>
        </div>
        <div class="controls"><button class="btn secondary" onclick="startDurak()">${t('newGame')}</button></div>
    `;
    if (st.turn === 'ai' && !st.over) setTimeout(durakAITurn, 700);
}
function durakHumanPlay(idx) {
    const st = durakState; if (!st || st.turn !== 'human' || st.over) return;
    const card = st.hands.human[idx];
    if (st.phase === 'attack') {
        if (st.table.length > 0 && st.table.length >= st.hands.ai.length) { st.message = 'Нельзя больше подкидывать'; renderDurak(); return; }
        if (st.table.length > 0) {
            const ranksOnTable = new Set(st.table.flatMap(p => [p.attack.r, p.defend ? p.defend.r : null]).filter(Boolean));
            if (!ranksOnTable.has(card.r)) { st.message = 'Нужен такой же ранг'; renderDurak(); return; }
        }
        st.table.push({attack: card, defend: null});
        st.hands.human.splice(idx, 1);
        st.phase = 'defend'; Sound.card(); Haptic.light(); renderDurak();
    } else if (st.phase === 'defend') {
        const undefended = st.table.find(p => !p.defend);
        if (!undefended) return;
        if (durakCanBeat(undefended.attack, card)) {
            undefended.defend = card;
            st.hands.human.splice(idx, 1);
            Sound.card(); Haptic.light();
            const stillOpen = st.table.some(p => !p.defend);
            if (!stillOpen) { st.phase = 'attack'; st.turn = 'human'; st.message = 'Бито. Можешь подкинуть или завершить'; }
            renderDurak();
        } else { st.message = 'Эта карта не бьёт'; renderDurak(); }
    }
}
function durakHumanDone() {
    const st = durakState; if (!st) return;
    const allDefended = st.table.every(p => p.defend);
    if (!allDefended) { st.message = 'Есть неотбитые карты'; renderDurak(); return; }
    st.discard.push(...st.table.flatMap(p => [p.attack, p.defend]));
    st.table = [];
    durakDrawToSix('human'); durakDrawToSix('ai');
    st.turn = 'ai'; st.phase = 'attack'; st.message = '';
    if (st.hands.human.length === 0) { durakEnd('human'); return; }
    renderDurak();
}
function durakHumanTake() {
    const st = durakState; if (!st) return;
    const toTake = [];
    st.table.forEach(p => { toTake.push(p.attack); if (p.defend) toTake.push(p.defend); });
    st.hands.human.push(...toTake);
    st.table = [];
    durakDrawToSix('ai');
    st.turn = 'ai'; st.phase = 'attack'; st.message = 'Ты взял карты';
    Haptic.medium(); renderDurak();
}
function durakAITurn() {
    const st = durakState; if (!st || st.turn !== 'ai' || st.over) return;
    const smart = profile.settings.smartAI;
    if (st.phase === 'attack') {
        if (st.table.length === 0) {
            if (st.hands.ai.length === 0) { durakEnd('ai'); return; }
            const idx = smart ? durakAIPickAttackSmart() : durakAIPickAttack();
            st.table.push({attack: st.hands.ai[idx], defend: null});
            st.hands.ai.splice(idx, 1);
            st.phase = 'defend'; st.turn = 'human';
            Sound.card(); Haptic.light(); renderDurak();
        } else {
            const ranksOnTable = new Set(st.table.flatMap(p => [p.attack.r, p.defend ? p.defend.r : null]).filter(Boolean));
            const canAdd = st.hands.ai.find(c => ranksOnTable.has(c.r));
            if (canAdd && st.table.length < 6) {
                const idx = st.hands.ai.indexOf(canAdd);
                st.table.push({attack: canAdd, defend: null});
                st.hands.ai.splice(idx, 1);
                st.turn = 'human'; st.phase = 'defend';
                Sound.card(); Haptic.light(); renderDurak();
            } else { durakAIDone(); }
        }
    } else if (st.phase === 'defend') {
        const undefended = st.table.find(p => !p.defend);
        if (!undefended) { st.phase = 'attack'; st.turn = 'human'; renderDurak(); return; }
        const beatIdx = smart ? durakAIPickDefendSmart(undefended) : st.hands.ai.findIndex(c => durakCanBeat(undefended.attack, c));
        if (beatIdx >= 0) {
            undefended.defend = st.hands.ai[beatIdx];
            st.hands.ai.splice(beatIdx, 1);
            Sound.card(); Haptic.light();
            const stillOpen = st.table.some(p => !p.defend);
            if (stillOpen) { renderDurak(); return; }
            st.phase = 'attack'; st.turn = 'human';
            renderDurak();
        } else { durakAITake(); }
    }
}
function durakAIPickAttack() {
    const st = durakState;
    let best = 0;
    for (let i = 1; i < st.hands.ai.length; i++) {
        if (rankValue(st.hands.ai[i].r) < rankValue(st.hands.ai[best].r)) best = i;
    }
    return best;
}
function durakAIPickAttackSmart() {
    const st = durakState;
    let best = 0, bestScore = 999;
    for (let i = 0; i < st.hands.ai.length; i++) {
        const c = st.hands.ai[i];
        let score = rankValue(c.r);
        if (c.s === st.trump) score += 20;
        if (score < bestScore) { bestScore = score; best = i; }
    }
    return best;
}
function durakAIPickDefendSmart(undefended) {
    const st = durakState;
    const valid = [];
    st.hands.ai.forEach((c, i) => { if (durakCanBeat(undefended.attack, c)) valid.push({c, i}); });
    if (!valid.length) return -1;
    const sameSuit = valid.filter(v => v.c.s === undefended.attack.s);
    if (sameSuit.length) { sameSuit.sort((a,b)=>rankValue(a.c.r)-rankValue(b.c.r)); return sameSuit[0].i; }
    const trumps = valid.filter(v => v.c.s === st.trump);
    trumps.sort((a,b)=>rankValue(a.c.r)-rankValue(b.c.r));
    return trumps[0].i;
}
function durakAIDone() {
    const st = durakState; if (!st) return;
    st.discard.push(...st.table.flatMap(p => [p.attack, p.defend]));
    st.table = [];
    durakDrawToSix('human'); durakDrawToSix('ai');
    st.turn = 'human'; st.phase = 'attack'; st.message = 'ИИ отбился';
    if (st.hands.ai.length === 0) { durakEnd('ai'); return; }
    renderDurak();
}
function durakAITake() {
    const st = durakState; if (!st) return;
    const toTake = [];
    st.table.forEach(p => { toTake.push(p.attack); if (p.defend) toTake.push(p.defend); });
    st.hands.ai.push(...toTake);
    st.table = [];
    durakDrawToSix('human');
    st.turn = 'human'; st.phase = 'attack'; st.message = 'ИИ взял карты';
    Haptic.medium(); renderDurak();
}
function durakEnd(winner) {
    const st = durakState; if (!st) return;
    st.over = true;
    st.message = winner === 'human' ? '🎉 Ты победил!' : 'ИИ победил';
    if (winner === 'human') { Sound.win(); Haptic.heavy(); const prev = profile.records.durak || 0; updateRecord('durak', prev + 1); }
    else { Sound.gameover(); Haptic.heavy(); }
    renderDurak();
}

/* ===== КОЗЁЛ (2 НА 2, 36 КАРТ) ===== */
let kozState = null;

function startKoz() {
    const deck = shuffle(makeDeck(RANKS36));
    const hands = { you: [], ally: [], ai1: [], ai2: [] };
    for (let i = 0; i < 6; i++) {
        hands.you.push(deck.pop()); hands.ally.push(deck.pop());
        hands.ai1.push(deck.pop()); hands.ai2.push(deck.pop());
    }
    kozState = { deck, hands, trump: null, table: [], turn: 'you', teamAScore: 0, teamBScore: 0, over: false, message: 'Козырь будет назначен первым ходом', waitingTrump: true, trickCount: 0 };
    renderKoz();
    cleanupGame = () => { kozState = null; };
}
function renderKoz() {
    const st = kozState; if (!st) return;
    const panel = $('gamePanel'); if (!panel) return;
    const youCards = st.hands.you.map((c, i) => `
        <div class="playing-card ${SUIT_COLORS[c.s]==='red'?'red':''}" onclick="kozPlayCard(${i})" style="cursor:pointer">
            <span class="rank">${c.r}</span><span class="suit">${c.s}</span>
        </div>`).join('');
    const tableHTML = st.table.map((c) => `
        <div style="display:inline-flex;flex-direction:column;align-items:center;margin:2px">
            ${cardHTML(c.card)}
            <small style="font-size:10px;color:var(--muted)">${c.owner}</small>
        </div>`).join('');
    panel.innerHTML = `
        <div class="gamehead"><h2>🐐 Козёл (2 на 2)</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="cards-table">
            <div class="pot">Ты + Союзник: <b>${st.teamAScore}</b> · ИИ1 + ИИ2: <b>${st.teamBScore}</b> · ${t('trump')}: <b>${st.trump || '—'}</b> · ${t('deck')}: <b>${st.deck.length}</b></div>
            <div class="seat-row">
                <div class="seat"><div class="seat-name">ИИ1 (${st.hands.ai1.length})</div><div class="seat-cards">${st.hands.ai1.map(()=> '<div class="playing-card hidden small"></div>').join('')}</div></div>
                <div class="seat"><div class="seat-name">Союзник (${st.hands.ally.length})</div><div class="seat-cards">${st.hands.ally.map(()=> '<div class="playing-card hidden small"></div>').join('')}</div></div>
            </div>
            <div class="community" style="min-height:70px">${tableHTML || '<span style="color:var(--muted);align-self:center">Стол пуст</span>'}</div>
            <div class="hand-label">${st.message}</div>
            <div class="seat-row">
                <div class="seat"><div class="seat-name">ИИ2 (${st.hands.ai2.length})</div><div class="seat-cards">${st.hands.ai2.map(()=> '<div class="playing-card hidden small"></div>').join('')}</div></div>
                <div class="seat" style="flex:2"><div class="seat-name">Ты</div><div class="seat-cards">${youCards}</div></div>
            </div>
            <div class="action-bar">
                ${st.waitingTrump && st.turn === 'you' ? `<button class="btn" onclick="kozDeclareTrump()">Назначить козырь</button>` : ''}
            </div>
        </div>
        <div class="controls"><button class="btn secondary" onclick="startKoz()">${t('newGame')}</button></div>
    `;
    if (st.turn !== 'you' && !st.over && !st.waitingTrump) setTimeout(kozAITurn, 700);
}
function kozDeclareTrump() {
    const st = kozState; if (!st) return;
    const suits = ['♠','♥','♦','♣'];
    const pick = prompt('Выбери козырь: ♠ ♥ ♦ ♣', '♠');
    const s = suits.includes(pick) ? pick : '♠';
    st.trump = s; st.waitingTrump = false;
    st.message = `Козырь: ${s}. Твой ход`;
    Haptic.light(); renderKoz();
}
function kozPlayCard(idx) {
    const st = kozState; if (!st || st.turn !== 'you' || st.over || st.waitingTrump) return;
    const card = st.hands.you[idx];
    if (st.table.length > 0) {
        const lead = st.table[0].card;
        const sameSuit = card.s === lead.s;
        const canBeat = sameSuit ? rankValue(card.r) > rankValue(lead.r) : card.s === st.trump && lead.s !== st.trump;
        if (!canBeat) { st.message = 'Не бьёт'; renderKoz(); return; }
    }
    st.table.push({card, owner: 'Ты'});
    st.hands.you.splice(idx, 1);
    Sound.card(); Haptic.light();
    st.turn = 'ai1';
    renderKoz();
}
function kozAITurn() {
    const st = kozState; if (!st || st.over) return;
    const owner = st.turn;
    const hand = st.hands[owner];
    if (!hand || hand.length === 0) { kozAdvanceTurn(); return; }
    let chosen = null;
    const smart = profile.settings.smartAI;
    if (st.table.length === 0) {
        chosen = smart ? kozAIPickLeadSmart(hand, st) : hand[0];
    } else {
        const lead = st.table[0].card;
        const idx = hand.findIndex(c => c.s === lead.s && rankValue(c.r) > rankValue(lead.r));
        const trumpIdx = hand.findIndex(c => c.s === st.trump && lead.s !== st.trump);
        if (smart) {
            if (idx >= 0) chosen = hand[idx];
            else if (trumpIdx >= 0) chosen = hand[trumpIdx];
            else chosen = hand.reduce((a,b)=>rankValue(a.r) < rankValue(b.r) ? a : b);
        } else {
            chosen = idx >= 0 ? hand[idx] : (trumpIdx >= 0 ? hand[trumpIdx] : hand[0]);
        }
    }
    const ci = hand.indexOf(chosen);
    st.table.push({card: chosen, owner: owner === 'ally' ? 'Союзник' : owner === 'ai1' ? 'ИИ1' : 'ИИ2'});
    hand.splice(ci, 1);
    Sound.card(); Haptic.light();
    kozAdvanceTurn();
}
function kozAIPickLeadSmart(hand, st) {
    const nonTrump = hand.filter(c => c.s !== st.trump);
    if (nonTrump.length) return nonTrump.reduce((a,b)=>rankValue(a.r) < rankValue(b.r) ? a : b);
    return hand.reduce((a,b)=>rankValue(a.r) < rankValue(b.r) ? a : b);
}
function kozAdvanceTurn() {
    const st = kozState; if (!st) return;
    const order = ['you', 'ai1', 'ally', 'ai2'];
    const cur = order.indexOf(st.turn);
    const next = order[(cur + 1) % 4];
    st.turn = next;
    if (st.turn === 'you') {
        const bestIdx = st.table.reduce((bi, c, i) => {
            const b = st.table[bi].card;
            if (c.card.s === b.s && rankValue(c.card.r) > rankValue(b.r)) return i;
            if (c.card.s === st.trump && b.s !== st.trump) return i;
            return bi;
        }, 0);
        const winner = st.table[bestIdx].owner;
        st.message = `Взятка: ${winner}`;
        if (winner === 'Ты' || winner === 'Союзник') st.teamAScore++;
        else st.teamBScore++;
        st.table = [];
        st.turn = (winner === 'Ты' || winner === 'Союзник') ? 'you' : 'ai1';
        st.trickCount++;
        Haptic.medium();
        if (st.hands.you.length === 0 && st.hands.ally.length === 0 && st.hands.ai1.length === 0 && st.hands.ai2.length === 0) {
            st.over = true;
            if (st.teamAScore > st.teamBScore) { st.message = `🎉 Победа! ${st.teamAScore}:${st.teamBScore}`; Sound.win(); Haptic.heavy(); updateRecord('koz', st.teamAScore); }
            else { st.message = `Поражение ${st.teamAScore}:${st.teamBScore}`; Sound.gameover(); Haptic.heavy(); }
        }
    } else {
        st.message = `Ход: ${next === 'ally' ? 'Союзник' : next === 'ai1' ? 'ИИ1' : 'ИИ2'}`;
    }
    renderKoz();
}

/* ===== ФИНАЛЬНАЯ ИНИЦИАЛИЗАЦИЯ ===== */
updateProfileButton();
applyLanguage();
initVolume();
checkStreak();
updateNyStreak();
</script>
</body>
    </html>
