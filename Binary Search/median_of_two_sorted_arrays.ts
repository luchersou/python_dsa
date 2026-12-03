// ---------------------------------------------------------------------------
// 4. Median of Two Sorted Arrays
// https://leetcode.com/problems/median-of-two-sorted-arrays/
//
// Versão em TypeScript de median_of_two_sorted_arrays.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.floor no lugar de //; -Infinity e
// Infinity no lugar de float("-inf") e float("inf"); lança Error no lugar de
// ValueError.
//
// Tempo: O(log(min(m, n)))
// Espaço: O(1)
// ---------------------------------------------------------------------------
export function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
    const [menor, maior] = nums1.length <= nums2.length ? [nums1, nums2] : [nums2, nums1];
    const total = menor.length + maior.length;
    const tamanhoMetadeEsquerda = Math.floor((total + 1) / 2);

    let esquerda = 0;
    let direita = menor.length;

    while (esquerda <= direita) {
        // Quantos elementos de cada array vão para a metade esquerda
        const corteMenor = Math.floor((esquerda + direita) / 2);
        const corteMaior = tamanhoMetadeEsquerda - corteMenor;

        // Infinito nas bordas para que a comparação sempre passe
        const maiorEsquerdaMenor = corteMenor > 0 ? menor[corteMenor - 1] : -Infinity;
        const menorDireitaMenor = corteMenor < menor.length ? menor[corteMenor] : Infinity;
        const maiorEsquerdaMaior = corteMaior > 0 ? maior[corteMaior - 1] : -Infinity;
        const menorDireitaMaior = corteMaior < maior.length ? maior[corteMaior] : Infinity;

        if (maiorEsquerdaMenor <= menorDireitaMaior && maiorEsquerdaMaior <= menorDireitaMenor) {
            // Partição correta
            const maiorDaEsquerda = Math.max(maiorEsquerdaMenor, maiorEsquerdaMaior);

            if (total % 2 === 1) {
                return maiorDaEsquerda;
            }

            const menorDaDireita = Math.min(menorDireitaMenor, menorDireitaMaior);
            return (maiorDaEsquerda + menorDaDireita) / 2;
        } else if (maiorEsquerdaMenor > menorDireitaMaior) {
            // Pegamos elementos demais do array menor
            direita = corteMenor - 1;
        } else {
            // Pegamos elementos de menos do array menor
            esquerda = corteMenor + 1;
        }
    }

    throw new Error("Os arrays de entrada precisam estar ordenados");
}
