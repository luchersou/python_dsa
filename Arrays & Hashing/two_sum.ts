// ---------------------------------------------------------------------------
// 1. Two Sum
// https://leetcode.com/problems/two-sum/
//
// Versão em TypeScript de two_sum.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(n)
// ---------------------------------------------------------------------------

export function twoSum(nums: number[], target: number): number[] {
    // Guarda cada número já visto e seu índice
    const vistos = new Map<number, number>(); // valor -> índice

    for (let i = 0; i < nums.length; i++) {
        const num = nums[i];
        const complemento = target - num;
        const indiceComplemento = vistos.get(complemento);
        if (indiceComplemento !== undefined) {
            return [indiceComplemento, i];
        }
        vistos.set(num, i);
    }

    return []; // não encontrou par
}
