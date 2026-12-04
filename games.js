/* =====================================================================
   TEAMS-IN GAME CATALOG  —  the only file you edit to describe a game
   ---------------------------------------------------------------------
   • Games appear on the site automatically from their file name:
       com1....html → Arcade Games
       com2....html → Board Games
       com3....html → Teaching Tools
     An entry here is OPTIONAL — it adds a nice title, description,
     "How to play" steps and more. Without one, the game still shows.

   • To describe a new game, copy one block below, change the file name
     in quotes to match your game EXACTLY (capital letters matter), and
     edit the text. Every field is optional.

       title     Name shown on the card
       genre     Small label on the card (also makes a filter button)
       desc      One short sentence for the card (about 15 words)
       about     A paragraph shown under the game and to Google
       howto     List of "How to play" steps
       learn     (Teaching Tools) what students practise
       controls  One line about keys / taps
       age       e.g. "16+" — shows an age label on the card
       added     Date first published "YYYY-MM-DD" (shows a NEW badge for 14 days)
       featured  true = shown in the big banner of its tab (one per tab)
       pick      1, 2, 3… = order in the "Top Picks" list (lower = higher)
       emoji     Shown only if the icon picture is missing

   • Remember the comma after each block  },
   ===================================================================== */
window.TEAMSIN_GAMES = {

  /* ======================= ARCADE (com1) ======================= */

  "com1snake.html": {
    title: "Steel Snake", genre: "Classic", emoji: "🐍", featured: true, pick: 1, added: "2026-12-01",
    desc: "The classic snake game with a shiny metallic twist. Eat, grow and don't hit yourself!",
    about: "Steel Snake is a polished take on the arcade classic. Guide a chain of gold and steel beads around the arena, collect copper fruit to grow longer and chase a new high score. The snake speeds up as it grows, so planning your route matters as much as quick reactions.",
    howto: ["Steer with the arrow keys or W A S D, or swipe on a phone.", "Eat the glowing fruit to grow and score points.", "Don't run into the walls or your own tail.", "Press Space or tap Pause to take a break."],
    controls: "Arrow keys / WASD · Swipe on mobile · Space to pause"
  },

  "com1puffhop.html": {
    title: "Puff Hop", genre: "Reflex", emoji: "🐦", pick: 2, added: "2026-12-02",
    desc: "Flap through the gaps between pillars and see how far your little puff can fly.",
    about: "Puff Hop is a one-button flying game. Every tap gives your bird a gentle lift, and gravity does the rest. Thread the gaps between the pillars, drift past the clouds and beat your best distance. It is easy to learn and hard to put down.",
    howto: ["Press Space, W, the Up arrow, or click/tap to flap.", "Fly through the gaps between pillars.", "Touching a pillar or the ground ends the run.", "Press P or Esc to pause, F for fullscreen."],
    controls: "Space / W / ↑ or click to flap · P to pause · F fullscreen"
  },

  "com1Crowd_Cue.html": {
    title: "Crowd Cue", genre: "Strategy", emoji: "👥", age: "16+", pick: 3, added: "2026-12-03",
    desc: "Get a whole plaza of people doing the same activity — before the round runs out.",
    about: "Crowd Cue is a timing and strategy game set in a busy plaza. Each round you are told what the crowd should be doing, and you choose which activity is highlighted. People react one at a time and some are slow, so switching early and letting the change ripple through the crowd is the key to a high score. Rounds get shorter as you go.",
    howto: ["Read the cue panel to see what the crowd should be doing.", "Highlight that activity with keys 1–6 or by clicking it.", "Score points every second for the share of people in sync.", "Average 60% sync or better to build your streak bonus.", "Ten rounds — press Space to pause."],
    controls: "Keys 1–6 or click an activity · Space to pause"
  },

  /* ======================= BOARD (com2) ======================== */

  "com2Chess.html": {
    title: "Chess", genre: "Strategy", emoji: "♟️", featured: true, pick: 1, added: "2026-12-02",
    desc: "Play chess against the Stockfish engine — from friendly beginner level to full strength.",
    about: "Play the world's most famous strategy game against Stockfish, one of the strongest chess engines ever made. Choose Easy to learn how the pieces move, Normal for a fair fight, or Hard for a serious challenge. Every rule is supported, including castling, en passant and pawn promotion, and you can take back a move whenever you need to.",
    howto: ["You play the gold pieces and move first.", "Tap a piece to see where it can go, then tap a highlighted square.", "Checkmate the computer's king to win.", "Use Undo to take back a move, ⇅ to flip the board and ? for the full rules."],
    controls: "Tap a piece, then a highlighted square · Undo · Flip · Resign"
  },
  "com2checkers.html": {
    title: "Checkers", genre: "Strategy", emoji: "⚫", pick: 2, added: "2026-12-02",
    desc: "Jump, capture and crown kings in classic checkers with forced captures.",
    about: "Classic American checkers on an 8×8 board. Move your gold pieces diagonally, jump the computer's pieces to capture them and reach the far side to crown a king. Captures are compulsory and multi-jumps are allowed, so look ahead — the computer will set traps on harder levels.",
    howto: ["Glowing pieces are the ones you can move.", "Tap a piece, then a highlighted square to move or jump.", "If a capture is possible, you must take it.", "Reach the far row to crown a king that moves both ways."],
    controls: "Tap a glowing piece, then a highlighted square"
  },
  "com2tic-tac-toe.html": {
    title: "Tic Tac Toe", genre: "Classic", emoji: "❌", pick: 3, added: "2026-12-02",
    desc: "Classic three-in-a-row against a computer that never blinks on Hard.",
    about: "The game everyone knows, beautifully finished in gold and steel. Get three in a row before the computer does. On Easy it makes mistakes, on Normal it plays fairly, and on Hard it plays perfectly — the best you can do is a draw. A great first game for younger players.",
    howto: ["You are ✕ and the computer is ○.", "Take turns placing your mark on the grid.", "Three in a row — across, down or diagonal — wins.", "Players take turns going first each game."],
    controls: "Tap or click a square"
  },
  "com2connect-four.html": {
    title: "Connect Four", genre: "Strategy", emoji: "🔴", pick: 4, added: "2026-12-02",
    desc: "Drop gold discs and line up four before the computer does.",
    about: "Drop discs into a seven-column grid and be the first to line up four in a row — horizontally, vertically or diagonally. The computer looks several moves ahead on Hard, so think about where your opponent wants to play next as well as your own lines.",
    howto: ["Tap a column to drop a gold disc into it.", "Discs fall to the lowest empty space.", "Connect four of your discs in a line to win.", "On a keyboard, keys 1–7 drop a disc into that column."],
    controls: "Tap a column · Keys 1–7"
  },
  "com2reversi.html": {
    title: "Reversi", genre: "Strategy", emoji: "⚪", pick: 5, added: "2026-12-02",
    desc: "Outflank and flip discs to own the board. Simple to learn, deep to master.",
    about: "Also known as Othello, Reversi is about trapping your opponent's discs between your own to flip them to your colour. The lead can change dramatically in a single move, and corners are the most valuable squares on the board. Whoever has the most discs when the board fills up wins.",
    howto: ["Ringed squares show where you can place a disc.", "Place a disc so it traps steel discs in a straight line.", "Every trapped disc flips to gold.", "If you can't move, your turn is skipped."],
    controls: "Tap a ringed square to place a disc"
  },
  "com2battleship.html": {
    title: "Battleship", genre: "Strategy", emoji: "🚢", pick: 6, added: "2026-12-02",
    desc: "Hunt down the enemy fleet before it finds yours.",
    about: "Two fleets, two hidden grids, one winner. Fire shots into enemy waters to find and sink all five computer ships while it hunts for yours. On harder levels the computer searches cleverly and finishes off ships once it finds them, so make every shot count.",
    howto: ["Your fleet is placed for you — tap 🔀 to shuffle it before the first shot.", "Tap a square in Enemy waters to fire.", "A flame means a hit, a dot means a miss.", "Sink all five enemy ships to win."],
    controls: "Tap a square in enemy waters to fire"
  },
  "com2mancala.html": {
    title: "Mancala", genre: "Classic", emoji: "🫘", pick: 7, added: "2026-12-02",
    desc: "Sow seeds around the board, earn extra turns and capture your way to victory.",
    about: "Mancala is one of the oldest board games in the world. Pick up all the seeds from one of your pits and sow them one by one around the board. Land in your own store for an extra turn, or in an empty pit on your side to capture seeds from across the board. Counting ahead is the secret to winning.",
    howto: ["Tap a pit on your side (bottom row) to sow its seeds.", "Seeds move counter-clockwise, one per pit, into your store but not the computer's.", "Last seed in your store = extra turn.", "Last seed in an empty pit on your side captures the opposite pit."],
    controls: "Tap a pit on your side"
  },
  "com2gomoku.html": {
    title: "Gomoku", genre: "Strategy", emoji: "⚫", pick: 8, added: "2026-12-02",
    desc: "Five in a row on a 15×15 board — block the computer and build your line.",
    about: "Gomoku is a classic strategy game from Japan played on a Go board. Take turns placing stones on the intersections, and be the first to make an unbroken line of five. You will need to attack and defend at the same time — leaving an open three or four unblocked usually costs the game.",
    howto: ["Tap an intersection to place a gold stone.", "Make five stones in a row in any direction to win.", "Block the computer's lines of three and four.", "The last stone played is marked with a copper dot."],
    controls: "Tap an intersection to place a stone"
  },
  "com2dots-and-boxes.html": {
    title: "Dots and Boxes", genre: "Pencil & Paper", emoji: "🔲", pick: 9, added: "2026-12-02",
    desc: "Draw lines, close boxes and take another turn. Don't hand over a chain!",
    about: "The pencil-and-paper classic, ready to play anywhere. Take turns drawing a line between two dots. Complete the fourth side of a box to claim it and draw again. Late in the game, long chains of boxes appear — the player who avoids opening them first usually wins.",
    howto: ["Tap between two dots to draw a line.", "Close a box to claim it and take another turn.", "Avoid drawing the third side of a box.", "The player with the most boxes wins."],
    controls: "Tap between two dots to draw a line"
  },
  "com2snakes-and-ladders.html": {
    title: "Snakes and Ladders", genre: "Dice", emoji: "🐍", pick: 10, added: "2026-12-02",
    desc: "Roll the die, climb ladders, dodge snakes and race the computer to 100.",
    about: "A race to square 100 that anyone can play. Roll the die and move your token, climb up ladders to leap ahead and slide down snakes when luck turns against you. You need an exact roll to land on 100, so the finish can be nail-biting. Great for young children learning to count.",
    howto: ["Press Roll (or Space/Enter) to roll the die.", "Your gold token moves forward that many squares.", "Ladders carry you up; snakes send you down.", "Land exactly on 100 to win."],
    controls: "Roll button · Space or Enter to roll"
  },
  "com2peg-solitaire.html": {
    title: "Peg Solitaire", genre: "Puzzle", emoji: "🟡", pick: 11, added: "2026-12-02",
    desc: "Jump pegs until only one is left — in the centre for a perfect game.",
    about: "A centuries-old solo puzzle on the English cross board. Jump one peg over another into an empty hole and remove the peg you jumped. The goal is to finish with a single peg — and the perfect solution leaves it in the very centre. Use Undo freely to explore different paths.",
    howto: ["Tap a peg, then a glowing hole two spaces away.", "The peg you jump over is removed.", "Keep going until no jumps are left.", "One peg left in the centre is a perfect game."],
    controls: "Tap a peg, then a glowing hole · Undo anytime"
  },

  /* ==================== TEACHING TOOLS (com3) ==================== */

  "com3Geometry_Quest.html": {
    title: "Geometry Quest", genre: "Math", emoji: "📐", featured: true, pick: 1, added: "2026-12-03",
    desc: "Practise angles, triangles and theorems with instant feedback, hints and full solutions.",
    about: "Geometry Quest is an interactive geometry trainer with problems on angles, triangles and classic theorems. Each question comes with a diagram, a hint when you are stuck and a worked solution you can study afterwards. Choose Easy, Medium or Hard and build a streak as your skills grow — ideal for homework practice or classroom warm-ups.",
    learn: ["Complementary, supplementary and vertical angles", "Parallel lines and the angles they create", "Triangle angle sum, isosceles and similar triangles", "Polygon angles and triangle area", "The Pythagorean theorem"],
    howto: ["Pick a topic and a difficulty level.", "Type your answer and press Check (or Enter).", "Use 💡 Hint if you are stuck, or 📘 Show Solution to see the working.", "Keep answering correctly to build your streak."],
    controls: "Type an answer · Enter to check · H for a hint"
  },
  "com3Electric_Circuit.html": {
    title: "Circuit Bench", genre: "Science", emoji: "🔌", pick: 2, added: "2026-12-03",
    desc: "Build circuits with batteries, bulbs and switches and watch the current flow.",
    about: "Circuit Bench is a virtual electronics workbench. Connect batteries, bulbs, switches and resistors, then watch how current moves through the circuit — shown as electron flow or conventional current. Try the built-in examples to compare series and parallel circuits and see why a bulb without a switch behaves differently.",
    learn: ["What makes a complete (closed) circuit", "Series versus parallel circuits", "How switches, bulbs and resistors affect current", "Electron flow compared with conventional current"],
    howto: ["Add parts and connect them to build a circuit.", "Turn on Show current to see it flow.", "Open Examples… for ready-made series and parallel circuits.", "Use Undo to step back, and Fit to recentre the bench."],
    controls: "Click or tap to place and connect parts · Undo"
  },
  "com3Sum_Rain.html": {
    title: "Sum Rain", genre: "Math", emoji: "🧮", pick: 3, added: "2026-12-03",
    desc: "Math answers rain down — pop the right one before it hits the floor.",
    about: "Sum Rain turns arithmetic practice into a fast, fun arcade game. A sum appears and answer bubbles fall from the sky; pop the correct one before it lands. Choose addition and subtraction, times tables, or a mixed mode with division. It builds speed and confidence with number facts without feeling like a worksheet.",
    learn: ["Quick addition and subtraction", "Times tables recall", "Mixed operations including division", "Mental math speed and accuracy"],
    howto: ["Choose a mode: Add & Subtract, Times Tables, or Mixed.", "Tap the bubble with the right answer, or press 1–4.", "Wrong pops and missed answers cost a life — you have three.", "The game speeds up as your level rises."],
    controls: "Tap a bubble or press 1–4 · Keys 1–3 choose a mode"
  }

};
