# ---------------------------------------------------------------------------
# 239. Sliding Window Maximum
# https://leetcode.com/problems/sliding-window-maximum/
#
# Problema: dado um array nums e uma janela de tamanho k que desliza da
# esquerda para a direita, retornar o valor máximo de cada posição da janela.
#
# Exemplo:
#   Entrada: nums = [1,3,-1,-3,5,3,6,7], k = 3
#   Saída: [3,3,5,5,6,7]
#   Explicação: janelas [1,3,-1] -> 3, [3,-1,-3] -> 3, [-1,-3,5] -> 5,
#   [-3,5,3] -> 5, [5,3,6] -> 6, [3,6,7] -> 7.
#
# Abordagem: deque monotônico de ÍNDICES com valores em ordem decrescente.
# Antes de inserir, removemos do fim quem é menor que o novo valor (nunca
# mais será o máximo); removemos do início o índice que saiu da janela. O
# máximo da janela é sempre o primeiro do deque.
#
# Tempo: O(n)   (cada índice entra e sai do deque no máximo uma vez)
# Espaço: O(k)   (além da lista de resposta)
# ---------------------------------------------------------------------------

from collections import deque


def max_sliding_window(nums: list[int], k: int) -> list[int]:
    candidatos = deque()
    maximos = []

    for indice, numero in enumerate(nums):
        while candidatos and nums[candidatos[-1]] < numero:
            candidatos.pop()
        candidatos.append(indice)

        # O primeiro candidato ficou para trás da janela
        if candidatos[0] <= indice - k:
            candidatos.popleft()

        # A janela só está completa a partir do índice k - 1
        if indice >= k - 1:
            maximos.append(nums[candidatos[0]])

    return maximos
