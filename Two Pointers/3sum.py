# -----------------------------------------------------------------------------
# 15. 3Sum
# https://leetcode.com/problems/3sum/
#
# Problema: Dado um array nums, retornar todos os trios distintos
# [nums[i], nums[j], nums[k]] com i, j, k diferentes e soma igual a 0.
#
# Exemplo:
#   Entrada: nums = [-1,0,1,2,-1,-4]
#   Saída: [[-1,-1,2],[-1,0,1]]
#   Explicação: Os trios distintos com soma 0 são [-1,0,1] e [-1,-1,2];
#               a ordem da saída e dos trios não importa.
#
# Abordagem: Ordena o array e fixa cada elemento como âncora (pulando âncoras
# repetidas); para o restante usa dois ponteiros (esquerda/direita) que se
# aproximam conforme a soma, pulando duplicatas após achar um trio.
#
# Tempo: O(n^2)
# Espaço: O(n) da ordenação (Timsort), sem contar a saída
# -----------------------------------------------------------------------------

def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    resultado = []
    
    for i in range(len(nums)):
        # Evita repetir o mesmo número como "âncora"
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        
        esquerda, direita = i + 1, len(nums) - 1
        
        while esquerda < direita:
            soma = nums[i] + nums[esquerda] + nums[direita]
            
            if soma < 0:
                esquerda += 1
            elif soma > 0:
                direita -= 1
            else:
                resultado.append([nums[i], nums[esquerda], nums[direita]])
                esquerda += 1
                direita -= 1
                # Pula duplicatas depois de achar um trio válido
                while esquerda < direita and nums[esquerda] == nums[esquerda - 1]:
                    esquerda += 1
                while esquerda < direita and nums[direita] == nums[direita + 1]:
                    direita -= 1
    
    return resultado
