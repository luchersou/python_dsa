// ---------------------------------------------------------------------------
// 21. Merge Two Sorted Lists
// https://leetcode.com/problems/merge-two-sorted-lists/
//
// Versão em TypeScript de merge_two_sorted_lists.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o nó fictício usa o valor padrão 0 no
// lugar de None.
//
// Tempo: O(m + n)   (m, n = tamanhos das listas)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class No {
    valor: number;
    proximo: No | null;

    constructor(valor: number = 0, proximo: No | null = null) {
        this.valor = valor;
        this.proximo = proximo;
    }
}

export function mesclarListasOrdenadas(lista1: No | null, lista2: No | null): No | null {
    const noFicticio = new No(); // nó auxiliar, não faz parte do resultado
    let atual = noFicticio;

    while (lista1 !== null && lista2 !== null) {
        let escolhido: No;
        if (lista1.valor <= lista2.valor) {
            escolhido = lista1;
            lista1 = lista1.proximo;
        } else {
            escolhido = lista2;
            lista2 = lista2.proximo;
        }
        atual.proximo = escolhido;
        atual = escolhido;
    }

    // quando uma lista acaba, só "pendura" o resto da outra
    atual.proximo = lista1 !== null ? lista1 : lista2;

    return noFicticio.proximo; // pula o nó fictício
}
