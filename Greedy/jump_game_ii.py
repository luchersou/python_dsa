# ---------------------------------------------------------------------------
# 45. Jump Game II
# https://leetcode.com/problems/jump-game-ii/
#
# Problema: Começando no índice 0, cada nums[i] é o salto máximo a partir da
# posição i. Retornar o número mínimo de saltos para chegar ao último índice
# (é garantido que é possível chegar).
#
# Exemplo:
#   Entrada: nums = [2,3,1,1,4]
#   Saída: 2
#   Explicação: O mínimo de saltos para chegar ao último índice é 2: salta
#   1 passo do índice 0 para o 1 e depois 3 passos até o último índice.
#
# Abordagem: BFS gulosa por "níveis": acompanha o maior alcance possível e,
# ao chegar ao fim do alcance do salto atual, conta mais um salto e estende
# o limite para o maior alcance visto.
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------
class Solucao:
    def jump(self, nums: list[int]) -> int:
        quantidade_saltos = 0
        fim_alcance_atual = 0
        alcance_maximo = 0

        # Não precisa avaliar o último índice, pois ali já é a chegada
        for posicao in range(len(nums) - 1):
            alcance_maximo = max(alcance_maximo, posicao + nums[posicao])

            # Quando chego no limite do alcance atual, sou obrigado
            # a dar mais um salto para poder ir além
            if posicao == fim_alcance_atual:
                quantidade_saltos += 1
                fim_alcance_atual = alcance_maximo

        return quantidade_saltos
