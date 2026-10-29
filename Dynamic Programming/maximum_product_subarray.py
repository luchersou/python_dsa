# ---------------------------------------------------------------------------
# 152. Maximum Product Subarray
# https://leetcode.com/problems/maximum-product-subarray/
#
# Problema: dado um array de inteiros nums, encontrar o subarray contíguo
# (não vazio) com o maior produto e retornar esse produto.
#
# Exemplo:
#   Entrada: nums = [2,3,-2,4]
#   Saída: 6
#   Explicação: [2,3] tem o maior produto, 6.
#
# Abordagem: um número negativo transforma o menor produto no maior. Por
# isso guardamos tanto o maior quanto o menor produto terminando na posição
# atual.
#
# Versão otimizada (maxProductOtimizado): percorre por índice em vez de
# fatiar nums[1:], então não cria cópia do array.
#
# Tempo: O(n)
# Espaço: maxProduct: O(n)   (a fatia nums[1:] cria uma cópia)
#         maxProductOtimizado: O(1)
# ---------------------------------------------------------------------------
class Solucao:
    def maxProduct(self, nums: list[int]) -> int:
        maior_produto_geral = nums[0]
        maior_ate_aqui = nums[0]
        menor_ate_aqui = nums[0]

        for numero in nums[1:]:
            candidatos = (numero, numero * maior_ate_aqui, numero * menor_ate_aqui)
            maior_ate_aqui = max(candidatos)
            menor_ate_aqui = min(candidatos)

            maior_produto_geral = max(maior_produto_geral, maior_ate_aqui)

        return maior_produto_geral

    def maxProductOtimizado(self, nums: list[int]) -> int:
        maior_produto_geral = nums[0]
        maior_ate_aqui = nums[0]
        menor_ate_aqui = nums[0]

        # Índices em vez de nums[1:]: nenhuma cópia do array
        for i in range(1, len(nums)):
            numero = nums[i]
            candidatos = (numero, numero * maior_ate_aqui, numero * menor_ate_aqui)
            maior_ate_aqui = max(candidatos)
            menor_ate_aqui = min(candidatos)

            maior_produto_geral = max(maior_produto_geral, maior_ate_aqui)

        return maior_produto_geral
