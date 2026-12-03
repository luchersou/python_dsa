// ---------------------------------------------------------------------------
// 79. Word Search
// https://leetcode.com/problems/word-search/
//
// Versão em TypeScript de word_search.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(m * n * 4^L)   (m x n = grade, L = tamanho da palavra)
// Espaço: O(L) de recursão (marcação feita no próprio tabuleiro)
// ---------------------------------------------------------------------------
export function existePalavra(tabuleiro: string[][], palavra: string): boolean {
    const totalLinhas = tabuleiro.length;
    const totalColunas = tabuleiro[0].length;

    function backtrack(linha: number, coluna: number, indiceLetra: number): boolean {
        // Encontrou todas as letras da palavra
        if (indiceLetra === palavra.length) {
            return true;
        }

        // Fora do tabuleiro ou letra não bate
        const foraDoTabuleiro =
            linha < 0 || linha >= totalLinhas || coluna < 0 || coluna >= totalColunas;
        if (foraDoTabuleiro || tabuleiro[linha][coluna] !== palavra[indiceLetra]) {
            return false;
        }

        // Marca a célula como visitada temporariamente
        const letraOriginal = tabuleiro[linha][coluna];
        tabuleiro[linha][coluna] = "#";

        // Explora os 4 vizinhos
        const encontrou =
            backtrack(linha + 1, coluna, indiceLetra + 1) ||
            backtrack(linha - 1, coluna, indiceLetra + 1) ||
            backtrack(linha, coluna + 1, indiceLetra + 1) ||
            backtrack(linha, coluna - 1, indiceLetra + 1);

        // Desfaz a marcação (backtrack)
        tabuleiro[linha][coluna] = letraOriginal;

        return encontrou;
    }

    for (let linha = 0; linha < totalLinhas; linha++) {
        for (let coluna = 0; coluna < totalColunas; coluna++) {
            if (backtrack(linha, coluna, 0)) {
                return true;
            }
        }
    }

    return false;
}
