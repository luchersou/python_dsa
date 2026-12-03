// ---------------------------------------------------------------------------
// 18. 4Sum
// https://leetcode.com/problems/4sum/
//
// Versão em TypeScript de 4sum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: sort() precisa do comparador
// (a, b) => a - b. A soma de quatro valores até 10^9 cabe com folga no
// Number (bem abaixo de 2^53), então não há perda de precisão.
//
// Tempo: O(n^3)
// Espaço: O(n) da ordenação (Timsort), sem contar a saída
// ---------------------------------------------------------------------------

export function fourSum(nums: number[], target: number): number[][] {
    nums.sort((a, b) => a - b);
    const resultado: number[][] = [];
    const n = nums.length;

    for (let i = 0; i < n; i++) {
        // Evita repetir a primeira âncora
        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }

        for (let j = i + 1; j < n; j++) {
            // Evita repetir a segunda âncora
            if (j > i + 1 && nums[j] === nums[j - 1]) {
                continue;
            }

            let esquerda = j + 1;
            let direita = n - 1;

            while (esquerda < direita) {
                const soma = nums[i] + nums[j] + nums[esquerda] + nums[direita];

                if (soma < target) {
                    esquerda++;
                } else if (soma > target) {
                    direita--;
                } else {
                    resultado.push([nums[i], nums[j], nums[esquerda], nums[direita]]);
                    esquerda++;
                    direita--;
                    while (esquerda < direita && nums[esquerda] === nums[esquerda - 1]) {
                        esquerda++;
                    }
                    while (esquerda < direita && nums[direita] === nums[direita + 1]) {
                        direita--;
                    }
                }
            }
        }
    }

    return resultado;
}
