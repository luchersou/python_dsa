// ---------------------------------------------------------------------------
// 322. Coin Change
// https://leetcode.com/problems/coin-change/
//
// Versão em TypeScript de coin_change.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(valorAlvo * m)   (valorAlvo = amount, m = quantidade de moedas)
// Espaço: O(valorAlvo)
// ---------------------------------------------------------------------------

export class Solucao {
    coinChange(coins: number[], amount: number): number {
        const impossivel = amount + 1; // mais moedas do que qualquer resposta real
        const menorQuantidade: number[] = new Array<number>(amount + 1).fill(impossivel);
        menorQuantidade[0] = 0;

        for (let valor = 1; valor <= amount; valor++) {
            for (const moeda of coins) {
                if (moeda <= valor) {
                    menorQuantidade[valor] = Math.min(
                        menorQuantidade[valor],
                        1 + menorQuantidade[valor - moeda],
                    );
                }
            }
        }

        return menorQuantidade[amount] !== impossivel ? menorQuantidade[amount] : -1;
    }
}
