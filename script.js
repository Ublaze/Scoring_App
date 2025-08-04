// Global variables to store match data
let match = {
    teams: {
        team1: {
            name: '',
            players: [],
            battingOrder: [],
            score: 0,
            wickets: 0,
            overs: 0,
            balls: 0,
            extras: { wides: 0, noBalls: 0, byes: 0, legByes: 0 },
            batting: []
        },
        team2: {
            name: '',
            players: [],
            battingOrder: [],
            score: 0,
            wickets: 0,
            overs: 0,
            balls: 0,
            extras: { wides: 0, noBalls: 0, byes: 0, legByes: 0 },
            batting: []
        }
    },
    settings: {
        playersPerTeam: 11,
        totalOvers: 20
    },
    currentInnings: 1,
    battingTeam: 'team1',
    bowlingTeam: 'team2',
    currentBatsmen: {
        striker: null,
        nonStriker: null
    },
    currentBowler: null,
    overInProgress: [],
    overHistory: [],
    bowlingStats: {}
};

// DOM Elements
const setupScreen = document.getElementById('setup-screen');
const playersScreen = document.getElementById('players-screen');
const tossScreen = document.getElementById('toss-screen');
const scoringScreen = document.getElementById('scoring-screen');
const scorecardScreen = document.getElementById('scorecard-screen');

// Setup Screen Elements
const team1NameInput = document.getElementById('team1-name');
const team2NameInput = document.getElementById('team2-name');
const playersPerTeamInput = document.getElementById('players-per-team');
const oversInput = document.getElementById('overs');
const setupNextBtn = document.getElementById('setup-next');

// Players Screen Elements
const team1Header = document.getElementById('team1-header');
const team2Header = document.getElementById('team2-header');
const team1PlayersList = document.getElementById('team1-players-list');
const team2PlayersList = document.getElementById('team2-players-list');
const playersBackBtn = document.getElementById('players-back');
const playersNextBtn = document.getElementById('players-next');

// Toss Screen Elements
const tossWinnerSelect = document.getElementById('toss-winner');
const tossDecisionSelect = document.getElementById('toss-decision');
const tossBackBtn = document.getElementById('toss-back');
const tossNextBtn = document.getElementById('toss-next');

// Scoring Screen Elements
const matchStatusEl = document.getElementById('match-status');
const battingTeamNameEl = document.getElementById('batting-team-name');
const scoreDisplayEl = document.getElementById('score-display');
const oversDisplayEl = document.getElementById('overs-display');
const targetInfoEl = document.getElementById('target-info');
const targetRunsEl = document.getElementById('target-runs');
const strikerNameEl = document.getElementById('striker-name');
const strikerScoreEl = document.getElementById('striker-score');
const nonStrikerNameEl = document.getElementById('non-striker-name');
const nonStrikerScoreEl = document.getElementById('non-striker-score');
const bowlerNameEl = document.getElementById('bowler-name');
const bowlerFiguresEl = document.getElementById('bowler-figures');
const runBtns = document.querySelectorAll('.run-btn');
const wideBtnEl = document.getElementById('wide-btn');
const noBallBtnEl = document.getElementById('no-ball-btn');
const byeBtnEl = document.getElementById('bye-btn');
const legByeBtnEl = document.getElementById('leg-bye-btn');
const wicketBtnEl = document.getElementById('wicket-btn');
const wicketModalEl = document.getElementById('wicket-modal');
const wicketTypeSelect = document.getElementById('wicket-type');
const fielderContainer = document.getElementById('fielder-container');
const fielderSelect = document.getElementById('fielder');
const newBatsmanSelect = document.getElementById('new-batsman');
const confirmWicketBtn = document.getElementById('confirm-wicket');
const overCompleteEl = document.getElementById('over-complete');
const overSummaryEl = document.getElementById('over-summary');
const newBowlerSelect = document.getElementById('new-bowler');
const confirmNewBowlerBtn = document.getElementById('confirm-new-bowler');
const inningsCompleteEl = document.getElementById('innings-complete');
const inningsSummaryEl = document.getElementById('innings-summary');
const startSecondInningsBtn = document.getElementById('start-second-innings');
const matchCompleteEl = document.getElementById('match-complete');
const matchSummaryEl = document.getElementById('match-summary');
const newMatchBtn = document.getElementById('new-match');

