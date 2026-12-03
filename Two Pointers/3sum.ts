// ---------------------------------------------------------------------------
// 15. 3Sum
// https://leetcode.com/problems/3sum/
//
// Versão em TypeScript de 3sum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: sort() precisa do comparador
// (a, b) => a - b, senão ordena como texto; assim como no Python, ordena o
// próprio array recebido.
//
// Tempo: O(n^2)
// Espaço: O(n) da ordenação (Timsort), sem contar a saída
// ---------------------------------------------------------------------------

export function threeSum(nums: number[]): number[][] {
    nums.sort((a, b) => a - b);
    const resultado: number[][] = [];

    for (let i = 0; i < nums.length; i++) {
        // Evita repetir o mesmo número como "âncora"
        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }

        let esquerda = i + 1;
        let direita = nums.length - 1;

        while (esquerda < direita) {
            const soma = nums[i] + nums[esquerda] + nums[direita];

            if (soma < 0) {
                esquerda++;
            } else if (soma > 0) {
                direita--;
            } else {
                resultado.push([nums[i], nums[esquerda], nums[direita]]);
                esquerda++;
                direita--;
                // Pula duplicatas depois de achar um trio válido
                while (esquerda < direita && nums[esquerda] === nums[esquerda - 1]) {
                    esquerda++;
                }
                while (esquerda < direita && nums[direita] === nums[direita + 1]) {
                    direita--;
                }
            }
        }
    }

    return resultado;
}
