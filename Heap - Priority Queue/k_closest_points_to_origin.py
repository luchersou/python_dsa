# ---------------------------------------------------------------------------
# 973. K Closest Points to Origin
# https://leetcode.com/problems/k-closest-points-to-origin/
#
# Problema: dado um array de pontos [x, y] e um inteiro k, retornar os k
# pontos mais próximos da origem (0, 0), em qualquer ordem.
#
# Exemplo:
#   Entrada: points = [[1,3],[-2,2]], k = 1
#   Saída: [[-2,2]]
#   Explicação: a distância de (1, 3) à origem é sqrt(10) e a de (-2, 2) é
#   sqrt(8). Como sqrt(8) < sqrt(10), (-2, 2) está mais perto.
#
# Abordagem: max-heap de tamanho k (distâncias negativas). Ao passar de k
# elementos, removemos o mais distante; no fim sobram os k mais próximos.
# Usamos a distância ao quadrado (evita a raiz).
#
# Tempo: O(n log k)   (n = quantidade de pontos)
# Espaço: O(k)
# ---------------------------------------------------------------------------

import heapq


class Solucao:
    def k_pontos_mais_proximos(self, pontos: list[list[int]], k: int) -> list[list[int]]:
        heap_maximo = []  # guarda tuplas (-distancia, ponto)

        for ponto in pontos:
            distancia = self._distancia_ao_quadrado(ponto)
            heapq.heappush(heap_maximo, (-distancia, ponto))

            if len(heap_maximo) > k:
                heapq.heappop(heap_maximo)

        return [ponto for _, ponto in heap_maximo]

    def _distancia_ao_quadrado(self, ponto: list[int]) -> int:
        x, y = ponto
        return x ** 2 + y ** 2
