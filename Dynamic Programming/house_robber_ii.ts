// ---------------------------------------------------------------------------
// 213. House Robber II
// https://leetcode.com/problems/house-robber-ii/
//
// Versão em TypeScript de house_robber_ii.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: as fatias nums[:-1] e nums[1:] viram
// nums.slice(0, -1) e nums.slice(1) (também criam cópias).
//
// Tempo: O(n)
// Espaço: rob: O(n)   (as fatias nums.slice(0, -1) e nums.slice(1) criam cópias)
//         robOtimizado: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    rob(nums: number[]): number {
        if (nums.length === 1) {
            return nums[0];
        }

        const semAUltima = this.roubarEmLinha(nums.slice(0, -1));
        const semAPrimeira = this.roubarEmLinha(nums.slice(1));

        return Math.max(semAUltima, semAPrimeira);
    }

    private roubarEmLinha(casas: number[]): number {
        let melhorDoisAtras = 0;
        let melhorUmAtras = 0;

        for (const dinheiroDaCasa of casas) {
            const melhorAtual = Math.max(dinheiroDaCasa + melhorDoisAtras, melhorUmAtras);
            melhorDoisAtras = melhorUmAtras;
            melhorUmAtras = melhorAtual;
        }

        return melhorUmAtras;
    }

    robOtimizado(nums: number[]): number {
        if (nums.length === 1) {
            return nums[0];
        }

        // Intervalos de índices em vez de fatias: nenhuma cópia do array
        const semAUltima = this.roubarIntervalo(nums, 0, nums.length - 1);
        const semAPrimeira = this.roubarIntervalo(nums, 1, nums.length);

        return Math.max(semAUltima, semAPrimeira);
    }

    private roubarIntervalo(nums: number[], inicio: number, fim: number): number {
        let melhorDoisAtras = 0;
        let melhorUmAtras = 0;

        for (let i = inicio; i < fim; i++) {
            const melhorAtual = Math.max(nums[i] + melhorDoisAtras, melhorUmAtras);
            melhorDoisAtras = melhorUmAtras;
            melhorUmAtras = melhorAtual;
        }

        return melhorUmAtras;
    }
}
