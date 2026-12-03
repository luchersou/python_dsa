// ---------------------------------------------------------------------------
// 26. Remove Duplicates from Sorted Array
// https://leetcode.com/problems/remove-duplicates-from-sorted-array/
//
// Versão em TypeScript de remove_duplicates_from_sorted_array.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export function removeDuplicates(nums: number[]): number {
    if (nums.length === 0) {
        return 0;
    }

    // Ponteiro que marca a posição do último elemento único
    let posicaoUnica = 0;

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] !== nums[posicaoUnica]) {
            posicaoUnica++;
            nums[posicaoUnica] = nums[i];
        }
    }

    return posicaoUnica + 1;
}
