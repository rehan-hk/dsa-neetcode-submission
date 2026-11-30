class NumMatrix {
    #lookUpMap = new Map();

    constructor(matrix) {
        const rows = matrix.length;
        const columns = rows > 0 ? matrix[0].length : 0;

        for (let row = 0; row < rows; row++) {
            const prefix = Array(columns + 1).fill(0);

            for (let column = 0; column < columns; column++) {
                prefix[column + 1] =
                    prefix[column] + matrix[row][column];
            }

            this.#lookUpMap.set(row, prefix);
        }
    }

    sumRegion(row1, col1, row2, col2) {
        let sum = 0;

        for (let row = row1; row <= row2; row++) {
            const prefix = this.#lookUpMap.get(row);

            sum +=
                prefix[col2 + 1] -
                prefix[col1];
        }

        return sum;
    }
}