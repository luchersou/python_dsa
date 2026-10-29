# ---------------------------------------------------------------------------
# 191. Number of 1 Bits
# https://leetcode.com/problems/number-of-1-bits/
#
# Problema: dado um inteiro positivo n, retornar a quantidade de bits 1 na
# sua representação binária (também conhecido como peso de Hamming).
#
# Exemplo:
#   Entrada: n = 11
#   Saída: 3
#   Explicação: a representação binária 1011 tem três bits 1.
#
# Abordagem: n & (n - 1) apaga o bit 1 mais à direita de n. Contamos quantas
# vezes conseguimos fazer isso até n virar zero.
#
# Tempo: O(k)   (k = quantidade de bits 1, no máximo 32)
# Espaço: O(1)
# ---------------------------------------------------------------------------

class Solucao:
    def hammingWeight(self, n: int) -> int:
        quantidade_de_uns = 0

        while n:
            n &= n - 1
            quantidade_de_uns += 1

        return quantidade_de_uns
