import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit {
  // representation of the nine squares on the board
  squares: any[];
  // track whose turn it is
  xIsNext: boolean;
  winner: 'X' | 'O' | null | undefined;

  ngOnInit() {
    this.newGame();
  }

  // Initialize the game
  newGame() {
    this.squares = Array(9).fill(null);
    this.winner = undefined;
    // X is the first player
    this.xIsNext = true;
  }

  // Current player
  get player() {
    return this.xIsNext ? 'X' : 'O';
  }

  makeMove(idx: number) {
    if (!this.squares[idx]) {
      // if the square is falsy, we fill it with the current player
      this.squares.splice(idx, 1, this.player);
      
      this.xIsNext = !this.xIsNext;
    }

    this.winner = this.calculateWinner();
  }

  calculateWinner() {
    // Winning combinations
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      // if the squares at the winning combination indexes are all equal and not falsy
      if (
        this.squares[a] &&
        this.squares[a] === this.squares[b] &&
        this.squares[a] === this.squares[c]
      ) {
        // we return the winner
        // we use the nullish coalescing operator to return the winner
        // if it's not null or undefined (meaning there is already a winner)
        return this.winner ?? this.squares[a];
      }
    }
    // if there is no winner yet, return undefined, if it's a draw, return null
    return this.squares.includes(null) ? undefined : null;
  }
}
