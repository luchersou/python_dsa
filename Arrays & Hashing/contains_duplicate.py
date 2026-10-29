# ---------------------------------------------------------------------------
# 217. Contains Duplicate
# https://leetcode.com/problems/contains-duplicate/
#
# Problema: dado um array de inteiros nums, retornar true se algum valor
# aparece pelo menos duas vezes, e false se todos os elementos são distintos.
#
# Exemplo:
#   Entrada: nums = [1,2,3,1]
#   Saída: true
#   Explicação: o elemento 1 aparece nos índices 0 e 3.
#
# Abordagem: um set descarta repetidos; se o tamanho do set for diferente do
# tamanho do array, existe algum elemento duplicado.
#
# Tempo: O(n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

def contains_duplicate(nums):
    return len(nums) != len(set(nums))