// Scorecard Screen Elements
const scorecardTabs = document.querySelectorAll('.tab-btn');
const team1Scorecard = document.getElementById('team1-scorecard');
const team2Scorecard = document.getElementById('team2-scorecard');
const team1BattingStats = document.getElementById('team1-batting-stats');
const team2BattingStats = document.getElementById('team2-batting-stats');
const team1BowlingStats = document.getElementById('team1-bowling-stats');
const team2BowlingStats = document.getElementById('team2-bowling-stats');
const team1Extras = document.getElementById('team1-extras');
const team2Extras = document.getElementById('team2-extras');
const team1Total = document.getElementById('team1-total');
const team2Total = document.getElementById('team2-total');
const backToScoringBtn = document.getElementById('back-to-scoring');

// Event Listeners
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    // Setup Screen Events
    setupNextBtn.addEventListener('click', handleSetupNext);
    
    // Players Screen Events
    playersBackBtn.addEventListener('click', handlePlayersBack);
    playersNextBtn.addEventListener('click', handlePlayersNext);
    
    // Toss Screen Events
    tossBackBtn.addEventListener('click', handleTossBack);
    tossNextBtn.addEventListener('click', handleTossNext);
    
    // Scoring Screen Events
    runBtns.forEach(btn => {
        btn.addEventListener('click', () => handleRunScored(parseInt(btn.dataset.runs)));
    });
    
    wideBtnEl.addEventListener('click', handleWide);
    noBallBtnEl.addEventListener('click', handleNoBall);
    byeBtnEl.addEventListener('click', handleBye);
    legByeBtnEl.addEventListener('click', handleLegBye);
    wicketBtnEl.addEventListener('click', openWicketModal);
    
    // Wicket Modal Events
    document.querySelector('.close').addEventListener('click', closeWicketModal);
    wicketTypeSelect.addEventListener('change', handleWicketTypeChange);
    confirmWicketBtn.addEventListener('click', handleWicket);
    
    // Over Complete Events
    confirmNewBowlerBtn.addEventListener('click', handleNewBowler);
    
    // Innings Complete Events
    startSecondInningsBtn.addEventListener('click', startSecondInnings);
    
    // Match Complete Events
    newMatchBtn.addEventListener('click', resetMatch);
    
    // Scorecard Events
    scorecardTabs.forEach(tab => {
        tab.addEventListener('click', () => switchScorecardTab(tab.dataset.team));
    });
    
    backToScoringBtn.addEventListener('click', () => switchScreen(scorecardScreen, scoringScreen));
}

// Navigation Functions
function switchScreen(fromScreen, toScreen) {
    fromScreen.classList.remove('active');
    toScreen.classList.add('active');
}

// Setup Screen Functions
function handleSetupNext() {
    // Validate inputs
    const team1Name = team1NameInput.value.trim();
    const team2Name = team2NameInput.value.trim();
    const playersPerTeam = parseInt(playersPerTeamInput.value);
    const totalOvers = parseInt(oversInput.value);
    
    if (!team1Name || !team2Name) {
        alert('Please enter names for both teams');
        return;
    }
    
    if (playersPerTeam < 2 || playersPerTeam > 11) {
        alert('Players per team must be between 2 and 11');
        return;
    }
    
    if (totalOvers < 1 || totalOvers > 50) {
        alert('Total overs must be between 1 and 50');
        return;
    }
    
    // Save settings
    match.teams.team1.name = team1Name;
    match.teams.team2.name = team2Name;
    match.settings.playersPerTeam = playersPerTeam;
    match.settings.totalOvers = totalOvers;
    
    // Update player setup screen
    team1Header.textContent = team1Name;
    team2Header.textContent = team2Name;
    
    // Generate player input fields
    generatePlayerInputs();
    
    // Switch to players screen
    switchScreen(setupScreen, playersScreen);
}

