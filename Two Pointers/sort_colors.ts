// ---------------------------------------------------------------------------
// 75. Sort Colors
// https://leetcode.com/problems/sort-colors/
//
// Versão em TypeScript de sort_colors.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a troca a, b = b, a vira desestruturação
// [a, b] = [b, a].
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export function sortColors(nums: number[]): void {
    // Três ponteiros: baixo (zeros), meio (percorre), alto (dois)
    let baixo = 0;
    let meio = 0;
    let alto = nums.length - 1;

    while (meio <= alto) {
        if (nums[meio] === 0) {
            [nums[baixo], nums[meio]] = [nums[meio], nums[baixo]];
            baixo++;
            meio++;
        } else if (nums[meio] === 1) {
            meio++;
        } else { // nums[meio] === 2
            [nums[meio], nums[alto]] = [nums[alto], nums[meio]];
            alto--;
            // Não avança 'meio' aqui — o valor trocado pra cá ainda não foi checado
        }
    }
}
