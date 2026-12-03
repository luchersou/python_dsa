// ---------------------------------------------------------------------------
// 746. Min Cost Climbing Stairs
// https://leetcode.com/problems/min-cost-climbing-stairs/
//
// Versão em TypeScript de min_cost_climbing_stairs.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    minCostClimbingStairs(cost: number[]): number {
        let custoDoisAtras = 0;
        let custoUmAtras = 0;

        for (const custoDegrau of cost) {
            const custoAtual = custoDegrau + Math.min(custoUmAtras, custoDoisAtras);
            custoDoisAtras = custoUmAtras;
            custoUmAtras = custoAtual;
        }

        // Podemos pular para o topo a partir de qualquer um dos dois últimos degraus
        return Math.min(custoUmAtras, custoDoisAtras);
    }
}
