// ---------------------------------------------------------------------------
// 209. Minimum Size Subarray Sum
// https://leetcode.com/problems/minimum-size-subarray-sum/
//
// Versão em TypeScript de minimum_size_subarray_sum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Infinity no lugar de float('inf').
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function minSubArrayLen(target: number, nums: number[]): number {
    let esquerda = 0;
    let somaAtual = 0;
    let menorTamanho = Infinity;

    for (let direita = 0; direita < nums.length; direita++) {
        somaAtual += nums[direita];

        // Enquanto a soma for suficiente, tenta encolher a janela pela esquerda
        while (somaAtual >= target) {
            const tamanhoAtual = direita - esquerda + 1;
            menorTamanho = Math.min(menorTamanho, tamanhoAtual);

            somaAtual -= nums[esquerda];
            esquerda += 1;
        }
    }

    return menorTamanho !== Infinity ? menorTamanho : 0;
}
