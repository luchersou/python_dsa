# ---------------------------------------------------------------------------
# 300. Longest Increasing Subsequence
# https://leetcode.com/problems/longest-increasing-subsequence/
#
# Problema: dado um array nums, retornar o tamanho da maior subsequência
# estritamente crescente.
#
# Exemplo:
#   Entrada: nums = [10,9,2,5,3,7,101,18]
#   Saída: 4
#   Explicação: a maior subsequência crescente é [2,3,7,101], de tamanho 4.
#
# Abordagem: menores_finais[k] guarda o menor valor possível que termina uma
# subsequência crescente de tamanho k+1. Para cada número, achamos via busca
# binária onde ele entra: ou estende a maior subsequência, ou substitui um
# final por um valor menor (deixando mais espaço para crescer).
#
# Tempo: O(n log n)
# Espaço: O(n)
# ---------------------------------------------------------------------------
from bisect import bisect_left


class Solucao:
    def lengthOfLIS(self, nums: list[int]) -> int:
        menores_finais = []

        for numero in nums:
            posicao = bisect_left(menores_finais, numero)

            if posicao == len(menores_finais):
                menores_finais.append(numero)
            else:
                menores_finais[posicao] = numero

        return len(menores_finais)
