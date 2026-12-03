// ---------------------------------------------------------------------------
// 494. Target Sum
// https://leetcode.com/problems/target-sum/
//
// Versão em TypeScript de target_sum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: sum() vira reduce; // vira Math.floor. O %
// do JS difere do Python com negativos, mas aqui target + somaTotal nunca é
// negativo (o caso |target| > somaTotal já retornou antes).
//
// Tempo: O(n * P)   (P = (target + somaTotal) / 2)
// Espaço: O(P)
// ---------------------------------------------------------------------------

export class Solucao {
    findTargetSumWays(nums: number[], target: number): number {
        const somaTotal = nums.reduce((acumulado, numero) => acumulado + numero, 0);

        if (Math.abs(target) > somaTotal || (target + somaTotal) % 2 === 1) {
            return 0;
        }

        const somaPositivos = Math.floor((target + somaTotal) / 2);
        const formas: number[] = new Array<number>(somaPositivos + 1).fill(0);
        formas[0] = 1;

        for (const numero of nums) {
            for (let valor = somaPositivos; valor >= numero; valor--) {
                formas[valor] += formas[valor - numero];
            }
        }

        return formas[somaPositivos];
    }
}