function generatePlayerInputs() {
    team1PlayersList.innerHTML = '';
    team2PlayersList.innerHTML = '';
    
    for (let i = 1; i <= match.settings.playersPerTeam; i++) {
        const team1PlayerInput = document.createElement('div');
        team1PlayerInput.className = 'player-input';
        team1PlayerInput.innerHTML = `
            <input type="text" id="team1-player-${i}" placeholder="Player ${i} name">
        `;
        team1PlayersList.appendChild(team1PlayerInput);
        
        const team2PlayerInput = document.createElement('div');
        team2PlayerInput.className = 'player-input';
        team2PlayerInput.innerHTML = `
            <input type="text" id="team2-player-${i}" placeholder="Player ${i} name">
        `;
        team2PlayersList.appendChild(team2PlayerInput);
    }
}

// Players Screen Functions
function handlePlayersBack() {
    switchScreen(playersScreen, setupScreen);
}

function handlePlayersNext() {
    // Collect player names
    const team1Players = [];
    const team2Players = [];
    
    for (let i = 1; i <= match.settings.playersPerTeam; i++) {
        const team1PlayerName = document.getElementById(`team1-player-${i}`).value.trim() || `Player ${i}`;
        const team2PlayerName = document.getElementById(`team2-player-${i}`).value.trim() || `Player ${i}`;
        
        team1Players.push({
            id: `team1-player-${i}`,
            name: team1PlayerName,
            batting: {
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                status: 'not out',
                dismissalInfo: ''
            },
            bowling: {
                overs: 0,
                balls: 0,
                maidens: 0,
                runs: 0,
                wickets: 0
            }
        });
        
        team2Players.push({
            id: `team2-player-${i}`,
            name: team2PlayerName,
            batting: {
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                status: 'not out',
                dismissalInfo: ''
            },
            bowling: {
                overs: 0,
                balls: 0,
                maidens: 0,
                runs: 0,
                wickets: 0
            }
        });
    }
    
    match.teams.team1.players = team1Players;
    match.teams.team2.players = team2Players;
    match.teams.team1.battingOrder = [...team1Players.map(p => p.id)];
    match.teams.team2.battingOrder = [...team2Players.map(p => p.id)];
    
    // Update toss screen
    tossWinnerSelect.innerHTML = `
        <option value="team1">${match.teams.team1.name}</option>
        <option value="team2">${match.teams.team2.name}</option>
    `;
    
    // Switch to toss screen
    switchScreen(playersScreen, tossScreen);
}

// Toss Screen Functions
function handleTossBack() {
    switchScreen(tossScreen, playersScreen);
}

function handleTossNext() {
    const tossWinner = tossWinnerSelect.value;
    const tossDecision = tossDecisionSelect.value;
    
    // Determine batting and bowling teams
    if (tossWinner === 'team1') {
        if (tossDecision === 'bat') {
            match.battingTeam = 'team1';
            match.bowlingTeam = 'team2';
        } else {
            match.battingTeam = 'team2';
            match.bowlingTeam = 'team1';
        }
    } else {
        if (tossDecision === 'bat') {
            match.battingTeam = 'team2';
            match.bowlingTeam = 'team1';
        } else {
            match.battingTeam = 'team1';
            match.bowlingTeam = 'team2';
        }
    }
    
    // Initialize first innings
    initializeInnings();
    
    // Switch to scoring screen
    switchScreen(tossScreen, scoringScreen);
}

// Initialize Innings
function initializeInnings() {
    // Reset innings-specific data
    match.currentBatsmen = {
        striker: match.teams[match.battingTeam].battingOrder[0],
        nonStriker: match.teams[match.battingTeam].battingOrder[1]
    };
    
    // Initialize batting stats for first two batsmen
    const strikerPlayer = findPlayerById(match.currentBatsmen.striker);
    const nonStrikerPlayer = findPlayerById(match.currentBatsmen.nonStriker);
    
    match.teams[match.battingTeam].batting.push({
        id: strikerPlayer.id,
        position: 1
    });
    
    match.teams[match.battingTeam].batting.push({
        id: nonStrikerPlayer.id,
        position: 2
    });
    
    // Populate bowler selection
    populateBowlerSelection();
    
    // Update UI
    updateMatchInfo();
    updateBatsmenInfo();
}

