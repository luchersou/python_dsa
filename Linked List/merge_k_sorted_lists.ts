// ---------------------------------------------------------------------------
// 23. Merge k Sorted Lists
// https://leetcode.com/problems/merge-k-sorted-lists/
//
// Versão em TypeScript de merge_k_sorted_lists.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: no lugar do heapq, usamos o MinHeap de
// _shared/min_heap.ts guardando os próprios nós. O índice da lista que o
// Python coloca na tupla como desempate não é necessário: o comparador só
// olha para o valor, então dois nós nunca precisam ser comparados entre si.
//
// Tempo: O(N log k)   (N = total de nós, k = quantidade de listas)
// Espaço: O(k)
// ---------------------------------------------------------------------------

import { MinHeap } from "../_shared/min_heap.ts";

export class No {
    valor: number;
    proximo: No | null;

    constructor(valor: number = 0, proximo: No | null = null) {
        this.valor = valor;
        this.proximo = proximo;
    }
}

export function mesclarKListas(listas: (No | null)[]): No | null {
    const heapMinimo = new MinHeap<No>((a, b) => a.valor - b.valor);

    // Cabeça de cada lista no heap
    for (const cabeca of listas) {
        if (cabeca !== null) {
            heapMinimo.inserir(cabeca);
        }
    }

    const noFicticio = new No();
    let atual = noFicticio;

    while (!heapMinimo.estaVazio()) {
        // Tira o menor, pendura no resultado...
        const menorNo = heapMinimo.remover()!;
        atual.proximo = menorNo;
        atual = menorNo;

        // ...e coloca no heap o próximo nó daquela lista
        if (menorNo.proximo !== null) {
            heapMinimo.inserir(menorNo.proximo);
        }
    }

    return noFicticio.proximo;
}
