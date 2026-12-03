// ---------------------------------------------------------------------------
// 48. Rotate Image
// https://leetcode.com/problems/rotate-image/
//
// Versão em TypeScript de rotate_image.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a troca simultânea a, b = b, a vira
// desestruturação de array [a, b] = [b, a].
//
// Tempo: O(n²)   (n = lado da matriz)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    rotate(matrix: number[][]): void {
        const tamanho = matrix.length;

        // Transpõe: só a metade acima da diagonal, senão desfaz a troca
        for (let linha = 0; linha < tamanho; linha++) {
            for (let coluna = linha + 1; coluna < tamanho; coluna++) {
                [matrix[linha][coluna], matrix[coluna][linha]] = [matrix[coluna][linha], matrix[linha][coluna]];
            }
        }

        for (const linha of matrix) {
            linha.reverse();
        }
    }
}
