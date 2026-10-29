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
# Versão otimizada (k_pontos_mais_proximos_otimizado): quickselect pela
# distância (partição em 3 vias, pivô aleatório) até os k mais próximos
# ocuparem as k primeiras posições. Reordena a própria lista de entrada.
#
# Tempo: k_pontos_mais_proximos: O(n log k);
#        k_pontos_mais_proximos_otimizado: O(n) médio (O(n²) no pior caso)
#        (n = quantidade de pontos)
# Espaço: k_pontos_mais_proximos: O(k);
#         k_pontos_mais_proximos_otimizado: O(1) extra (além do resultado)
# ---------------------------------------------------------------------------

import heapq
import random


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

    def k_pontos_mais_proximos_otimizado(self, pontos: list[list[int]], k: int) -> list[list[int]]:
        # quickselect: queremos que a posição k - 1 fique com o ponto certo e
        # que todos à esquerda dela sejam mais próximos (ou empatados)
        alvo = k - 1
        esquerda, direita = 0, len(pontos) - 1

        while esquerda < direita:
            indice_pivo = random.randint(esquerda, direita)  # pivô aleatório evita o pior caso "fácil"
            distancia_pivo = self._distancia_ao_quadrado(pontos[indice_pivo])

            # partição em 3 vias:
            # [esquerda, menores) < pivô | [menores, i) == pivô | (maiores, direita] > pivô
            menores, i, maiores = esquerda, esquerda, direita
            while i <= maiores:
                distancia = self._distancia_ao_quadrado(pontos[i])
                if distancia < distancia_pivo:
                    pontos[menores], pontos[i] = pontos[i], pontos[menores]
                    menores += 1
                    i += 1
                elif distancia > distancia_pivo:
                    pontos[i], pontos[maiores] = pontos[maiores], pontos[i]
                    maiores -= 1
                else:
                    i += 1

            if alvo < menores:
                direita = menores - 1  # o alvo está entre os mais próximos que o pivô
            elif alvo > maiores:
                esquerda = maiores + 1  # o alvo está entre os mais distantes que o pivô
            else:
                break  # o alvo caiu no bloco igual ao pivô: já está no lugar

        return pontos[:k]
