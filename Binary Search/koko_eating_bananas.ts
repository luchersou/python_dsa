// ---------------------------------------------------------------------------
// 875. Koko Eating Bananas
// https://leetcode.com/problems/koko-eating-bananas/
//
// Versão em TypeScript de koko_eating_bananas.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.ceil no lugar de math.ceil; Math.floor
// no lugar de // no cálculo do meio; Math.max(...piles) no lugar de max(piles)
// (para arrays muito grandes, o spread pode estourar o limite de argumentos;
// um laço resolveria).
//
// Tempo: O(n * log M)   (n = qtd. de pilhas, M = max(piles))
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function minEatingSpeed(piles: number[], h: number): number {
    function horasNecessarias(velocidade: number): number {
        // Quantas horas Koko leva pra comer todas as pilhas
        // nessa velocidade (arredondando pra cima em cada pilha)
        let horas = 0;
        for (const pilha of piles) {
            horas += Math.ceil(pilha / velocidade);
        }
        return horas;
    }

    let esquerda = 1;
    let direita = Math.max(...piles);

    while (esquerda < direita) {
        const meio = Math.floor((esquerda + direita) / 2);

        if (horasNecessarias(meio) <= h) {
            // Essa velocidade dá conta a tempo;
            // tenta achar uma velocidade menor ainda
            direita = meio;
        } else {
            // Muito lenta, precisa de mais velocidade
            esquerda = meio + 1;
        }
    }

    return esquerda;
}
