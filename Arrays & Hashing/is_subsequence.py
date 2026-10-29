# ---------------------------------------------------------------------------
# 392. Is Subsequence
# https://leetcode.com/problems/is-subsequence/
#
# Problema: dadas duas strings s e t, retornar true se s é subsequência de t,
# ou seja, se s pode ser obtida apagando alguns caracteres de t sem alterar a
# ordem dos restantes.
#
# Exemplo:
#   Entrada: s = "abc", t = "ahbgdc"
#   Saída: true
#
# Abordagem: dois ponteiros; percorremos t e avançamos o ponteiro de s
# sempre que o caractere atual casa. s é subsequência se o ponteiro chegar ao
# fim de s.
#
# Tempo: O(len(t))
# Espaço: O(1)
# ---------------------------------------------------------------------------

def is_subsequence(s, t):
    i = 0  # ponteiro em s
    
    for char in t:
        if i < len(s) and s[i] == char:
            i += 1
    
    return i == len(s)
