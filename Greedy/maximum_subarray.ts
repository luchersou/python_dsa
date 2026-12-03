// ---------------------------------------------------------------------------
// 53. Maximum Subarray
// https://leetcode.com/problems/maximum-subarray/
//
// Versão em TypeScript de maximum_subarray.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a fatia nums[1:] vira nums.slice(1), que
// também cria uma cópia.
//
// Tempo: O(n)
// Espaço: maxSubArray: O(n)   (a fatia nums.slice(1) cria uma cópia)
//         maxSubArrayOtimizado: O(1)
// ---------------------------------------------------------------------------
export class Solucao {
    maxSubArray(nums: number[]): number {
        let somaAtual = nums[0];
        let maiorSoma = nums[0];

        for (const numero of nums.slice(1)) {
            // Decide: vale mais continuar a subsequência anterior
            // ou começar uma nova a partir do número atual?
            somaAtual = Math.max(numero, somaAtual + numero);
            maiorSoma = Math.max(maiorSoma, somaAtual);
        }

        return maiorSoma;
    }

    maxSubArrayOtimizado(nums: number[]): number {
        let somaAtual = nums[0];
        let maiorSoma = nums[0];

        // Índices em vez de nums.slice(1): nenhuma cópia do array
        for (let i = 1; i < nums.length; i++) {
            const numero = nums[i];
            somaAtual = Math.max(numero, somaAtual + numero);
            maiorSoma = Math.max(maiorSoma, somaAtual);
        }

        return maiorSoma;
    }
}