function populateBowlerSelection() {
    newBowlerSelect.innerHTML = '';
    
    match.teams[match.bowlingTeam].players.forEach(player => {
        // Skip current bowler when repopulating
        if (match.currentBowler && player.id === match.currentBowler) return;
        
        const option = document.createElement('option');
        option.value = player.id;
        option.textContent = player.name;
        newBowlerSelect.appendChild(option);
    });
    
    // Show over complete dialog to select first bowler
    if (!match.currentBowler) {
        overCompleteEl.style.display = 'block';
    }
}

// Scoring Functions
function handleRunScored(runs) {
    // Update match data
    match.teams[match.battingTeam].score += runs;
    match.overInProgress.push(runs.toString());
    
    // Update striker's stats
    const striker = findPlayerById(match.currentBatsmen.striker);
    striker.batting.runs += runs;
    striker.batting.balls += 1;
    
    if (runs === 4) striker.batting.fours += 1;
    if (runs === 6) striker.batting.sixes += 1;
    
    // Update bowler's stats
    const bowler = findPlayerById(match.currentBowler);
    bowler.bowling.runs += runs;
    bowler.bowling.balls += 1;
    
    // Check if over is complete
    const isOverComplete = (bowler.bowling.balls % 6 === 0);
    
    // Update ball count
    match.teams[match.battingTeam].balls += 1;
    if (match.teams[match.battingTeam].balls === 6) {
        match.teams[match.battingTeam].overs += 1;
        match.teams[match.battingTeam].balls = 0;
    }
    
    // Rotate strike if odd runs
    if (runs % 2 === 1) {
        rotateStrike();
    }
    
    // Update UI
    updateMatchInfo();
    updateBatsmenInfo();
    updateBowlerInfo();
    
    // Check if over is complete
    if (isOverComplete) {
        handleOverComplete();
    }
    
    // Check if innings is complete
    checkInningsComplete();
}

function handleWide() {
    // Update match data
    match.teams[match.battingTeam].score += 1;
    match.teams[match.battingTeam].extras.wides += 1;
    match.overInProgress.push('WD');
    
    // Update bowler's stats
    const bowler = findPlayerById(match.currentBowler);
    bowler.bowling.runs += 1;
    
    // Update UI
    updateMatchInfo();
    updateBowlerInfo();
    
    // Check if innings is complete
    checkInningsComplete();
}

function handleNoBall() {
    // Update match data
    match.teams[match.battingTeam].score += 1;
    match.teams[match.battingTeam].extras.noBalls += 1;
    match.overInProgress.push('NB');
    
    // Update bowler's stats
    const bowler = findPlayerById(match.currentBowler);
    bowler.bowling.runs += 1;
    
    // Update UI
    updateMatchInfo();
    updateBowlerInfo();
    
    // Check if innings is complete
    checkInningsComplete();
}

function handleBye() {
    // Prompt for number of runs
    const runs = parseInt(prompt('Number of bye runs:', '1'));
    if (isNaN(runs) || runs < 1 || runs > 6) return;
    
    // Update match data
    match.teams[match.battingTeam].score += runs;
    match.teams[match.battingTeam].extras.byes += runs;
    match.overInProgress.push(`${runs}B`);
    
    // Update striker's stats (only ball faced)
    const striker = findPlayerById(match.currentBatsmen.striker);
    striker.batting.balls += 1;
    
    // Update bowler's stats (only ball bowled)
    const bowler = findPlayerById(match.currentBowler);
    bowler.bowling.balls += 1;
    
    // Check if over is complete
    const isOverComplete = (bowler.bowling.balls % 6 === 0);
    
    // Update ball count
    match.teams[match.battingTeam].balls += 1;
    if (match.teams[match.battingTeam].balls === 6) {
        match.teams[match.battingTeam].overs += 1;
        match.teams[match.battingTeam].balls = 0;
    }
    
    // Rotate strike if odd runs
    if (runs % 2 === 1) {
        rotateStrike();
    }
    
    // Update UI
    updateMatchInfo();
    updateBatsmenInfo();
    updateBowlerInfo();
    
    // Check if over is complete
    if (isOverComplete) {
        handleOverComplete();
    }
    
    // Check if innings is complete
    checkInningsComplete();
}

