# ---------------------------------------------------------------------------
# 338. Counting Bits
# https://leetcode.com/problems/counting-bits/
#
# Problema: dado um inteiro n, retornar um array ans de tamanho n + 1 em que
# ans[i] é a quantidade de bits 1 na representação binária de i (0 <= i <= n).
#
# Exemplo:
#   Entrada: n = 2
#   Saída: [0,1,1]
#   Explicação: 0 --> 0, 1 --> 1, 2 --> 10
#
# Abordagem: programação dinâmica; numero >> 1 é o número sem o último bit,
# e já foi calculado antes. Então:
# bits(numero) = bits(numero >> 1) + (último bit de numero).
#
# Tempo: O(n)
# Espaço: O(n) para o resultado
# ---------------------------------------------------------------------------

class Solucao:
    def countBits(self, n: int) -> list[int]:
        quantidade_de_uns = [0] * (n + 1)

        for numero in range(1, n + 1):
            quantidade_de_uns[numero] = quantidade_de_uns[numero >> 1] + (numero & 1)

        return quantidade_de_uns
