// ---------------------------------------------------------------------------
// 309. Best Time to Buy and Sell Stock with Cooldown
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/
//
// Versão em TypeScript de best_time_to_buy_and_sell_stock_with_cooldown.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: float("-inf") vira -Infinity.
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    maxProfit(prices: number[]): number {
        let comAcao = -Infinity; // impossível ter ação antes do primeiro dia
        let vendiHoje = 0;
        let descansando = 0;

        for (const preco of prices) {
            const comAcaoAnterior = comAcao;

            // Continuo segurando, ou compro hoje (só se estava descansando)
            comAcao = Math.max(comAcao, descansando - preco);
            // Descanso vem de já estar descansando ou de sair do cooldown
            descansando = Math.max(descansando, vendiHoje);
            // Vendo a ação que eu tinha ontem
            vendiHoje = comAcaoAnterior + preco;
        }

        return Math.max(vendiHoje, descansando);
    }
}
