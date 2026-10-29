# ---------------------------------------------------------------------------
# 215. Kth Largest Element in an Array
# https://leetcode.com/problems/kth-largest-element-in-an-array/
#
# Problema: dado um array de inteiros e um inteiro k, retornar o k-ésimo maior
# elemento do array (na ordem ordenada, não o k-ésimo distinto).
#
# Exemplo:
#   Entrada: nums = [3,2,1,5,6,4], k = 2
#   Saída: 5
#
# Abordagem: min-heap com no máximo k elementos; quando passa de k, removemos
# o menor. No fim, o topo do heap é o k-ésimo maior.
#
# Tempo: O(n log k)
# Espaço: O(k)
# ---------------------------------------------------------------------------

import heapq


class Solucao:
    def encontrar_kth_maior(self, numeros: list[int], k: int) -> int:
        heap_minimo = []

        for numero in numeros:
            heapq.heappush(heap_minimo, numero)

            if len(heap_minimo) > k:
                heapq.heappop(heap_minimo)

        return heap_minimo[0]
