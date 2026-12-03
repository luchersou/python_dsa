// ---------------------------------------------------------------------------
// 34. Find First and Last Position of Element in Sorted Array
// https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
//
// Versão em TypeScript de find_first_and_last_position_of_element_in_sorted_array.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.floor no lugar de //; o argumento
// nomeado buscar_primeira=True vira um parâmetro booleano posicional.
//
// Tempo: O(log n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export function searchRange(nums: number[], target: number): number[] {
    const primeira = encontrarBorda(nums, target, true);

    if (primeira === -1) {
        return [-1, -1];
    }

    const ultima = encontrarBorda(nums, target, false);
    return [primeira, ultima];
}

export function encontrarBorda(nums: number[], target: number, buscarPrimeira: boolean): number {
    let esquerda = 0;
    let direita = nums.length - 1;
    let resultado = -1;

    while (esquerda <= direita) {
        const meio = Math.floor((esquerda + direita) / 2);

        if (nums[meio] < target) {
            esquerda = meio + 1;
        } else if (nums[meio] > target) {
            direita = meio - 1;
        } else {
            resultado = meio; // achou o target, mas continua procurando a borda
            if (buscarPrimeira) {
                direita = meio - 1; // tenta achar uma ocorrência mais à esquerda
            } else {
                esquerda = meio + 1; // tenta achar uma ocorrência mais à direita
            }
        }
    }

    return resultado;
}
