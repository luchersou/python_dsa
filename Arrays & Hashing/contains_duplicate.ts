// ---------------------------------------------------------------------------
// 217. Contains Duplicate
// https://leetcode.com/problems/contains-duplicate/
//
// Versão em TypeScript de contains_duplicate.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(n)
// ---------------------------------------------------------------------------

export function containsDuplicate(nums: number[]): boolean {
    return nums.length !== new Set(nums).size;
}
