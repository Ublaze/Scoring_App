# Cricket Scoring App

## Overview
This is a web-based cricket scoring application that allows users to track cricket matches in real-time. The app provides a comprehensive scoring system with features for managing teams, players, and detailed match statistics.

## Features
- **Team Setup**: Define team names and number of players (up to 11 per team)
- **Player Management**: Enter player names for both teams
- **Match Configuration**: Set the number of overs for the match
- **Toss**: Record which team won the toss and their decision (bat/bowl)
- **Live Scoring**:
  - Record runs (0, 1, 2, 3, 4, 6)
  - Track extras (wides, no-balls, byes, leg-byes)
  - Record wickets with different dismissal types
  - Automatic strike rotation
  - Over completion management
- **Statistics**:
  - Batting stats (runs, balls, fours, sixes, strike rate)
  - Bowling stats (overs, maidens, runs, wickets, economy)
  - Team totals and extras
- **Match Summary**: Detailed match result with winning team and margin

## How to Use

### 1. Setup Match
- Enter names for both teams
- Set the number of players per team (1-11)
- Set the total number of overs (1-50)
- Click "Next" to proceed

### 2. Enter Player Names
- Enter names for all players on both teams
- Click "Start Match" to proceed

### 3. Toss
- Select which team won the toss
- Select their decision (bat or bowl)
- Click "Continue" to start the match

### 4. Scoring
- Use the run buttons (0-6) to record runs
- Use the extras buttons for wides, no-balls, byes, and leg-byes
- Click "Wicket" to record a dismissal
- At the end of each over, select the next bowler
- The app automatically handles innings completion and match result

### 5. View Scorecard
- Toggle between teams to view detailed batting and bowling statistics

## Technical Details
- Built with HTML, CSS, and vanilla JavaScript
- No external dependencies or server requirements
- Fully responsive design for mobile and desktop use

## Getting Started
To use the app, simply open the `index.html` file in any modern web browser. No installation or internet connection is required after the initial download.

## Future Enhancements
- Match history storage
- Export match data as CSV/PDF
- Player profiles and statistics across matches
- Advanced scoring options (free hits, penalty runs, etc.)
- Ball-by-ball commentary

## License
This project is open source and available for personal and commercial use.