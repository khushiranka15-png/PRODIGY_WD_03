// Variables
let board = ["","","","","","","","",""];
let player = "X";
let game = true;
let aiMode = false; // true = play vs AI, false = 2 players

// HTML elements
let cells = document.querySelectorAll(".cell");
let msg = document.getElementById("message");
let reset = document.getElementById("reset");
let pvpBtn = document.getElementById("pvp");
let pvaiBtn = document.getElementById("pvai");

// Winning combinations
let wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// Mode buttons
pvpBtn.addEventListener("click", function(){
    aiMode = false;
    resetGame();
});

pvaiBtn.addEventListener("click", function(){
    aiMode = true;
    resetGame();
});

// Cell click
for(let i=0;i<cells.length;i++){
    cells[i].addEventListener("click", function(){
        if(board[i] == "" && game == true){
            board[i] = player;
            cells[i].textContent = player;
            checkWin();
            if(game){
                if(aiMode && player=="X"){ aiMove(); } // AI plays as O
                else{ player = player=="X"?"O":"X"; } // 2 players
            }
        }
    });
}

// AI move (random)
function aiMove(){
    let empty = [];
    for(let i=0;i<board.length;i++){
        if(board[i]==""){ empty.push(i); }
    }
    if(empty.length==0) return;
    let rand = empty[Math.floor(Math.random()*empty.length)];
    board[rand] = "O";
    cells[rand].textContent = "O";
    checkWin();
    if(game){ player = "X"; }
}

// Check win or draw
function checkWin(){
    let won = false;
    for(let i=0;i<wins.length;i++){
        let a=wins[i][0], b=wins[i][1], c=wins[i][2];
        if(board[a]!="" && board[a]==board[b] && board[a]==board[c]){
            won = true;
        }
    }
    if(won){
        msg.textContent = "Player " + player + " wins!";
        game = false;
        return;
    }
    let draw = true;
    for(let i=0;i<board.length;i++){
        if(board[i]==""){ draw=false; }
    }
    if(draw){
        msg.textContent = "It's a draw!";
        game=false;
    }
}

// Reset game
reset.addEventListener("click", resetGame);

function resetGame(){
    for(let i=0;i<board.length;i++){
        board[i] = "";
        cells[i].textContent = "";
    }
    player="X";
    game=true;
    msg.textContent="";
}
