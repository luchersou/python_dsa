// ---------------------------------------------------------------------------
// 74. Search a 2D Matrix
// https://leetcode.com/problems/search-a-2d-matrix/
//
// Versão em TypeScript de search_a_2d_matrix.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.floor no lugar de // (no meio e na
// conversão do índice para linha).
//
// Tempo: O(log(m * n))
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function searchMatrix(matrix: number[][], target: number): boolean {
    const linhas = matrix.length;
    const colunas = matrix[0].length;
    let esquerda = 0;
    let direita = linhas * colunas - 1;

    while (esquerda <= direita) {
        const meio = Math.floor((esquerda + direita) / 2);

        // Converte o índice "achatado" (meio) para linha/coluna reais
        const linha = Math.floor(meio / colunas);
        const coluna = meio % colunas;
        const valor = matrix[linha][coluna];

        if (valor === target) {
            return true;
        } else if (valor < target) {
            esquerda = meio + 1;
        } else {
            direita = meio - 1;
        }
    }

    return false;
}
