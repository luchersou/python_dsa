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
# Tempo: O(n * k log k)   (n = quantidade de strings, k = maior tamanho)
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
