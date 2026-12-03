// ---------------------------------------------------------------------------
// 72. Edit Distance
// https://leetcode.com/problems/edit-distance/
//
// Versão em TypeScript de edit_distance.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a tabela 2D é criada com Array.from (cada
// linha é um array novo; Array(n).fill([]) compartilharia a mesma linha).
//
// Tempo: O(m * n)   (m = word1.length, n = word2.length)
// Espaço: minDistance: O(m * n); minDistanceOtimizado: O(min(m, n))
// ---------------------------------------------------------------------------

export class Solucao {
    minDistance(word1: string, word2: string): number {
        const linhas = word1.length;
        const colunas = word2.length;
        const tabela: number[][] = Array.from({ length: linhas + 1 }, () => new Array<number>(colunas + 1).fill(0));

        for (let i = 0; i <= linhas; i++) {
            tabela[i][0] = i; // remover todos os i caracteres
        }
        for (let j = 0; j <= colunas; j++) {
            tabela[0][j] = j; // inserir todos os j caracteres
        }

        for (let i = 1; i <= linhas; i++) {
            for (let j = 1; j <= colunas; j++) {
                if (word1[i - 1] === word2[j - 1]) {
                    tabela[i][j] = tabela[i - 1][j - 1];
                } else {
                    tabela[i][j] = 1 + Math.min(
                        tabela[i][j - 1],      // inserir
                        tabela[i - 1][j],      // remover
                        tabela[i - 1][j - 1],  // substituir
                    );
                }
            }
        }

        return tabela[linhas][colunas];
    }

    minDistanceOtimizado(word1: string, word2: string): number {
        // A distância é simétrica: deixamos a palavra mais curta nas colunas
        if (word2.length > word1.length) {
            [word1, word2] = [word2, word1];
        }

        const colunas = word2.length;
        let linhaAnterior: number[] = Array.from({ length: colunas + 1 }, (_, j) => j); // inserir todos os j caracteres

        for (let i = 1; i <= word1.length; i++) {
            const linhaAtual: number[] = new Array<number>(colunas + 1).fill(0);
            linhaAtual[0] = i; // remover todos os i caracteres

            for (let j = 1; j <= colunas; j++) {
                if (word1[i - 1] === word2[j - 1]) {
                    linhaAtual[j] = linhaAnterior[j - 1];
                } else {
                    linhaAtual[j] = 1 + Math.min(
                        linhaAtual[j - 1],        // inserir
                        linhaAnterior[j],         // remover
                        linhaAnterior[j - 1],     // substituir
                    );
                }
            }

            linhaAnterior = linhaAtual;
        }

        return linhaAnterior[colunas];
    }
}
