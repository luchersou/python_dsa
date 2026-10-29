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
# Versão otimizada (encontrar_kth_maior_otimizado): quickselect com pivô
# aleatório e partição em 3 vias (lida bem com muitos repetidos), buscando a
# posição n - k da ordem crescente. Reordena a própria lista de entrada.
#
# Tempo: encontrar_kth_maior: O(n log k);
#        encontrar_kth_maior_otimizado: O(n) médio (O(n²) no pior caso)
# Espaço: encontrar_kth_maior: O(k); encontrar_kth_maior_otimizado: O(1)
# ---------------------------------------------------------------------------

import heapq
import random


class Solucao:
    def encontrar_kth_maior(self, numeros: list[int], k: int) -> int:
        heap_minimo = []

        for numero in numeros:
            heapq.heappush(heap_minimo, numero)

            if len(heap_minimo) > k:
                heapq.heappop(heap_minimo)

        return heap_minimo[0]

    def encontrar_kth_maior_otimizado(self, numeros: list[int], k: int) -> int:
        # o k-ésimo maior é quem ocuparia a posição n - k se ordenássemos
        alvo = len(numeros) - k
        esquerda, direita = 0, len(numeros) - 1

        while True:
            pivo = numeros[random.randint(esquerda, direita)]

            # partição em 3 vias:
            # [esquerda, menores) < pivo | [menores, i) == pivo | (maiores, direita] > pivo
            menores, i, maiores = esquerda, esquerda, direita
            while i <= maiores:
                if numeros[i] < pivo:
                    numeros[menores], numeros[i] = numeros[i], numeros[menores]
                    menores += 1
                    i += 1
                elif numeros[i] > pivo:
                    numeros[i], numeros[maiores] = numeros[maiores], numeros[i]
                    maiores -= 1
                else:
                    i += 1

            if alvo < menores:
                direita = menores - 1  # continua só na parte dos menores
            elif alvo > maiores:
                esquerda = maiores + 1  # continua só na parte dos maiores
            else:
                return pivo  # o alvo caiu no bloco igual ao pivô
