// ---------------------------------------------------------------------------
// 134. Gas Station
// https://leetcode.com/problems/gas-station/
//
// Versão em TypeScript de gas_station.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------
export class Solucao {
    canCompleteCircuit(gas: number[], cost: number[]): number {
        let tanqueTotal = 0;
        let tanqueAtual = 0;
        let posicaoDePartida = 0;

        for (let posicao = 0; posicao < gas.length; posicao++) {
            const saldoDoPosto = gas[posicao] - cost[posicao];
            tanqueTotal += saldoDoPosto;
            tanqueAtual += saldoDoPosto;

            if (tanqueAtual < 0) {
                // Não é possível chegar até aqui partindo do início atual,
                // então o próximo posto vira o novo candidato de partida
                posicaoDePartida = posicao + 1;
                tanqueAtual = 0;
            }
        }

        // Se a soma total é negativa, não existe solução possível
        return tanqueTotal >= 0 ? posicaoDePartida : -1;
    }
}
