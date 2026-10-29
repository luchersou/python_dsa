# ---------------------------------------------------------------------------
# 33. Search in Rotated Sorted Array
# https://leetcode.com/problems/search-in-rotated-sorted-array/
#
# Problema: Dado um array de valores distintos, ordenado e possivelmente
# rotacionado, e um 'target', retornar o índice de 'target' ou -1 se não
# existir, em O(log n).
#
# Exemplo:
#   Entrada: nums = [4,5,6,7,0,1,2], target = 0
#   Saída: 4
#
# Abordagem: Busca binária: em cada passo, uma das metades está ordenada.
# Descobre qual (comparando nums[esquerda] com nums[meio]) e verifica se o
# alvo está no intervalo dela; se estiver, vai para ela, senão para a outra.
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

        # Descobre qual metade está ordenada
        if nums[esquerda] <= nums[meio]:
            # metade esquerda está ordenada
            if nums[esquerda] <= target < nums[meio]:
                direita = meio - 1
            else:
                esquerda = meio + 1
        else:
            # metade direita está ordenada
            if nums[meio] < target <= nums[direita]:
                esquerda = meio + 1
            else:
                direita = meio - 1

    return -1
