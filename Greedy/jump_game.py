# ---------------------------------------------------------------------------
# 55. Jump Game
# https://leetcode.com/problems/jump-game/
#
# Problema: Começando no índice 0, cada nums[i] é o salto máximo a partir da
# posição i. Retornar true se for possível chegar ao último índice.
#
# Exemplo:
#   Entrada: nums = [2,3,1,1,4]
#   Saída: true
#   Explicação: Salta 1 passo do índice 0 para o 1 e depois 3 passos até o
#   último índice.
#
# Abordagem: Guloso: mantém o alcance máximo atingível. Se alguma posição
# estiver além desse alcance, é impossível chegar nela.
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------
class Solucao:
    def canJump(self, nums: list[int]) -> bool:
        alcance_maximo = 0

        for posicao, salto in enumerate(nums):
            # Se a posição atual está além de onde eu conseguia alcançar,
            # é impossível ter chegado até aqui
            if posicao > alcance_maximo:
                return False

            alcance_maximo = max(alcance_maximo, posicao + salto)

        return True
