# -----------------------------------------------------------------------------
# 34. Find First and Last Position of Element in Sorted Array
# https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
#
# Problema: Dado um array ordenado nums e um target, retornar a primeira e a
# última posição de target. Se não existir, retornar [-1, -1]. Deve rodar em
# O(log n).
#
# Exemplo:
#   Entrada: nums = [5,7,7,8,8,10], target = 8
#   Saída: [3,4]
#
# Abordagem: Duas buscas binárias: ao achar target, guarda o índice e continua
# procurando à esquerda (primeira ocorrência) ou à direita (última ocorrência).
#
# Tempo: O(log n)
# Espaço: O(1)
# -----------------------------------------------------------------------------

def search_range(nums: list[int], target: int) -> list[int]:
    primeira = encontrar_borda(nums, target, buscar_primeira=True)
    
    if primeira == -1:
        return [-1, -1]
    
    ultima = encontrar_borda(nums, target, buscar_primeira=False)
    return [primeira, ultima]


def encontrar_borda(nums: list[int], target: int, buscar_primeira: bool) -> int:
    esquerda, direita = 0, len(nums) - 1
    resultado = -1
    
    while esquerda <= direita:
        meio = (esquerda + direita) // 2
        
        if nums[meio] < target:
            esquerda = meio + 1
        elif nums[meio] > target:
            direita = meio - 1
        else:
            resultado = meio  # achou o target, mas continua procurando a borda
            if buscar_primeira:
                direita = meio - 1  # tenta achar uma ocorrência mais à esquerda
            else:
                esquerda = meio + 1  # tenta achar uma ocorrência mais à direita
    
    return resultado
