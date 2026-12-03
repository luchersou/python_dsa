// ---------------------------------------------------------------------------
// 153. Find Minimum in Rotated Sorted Array
// https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
//
// Versão em TypeScript de find_minimum_in_rotated_sorted_array.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.floor no lugar de // no cálculo do meio.
//
// Tempo: O(log n)
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function findMin(nums: number[]): number {
    let esquerda = 0;
    let direita = nums.length - 1;

    while (esquerda < direita) {
        const meio = Math.floor((esquerda + direita) / 2);

        if (nums[meio] > nums[direita]) {
            // o mínimo está na metade direita
            esquerda = meio + 1;
        } else {
            // o mínimo está na metade esquerda (ou é o próprio meio)
            direita = meio;
        }
    }

    return nums[esquerda];
}
