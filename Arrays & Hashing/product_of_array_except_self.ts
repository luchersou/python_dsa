// ---------------------------------------------------------------------------
// 238. Product of Array Except Self
// https://leetcode.com/problems/product-of-array-except-self/
//
// Versão em TypeScript de product_of_array_except_self.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1) extra (além do array de resposta)
// ---------------------------------------------------------------------------

export function productExceptSelf(nums: number[]): number[] {
    const n = nums.length;
    const resultado: number[] = new Array<number>(n).fill(1);

    // Passo 1: produto de tudo que vem ANTES do índice i
    let produtoEsquerda = 1;
    for (let i = 0; i < n; i++) {
        resultado[i] = produtoEsquerda;
        produtoEsquerda *= nums[i];
    }

    // Passo 2: multiplica pelo produto de tudo que vem DEPOIS do índice i
    let produtoDireita = 1;
    for (let i = n - 1; i >= 0; i--) {
        resultado[i] *= produtoDireita;
        produtoDireita *= nums[i];
    }

    return resultado;
}
