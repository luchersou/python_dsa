# -----------------------------------------------------------------------------
# 18. 4Sum
# https://leetcode.com/problems/4sum/
#
# Problema: Dado um array nums e um target, retornar todas as quádruplas
# distintas [nums[a], nums[b], nums[c], nums[d]] com índices diferentes cuja
# soma seja igual a target.
#
# Exemplo:
#   Entrada: nums = [1,0,-1,0,-2,2], target = 0
#   Saída: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
#
# Abordagem: Ordena o array e fixa duas âncoras (i, j) com laços aninhados,
# pulando valores repetidos; para o restante usa dois ponteiros
# (esquerda/direita) como no 3Sum, pulando duplicatas após achar uma quádrupla.
#
# Tempo: O(n^3)
# Espaço: O(n) da ordenação (Timsort), sem contar a saída
# -----------------------------------------------------------------------------

def four_sum(nums: list[int], target: int) -> list[list[int]]:
    nums.sort()
    resultado = []
    n = len(nums)
    
    for i in range(n):
        # Evita repetir a primeira âncora
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        
        for j in range(i + 1, n):
            # Evita repetir a segunda âncora
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            
            esquerda, direita = j + 1, n - 1
            
            while esquerda < direita:
                soma = nums[i] + nums[j] + nums[esquerda] + nums[direita]
                
                if soma < target:
                    esquerda += 1
                elif soma > target:
                    direita -= 1
                else:
                    resultado.append([nums[i], nums[j], nums[esquerda], nums[direita]])
                    esquerda += 1
                    direita -= 1
                    while esquerda < direita and nums[esquerda] == nums[esquerda - 1]:
                        esquerda += 1
                    while esquerda < direita and nums[direita] == nums[direita + 1]:
                        direita -= 1
    
    return resultado
