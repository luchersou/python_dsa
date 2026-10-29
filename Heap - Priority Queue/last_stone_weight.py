# ---------------------------------------------------------------------------
# 1046. Last Stone Weight
# https://leetcode.com/problems/last-stone-weight/
#
# Problema: a cada rodada, pegamos as duas pedras mais pesadas e as chocamos:
# se têm o mesmo peso, ambas somem; senão, sobra uma com a diferença.
# Retornar o peso da pedra restante (ou 0 se não sobrar nenhuma).
#
# Exemplo:
#   Entrada: stones = [2,7,4,1,8,1]
#   Saída: 1
#   Explicação: 7 e 8 viram 1 -> [2,4,1,1,1]; 2 e 4 viram 2 -> [2,1,1,1];
#   2 e 1 viram 1 -> [1,1,1]; 1 e 1 somem -> [1]. Sobra a pedra de peso 1.
#
# Abordagem: max-heap (pesos negativos no heapq). Tiramos as duas maiores e,
# se forem diferentes, devolvemos a diferença ao heap.
#
# Tempo: O(n log n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

import heapq


class Solucao:
    def peso_da_ultima_pedra(self, pesos: list[int]) -> int:
        # heapq é min-heap; para simular max-heap, guardamos os pesos negativos
        heap_maximo = [-peso for peso in pesos]
        heapq.heapify(heap_maximo)

        while len(heap_maximo) > 1:
            maior_peso = -heapq.heappop(heap_maximo)
            segundo_maior_peso = -heapq.heappop(heap_maximo)

            if maior_peso != segundo_maior_peso:
                peso_restante = maior_peso - segundo_maior_peso
                heapq.heappush(heap_maximo, -peso_restante)

        return -heap_maximo[0] if heap_maximo else 0
