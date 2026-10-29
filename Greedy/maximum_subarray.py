# ---------------------------------------------------------------------------
# 53. Maximum Subarray
# https://leetcode.com/problems/maximum-subarray/
#
# Problema: Dado um array de inteiros nums, encontrar o subarray (contíguo e
# não vazio) com a maior soma e retornar essa soma.
#
# Exemplo:
#   Entrada: nums = [-2,1,-3,4,-1,2,1,-5,4]
#   Saída: 6
#   Explicação: O subarray [4,-1,2,1] tem a maior soma, 6.
#
# Abordagem: Algoritmo de Kadane: em cada número decide entre estender o
# subarray anterior ou começar um novo nele, guardando a maior soma vista.
#
# Versão otimizada (maxSubArrayOtimizado): percorre por índice em vez de
# fatiar nums[1:], então não cria cópia do array.
#
# Tempo: O(n)
# Espaço: maxSubArray: O(n)   (a fatia nums[1:] cria uma cópia)
#         maxSubArrayOtimizado: O(1)
# ---------------------------------------------------------------------------
class Solucao:
    def maxSubArray(self, nums: list[int]) -> int:
        soma_atual = nums[0]
        maior_soma = nums[0]

        for numero in nums[1:]:
            # Decide: vale mais continuar a subsequência anterior
            # ou começar uma nova a partir do número atual?
            soma_atual = max(numero, soma_atual + numero)
            maior_soma = max(maior_soma, soma_atual)

        return maior_soma

    def maxSubArrayOtimizado(self, nums: list[int]) -> int:
        soma_atual = nums[0]
        maior_soma = nums[0]

        # Índices em vez de nums[1:]: nenhuma cópia do array
        for i in range(1, len(nums)):
            numero = nums[i]
            soma_atual = max(numero, soma_atual + numero)
            maior_soma = max(maior_soma, soma_atual)

        return maior_soma
