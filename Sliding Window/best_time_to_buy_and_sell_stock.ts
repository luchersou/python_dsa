// ---------------------------------------------------------------------------
// 121. Best Time to Buy and Sell Stock
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
//
// Versão em TypeScript de best_time_to_buy_and_sell_stock.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function maxProfit(prices: number[]): number {
    let menorPreco = prices[0];
    let maiorLucro = 0;

    for (const precoAtual of prices) {
        if (precoAtual < menorPreco) {
            menorPreco = precoAtual;
        } else {
            const lucro = precoAtual - menorPreco;
            maiorLucro = Math.max(maiorLucro, lucro);
        }
    }

    return maiorLucro;
}