function handleLegBye() {
    // Prompt for number of runs
    const runs = parseInt(prompt('Number of leg bye runs:', '1'));
    if (isNaN(runs) || runs < 1 || runs > 6) return;
    
    // Update match data
    match.teams[match.battingTeam].score += runs;
    match.teams[match.battingTeam].extras.legByes += runs;
    match.overInProgress.push(`${runs}LB`);
    
    // Update striker's stats (only ball faced)
    const striker = findPlayerById(match.currentBatsmen.striker);
    striker.batting.balls += 1;
    
    // Update bowler's stats (only ball bowled)
    const bowler = findPlayerById(match.currentBowler);
    bowler.bowling.balls += 1;
    
    // Check if over is complete
    const isOverComplete = (bowler.bowling.balls % 6 === 0);
    
    // Update ball count
    match.teams[match.battingTeam].balls += 1;
    if (match.teams[match.battingTeam].balls === 6) {
        match.teams[match.battingTeam].overs += 1;
        match.teams[match.battingTeam].balls = 0;
    }
    
    // Rotate strike if odd runs
    if (runs % 2 === 1) {
        rotateStrike();
    }
    
    // Update UI
    updateMatchInfo();
    updateBatsmenInfo();
    updateBowlerInfo();
    
    // Check if over is complete
    if (isOverComplete) {
        handleOverComplete();
    }
    
    // Check if innings is complete
    checkInningsComplete();
}

function openWicketModal() {
    // Populate fielder selection
    fielderSelect.innerHTML = '';
    match.teams[match.bowlingTeam].players.forEach(player => {
        const option = document.createElement('option');
        option.value = player.id;
        option.textContent = player.name;
        fielderSelect.appendChild(option);
    });
    
    // Populate new batsman selection
    newBatsmanSelect.innerHTML = '';
    
    // Get players who haven't batted yet
    const battedPlayers = match.teams[match.battingTeam].batting.map(b => b.id);
    const availableBatsmen = match.teams[match.battingTeam].players.filter(p => 
        !battedPlayers.includes(p.id) && 
        p.id !== match.currentBatsmen.striker && 
        p.id !== match.currentBatsmen.nonStriker
    );
    
    availableBatsmen.forEach(player => {
        const option = document.createElement('option');
        option.value = player.id;
        option.textContent = player.name;
        newBatsmanSelect.appendChild(option);
    });
    
    // Show modal
    wicketModalEl.style.display = 'block';
}

function closeWicketModal() {
    wicketModalEl.style.display = 'none';
}

function handleWicketTypeChange() {
    const wicketType = wicketTypeSelect.value;
    
    // Show fielder selection for caught and stumped
    if (wicketType === 'caught' || wicketType === 'stumped' || wicketType === 'run-out') {
        fielderContainer.style.display = 'block';
    } else {
        fielderContainer.style.display = 'none';
    }
}

