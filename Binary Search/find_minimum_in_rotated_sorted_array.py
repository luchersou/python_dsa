# ---------------------------------------------------------------------------
# 153. Find Minimum in Rotated Sorted Array
# https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
#
# Problema: Dado um array ordenado de elementos únicos que foi rotacionado
# entre 1 e n vezes, retornar o menor elemento em O(log n).
#
# Exemplo:
#   Entrada: nums = [3,4,5,1,2]
#   Saída: 1
#   Explicação: O array original era [1,2,3,4,5], rotacionado 3 vezes.
#
# Abordagem: Busca binária comparando nums[meio] com nums[direita]: se o meio
# for maior, o mínimo está à direita do meio; senão, está no meio ou à
# esquerda. O laço termina com esquerda == direita apontando para o mínimo.
#
# Tempo: O(log n)
# Espaço: O(1)
# ---------------------------------------------------------------------------
def find_min(nums: list[int]) -> int:
    esquerda, direita = 0, len(nums) - 1

    while esquerda < direita:
        meio = (esquerda + direita) // 2

        if nums[meio] > nums[direita]:
            # o mínimo está na metade direita
            esquerda = meio + 1
        else:
            # o mínimo está na metade esquerda (ou é o próprio meio)
            direita = meio

    return nums[esquerda]
