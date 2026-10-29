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
# Abordagem: duas versões. is_anagram compara os Counter das duas strings;
# is_anagram_ordenando compara as strings ordenadas.
#
# Tempo: is_anagram: O(n); is_anagram_ordenando: O(n log n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

from collections import Counter

def is_anagram(s, t):
    if len(s) != len(t):
        return False
    return Counter(s) == Counter(t)


def is_anagram_ordenando(s, t):
    if len(s) != len(t):
        return False
    return sorted(s) == sorted(t)
