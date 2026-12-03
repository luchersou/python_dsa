// ---------------------------------------------------------------------------
// 198. House Robber
// https://leetcode.com/problems/house-robber/
//
// Versão em TypeScript de house_robber.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    rob(nums: number[]): number {
        let melhorDoisAtras = 0;
        let melhorUmAtras = 0;

        for (const dinheiroDaCasa of nums) {
            const melhorAtual = Math.max(dinheiroDaCasa + melhorDoisAtras, melhorUmAtras);
            melhorDoisAtras = melhorUmAtras;
            melhorUmAtras = melhorAtual;
        }

        return melhorUmAtras;
    }
}
