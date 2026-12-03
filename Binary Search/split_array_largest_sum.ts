// ---------------------------------------------------------------------------
// 410. Split Array Largest Sum
// https://leetcode.com/problems/split-array-largest-sum/
//
// Versão em TypeScript de split_array_largest_sum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.floor no lugar de //; max(nums) e
// sum(nums) viram Math.max(...nums) e reduce.
//
// Tempo: O(n * log(soma total))
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function splitArray(nums: number[], k: number): number {
    function partesNecessarias(somaMaxima: number): number {
        // Vai enchendo a parte atual até estourar o limite, aí abre outra
        let partes = 1;
        let somaParteAtual = 0;

        for (const numero of nums) {
            if (somaParteAtual + numero > somaMaxima) {
                partes += 1;
                somaParteAtual = 0;
            }
            somaParteAtual += numero;
        }

        return partes;
    }

    let esquerda = Math.max(...nums);
    let direita = nums.reduce((soma, numero) => soma + numero, 0);

    while (esquerda < direita) {
        const meio = Math.floor((esquerda + direita) / 2);

        if (partesNecessarias(meio) <= k) {
            // Esse limite funciona; tenta um limite menor
            direita = meio;
        } else {
            // Limite pequeno demais, precisaria de mais de k partes
            esquerda = meio + 1;
        }
    }

    return esquerda;
}
