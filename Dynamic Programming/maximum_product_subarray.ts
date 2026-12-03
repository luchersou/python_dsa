// ---------------------------------------------------------------------------
// 152. Maximum Product Subarray
// https://leetcode.com/problems/maximum-product-subarray/
//
// Versão em TypeScript de maximum_product_subarray.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a fatia nums[1:] vira nums.slice(1)
// (também cria cópia); max/min da tupla viram Math.max/Math.min com spread.
//
// Tempo: O(n)
// Espaço: maxProduct: O(n)   (a fatia nums.slice(1) cria uma cópia)
//         maxProductOtimizado: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    maxProduct(nums: number[]): number {
        let maiorProdutoGeral = nums[0];
        let maiorAteAqui = nums[0];
        let menorAteAqui = nums[0];

        for (const numero of nums.slice(1)) {
            const candidatos: number[] = [numero, numero * maiorAteAqui, numero * menorAteAqui];
            maiorAteAqui = Math.max(...candidatos);
            menorAteAqui = Math.min(...candidatos);

            maiorProdutoGeral = Math.max(maiorProdutoGeral, maiorAteAqui);
        }

        return maiorProdutoGeral;
    }

    maxProductOtimizado(nums: number[]): number {
        let maiorProdutoGeral = nums[0];
        let maiorAteAqui = nums[0];
        let menorAteAqui = nums[0];

        // Índices em vez de nums.slice(1): nenhuma cópia do array
        for (let i = 1; i < nums.length; i++) {
            const numero = nums[i];
            const candidatos: number[] = [numero, numero * maiorAteAqui, numero * menorAteAqui];
            maiorAteAqui = Math.max(...candidatos);
            menorAteAqui = Math.min(...candidatos);

            maiorProdutoGeral = Math.max(maiorProdutoGeral, maiorAteAqui);
        }

        return maiorProdutoGeral;
    }
}