function handleWicket() {
    const wicketType = wicketTypeSelect.value;
    const fielder = wicketType === 'caught' || wicketType === 'stumped' || wicketType === 'run-out' ? 
                   findPlayerById(fielderSelect.value) : null;
    const newBatsmanId = newBatsmanSelect.value;
    
    // Check if new batsman is selected
    if (!newBatsmanId && match.teams[match.battingTeam].wickets < match.settings.playersPerTeam - 1) {
        alert('Please select a new batsman');
        return;
    }
    
    // Update match data
    match.teams[match.battingTeam].wickets += 1;
    match.overInProgress.push('W');
    
    // Update striker's stats
    const striker = findPlayerById(match.currentBatsmen.striker);
    striker.batting.balls += 1;
    
    // Set dismissal info
    let dismissalInfo = '';
    switch (wicketType) {
        case 'bowled':
            dismissalInfo = `b ${findPlayerById(match.currentBowler).name}`;
            break;
        case 'caught':
            dismissalInfo = `c ${fielder.name} b ${findPlayerById(match.currentBowler).name}`;
            break;
        case 'lbw':
            dismissalInfo = `lbw b ${findPlayerById(match.currentBowler).name}`;
            break;
        case 'stumped':
            dismissalInfo = `st ${fielder.name} b ${findPlayerById(match.currentBowler).name}`;
            break;
        case 'run-out':
            dismissalInfo = `run out (${fielder.name})`;
            break;
        case 'hit-wicket':
            dismissalInfo = `hit wicket b ${findPlayerById(match.currentBowler).name}`;
            break;
    }
    
    striker.batting.status = 'out';
    striker.batting.dismissalInfo = dismissalInfo;
    
    // Update bowler's stats (except for run-out)
    if (wicketType !== 'run-out') {
        const bowler = findPlayerById(match.currentBowler);
        bowler.bowling.wickets += 1;
        bowler.bowling.balls += 1;
    } else {
        // For run-out, only count the ball if it was a legal delivery
        const bowler = findPlayerById(match.currentBowler);
        bowler.bowling.balls += 1;
    }
    
    // Update ball count (except for run-out on no-ball or wide)
    match.teams[match.battingTeam].balls += 1;
    if (match.teams[match.battingTeam].balls === 6) {
        match.teams[match.battingTeam].overs += 1;
        match.teams[match.battingTeam].balls = 0;
    }
    
    // Check if innings is complete
    const isInningsComplete = checkInningsComplete();
    
    if (!isInningsComplete && match.teams[match.battingTeam].wickets < match.settings.playersPerTeam - 1) {
        // Replace striker with new batsman
        match.currentBatsmen.striker = newBatsmanId;
        
        // Add new batsman to batting order
        const battingPosition = match.teams[match.battingTeam].batting.length + 1;
        match.teams[match.battingTeam].batting.push({
            id: newBatsmanId,
            position: battingPosition
        });
    }
    
    // Check if over is complete
    const bowler = findPlayerById(match.currentBowler);
    const isOverComplete = (bowler.bowling.balls % 6 === 0);
    
    // Close modal
    closeWicketModal();
    
    // Update UI
    updateMatchInfo();
    updateBatsmenInfo();
    updateBowlerInfo();
    
    // Check if over is complete
    if (isOverComplete && !isInningsComplete) {
        handleOverComplete();
    }
}

function handleOverComplete() {
    // Add over to history
    match.overHistory.push([...match.overInProgress]);
    
    // Check for maiden over
    const runsScoredInOver = match.overInProgress.reduce((total, ball) => {
        if (!isNaN(parseInt(ball))) {
            return total + parseInt(ball);
        }
        return total;
    }, 0);
    
    if (runsScoredInOver === 0) {
        const bowler = findPlayerById(match.currentBowler);
        bowler.bowling.maidens += 1;
    }
    
    // Clear over in progress
    match.overInProgress = [];
    
    // Rotate strike at end of over
    rotateStrike();
    
    // Display over summary
    const lastOver = match.overHistory[match.overHistory.length - 1];
    overSummaryEl.textContent = `Last Over: ${lastOver.join(' ')} - ${runsScoredInOver} runs`;
    
    // Show over complete dialog
    overCompleteEl.style.display = 'block';
    
    // Update UI
    updateBatsmenInfo();
}

function handleNewBowler() {
    // Set new bowler
    match.currentBowler = newBowlerSelect.value;
    
    // Hide over complete dialog
    overCompleteEl.style.display = 'none';
    
    // Update UI
    updateBowlerInfo();
}

function checkInningsComplete() {
    // Check if all wickets are lost
    const allOut = match.teams[match.battingTeam].wickets >= match.settings.playersPerTeam - 1;
    
    // Check if all overs are bowled
    const oversCompleted = match.teams[match.battingTeam].overs >= match.settings.totalOvers;
    
    // Check if target is achieved in second innings
    let targetAchieved = false;
    if (match.currentInnings === 2) {
        targetAchieved = match.teams[match.battingTeam].score > match.teams[match.bowlingTeam].score;
    }
    
    if (allOut || oversCompleted || targetAchieved) {
        // First innings complete
        if (match.currentInnings === 1) {
            // Show innings summary
            const battingTeam = match.teams[match.battingTeam];
            inningsSummaryEl.innerHTML = `
                <p>${battingTeam.name}: ${battingTeam.score}/${battingTeam.wickets} in ${formatOvers(battingTeam.overs, battingTeam.balls)}</p>
                <p>${match.teams[match.bowlingTeam].name} needs ${battingTeam.score + 1} runs to win</p>
            `;
            inningsCompleteEl.style.display = 'block';
        } 
        // Match complete
        else {
            const team1 = match.teams.team1;
            const team2 = match.teams.team2;
            let result = '';
            
            if (match.teams[match.battingTeam].score > match.teams[match.bowlingTeam].score) {
                // Batting team won
                const wicketsRemaining = match.settings.playersPerTeam - 1 - match.teams[match.battingTeam].wickets;
                result = `${match.teams[match.battingTeam].name} won by ${wicketsRemaining} wickets`;
            } else if (match.teams[match.battingTeam].score < match.teams[match.bowlingTeam].score) {
                // Bowling team won
                const runMargin = match.teams[match.bowlingTeam].score - match.teams[match.battingTeam].score;
                result = `${match.teams[match.bowlingTeam].name} won by ${runMargin} runs`;
            } else {
                // Match tied
                result = 'Match tied';
            }
            
            matchSummaryEl.innerHTML = `
                <p>${team1.name}: ${team1.score}/${team1.wickets} in ${formatOvers(team1.overs, team1.balls)}</p>
                <p>${team2.name}: ${team2.score}/${team2.wickets} in ${formatOvers(team2.overs, team2.balls)}</p>
                <p><strong>${result}</strong></p>
            `;
            matchCompleteEl.style.display = 'block';
            
            // Update scorecard
            updateScorecard();
        }
        
        return true;
    }
    
    return false;
}

