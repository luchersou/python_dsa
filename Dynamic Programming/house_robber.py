# ---------------------------------------------------------------------------
# 198. House Robber
# https://leetcode.com/problems/house-robber/
#
# Problema: dado nums[i] (dinheiro na casa i), retornar o máximo que dá para
# roubar sem roubar duas casas adjacentes.
#
# Exemplo:
#   Entrada: nums = [1,2,3,1]
#   Saída: 4
#   Explicação: roubar a casa 1 (dinheiro = 1) e a casa 3 (dinheiro = 3).
#               Total = 1 + 3 = 4.
#
# Abordagem: em cada casa decidimos: roubar (valor da casa + melhor até duas
# casas atrás) ou pular (melhor até a casa anterior).
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------
class Solucao:
    def rob(self, nums: list[int]) -> int:
        melhor_dois_atras = 0
        melhor_um_atras = 0

        for dinheiro_da_casa in nums:
            melhor_atual = max(dinheiro_da_casa + melhor_dois_atras, melhor_um_atras)
            melhor_dois_atras = melhor_um_atras
            melhor_um_atras = melhor_atual

        return melhor_um_atras
