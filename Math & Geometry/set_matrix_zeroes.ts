// ---------------------------------------------------------------------------
// 73. Set Matrix Zeroes
// https://leetcode.com/problems/set-matrix-zeroes/
//
// Versão em TypeScript de set_matrix_zeroes.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(m * n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    setZeroes(matrix: number[][]): void {
        const linhas = matrix.length;
        const colunas = matrix[0].length;
        let zerarPrimeiraColuna = false;

        // 1. Marca as linhas e colunas que têm zero
        for (let linha = 0; linha < linhas; linha++) {
            if (matrix[linha][0] === 0) {
                zerarPrimeiraColuna = true;
            }
            for (let coluna = 1; coluna < colunas; coluna++) {
                if (matrix[linha][coluna] === 0) {
                    matrix[linha][0] = 0;
                    matrix[0][coluna] = 0;
                }
            }
        }

        // 2. Zera de baixo para cima, para não apagar os marcadores da linha 0
        //    antes de usá-los
        for (let linha = linhas - 1; linha >= 0; linha--) {
            for (let coluna = colunas - 1; coluna > 0; coluna--) {
                if (matrix[linha][0] === 0 || matrix[0][coluna] === 0) {
                    matrix[linha][coluna] = 0;
                }
            }
            if (zerarPrimeiraColuna) {
                matrix[linha][0] = 0;
            }
        }
    }
}
