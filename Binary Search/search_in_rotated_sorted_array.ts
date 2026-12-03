// ---------------------------------------------------------------------------
// 33. Search in Rotated Sorted Array
// https://leetcode.com/problems/search-in-rotated-sorted-array/
//
// Versão em TypeScript de search_in_rotated_sorted_array.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.floor no lugar de //; as comparações
// encadeadas (a <= x < b) viram duas comparações unidas por &&.
//
// Tempo: O(log n)
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function search(nums: number[], target: number): number {
    let esquerda = 0;
    let direita = nums.length - 1;

    while (esquerda <= direita) {
        const meio = Math.floor((esquerda + direita) / 2);

        if (nums[meio] === target) {
            return meio;
        }

        // Descobre qual metade está ordenada
        if (nums[esquerda] <= nums[meio]) {
            // metade esquerda está ordenada
            if (nums[esquerda] <= target && target < nums[meio]) {
                direita = meio - 1;
            } else {
                esquerda = meio + 1;
            }
        } else {
            // metade direita está ordenada
            if (nums[meio] < target && target <= nums[direita]) {
                esquerda = meio + 1;
            } else {
                direita = meio - 1;
            }
        }
    }

    return -1;
}
