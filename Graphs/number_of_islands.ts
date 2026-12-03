// ---------------------------------------------------------------------------
// 200. Number of Islands
// https://leetcode.com/problems/number-of-islands/
//
// Versão em TypeScript de number_of_islands.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: tuplas não servem de chave em Set, então
// os visitados usam a chave string "linha,coluna" (a pilha guarda pares
// [linha, coluna]).
//
// Tempo: O(m * n)
// Espaço: O(m * n)   (set de visitados + pilha)
// ---------------------------------------------------------------------------
export class Solucao {
    numIslands(grid: string[][]): number {
        const linhas = grid.length;
        const colunas = grid[0].length;
        const visitados = new Set<string>();
        let quantidadeIlhas = 0;

        const explorarIlha = (linha: number, coluna: number): void => {
            const posicoesAVisitar: [number, number][] = [[linha, coluna]];

            while (posicoesAVisitar.length > 0) {
                const [linhaAtual, colunaAtual] = posicoesAVisitar.pop()!;

                const foraDoGrid =
                    linhaAtual < 0 || linhaAtual >= linhas ||
                    colunaAtual < 0 || colunaAtual >= colunas;
                if (foraDoGrid) {
                    continue;
                }

                const posicao = `${linhaAtual},${colunaAtual}`;
                const ehAgua = grid[linhaAtual][colunaAtual] === "0";

                if (visitados.has(posicao) || ehAgua) {
                    continue;
                }

                visitados.add(posicao);

                // Adiciona os quatro vizinhos (cima, baixo, esquerda, direita)
                posicoesAVisitar.push([linhaAtual + 1, colunaAtual]);
                posicoesAVisitar.push([linhaAtual - 1, colunaAtual]);
                posicoesAVisitar.push([linhaAtual, colunaAtual + 1]);
                posicoesAVisitar.push([linhaAtual, colunaAtual - 1]);
            }
        };

        for (let linha = 0; linha < linhas; linha++) {
            for (let coluna = 0; coluna < colunas; coluna++) {
                const ehTerraNaoVisitada = grid[linha][coluna] === "1" && !visitados.has(`${linha},${coluna}`);

                if (ehTerraNaoVisitada) {
                    quantidadeIlhas += 1;
                    explorarIlha(linha, coluna);
                }
            }
        }

        return quantidadeIlhas;
    }
}
