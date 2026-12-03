// ---------------------------------------------------------------------------
// 703. Kth Largest Element in a Stream
// https://leetcode.com/problems/kth-largest-element-in-a-stream/
//
// Versão em TypeScript de kth_largest_element_in_a_stream.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: MinHeap de _shared no lugar de heapq.
//
// Tempo: O(log k) por adicionar; O(n log k) no construtor
//        (n = tamanho de numerosIniciais)
// Espaço: O(k)
// ---------------------------------------------------------------------------
import { MinHeap } from "../_shared/min_heap.ts";

export class KthLargest {
    private readonly k: number;
    private readonly heapMinimo: MinHeap<number>;

    constructor(k: number, numerosIniciais: number[]) {
        this.k = k;
        // mantemos um min-heap com no máximo k elementos:
        // o menor elemento desse heap é sempre o k-ésimo maior visto até agora
        this.heapMinimo = new MinHeap<number>((a, b) => a - b);

        for (const numero of numerosIniciais) {
            this.adicionar(numero);
        }
    }

    adicionar(numero: number): number {
        this.heapMinimo.inserir(numero);

        if (this.heapMinimo.tamanho() > this.k) {
            this.heapMinimo.remover();
        }

        return this.heapMinimo.topo()!;
    }
}
