// ---------------------------------------------------------------------------
// 62. Unique Paths
// https://leetcode.com/problems/unique-paths/
//
// Versão em TypeScript de unique_paths.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: caminhos_da_linha[-1] vira
// caminhosDaLinha[n - 1]; // vira Math.floor. O Python não tem overflow; em
// JS o produto intermediário caminhos * (...) precisa ficar abaixo de 2^53
// para a divisão ser exata. Nos limites do problema (resposta <= 2 * 10^9,
// fator <= ~200) isso vale com folga.
//
// Tempo: uniquePaths: O(m * n); uniquePathsOtimizado: O(min(m, n))
// Espaço: uniquePaths: O(n); uniquePathsOtimizado: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    uniquePaths(m: number, n: number): number {
        const caminhosDaLinha: number[] = new Array<number>(n).fill(1); // a primeira linha só tem um caminho por célula

        for (let linha = 1; linha < m; linha++) {
            for (let coluna = 1; coluna < n; coluna++) {
                caminhosDaLinha[coluna] += caminhosDaLinha[coluna - 1];
            }
        }

        return caminhosDaLinha[n - 1];
    }

    uniquePathsOtimizado(m: number, n: number): number {
        const totalPassos = m + n - 2;
        const passosEscolhidos = Math.min(m, n) - 1; // escolher o menor lado: menos iterações

        let caminhos = 1;
        for (let k = 1; k <= passosEscolhidos; k++) {
            // Após esta linha, caminhos = C(totalPassos - passosEscolhidos + k, k);
            // o produto é sempre divisível por k, então a divisão é exata
            caminhos = Math.floor(caminhos * (totalPassos - passosEscolhidos + k) / k);
        }

        return caminhos;
    }
}
