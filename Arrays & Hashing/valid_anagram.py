# ---------------------------------------------------------------------------
# 242. Valid Anagram
# https://leetcode.com/problems/valid-anagram/
#
# Problema: dadas duas strings s e t, retornar true se t é um anagrama de s
# (mesmas letras nas mesmas quantidades), e false caso contrário.
#
# Exemplo:
#   Entrada: s = "anagram", t = "nagaram"
#   Saída: true
#
# Abordagem: duas versões. A primeira compara os Counter das duas strings; a
# segunda compara as strings ordenadas (como têm o mesmo nome, a segunda
# definição é a que vale ao importar o módulo).
#
# Tempo: O(n) com Counter; O(n log n) com sorted
# Espaço: O(n)
# ---------------------------------------------------------------------------

from collections import Counter

def is_anagram(s, t):
    if len(s) != len(t):
        return False
    return Counter(s) == Counter(t)



def is_anagram(s, t):
    if len(s) != len(t):
        return False
    return sorted(s) == sorted(t)
