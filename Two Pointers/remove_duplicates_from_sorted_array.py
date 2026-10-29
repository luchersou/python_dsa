# -----------------------------------------------------------------------------
# 26. Remove Duplicates from Sorted Array
# https://leetcode.com/problems/remove-duplicates-from-sorted-array/
#
# Problema: Dado um array ordenado nums, remover as duplicatas in-place para
# que cada elemento único apareça uma vez, mantendo a ordem relativa, e
# retornar k, a quantidade de elementos únicos (nas k primeiras posições).
#
# Exemplo:
#   Entrada: nums = [1,1,2]
#   Saída: 2, nums = [1,2,_]
#   Explicação: A função retorna k = 2, com os dois primeiros elementos de nums
#               sendo 1 e 2. O que fica além de k não importa.
#
# Abordagem: Um ponteiro marca a posição do último elemento único; ao achar um
# valor diferente dele, avança o ponteiro e copia o valor para lá.
#
# Tempo: O(n)
# Espaço: O(1)
# -----------------------------------------------------------------------------

def remove_duplicates(nums: list[int]) -> int:
    if not nums:
        return 0
    
    # Ponteiro que marca a posição do último elemento único
    posicao_unica = 0
    
    for i in range(1, len(nums)):
        if nums[i] != nums[posicao_unica]:
            posicao_unica += 1
            nums[posicao_unica] = nums[i]
    
    return posicao_unica + 1
