// ---------------------------------------------------------------------------
// 127. Word Ladder
// https://leetcode.com/problems/word-ladder/
//
// Versão em TypeScript de word_ladder.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a deque vira array com índice do início
// da fila (em vez de Array.shift()); o fatiamento de strings vira slice().
//
// Tempo: O(n * L² * 26)   (n = wordList.length, L = tamanho das palavras)
// Espaço: O(n * L)
// ---------------------------------------------------------------------------
export class Solucao {
    ladderLength(beginWord: string, endWord: string, wordList: string[]): number {
        const palavrasDisponiveis = new Set<string>(wordList);

        if (!palavrasDisponiveis.has(endWord)) {
            return 0;
        }

        const fila: [string, number][] = [[beginWord, 1]];
        let inicioDaFila = 0;
        const visitadas = new Set<string>([beginWord]);
        const letras = "abcdefghijklmnopqrstuvwxyz";

        while (inicioDaFila < fila.length) {
            const [palavraAtual, tamanhoDoCaminho] = fila[inicioDaFila];
            inicioDaFila += 1;

            if (palavraAtual === endWord) {
                return tamanhoDoCaminho;
            }

            for (let posicao = 0; posicao < palavraAtual.length; posicao++) {
                for (const letra of letras) {
                    // Troca uma letra por vez, formando uma palavra vizinha
                    const palavraVizinha =
                        palavraAtual.slice(0, posicao) + letra + palavraAtual.slice(posicao + 1);

                    if (palavrasDisponiveis.has(palavraVizinha) && !visitadas.has(palavraVizinha)) {
                        visitadas.add(palavraVizinha);
                        fila.push([palavraVizinha, tamanhoDoCaminho + 1]);
                    }
                }
            }
        }

        return 0;
    }
}
