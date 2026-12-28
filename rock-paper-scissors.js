// 12/28/2026 - Rock, Paper, Scissors
//
// Given two strings, the first representing Player 1 and the second representing Player 2, determine the winner of a match of Rock, Paper, Scissors.
//
// The input strings will always be "Rock", "Paper", or "Scissors".
// "Rock" beats "Scissors".
// "Paper" beats "Rock".
// "Scissors" beats "Paper".
//
//  Return:
// "Player 1 wins" if Player 1 wins.
// "Player 2 wins" if Player 2 wins.
// "Tie" if both players choose the same option.

// My solution:
function rockPaperScissors(player1, player2) {
    let symbolObj = {
        'Rock' : 0,
        'Paper' : 0,
        'Scissors' : 0,
    }

    if (player1 === player2) {
        return "Tie"
    }

    if (player1 == "Rock") {
        symbolObj[player1] = 2;
        player2 == "Scissors" ? symbolObj[player2] = 1 : symbolObj[player2] = 3;
    } else if (player1 == "Paper") {
        symbolObj[player1] = 2;
        player2 == "Rock" ? symbolObj[player2] = 1 : symbolObj[player2] = 3;
    } else {
        symbolObj[player1] = 2;
        player2 == "Paper" ? symbolObj[player2] = 1 : symbolObj[player2] = 3;
    }

    return symbolObj[player1] > symbolObj[player2] ? "Player 1 wins" : "Player 2 wins";
}
