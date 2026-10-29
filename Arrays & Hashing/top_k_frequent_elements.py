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
# Versão otimizada (top_k_frequent_otimizado): bucket sort; baldes[f] guarda
# os números com frequência f (f <= n), percorridos da maior para a menor.
#
# Tempo: top_k_frequent: O(n + m log k); top_k_frequent_otimizado: O(n)
#   (m = quantidade de valores distintos)
# Espaço: top_k_frequent: O(m); top_k_frequent_otimizado: O(n)
# ---------------------------------------------------------------------------

from collections import Counter

def top_k_frequent(nums, k):
    contagem = Counter(nums)
    # Pega os k elementos com maior frequência
    mais_comuns = contagem.most_common(k)
    return [numero for numero, freq in mais_comuns]


def top_k_frequent_otimizado(nums, k):
    contagem = Counter(nums)

    # baldes[f] = números que aparecem exatamente f vezes
    baldes = [[] for _ in range(len(nums) + 1)]
    for numero, freq in contagem.items():
        baldes[freq].append(numero)

    # Percorre das maiores frequências para as menores até juntar k números
    resultado = []
    for freq in range(len(baldes) - 1, 0, -1):
        for numero in baldes[freq]:
            resultado.append(numero)
            if len(resultado) == k:
                return resultado
    return resultado
