# ---------------------------------------------------------------------------
# 3. Longest Substring Without Repeating Characters
# https://leetcode.com/problems/longest-substring-without-repeating-characters/
#
# Problema: dada uma string s, encontrar o tamanho da maior substring sem
# caracteres repetidos.
#
# Exemplo:
#   Entrada: s = "abcabcbb"
#   Saída: 3
#   Explicação: a resposta é "abc", com tamanho 3.
#
# Abordagem: janela deslizante com um set dos caracteres da janela; quando o
# caractere novo já está no set, encolhe pela esquerda até removê-lo.
#
# Tempo: O(n)
# Espaço: O(min(n, k))   (k = tamanho do alfabeto)
# ---------------------------------------------------------------------------

def length_of_longest_substring(s):
    caracteres_na_janela = set()
    esquerda = 0
    maior_tamanho = 0

    for direita in range(len(s)):
        # Enquanto o caractere atual já estiver na janela, encolhe pela esquerda
        while s[direita] in caracteres_na_janela:
            caracteres_na_janela.remove(s[esquerda])
            esquerda += 1

        caracteres_na_janela.add(s[direita])
        tamanho_atual = direita - esquerda + 1
        maior_tamanho = max(maior_tamanho, tamanho_atual)

    return maior_tamanho
