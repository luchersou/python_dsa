# -----------------------------------------------------------------------------
# 75. Sort Colors
# https://leetcode.com/problems/sort-colors/
#
# Problema: Dado um array nums com valores 0 (vermelho), 1 (branco) e 2 (azul),
# ordená-lo in-place para que cores iguais fiquem adjacentes na ordem 0, 1, 2,
# sem usar a função de ordenação da biblioteca.
#
# Exemplo:
#   Entrada: nums = [2,0,2,1,1,0]
#   Saída: [0,0,1,1,2,2]
#
# Abordagem: Bandeira holandesa (Dutch National Flag) com três ponteiros:
# baixo (fronteira dos 0s), meio (elemento atual) e alto (fronteira dos 2s);
# 0s são trocados para baixo e 2s para alto em uma única passada.
#
# Tempo: O(n)
# Espaço: O(1)
# -----------------------------------------------------------------------------

def sort_colors(nums: list[int]) -> None:
    # Três ponteiros: baixo (zeros), meio (percorre), alto (dois)
    baixo, meio, alto = 0, 0, len(nums) - 1
    
    while meio <= alto:
        if nums[meio] == 0:
            nums[baixo], nums[meio] = nums[meio], nums[baixo]
            baixo += 1
            meio += 1
        elif nums[meio] == 1:
            meio += 1
        else:  # nums[meio] == 2
            nums[meio], nums[alto] = nums[alto], nums[meio]
            alto -= 1
            # Não avança 'meio' aqui — o valor trocado pra cá ainda não foi checado
    
    return None
