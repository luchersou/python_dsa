# ---------------------------------------------------------------------------
# 268. Missing Number
# https://leetcode.com/problems/missing-number/
#
# Problema: dado um array nums com n números distintos no intervalo [0, n],
# retornar o único número do intervalo que está faltando no array.
#
# Exemplo:
#   Entrada: nums = [3,0,1]
#   Saída: 2
#   Explicação: n = 3, então os números estão no intervalo [0,3]; 2 é o
#   número que falta, pois não aparece em nums.
#
# Abordagem: fazemos XOR de todos os índices 0..n com todos os valores do
# array. Cada número presente aparece duas vezes (como índice e como valor) e
# se anula; sobra só o que está faltando.
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------

class Solucao:
    def missingNumber(self, nums: list[int]) -> int:
        resultado = len(nums)  # o índice n não aparece no enumerate

        for indice, numero in enumerate(nums):
            resultado ^= indice ^ numero

        return resultado
