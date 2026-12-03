// ---------------------------------------------------------------------------
// 57. Insert Interval
// https://leetcode.com/problems/insert-interval/
//
// Versão em TypeScript de insert_interval.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(n)   (para o resultado)
// ---------------------------------------------------------------------------
export class Solucao {
    insert(intervals: number[][], newInterval: number[]): number[][] {
        const resultado: number[][] = [];
        let [novoInicio, novoFim] = newInterval;
        let indice = 0;

        while (indice < intervals.length && intervals[indice][1] < novoInicio) {
            resultado.push(intervals[indice]);
            indice += 1;
        }

        while (indice < intervals.length && intervals[indice][0] <= novoFim) {
            novoInicio = Math.min(novoInicio, intervals[indice][0]);
            novoFim = Math.max(novoFim, intervals[indice][1]);
            indice += 1;
        }
        resultado.push([novoInicio, novoFim]);

        resultado.push(...intervals.slice(indice));

        return resultado;
    }
}
