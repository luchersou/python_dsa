// ---------------------------------------------------------------------------
// 295. Find Median from Data Stream
// https://leetcode.com/problems/find-median-from-data-stream/
//
// Versão em TypeScript de find_median_from_data_stream.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: MinHeap de _shared no lugar de heapq; a
// metade menor é um max-heap de verdade (comparador (a, b) => b - a), então
// não precisa do truque de guardar valores negativos.
//
// Tempo: O(log n) por adicionarNumero, O(1) por encontrarMediana
// Espaço: O(n)
// ---------------------------------------------------------------------------
import { MinHeap } from "../_shared/min_heap.ts";

export class MedianFinder {
    private readonly metadeMenor: MinHeap<number>;
    private readonly metadeMaior: MinHeap<number>;

    constructor() {
        this.metadeMenor = new MinHeap<number>((a, b) => b - a); // max-heap
        this.metadeMaior = new MinHeap<number>((a, b) => a - b); // min-heap
    }

    adicionarNumero(numero: number): void {
        // Passa pela metade menor para garantir que o maior dela vá para a maior
        this.metadeMenor.inserir(numero);
        const maiorDaMetadeMenor = this.metadeMenor.remover()!;
        this.metadeMaior.inserir(maiorDaMetadeMenor);

        // Rebalanceia: a metade menor nunca pode ficar menor que a maior
        if (this.metadeMaior.tamanho() > this.metadeMenor.tamanho()) {
            const menorDaMetadeMaior = this.metadeMaior.remover()!;
            this.metadeMenor.inserir(menorDaMetadeMaior);
        }
    }

    encontrarMediana(): number {
        if (this.metadeMenor.tamanho() > this.metadeMaior.tamanho()) {
            return this.metadeMenor.topo()!;
        }

        return (this.metadeMenor.topo()! + this.metadeMaior.topo()!) / 2;
    }
}
