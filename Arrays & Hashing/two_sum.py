# ---------------------------------------------------------------------------
# 1. Two Sum
# https://leetcode.com/problems/two-sum/
#
# Problema: dado um array de inteiros nums e um inteiro target, retornar os
# índices dos dois números cuja soma é target. Existe exatamente uma solução
# e não se pode usar o mesmo elemento duas vezes.
#
# Exemplo:
#   Entrada: nums = [2,7,11,15], target = 9
#   Saída: [0,1]
#   Explicação: como nums[0] + nums[1] == 9, retornamos [0, 1].
#
# Abordagem: dicionário valor -> índice dos números já vistos; para cada
# número verificamos se o complemento (target - num) já apareceu.
#
# Tempo: O(n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

def two_sum(nums, target):
    # Guarda cada número já visto e seu índice
    vistos = {}  # valor -> índice
    
    for i, num in enumerate(nums):
        complemento = target - num
        if complemento in vistos:
            return [vistos[complemento], i]
        vistos[num] = i
    
    return []  # não encontrou par
