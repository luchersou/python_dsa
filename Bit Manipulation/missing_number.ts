// ---------------------------------------------------------------------------
// 268. Missing Number
// https://leetcode.com/problems/missing-number/
//
// Versão em TypeScript de missing_number.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    missingNumber(nums: number[]): number {
        let resultado = nums.length; // o índice n não aparece no laço

        for (let indice = 0; indice < nums.length; indice++) {
            resultado ^= indice ^ nums[indice];
        }

        return resultado;
    }
}
