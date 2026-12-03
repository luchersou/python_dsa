// ---------------------------------------------------------------------------
// 162. Find Peak Element
// https://leetcode.com/problems/find-peak-element/
//
// Versão em TypeScript de find_peak_element.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.floor no lugar de // no cálculo do meio.
//
// Tempo: O(log n)
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function findPeakElement(nums: number[]): number {
    let esquerda = 0;
    let direita = nums.length - 1;

    while (esquerda < direita) {
        const meio = Math.floor((esquerda + direita) / 2);

        if (nums[meio] > nums[meio + 1]) {
            // A descida está à direita do meio, então existe
            // um pico em meio ou à esquerda dele
            direita = meio;
        } else {
            // nums[meio] < nums[meio + 1]: está subindo,
            // então o pico está à direita
            esquerda = meio + 1;
        }
    }

    return esquerda;
}
