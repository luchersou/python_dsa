// ---------------------------------------------------------------------------
// 1143. Longest Common Subsequence
// https://leetcode.com/problems/longest-common-subsequence/
//
// Versão em TypeScript de longest_common_subsequence.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a tabela 2D é criada com Array.from (cada
// linha é um array novo).
//
// Tempo: O(m * n)   (m = text1.length, n = text2.length)
// Espaço: longestCommonSubsequence: O(m * n)
//         longestCommonSubsequenceOtimizado: O(min(m, n))
// ---------------------------------------------------------------------------

export class Solucao {
    longestCommonSubsequence(text1: string, text2: string): number {
        const linhas = text1.length;
        const colunas = text2.length;
        const tabela: number[][] = Array.from({ length: linhas + 1 }, () => new Array<number>(colunas + 1).fill(0));

        for (let i = 1; i <= linhas; i++) {
            for (let j = 1; j <= colunas; j++) {
                if (text1[i - 1] === text2[j - 1]) {
                    tabela[i][j] = tabela[i - 1][j - 1] + 1;
                } else {
                    tabela[i][j] = Math.max(tabela[i - 1][j], tabela[i][j - 1]);
                }
            }
        }

        return tabela[linhas][colunas];
    }

    longestCommonSubsequenceOtimizado(text1: string, text2: string): number {
        // A LCS é simétrica: deixamos o texto mais curto nas colunas
        if (text2.length > text1.length) {
            [text1, text2] = [text2, text1];
        }

        const colunas = text2.length;
        let linhaAnterior: number[] = new Array<number>(colunas + 1).fill(0);

        for (let i = 1; i <= text1.length; i++) {
            const linhaAtual: number[] = new Array<number>(colunas + 1).fill(0);

            for (let j = 1; j <= colunas; j++) {
                if (text1[i - 1] === text2[j - 1]) {
                    linhaAtual[j] = linhaAnterior[j - 1] + 1;
                } else {
                    linhaAtual[j] = Math.max(linhaAnterior[j], linhaAtual[j - 1]);
                }
            }

            linhaAnterior = linhaAtual;
        }

        return linhaAnterior[colunas];
    }
}
