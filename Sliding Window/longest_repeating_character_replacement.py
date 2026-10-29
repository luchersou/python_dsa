# ---------------------------------------------------------------------------
# 424. Longest Repeating Character Replacement
# https://leetcode.com/problems/longest-repeating-character-replacement/
#
# Problema: dada uma string s e um inteiro k, pode-se trocar qualquer
# caractere por outro no máximo k vezes. Retornar o tamanho da maior
# substring contendo apenas uma letra repetida após as trocas.
#
# Exemplo:
#   Entrada: s = "ABAB", k = 2
#   Saída: 4
#   Explicação: troca os dois 'A' por dois 'B' ou vice-versa.
#
# Abordagem: janela deslizante com Counter dos caracteres; se o tamanho da
# janela menos a frequência do caractere mais comum passar de k, a janela
# avança pela esquerda. Guarda o maior tamanho de janela visto.
#
# Tempo: O(n * k)   (k = caracteres distintos, no máx. 26; max() a cada passo)
# Espaço: O(k)
# ---------------------------------------------------------------------------

from collections import Counter

def character_replacement(s, k):
    contagem = Counter()
    esquerda = 0
    maior_janela = 0

    for direita in range(len(s)):
        contagem[s[direita]] += 1

        tamanho_janela = direita - esquerda + 1
        caractere_mais_frequente = max(contagem.values())
        trocas_necessarias = tamanho_janela - caractere_mais_frequente

        # Se precisar de mais trocas do que k, encolhe a janela pela esquerda
        if trocas_necessarias > k:
            contagem[s[esquerda]] -= 1
            esquerda += 1

        tamanho_janela_atual = direita - esquerda + 1
        maior_janela = max(maior_janela, tamanho_janela_atual)

    return maior_janela
