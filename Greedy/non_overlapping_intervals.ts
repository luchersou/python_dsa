// ---------------------------------------------------------------------------
// 435. Non-overlapping Intervals
// https://leetcode.com/problems/non-overlapping-intervals/
//
// Versão em TypeScript de non_overlapping_intervals.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n log n)
// Espaço: O(n)   (cópia ordenada)
// ---------------------------------------------------------------------------
export class Solucao {
    eraseOverlapIntervals(intervals: number[][]): number {
        const intervalosOrdenados = [...intervals].sort((a, b) => a[1] - b[1]);
        let quantidadeRemovidos = 0;
        let fimDoUltimoMantido = intervalosOrdenados[0][1];

        for (const [inicio, fim] of intervalosOrdenados.slice(1)) {
            if (inicio < fimDoUltimoMantido) {
                // Sobrepõe o último intervalo mantido: remove o atual
                quantidadeRemovidos += 1;
            } else {
                // Não sobrepõe: mantém e atualiza a referência
                fimDoUltimoMantido = fim;
            }
        }

        return quantidadeRemovidos;
    }
}
