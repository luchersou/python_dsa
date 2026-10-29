# -----------------------------------------------------------------------------
# 283. Move Zeroes
# https://leetcode.com/problems/move-zeroes/
#
# Problema: Mover todos os zeros de nums para o final, mantendo a ordem
# relativa dos elementos não-zero, modificando o array in-place.
#
# Exemplo:
#   Entrada: nums = [0,1,0,3,12]
#   Saída: [1,3,12,0,0]
#
# Abordagem: Um ponteiro marca a próxima posição livre para um não-zero; ao
# percorrer o array, cada não-zero é trocado com essa posição, empurrando os
# zeros para o final.
#
# Tempo: O(n)
# Espaço: O(1)
# -----------------------------------------------------------------------------

def move_zeroes(nums: list[int]) -> None:
    # Ponteiro que marca onde o próximo número não-zero deve ir
    posicao_livre = 0
    
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[posicao_livre], nums[i] = nums[i], nums[posicao_livre]
            posicao_livre += 1
