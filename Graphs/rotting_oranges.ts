// ---------------------------------------------------------------------------
// 994. Rotting Oranges
// https://leetcode.com/problems/rotting-oranges/
//
// Versão em TypeScript de rotting_oranges.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a deque vira array com índice do início
// da fila (em vez de Array.shift()); cada minuto processa do início atual até
// o tamanho que a fila tinha no começo daquele minuto.
//
// Tempo: O(m * n)
// Espaço: O(m * n)   (fila)
// ---------------------------------------------------------------------------
export class Solucao {
    orangesRotting(grid: number[][]): number {
        const linhas = grid.length;
        const colunas = grid[0].length;

        const filaDePodres: [number, number][] = [];
        let inicioDaFila = 0;
        let laranjasFrescas = 0;

        for (let linha = 0; linha < linhas; linha++) {
            for (let coluna = 0; coluna < colunas; coluna++) {
                if (grid[linha][coluna] === 2) {
                    filaDePodres.push([linha, coluna]);
                } else if (grid[linha][coluna] === 1) {
                    laranjasFrescas += 1;
                }
            }
        }

        let minutos = 0;
        const direcoes: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];

        while (inicioDaFila < filaDePodres.length && laranjasFrescas > 0) {
            // Processa todas as laranjas podres do minuto atual de uma vez
            const fimDoMinuto = filaDePodres.length;
            while (inicioDaFila < fimDoMinuto) {
                const [linha, coluna] = filaDePodres[inicioDaFila];
                inicioDaFila += 1;

                for (const [mudancaLinha, mudancaColuna] of direcoes) {
                    const vizinhoLinha = linha + mudancaLinha;
                    const vizinhoColuna = coluna + mudancaColuna;

                    const dentroDoGrid =
                        0 <= vizinhoLinha && vizinhoLinha < linhas &&
                        0 <= vizinhoColuna && vizinhoColuna < colunas;
                    if (dentroDoGrid && grid[vizinhoLinha][vizinhoColuna] === 1) {
                        grid[vizinhoLinha][vizinhoColuna] = 2;
                        laranjasFrescas -= 1;
                        filaDePodres.push([vizinhoLinha, vizinhoColuna]);
                    }
                }
            }

            minutos += 1;
        }

        // Se sobrou laranja fresca, ela estava isolada e nunca apodrece
        return laranjasFrescas === 0 ? minutos : -1;
    }
}
