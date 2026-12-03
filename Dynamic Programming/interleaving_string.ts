// ---------------------------------------------------------------------------
// 97. Interleaving String
// https://leetcode.com/problems/interleaving-string/
//
// Versão em TypeScript de interleaving_string.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a tabela 2D é criada com Array.from (cada
// linha é um array novo).
//
// Tempo: O(m * n)   (m = s1.length, n = s2.length)
// Espaço: isInterleave: O(m * n); isInterleaveOtimizado: O(min(m, n))
// ---------------------------------------------------------------------------

export class Solucao {
    isInterleave(s1: string, s2: string, s3: string): boolean {
        const tamanho1 = s1.length;
        const tamanho2 = s2.length;

        if (tamanho1 + tamanho2 !== s3.length) {
            return false;
        }

        const tabela: boolean[][] = Array.from({ length: tamanho1 + 1 }, () => new Array<boolean>(tamanho2 + 1).fill(false));
        tabela[0][0] = true; // strings vazias formam string vazia

        for (let i = 0; i <= tamanho1; i++) {
            for (let j = 0; j <= tamanho2; j++) {
                const proximoDeS3 = i + j - 1;

                if (i > 0 && tabela[i - 1][j] && s1[i - 1] === s3[proximoDeS3]) {
                    tabela[i][j] = true;
                }
                if (j > 0 && tabela[i][j - 1] && s2[j - 1] === s3[proximoDeS3]) {
                    tabela[i][j] = true;
                }
            }
        }

        return tabela[tamanho1][tamanho2];
    }

    isInterleaveOtimizado(s1: string, s2: string, s3: string): boolean {
        if (s1.length + s2.length !== s3.length) {
            return false;
        }

        // Simétrico em s1 e s2: deixamos a string mais curta nas colunas
        if (s2.length > s1.length) {
            [s1, s2] = [s2, s1];
        }

        const tamanho1 = s1.length;
        const tamanho2 = s2.length;
        // linha[j] guarda tabela[i][j] da linha i atual (sobrescrita a cada i)
        const linha: boolean[] = new Array<boolean>(tamanho2 + 1).fill(false);

        for (let i = 0; i <= tamanho1; i++) {
            for (let j = 0; j <= tamanho2; j++) {
                const proximoDeS3 = i + j - 1;

                if (i === 0 && j === 0) {
                    linha[j] = true; // strings vazias formam string vazia
                    continue;
                }

                // Antes de sobrescrever, linha[j] ainda é o valor "de cima"
                const veioDeS1 = i > 0 && linha[j] && s1[i - 1] === s3[proximoDeS3];
                // linha[j-1] já foi atualizada: é o valor "da esquerda"
                const veioDeS2 = j > 0 && linha[j - 1] && s2[j - 1] === s3[proximoDeS3];
                linha[j] = veioDeS1 || veioDeS2;
            }
        }

        return linha[tamanho2];
    }
}