function startSecondInnings() {
    // Hide innings complete dialog
    inningsCompleteEl.style.display = 'none';
    
    // Switch batting and bowling teams
    const temp = match.battingTeam;
    match.battingTeam = match.bowlingTeam;
    match.bowlingTeam = temp;
    
    // Update innings counter
    match.currentInnings = 2;
    
    // Reset over in progress and current bowler
    match.overInProgress = [];
    match.currentBowler = null;
    
    // Initialize second innings
    initializeInnings();
    
    // Show target
    const target = match.teams[match.bowlingTeam].score + 1;
    targetInfoEl.style.display = 'block';
    targetRunsEl.textContent = target;
    
    // Update match status
    matchStatusEl.textContent = '2nd Innings';
}

function resetMatch() {
    // Reload the page to start a new match
    location.reload();
}

// Helper Functions
function findPlayerById(playerId) {
    if (!playerId) return null;
    
    const team1Player = match.teams.team1.players.find(p => p.id === playerId);
    if (team1Player) return team1Player;
    
    const team2Player = match.teams.team2.players.find(p => p.id === playerId);
    if (team2Player) return team2Player;
    
    return null;
}

function rotateStrike() {
    const temp = match.currentBatsmen.striker;
    match.currentBatsmen.striker = match.currentBatsmen.nonStriker;
    match.currentBatsmen.nonStriker = temp;
}

function formatOvers(overs, balls) {
    return `${overs}.${balls}`;
}

function calculateStrikeRate(runs, balls) {
    if (balls === 0) return 0;
    return ((runs / balls) * 100).toFixed(2);
}

function calculateEconomy(runs, overs, balls) {
    const totalOvers = overs + (balls / 6);
    if (totalOvers === 0) return 0;
    return (runs / totalOvers).toFixed(2);
}

// UI Update Functions
function updateMatchInfo() {
    const battingTeam = match.teams[match.battingTeam];
    battingTeamNameEl.textContent = battingTeam.name;
    scoreDisplayEl.textContent = `${battingTeam.score}/${battingTeam.wickets}`;
    oversDisplayEl.textContent = `(${formatOvers(battingTeam.overs, battingTeam.balls)})`;
}

function updateBatsmenInfo() {
    const striker = findPlayerById(match.currentBatsmen.striker);
    const nonStriker = findPlayerById(match.currentBatsmen.nonStriker);
    
    if (striker) {
        strikerNameEl.textContent = `${striker.name} *`;
        strikerScoreEl.textContent = `${striker.batting.runs}(${striker.batting.balls})`;
    }
    
    if (nonStriker) {
        nonStrikerNameEl.textContent = nonStriker.name;
        nonStrikerScoreEl.textContent = `${nonStriker.batting.runs}(${nonStriker.batting.balls})`;
    }
}

function updateBowlerInfo() {
    const bowler = findPlayerById(match.currentBowler);
    
    if (bowler) {
        bowlerNameEl.textContent = bowler.name;
        bowlerFiguresEl.textContent = `${bowler.bowling.wickets}/${bowler.bowling.runs} (${Math.floor(bowler.bowling.balls / 6)}.${bowler.bowling.balls % 6})`;
    }
}

