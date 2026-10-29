# ---------------------------------------------------------------------------
# 347. Top K Frequent Elements
# https://leetcode.com/problems/top-k-frequent-elements/
#
# Problema: dado um array de inteiros nums e um inteiro k, retornar os k
# elementos mais frequentes, em qualquer ordem.
#
# Exemplo:
#   Entrada: nums = [1,1,1,2,2,3], k = 2
#   Saída: [1,2]
#
# Abordagem: Counter conta as frequências e most_common(k) (que usa um heap
# internamente) devolve os k pares (número, frequência) mais frequentes.
#
# Tempo: O(n + m log k)   (m = quantidade de valores distintos)
# Espaço: O(m)
# ---------------------------------------------------------------------------

from collections import Counter

def top_k_frequent(nums, k):
    contagem = Counter(nums)
    # Pega os k elementos com maior frequência
    mais_comuns = contagem.most_common(k)
    return [numero for numero, freq in mais_comuns]
