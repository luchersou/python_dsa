// ---------------------------------------------------------------------------
// 704. Binary Search
// https://leetcode.com/problems/binary-search/
//
// Versão em TypeScript de binary_search.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.floor no lugar de // no cálculo do meio.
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
        } else if (nums[meio] < target) {
            esquerda = meio + 1;
        } else {
            direita = meio - 1;
        }
    }

    return -1;
}
