class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */

    evaluateSquare(board, i,j) { 
        let seen = new Set(); 
        const startI = i-2;
        const startJ = j-2;

        for ( let k = startI; k<= i; k++) { 
            for ( let l = startJ; l <= j; l++ ) { 
                const val = board[k][l]; 
                if (val === '.') continue;
                if (!seen.has(val)) { 
                    seen.add(val)
                } else { 
                    return false;
                }
            }
        }

        return true;
    }

    isEndingSquare(i, j) { 
        return ((i + 1)%3)===0 && ((j+1)%3)===0;
    }
    isValidSudoku(board) {
        let columnMap = new Map();
        let rowMap = new Map();

        for (let i = 0; i < board.length; i++) { 
            for (let j = 0; j < board.length; j++) { 
                const val = board[i][j];
                if (val === '.') { 
                    const isEnd = this.isEndingSquare(i,j); 
                    if (isEnd) { 
                        const isValid = this.evaluateSquare(board,i,j); 
                        if (!isValid) return false; 
                    }
                    continue;
                }
                const columnState = columnMap.get(j);
                if (!columnState) { 
                    columnMap.set(j, new Set(val));
                } else if ( columnState && !columnState.has(val)) { 
                    columnState.add(val);
                } else { 
                    return false;
                }


                const rowState = rowMap.get(i); 
                if (!rowState) { 
                    rowMap.set(i, new Set(val));
                } else if( rowState && !rowState.has(val)) { 
                    rowState.add(val)
                } else { 
                    return false;
                }

                const isEnd = this.isEndingSquare(i,j); 
                if (isEnd) { 
                    const isValid = this.evaluateSquare(board,i,j);
                    if (!isValid) return false;
                }
            }
        }

        return true;
    }
}
