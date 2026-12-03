// ---------------------------------------------------------------------------
// 416. Partition Equal Subset Sum
// https://leetcode.com/problems/partition-equal-subset-sum/
//
// Versão em TypeScript de partition_equal_subset_sum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: sum() vira reduce; soma_total // 2 vira
// Math.floor(somaTotal / 2); a união somas |= novas vira um laço de add.
//
// Tempo: O(n * alvo)   (alvo = soma total / 2)
// Espaço: O(alvo)
// ---------------------------------------------------------------------------

export class Solucao {
    canPartition(nums: number[]): boolean {
        const somaTotal = nums.reduce((acumulado, numero) => acumulado + numero, 0);
        if (somaTotal % 2 === 1) {
            return false;
        }

        const alvo = Math.floor(somaTotal / 2);
        const somasAlcancaveis = new Set<number>([0]);

        for (const numero of nums) {
            const novasSomas = new Set<number>();
            for (const soma of somasAlcancaveis) {
                const novaSoma = soma + numero;
                if (novaSoma === alvo) {
                    return true;
                }
                if (novaSoma < alvo) {
                    novasSomas.add(novaSoma);
                }
            }

            for (const soma of novasSomas) {
                somasAlcancaveis.add(soma);
            }
        }

        return somasAlcancaveis.has(alvo);
    }
}
