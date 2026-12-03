// ---------------------------------------------------------------------------
// 1046. Last Stone Weight
// https://leetcode.com/problems/last-stone-weight/
//
// Versão em TypeScript de last_stone_weight.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: MinHeap de _shared no lugar de heapq, com
// comparador de max-heap ((a, b) => b - a), então não precisa guardar os
// pesos negativos. O heapify O(n) vem da lista inicial passada ao construtor.
//
// Tempo: O(n log n)
// Espaço: O(n)
// ---------------------------------------------------------------------------
import { MinHeap } from "../_shared/min_heap.ts";

export class Solucao {
    pesoDaUltimaPedra(pesos: number[]): number {
        // max-heap direto pelo comparador (heapify a partir de pesos)
        const heapMaximo = new MinHeap<number>((a, b) => b - a, pesos);

        while (heapMaximo.tamanho() > 1) {
            const maiorPeso = heapMaximo.remover()!;
            const segundoMaiorPeso = heapMaximo.remover()!;

            if (maiorPeso !== segundoMaiorPeso) {
                const pesoRestante = maiorPeso - segundoMaiorPeso;
                heapMaximo.inserir(pesoRestante);
            }
        }

        return heapMaximo.estaVazio() ? 0 : heapMaximo.topo()!;
    }
}
