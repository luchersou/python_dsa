# ---------------------------------------------------------------------------
# 560. Subarray Sum Equals K
# https://leetcode.com/problems/subarray-sum-equals-k/
#
# Problema: dado um array de inteiros nums e um inteiro k, retornar o número
# total de subarrays (contíguos e não vazios) cuja soma é igual a k.
#
# Exemplo:
#   Entrada: nums = [1,1,1], k = 2
#   Saída: 2
#
# Abordagem: soma de prefixos; a soma do subarray (i, j] é prefixo[j] -
# prefixo[i], então procuramos prefixo[i] == prefixo[j] - k, contando quantas
# vezes cada soma de prefixo já apareceu. (Janela deslizante não funciona
# aqui porque pode haver números negativos.)
#
# Tempo: O(n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

from collections import defaultdict


def subarray_sum(nums: list[int], k: int) -> int:
    vezes_que_apareceu = defaultdict(int)
    vezes_que_apareceu[0] = 1  # prefixo vazio, para subarrays que começam no índice 0

    soma_atual = 0
    total_subarrays = 0

    for numero in nums:
        soma_atual += numero
        total_subarrays += vezes_que_apareceu[soma_atual - k]
        vezes_que_apareceu[soma_atual] += 1

    return total_subarrays
