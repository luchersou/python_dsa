// ---------------------------------------------------------------------------
// 283. Move Zeroes
// https://leetcode.com/problems/move-zeroes/
//
// Versão em TypeScript de move_zeroes.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a troca a, b = b, a vira desestruturação
// [a, b] = [b, a].
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export function moveZeroes(nums: number[]): void {
    // Ponteiro que marca onde o próximo número não-zero deve ir
    let posicaoLivre = 0;

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            [nums[posicaoLivre], nums[i]] = [nums[i], nums[posicaoLivre]];
            posicaoLivre++;
        }
    }
}
