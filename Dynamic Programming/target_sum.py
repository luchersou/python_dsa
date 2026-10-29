# ---------------------------------------------------------------------------
# 494. Target Sum
# https://leetcode.com/problems/target-sum/
#
# Problema: dado nums e target, colocar '+' ou '-' antes de cada número e
# contar quantas expressões resultam em target.
#
# Exemplo:
#   Entrada: nums = [1,1,1,1,1], target = 3
#   Saída: 5
#   Explicação: há 5 formas de chegar a 3:
#               -1 + 1 + 1 + 1 + 1 = 3
#               +1 - 1 + 1 + 1 + 1 = 3
#               +1 + 1 - 1 + 1 + 1 = 3
#               +1 + 1 + 1 - 1 + 1 = 3
#               +1 + 1 + 1 + 1 - 1 = 3
#
# Abordagem: dividimos os números em positivos (P) e negativos (N):
#   P - N = alvo  e  P + N = soma_total  =>  P = (alvo + soma_total) / 2
# O problema vira: quantos subconjuntos somam P? (mochila 0/1 de contagem).
# Percorremos os valores de trás para frente para não reutilizar o mesmo
# número duas vezes.
#
# Tempo: O(n * P)   (P = (target + soma_total) / 2)
# Espaço: O(P)
# ---------------------------------------------------------------------------
class Solucao:
    def findTargetSumWays(self, nums: list[int], target: int) -> int:
        soma_total = sum(nums)

        if abs(target) > soma_total or (target + soma_total) % 2 == 1:
            return 0

        soma_positivos = (target + soma_total) // 2
        formas = [1] + [0] * soma_positivos

        for numero in nums:
            for valor in range(soma_positivos, numero - 1, -1):
                formas[valor] += formas[valor - numero]

        return formas[soma_positivos]
