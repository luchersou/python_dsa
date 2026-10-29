# ---------------------------------------------------------------------------
# 49. Group Anagrams
# https://leetcode.com/problems/group-anagrams/
#
# Problema: dado um array de strings strs, agrupar os anagramas. A resposta
# pode ser retornada em qualquer ordem.
#
# Exemplo:
#   Entrada: strs = ["eat","tea","tan","ate","nat","bat"]
#   Saída: [["bat"],["nat","tan"],["ate","eat","tea"]]
#   Explicação: "nat" e "tan" são anagramas; "ate", "eat" e "tea" também;
#   nenhuma outra string pode ser rearranjada para formar "bat".
#
# Abordagem: anagramas viram a mesma string quando ordenados; usamos a
# palavra ordenada como chave de um dicionário que acumula cada grupo.
#
# Versão otimizada (group_anagrams_otimizado): em vez de ordenar, a chave é
# a contagem das 26 letras minúsculas (tupla), montada em O(k) por palavra.
#
# Tempo: group_anagrams: O(n * k log k); group_anagrams_otimizado: O(n * k)
#   (n = quantidade de strings, k = maior tamanho)
# Espaço: O(n * k)
# ---------------------------------------------------------------------------

from collections import defaultdict

def group_anagrams(strs):
    grupos = defaultdict(list)
    
    for palavra in strs:
        # Anagramas têm as mesmas letras, então a versão ordenada é igual
        chave = ''.join(sorted(palavra))
        grupos[chave].append(palavra)
    
    return list(grupos.values())


def group_anagrams_otimizado(strs):
    grupos = defaultdict(list)

    for palavra in strs:
        # Anagramas têm a mesma contagem de cada letra ('a' a 'z')
        contagem = [0] * 26
        for letra in palavra:
            contagem[ord(letra) - ord('a')] += 1
        grupos[tuple(contagem)].append(palavra)

    return list(grupos.values())
