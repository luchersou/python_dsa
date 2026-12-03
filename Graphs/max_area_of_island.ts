// ---------------------------------------------------------------------------
// 695. Max Area of Island
// https://leetcode.com/problems/max-area-of-island/
//
// Versão em TypeScript de max_area_of_island.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: tuplas não servem de chave em Set, então
// os visitados usam a chave string "linha,coluna".
//
// Tempo: O(m * n)
// Espaço: O(m * n)   (set de visitados + pilha de recursão)
// ---------------------------------------------------------------------------
export class Solucao {
    maxAreaOfIsland(grid: number[][]): number {
        const linhas = grid.length;
        const colunas = grid[0].length;
        const visitados = new Set<string>();
        let maiorArea = 0;

        const calcularArea = (linha: number, coluna: number): number => {
            const foraDoGrid =
                linha < 0 || linha >= linhas ||
                coluna < 0 || coluna >= colunas;
            if (foraDoGrid) {
                return 0;
            }

            const chave = `${linha},${coluna}`;
            const ehAgua = grid[linha][coluna] === 0;
            if (ehAgua || visitados.has(chave)) {
                return 0;
            }

            visitados.add(chave);

            // Conta a célula atual (1) + a área dos quatro vizinhos
            return (
                1
                + calcularArea(linha + 1, coluna)
                + calcularArea(linha - 1, coluna)
                + calcularArea(linha, coluna + 1)
                + calcularArea(linha, coluna - 1)
            );
        };

        for (let linha = 0; linha < linhas; linha++) {
            for (let coluna = 0; coluna < colunas; coluna++) {
                const areaDaIlha = calcularArea(linha, coluna);
                maiorArea = Math.max(maiorArea, areaDaIlha);
            }
        }

        return maiorArea;
    }
}
