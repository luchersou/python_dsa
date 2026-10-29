# ---------------------------------------------------------------------------
# 704. Binary Search
# https://leetcode.com/problems/binary-search/
#
# Problema: Dado um array 'nums' ordenado de forma crescente e um 'target',
# retornar o índice de 'target' em 'nums', ou -1 se não existir. O algoritmo
# deve ter complexidade O(log n).
#
# Exemplo:
#   Entrada: nums = [-1,0,3,5,9,12], target = 9
#   Saída: 4
#   Explicação: 9 existe em nums e seu índice é 4.
#
# Abordagem: Busca binária clássica com ponteiros esquerda/direita: compara
# o meio com o alvo e descarta a metade onde ele não pode estar.
#
# Tempo: O(log n)
# Espaço: O(1)
# ---------------------------------------------------------------------------
def search(nums: list[int], target: int) -> int:
    esquerda, direita = 0, len(nums) - 1

    while esquerda <= direita:
        meio = (esquerda + direita) // 2

        if nums[meio] == target:
            return meio
        elif nums[meio] < target:
            esquerda = meio + 1
        else:
            direita = meio - 1

    return -1
