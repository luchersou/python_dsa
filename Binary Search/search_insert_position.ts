// ---------------------------------------------------------------------------
// 35. Search Insert Position
// https://leetcode.com/problems/search-insert-position/
//
// Versão em TypeScript de search_insert_position.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.floor no lugar de // no cálculo do meio.
//
// Tempo: O(log n)
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function searchInsert(nums: number[], target: number): number {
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

    // Se não achou, 'esquerda' parou exatamente na posição
    // onde o elemento deveria ser inserido
    return esquerda;
}
