// ---------------------------------------------------------------------------
// 54. Spiral Matrix
// https://leetcode.com/problems/spiral-matrix/
//
// Versão em TypeScript de spiral_matrix.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(m * n)
// Espaço: O(1) além do resultado
// ---------------------------------------------------------------------------

export class Solucao {
    spiralOrder(matrix: number[][]): number[] {
        const resultado: number[] = [];
        let topo = 0;
        let base = matrix.length - 1;
        let esquerda = 0;
        let direita = matrix[0].length - 1;

        while (topo <= base && esquerda <= direita) {
            for (let coluna = esquerda; coluna <= direita; coluna++) {
                resultado.push(matrix[topo][coluna]);
            }
            topo += 1;

            for (let linha = topo; linha <= base; linha++) {
                resultado.push(matrix[linha][direita]);
            }
            direita -= 1;

            if (topo <= base) {
                for (let coluna = direita; coluna >= esquerda; coluna--) {
                    resultado.push(matrix[base][coluna]);
                }
                base -= 1;
            }

            if (esquerda <= direita) {
                for (let linha = base; linha >= topo; linha--) {
                    resultado.push(matrix[linha][esquerda]);
                }
                esquerda += 1;
            }
        }

        return resultado;
    }
}