function updateScorecard() {
    // Update team names in tabs
    document.querySelector('.tab-btn[data-team="team1"]').textContent = match.teams.team1.name;
    document.querySelector('.tab-btn[data-team="team2"]').textContent = match.teams.team2.name;
    
    // Update batting stats
    updateTeamBattingStats('team1');
    updateTeamBattingStats('team2');
    
    // Update bowling stats
    updateTeamBowlingStats('team1');
    updateTeamBowlingStats('team2');
    
    // Update extras and totals
    updateExtrasAndTotals();
}

function updateTeamBattingStats(teamId) {
    const team = match.teams[teamId];
    const battingStatsEl = document.getElementById(`${teamId}-batting-stats`);
    battingStatsEl.innerHTML = '';
    
    team.batting.forEach(batInfo => {
        const player = findPlayerById(batInfo.id);
        if (!player) return;
        
        const row = document.createElement('tr');
        const strikeRate = calculateStrikeRate(player.batting.runs, player.batting.balls);
        
        row.innerHTML = `
            <td>${player.name}</td>
            <td>${player.batting.status === 'out' ? player.batting.dismissalInfo : player.batting.status}</td>
            <td>${player.batting.runs}</td>
            <td>${player.batting.balls}</td>
            <td>${player.batting.fours}</td>
            <td>${player.batting.sixes}</td>
            <td>${strikeRate}</td>
        `;
        
        battingStatsEl.appendChild(row);
    });
}

function updateTeamBowlingStats(teamId) {
    const opposingTeamId = teamId === 'team1' ? 'team2' : 'team1';
    const bowlingStatsEl = document.getElementById(`${teamId}-bowling-stats`);
    bowlingStatsEl.innerHTML = '';
    
    // Get players who bowled
    const bowlers = match.teams[teamId].players.filter(p => p.bowling.balls > 0);
    
    bowlers.forEach(bowler => {
        const row = document.createElement('tr');
        const overs = Math.floor(bowler.bowling.balls / 6);
        const balls = bowler.bowling.balls % 6;
        const economy = calculateEconomy(bowler.bowling.runs, overs, balls);
        
        row.innerHTML = `
            <td>${bowler.name}</td>
            <td>${overs}.${balls}</td>
            <td>${bowler.bowling.maidens}</td>
            <td>${bowler.bowling.runs}</td>
            <td>${bowler.bowling.wickets}</td>
            <td>${economy}</td>
        `;
        
        bowlingStatsEl.appendChild(row);
    });
}

function updateExtrasAndTotals() {
    // Update team1 extras and total
    const team1 = match.teams.team1;
    const team1ExtrasTotal = team1.extras.wides + team1.extras.noBalls + team1.extras.byes + team1.extras.legByes;
    team1Extras.textContent = `${team1ExtrasTotal} (W: ${team1.extras.wides}, NB: ${team1.extras.noBalls}, B: ${team1.extras.byes}, LB: ${team1.extras.legByes})`;
    team1Total.textContent = `${team1.score}/${team1.wickets} (${formatOvers(team1.overs, team1.balls)} Overs)`;
    
    // Update team2 extras and total
    const team2 = match.teams.team2;
    const team2ExtrasTotal = team2.extras.wides + team2.extras.noBalls + team2.extras.byes + team2.extras.legByes;
    team2Extras.textContent = `${team2ExtrasTotal} (W: ${team2.extras.wides}, NB: ${team2.extras.noBalls}, B: ${team2.extras.byes}, LB: ${team2.extras.legByes})`;
    team2Total.textContent = `${team2.score}/${team2.wickets} (${formatOvers(team2.overs, team2.balls)} Overs)`;
}

function switchScorecardTab(teamId) {
    // Update tab buttons
    scorecardTabs.forEach(tab => {
        if (tab.dataset.team === teamId) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
    
    // Update scorecard content
    if (teamId === 'team1') {
        team1Scorecard.classList.add('active');
        team2Scorecard.classList.remove('active');
    } else {
        team1Scorecard.classList.remove('active');
        team2Scorecard.classList.add('active');
    }
}