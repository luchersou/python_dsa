# ---------------------------------------------------------------------------
# 239. Sliding Window Maximum
# https://leetcode.com/problems/sliding-window-maximum/
#
# Problema: dado um array nums e uma janela de tamanho k que desliza da
# esquerda para a direita, retornar o máximo de cada posição da janela.
#
# Exemplo:
#   Entrada: nums = [1,3,-1,-3,5,3,6,7], k = 3
#   Saída: [3,3,5,5,6,7]
#   Explicação: as janelas [1,3,-1], [3,-1,-3], [-1,-3,5], [-3,5,3],
#   [5,3,6] e [3,6,7] têm máximos 3, 3, 5, 5, 6 e 7.
#
# Abordagem: deque monotônico de índices com valores decrescentes; remove do
# início índices fora da janela e do fim valores <= ao novo. O início do
# deque é sempre o máximo da janela.
#
# Tempo: O(n)
# Espaço: O(k)   (deque; sem contar a saída)
# ---------------------------------------------------------------------------

from collections import deque

def max_sliding_window(nums, k):
    resultado = []
    indices_candidatos = deque()  # índices em ordem decrescente de valor

    for direita in range(len(nums)):
        esquerda = direita - k + 1  # primeiro índice que ainda pertence à janela

        # Remove do início o índice que já saiu da janela
        if indices_candidatos and indices_candidatos[0] < esquerda:
            indices_candidatos.popleft()

        # Remove do fim os candidatos menores ou iguais ao número novo
        while indices_candidatos and nums[indices_candidatos[-1]] <= nums[direita]:
            indices_candidatos.pop()

        indices_candidatos.append(direita)

        # A janela só está completa a partir do índice k - 1
        if direita >= k - 1:
            resultado.append(nums[indices_candidatos[0]])

    return resultado
