// ---------------------------------------------------------------------------
// 518. Coin Change II
// https://leetcode.com/problems/coin-change-ii/
//
// Versão em TypeScript de coin_change_ii.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: inteiros do Python não estouram; em JS,
// contagens acima de 2^53 perderiam precisão. O enunciado garante que a
// resposta cabe em 32 bits, então number basta aqui.
//
// Tempo: O(valorAlvo * m)   (valorAlvo = amount, m = quantidade de moedas)
// Espaço: O(valorAlvo)
// ---------------------------------------------------------------------------

export class Solucao {
    change(amount: number, coins: number[]): number {
        const formas: number[] = new Array<number>(amount + 1).fill(0);
        formas[0] = 1; // uma forma de formar 0: não usar moeda nenhuma

        for (const moeda of coins) {
            for (let valor = moeda; valor <= amount; valor++) {
                formas[valor] += formas[valor - moeda];
            }
        }

        return formas[amount];
    }
}
