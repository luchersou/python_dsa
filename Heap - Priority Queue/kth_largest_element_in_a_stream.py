# ---------------------------------------------------------------------------
# 703. Kth Largest Element in a Stream
# https://leetcode.com/problems/kth-largest-element-in-a-stream/
#
# Problema: projetar uma classe que recebe k e uma lista inicial de números e,
# a cada novo número adicionado, retorna o k-ésimo maior elemento visto.
#
# Exemplo:
#   Entrada: ["KthLargest", "add", "add", "add", "add", "add"]
#            [[3, [4, 5, 8, 2]], [3], [5], [10], [9], [4]]
#   Saída: [null, 4, 5, 5, 8, 8]
#
# Abordagem: min-heap com no máximo k elementos; quando passa de k, removemos
# o menor. O topo do heap é sempre o k-ésimo maior.
#
# Tempo: O(log k) por adicionar; O(n log k) no construtor
#        (n = tamanho de numeros_iniciais)
# Espaço: O(k)
# ---------------------------------------------------------------------------

import heapq


class KthLargest:
    def __init__(self, k: int, numeros_iniciais: list[int]):
        self.k = k
        # mantemos um min-heap com no máximo k elementos:
        # o menor elemento desse heap é sempre o k-ésimo maior visto até agora
        self.heap_minimo = []

        for numero in numeros_iniciais:
            self.adicionar(numero)

    def adicionar(self, numero: int) -> int:
        heapq.heappush(self.heap_minimo, numero)

        if len(self.heap_minimo) > self.k:
            heapq.heappop(self.heap_minimo)

        return self.heap_minimo[0]
