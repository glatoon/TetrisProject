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

//The pieces on the board are reresented as 1s and 0s, thanks to the checking that replace them with the appropriate
//Tags and all.

const PIECES = [
    [[1],[1],[1],[1]],
    [[1,1],[1,1]],
    [[1,1,1],[0,1,0]],
    [[0,1,1],[1,1,0]],
    [[1,1,0],[0,1,1]],
    [[1,0],[1,0],[1,1]],
    [[0,1],[0,1],[1,1]]
];

let piece = PIECES[0];
let pieceRow = 0;
let pieceCol = 3;

//This is a nested for loop, what it does it row by row first, in which in each row, 
// it goes column by column and sets the value of each cell to 0. This creates a 2D array 
// that represents the Tetris board, where each cell can be used to track whether it is empty
//  (0) or filled (1).

//

function printBoard() {
    console.clear();

    for (let r = 0; r < ROWS; r++) {
        let row = "";

        for (let c = 0; c < COLS; c++) {

            // Check if this cell is part of the falling piece
            let isPiece = false;

            for (let pr = 0; pr < piece.length; pr++) {
                for (let pc = 0; pc < piece[pr].length; pc++) {

                    if (piece[pr][pc] === 1) {
                        if (pieceRow + pr === r && pieceCol + pc === c) {
                            isPiece = true;
                        }
                    }

                }
            }

            if (isPiece) {
                row = row + " # ";
            } else if (board[r][c] === 1) {
                row = row + " # ";
            } else {
                row = row + " . ";
            }

        }

        console.log(row);
    }
}

//This section is just to test whether the function printBoard() works correctly or not.

//board [5][3] = 1;
//board[5][4] = 1;

printBoard();