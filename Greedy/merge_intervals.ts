// ---------------------------------------------------------------------------
// 56. Merge Intervals
// https://leetcode.com/problems/merge-intervals/
//
// Versão em TypeScript de merge_intervals.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n log n)
// Espaço: O(n)
// ---------------------------------------------------------------------------
export class Solucao {
    merge(intervals: number[][]): number[][] {
        const intervalosOrdenados = [...intervals].sort((a, b) => a[0] - b[0]);
        const intervalosMesclados: number[][] = [intervalosOrdenados[0]];

        for (const [inicio, fim] of intervalosOrdenados.slice(1)) {
            const ultimoFim = intervalosMesclados[intervalosMesclados.length - 1][1];

            if (inicio <= ultimoFim) {
                // Há sobreposição: estende o fim do último intervalo se necessário
                intervalosMesclados[intervalosMesclados.length - 1][1] = Math.max(ultimoFim, fim);
            } else {
                // Não há sobreposição: adiciona como um novo intervalo
                intervalosMesclados.push([inicio, fim]);
            }
        }

        return intervalosMesclados;
    }
}
