const ROWS = 20;
const COLS = 10; 

//Defining the board for tetris: an array of 20 rows, with each row row containing an array of 10 zeros
let board = []; 

for (let r = 0; r < ROWS; r++){
    board[r] = [];
    for (let c = 0; c < COLS; c++){
        board[r][c] = 0;
    }
}

//This is a nested for loop, what it does it row by row first, in which in each row, 
// it goes column by column and sets the value of each cell to 0. This creates a 2D array 
// that represents the Tetris board, where each cell can be used to track whether it is empty
//  (0) or filled (1).

function printBoard(){
    console.clear();
    for (let r = 0; r < ROWS; r++){
        let row = "";

        for (let c = 0; c < COLS; c++){
            if (board[r][c] === 0) {
                row = row + ".";
            } else {
                row = row + "#";
            }
        }
        console.log(row);
    }
}

board [5][3] = 1;
board[5][4] = 1;

printBoard();