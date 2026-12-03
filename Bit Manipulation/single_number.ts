// ---------------------------------------------------------------------------
// 136. Single Number
// https://leetcode.com/problems/single-number/
//
// Versão em TypeScript de single_number.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    singleNumber(nums: number[]): number {
        let resultado = 0;

        for (const numero of nums) {
            resultado ^= numero;
        }

        return resultado;
    }
}
