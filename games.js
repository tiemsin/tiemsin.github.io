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

  "com1hoop-rush.html": {
    title: "Hoop Rush", genre: "Sports", emoji: "🏀", pick: 2, added: "2026-12-05",
    desc: "Shoot free throws at a hoop that keeps sliding up and down — 60 seconds on the clock!",
    about: "Hoop Rush is a fast basketball shooting game. Drag back from the ball like a slingshot, aim your arc and release — but the hoop never stops moving up and down, so you have to time every shot. The ball bounces realistically off the rim and backboard, a clean swish scores extra, and three baskets in a row put you ON FIRE for double points. The hoop speeds up the more you score.",
    howto: ["Drag back from the ball (like a slingshot) to aim — the further you pull, the harder the shot.", "Release to shoot. Time it with the moving hoop!", "Basket = 2 points, clean swish = 3 points.", "3 baskets in a row = ON FIRE: double points until you miss.", "Score as much as you can in 60 seconds."],
    controls: "Drag and release · or ↑↓ aim, ←→ power, Space to shoot"
  },
  "com1merge-2048.html": {
    title: "Merge 2048", genre: "Puzzle", emoji: "🔢", pick: 2, added: "2026-12-03",
    desc: "Slide the tiles, merge equal numbers and build your way to 2048.",
    about: "Merge 2048 is the famous number-sliding puzzle in gold and steel. Every swipe moves all the tiles at once, and two tiles with the same number join into one with double the value. Plan ahead to keep your biggest tiles in a corner and reach 2048 — then keep going for a record score. It's also a sneaky way to practise doubling and powers of two.",
    howto: ["Swipe, drag, or use the arrow keys / W A S D to slide all tiles.", "Two tiles with the same number merge into their sum.", "A new 2 or 4 appears after every move.", "Reach the 2048 tile to win — the game ends when no moves are left.", "Made a mistake? Use ↶ Undo to take back one move."],
    controls: "Swipe or arrow keys · Undo button"
  },
  "com1bubble-burst.html": {
    title: "Bubble Burst", genre: "Puzzle", emoji: "🫧", pick: 3, added: "2026-12-03",
    desc: "Aim, bounce and pop groups of three or more matching bubbles.",
    about: "Bubble Burst is a relaxing aim-and-pop shooter. Fire bubbles up into the cluster and match three or more of the same colour to pop them. Bubbles left hanging with nothing holding them up drop for bonus points. Use the side walls for trick shots, and clear the board before the bubbles reach the dashed line.",
    howto: ["Drag or move the mouse to aim — the dotted line shows the path.", "Release (or press Space) to fire.", "Match 3 or more of the same colour to pop them.", "Every few missed shots a new row is added at the top.", "Don't let bubbles reach the dashed line."],
    controls: "Drag to aim, release to shoot · ← → to aim, Space to fire"
  },
  "com1gold-rush-runner.html": {
    title: "Gold Rush Runner", genre: "Action", emoji: "🏃", pick: 4, added: "2026-12-03",
    desc: "Jump crates, slide under drones and grab coins as the speed keeps climbing.",
    about: "Gold Rush Runner is an endless running game through a night-time city. Your little gold robot runs on its own — you jump over crates, slide under flying drones and collect coins along the way. The longer you survive, the faster it gets. Double jumps help you recover from a late tap.",
    howto: ["Tap, press Space or ↑ to jump — tap again in the air for a double jump.", "Swipe down or press ↓ to slide under drones.", "Collect coins for bonus points.", "Hitting a crate or drone ends the run."],
    controls: "Tap / Space / ↑ to jump · Swipe down / ↓ to slide"
  },
  "com1steel-breaker.html": {
    title: "Steel Breaker", genre: "Classic", emoji: "🧱", pick: 5, added: "2026-12-03",
    desc: "Smash every brick with a bouncing ball — grab power-ups and clear the levels.",
    about: "Steel Breaker is a brick-breaking classic with a metallic finish. Bounce the ball off your paddle to smash rows of bricks. Some bricks take two hits, and gold bricks drop power-ups like a wider paddle, extra balls, slow motion and extra lives. Hit the ball near the edge of the paddle to send it at sharper angles.",
    howto: ["Move the paddle with the mouse, your finger, or ← →.", "Tap or press Space to launch the ball.", "Break every brick to reach the next level.", "Catch falling capsules: W wide, M multi-ball, S slow, L extra life."],
    controls: "Mouse / touch / ← → · Space to launch and pause"
  },
  "com1stack-tower.html": {
    title: "Stack Tower", genre: "Reflex", emoji: "🏗️", pick: 6, added: "2026-12-03",
    desc: "Tap to drop each sliding block — line them up perfectly to build sky-high.",
    about: "Stack Tower is a one-tap timing game. A block slides back and forth above your tower; tap to drop it. Any part hanging over the edge is sliced off, so your tower gets narrower with every miss. Land a perfect drop to keep the full width — and three perfects in a row make the block grow back.",
    howto: ["Tap, click or press Space to drop the moving block.", "Overhanging parts are cut off.", "Perfect drops keep the width; 3 in a row make it bigger.", "The game ends when you miss the tower completely."],
    controls: "Tap / click / Space to drop"
  },
  "com1star-blaster.html": {
    title: "Star Blaster", genre: "Action", emoji: "🚀", pick: 7, added: "2026-12-03",
    desc: "Pilot a gold starfighter through waves of drones, asteroids and bosses.",
    about: "Star Blaster is a vertical space shooter. Your ship fires automatically — your job is to dodge enemy shots and steer into position. Every fifth wave brings a boss with a big health bar and spread attacks. Collect power-ups for a double shot, a protective shield or an extra life.",
    howto: ["Drag your finger, move the mouse, or use the arrow keys to fly.", "Your ship fires automatically.", "Avoid orange enemy shots and collisions.", "Power-ups: D double shot, S shield, H extra life.", "Press Space or ⏸ to pause."],
    controls: "Drag / mouse / arrow keys · Space to pause"
  },
  "com1mine-hunter.html": {
    title: "Mine Hunter", genre: "Puzzle", emoji: "💣", pick: 9, added: "2026-12-03",
    desc: "Use number clues to uncover every safe square without hitting a mine.",
    about: "Mine Hunter is the classic logic puzzle. Each number tells you how many mines touch that square, including diagonally. Use the clues to work out which squares are safe and flag the ones that hide mines. Your first tap is always safe, and every board is new — beat your best time on three sizes.",
    howto: ["Tap a square to uncover it — numbers show how many mines touch it.", "Right-click, long-press, or turn on 🚩 Flag mode to mark a mine.", "Tap a number whose mines are all flagged to open its neighbours.", "Uncover every safe square to win."],
    controls: "Tap to dig · Right-click or long-press to flag · Flag mode button"
  },
  "com1memory-match.html": {
    title: "Memory Match", genre: "Brain", emoji: "🃏", pick: 10, added: "2026-12-03",
    desc: "Flip the cards and find every matching pair in as few moves as possible.",
    about: "Memory Match is a classic concentration game for all ages. Turn over two cards at a time and try to find matching pairs. Remember where each picture is hiding to finish in as few moves as possible. Choose 12, 16 or 30 cards — great for training memory and focus.",
    howto: ["Tap a card to flip it, then flip a second card.", "If they match, they stay face up.", "If not, they turn back over — remember where they were!", "Find every pair in the fewest moves."],
    controls: "Tap or click cards"
  },
  "com1pop-up-moles.html": {
    title: "Pop-Up Moles", genre: "Reflex", emoji: "🔨", pick: 11, added: "2026-12-03",
    desc: "Bop the moles as they pop up — chase the golden ones and avoid the bombs!",
    about: "Pop-Up Moles is a fast reaction game. Moles pop out of nine holes for just a moment — tap them before they disappear. Golden moles are worth extra, and hitting several in a row builds a combo multiplier. But watch out for bombs: tapping one costs points and breaks your combo. You have 60 seconds.",
    howto: ["Tap a mole while it's up to bop it.", "Golden moles score 50; normal moles score 10.", "Hit moles in a row to build a combo up to ×5.", "Don't tap the bombs!", "On a keyboard, use the number pad keys 1–9."],
    controls: "Tap moles · Number keys 1–9"
  },
  "com1word-rain.html": {
    title: "Word Rain", genre: "Typing", emoji: "⌨️", pick: 12, added: "2026-12-03",
    desc: "Type the falling words before they hit the ground — a fun typing trainer.",
    about: "Word Rain turns typing practice into a game. Words fall from the sky and you clear them by typing them — no need to press Enter. The word you are typing lights up in gold as you go. Levels bring longer words and faster rain, which makes it great for building keyboard speed and spelling.",
    howto: ["Type a falling word to clear it — it lights up as you type.", "You don't need to press Enter.", "Words that reach the ground cost a life; you have three.", "Every 8 words takes you up a level with longer words."],
    controls: "Keyboard (or your phone's keyboard)"
  },
  "com1paddle-duel.html": {
    title: "Paddle Duel", genre: "Classic", emoji: "🏓", pick: 13, added: "2026-12-03",
    desc: "The original paddle-and-ball duel — beat the computer or a friend to 7.",
    about: "Paddle Duel is a modern take on the original video game. Move your paddle to return the ball and get it past your opponent. Hitting the ball with the edge of your paddle sends it at a sharper angle, and every hit speeds it up. Play the computer at three levels, or challenge a friend on the same device.",
    howto: ["Move your paddle with the mouse, your finger, or W / S.", "Return the ball and get it past the other paddle.", "First to 7 points wins.", "2 Players: left uses W/S, right uses ↑/↓ — or each drag their side."],
    controls: "Mouse / touch / W S · ↑ ↓ for player 2"
  },

  "com1puffhop.html": {
    title: "Puff Hop", genre: "Reflex", emoji: "🐦", pick: 8, added: "2026-12-02",
    desc: "Flap through the gaps between pillars and see how far your little puff can fly.",
    about: "Puff Hop is a one-button flying game. Every tap gives your bird a gentle lift, and gravity does the rest. Thread the gaps between the pillars, drift past the clouds and beat your best distance. It is easy to learn and hard to put down.",
    howto: ["Press Space, W, the Up arrow, or click/tap to flap.", "Fly through the gaps between pillars.", "Touching a pillar or the ground ends the run.", "Press P or Esc to pause, F for fullscreen."],
    controls: "Space / W / ↑ or click to flap · P to pause · F fullscreen"
  },

  "com1Crowd_Cue.html": {
    title: "Crowd Cue", genre: "Strategy", emoji: "👥", age: "16+", pick: 14, added: "2026-12-03",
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
  "com3Magnet_Lab.html": {
    title: "Magnet Lab", genre: "Physics", emoji: "🧲", pick: 2, added: "2026-12-04",
    desc: "See magnetic field lines, compasses and iron filings around bar magnets you can move.",
    about: "Magnet Lab is an interactive magnetism simulator. Drag and rotate up to three bar magnets and watch the magnetic field update instantly as field lines, a grid of compasses or a sprinkle of iron filings. A probe compass measures the field anywhere, and the lab shows whether two magnets attract or repel. Students can also predict which everyday objects are magnetic and test themselves with a quiz.",
    learn: ["Magnetic poles: like poles repel, unlike poles attract", "Field lines run from north to south and show field strength", "How compasses and iron filings reveal a magnetic field", "Which materials are magnetic (iron, nickel, cobalt, steel)"],
    howto: ["Drag a magnet to move it; drag the ↻ handle to rotate it.", "Turn on field lines, the compass grid or iron filings.", "Drag the big compass to measure the field anywhere.", "Add a second magnet to see attraction and repulsion.", "Try “Magnetic or not?” and the Quiz tabs."],
    controls: "Drag magnets and the compass · tabs for activity and quiz"
  },
  "com3Vector_Lab.html": {
    title: "Vector Lab", genre: "Physics", emoji: "➕", pick: 3, added: "2026-12-04",
    desc: "Sort scalars and vectors, add vectors by dragging arrows, and practise with worked solutions.",
    about: "Vector Lab teaches the difference between scalar and vector quantities and how vectors combine. Students sort twenty quantities such as speed, velocity, mass and force, then explore a vector playground where they drag arrows and see the resultant, components and calculations update live using tip-to-tail or parallelogram methods. A practice mode generates fresh problems on resultants, components and forces with hints and worked solutions.",
    learn: ["Scalar quantities (size only) vs vector quantities (size and direction)", "Adding and subtracting vectors: tip-to-tail and parallelogram methods", "Resolving a vector into x and y components", "Finding a resultant with Pythagoras and trigonometry"],
    howto: ["Scalar or vector? — decide for each quantity and read the explanation.", "Vector playground — drag the arrow tips; watch R, the components and the table.", "Practice — answer to 1 decimal place; use 💡 Hint or 📘 Show solution if stuck."],
    controls: "Tap answers · drag arrow tips · type numbers"
  },
  "com3Electromagnet_Lab.html": {
    title: "Electromagnet Lab", genre: "Physics", emoji: "⚡", pick: 4, added: "2026-12-04",
    desc: "Explore the field around a wire, build an electromagnet and induce a current with a magnet.",
    about: "Electromagnet Lab brings electromagnetism to life in three experiments. See the circular magnetic field around a current-carrying wire and measure it with a probe. Build an electromagnet by changing the number of turns, the current and the core, and count how many paper clips it can lift. Then push a magnet through a coil to induce a voltage — with a live meter, a glowing bulb and a graph that show Faraday’s and Lenz’s laws in action.",
    learn: ["The magnetic field around a wire and the right-hand grip rule (B = μ₀I / 2πr)", "Electromagnets: turns, current and an iron core (B = μ₀μᵣNI / L)", "Electromagnetic induction and Faraday’s law", "Lenz’s law — the induced current opposes the change"],
    howto: ["Wire — change the current and drag the probe to measure the field.", "Electromagnet — adjust turns, current and core; reverse the current to swap the poles.", "Induction — drag the magnet through the coil or press Auto move; watch the meter and graph.", "Quiz — eight questions with explanations."],
    controls: "Sliders and buttons · drag the probe and the magnet"
  },

  "com3Electric_Circuit.html": {
    title: "Circuit Bench", genre: "Physics", emoji: "🔌", pick: 5, added: "2026-12-03",
    desc: "Build circuits with batteries, bulbs and switches and watch the current flow.",
    about: "Circuit Bench is a virtual electronics workbench. Connect batteries, bulbs, switches and resistors, then watch how current moves through the circuit — shown as electron flow or conventional current. Try the built-in examples to compare series and parallel circuits and see why a bulb without a switch behaves differently.",
    learn: ["What makes a complete (closed) circuit", "Series versus parallel circuits", "How switches, bulbs and resistors affect current", "Electron flow compared with conventional current"],
    howto: ["Add parts and connect them to build a circuit.", "Turn on Show current to see it flow.", "Open Examples… for ready-made series and parallel circuits.", "Use Undo to step back, and Fit to recentre the bench."],
    controls: "Click or tap to place and connect parts · Undo"
  },
  "com3Sum_Rain.html": {
    title: "Sum Rain", genre: "Math", emoji: "🧮", pick: 6, added: "2026-12-03",
    desc: "Math answers rain down — pop the right one before it hits the floor.",
    about: "Sum Rain turns arithmetic practice into a fast, fun arcade game. A sum appears and answer bubbles fall from the sky; pop the correct one before it lands. Choose addition and subtraction, times tables, or a mixed mode with division. It builds speed and confidence with number facts without feeling like a worksheet.",
    learn: ["Quick addition and subtraction", "Times tables recall", "Mixed operations including division", "Mental math speed and accuracy"],
    howto: ["Choose a mode: Add & Subtract, Times Tables, or Mixed.", "Tap the bubble with the right answer, or press 1–4.", "Wrong pops and missed answers cost a life — you have three.", "The game speeds up as your level rises."],
    controls: "Tap a bubble or press 1–4 · Keys 1–3 choose a mode"
  },
  "com3Solids_Lab.html": {
    title: "Solids Lab", genre: "Math", emoji: "🧊", pick: 2, added: "2026-12-06",
    desc: "Spin 3D solids, unfold their nets and fill them with water to master surface area and volume.",
    about: "Solids Lab makes surface area and volume visual. Pick a cube, rectangular prism, cylinder, cone, sphere, hemisphere, square pyramid or triangular prism, change its measurements with sliders and watch it rotate in 3D with the formulas worked out step by step. Press Fill to pour water in and see the volume grow, or unfold the solid into its flat net so every face shows its own area. A practice mode generates fresh word problems with hints and full solutions.",
    learn: ["Surface area as the total area of a solid's net", "Volume of prisms and cylinders: base area × height", "Why cones and pyramids hold one third of a prism", "Surface area and volume of spheres and hemispheres", "Finding a missing measurement from a known volume"],
    howto: ["Explore 3D — choose a solid, drag the sliders, drag to rotate and press 💧 Fill.", "Unfold the net — watch the faces fly into a flat net and add up the areas.", "Practice — answer to 1 decimal place; use 💡 Hint or 📘 Show solution if stuck."],
    controls: "Sliders and buttons · drag to rotate · type answers"
  },
  "com3Circle_Lab.html": {
    title: "Circle Center Lab", genre: "Math", emoji: "⭕", pick: 3, added: "2026-12-06",
    desc: "Find the center (h, k) and radius of a circle from its equation, its graph or points on it.",
    about: "Circle Center Lab teaches how to find h and k — the center of a circle — and its radius. Drag a circle around a coordinate grid and watch the standard equation (x − h)² + (y − k)² = r² update live, with a moving point that shows why the equation is really Pythagoras. Step through completing the square to turn the general form into the center and radius, find the center from the ends of a diameter or from three points, then practise with fresh questions, hints and worked solutions.",
    learn: ["The standard form (x − h)² + (y − k)² = r² and the sign flip", "Completing the square to convert the general form", "h = −D/2, k = −E/2 and r = √(h² + k² − F)", "Using the midpoint formula with a diameter", "Perpendicular bisectors meet at the center"],
    howto: ["Explore — drag the orange center and the green radius handle.", "General form — press Next step to complete the square one line at a time.", "From points — drag the points or press Show me how.", "Practice — find h, k and r; use 💡 Hint or 📘 Show solution."],
    controls: "Drag points on the grid · buttons · type answers"
  },
  "com3Pythagoras_Lab.html": {
    title: "Pythagoras Lab", genre: "Math", emoji: "📐", pick: 4, added: "2026-12-06",
    desc: "See a² + b² = c² come alive: pour squares, watch a sliding proof and solve real-life problems.",
    about: "Pythagoras Lab shows why a² + b² = c² is true and how to use it. Drag the corners of a right triangle with squares built on every side, then pour the water from the two small squares into the big one — it fits exactly. Watch an animated rearrangement proof, then find missing sides in real situations such as a ladder against a wall, a TV screen size, a shortcut across a park and a wheelchair ramp. A practice mode covers hypotenuses, legs, distances and the converse of the theorem.",
    learn: ["The hypotenuse and legs of a right triangle", "Why a² + b² = c² (area model and rearrangement proof)", "Finding the hypotenuse and finding a missing leg", "Real-life problems and the distance between two points", "Using the converse to test for right, acute or obtuse triangles"],
    howto: ["Squares — drag the corners and press 💧 Pour; try the triple buttons.", "See the proof — watch the four triangles slide; change a and b.", "Find a side — pick a situation and an unknown, then move the sliders.", "Practice — answer to 1 decimal place; use 💡 Hint or 📘 Show solution."],
    controls: "Drag corners · sliders · type answers"
  },
  "com3Light_Lab.html": {
    title: "Light Lab", genre: "Physics", emoji: "🔦", pick: 1, added: "2026-12-06",
    desc: "Bounce lasers off mirrors, bend light with Snell's law, split white light and form images with lenses.",
    about: "Light Lab is an animated optics bench. Aim a laser at flat mirrors to discover that the angle of incidence equals the angle of reflection, build a periscope and solve a mirror puzzle. Send light between air, water, glass and diamond to see refraction, Snell's law, the critical angle and total internal reflection, with moving wave dots that slow down in dense materials. Then deflect light with a prism that splits white light into a spectrum, a glass block, and convex and concave lenses that form real and virtual images.",
    learn: ["The law of reflection: i = r, measured from the normal", "Refraction and Snell's law: n₁ sin θ₁ = n₂ sin θ₂", "Critical angle and total internal reflection", "Deviation and dispersion of light by a prism", "Images formed by convex and concave lenses"],
    howto: ["Reflection — drag the laser, its yellow tip and the mirror ends; try the puzzle.", "Refraction — pick two materials and change the angle; swap them to see TIR.", "Deflection — choose a prism, block or lens; drag the torch or the object arrow.", "Practice — angles in degrees to 1 decimal place."],
    controls: "Drag lasers, mirrors and objects · menus and sliders · type answers"
  },
  "com3Super_Calculator.html": {
    title: "Super Calculator", genre: "Math", emoji: "🧮", pick: 1, added: "2026-12-08",
    desc: "Scientific calculator plus step-by-step geometry, physics, electrical and business calculators with formulas and explanations.",
    about: "Super Calculator combines a full scientific calculator with more than 60 formula calculators, each showing the formula, a step-by-step worked solution and a plain-English explanation. Find the center (h, k) and radius of a circle, the hypotenuse, areas of 2D shapes and the surface area and volume of 3D solids. Solve physics problems such as F = ma, kinetic and potential energy, circular motion and projectiles. Work out Ohm's law, power, series and parallel resistors, cable voltage drop and battery current drain, and handle business maths such as percentages, profit margin, markup, discounts, interest and break-even.",
    learn: ["Using a scientific calculator: trig, logs, powers, roots and factorials", "Circle center (h, k), Pythagoras, area, surface area and volume", "Newton's laws, energy, circular and projectile motion", "Ohm's law, power, series/parallel circuits and voltage drop", "Percentages, profit, margin, markup and interest"],
    howto: ["Pick a tab: Scientific, Geometry, Physics, Electrical or Business.", "Choose a calculator, then the version you need (for example Find voltage).", "Type your numbers — the answer, formula and steps update instantly.", "Scientific mode works with your keyboard too: Enter = equals, Esc = clear."],
    controls: "Tap the keys or type · choose a calculator · enter numbers"
  }
};
