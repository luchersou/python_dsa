# ---------------------------------------------------------------------------
# 5. Longest Palindromic Substring
# https://leetcode.com/problems/longest-palindromic-substring/
#
# Problema: dada uma string s, retornar a maior substring de s que é um
# palíndromo.
#
# Exemplo:
#   Entrada: s = "babad"
#   Saída: "bab"
#   Explicação: "aba" também é uma resposta válida.
#
# Abordagem: todo palíndromo tem um centro: um caractere (tamanho ímpar) ou o
# espaço entre dois caracteres (tamanho par). Para cada centro, expandimos
# para os lados enquanto as pontas forem iguais.
#
# Observação: existe o algoritmo de Manacher, O(n), raramente cobrado em
# entrevista; a expansão por centros é a resposta esperada.
#
# Tempo: O(n²)
# Espaço: O(1)   (sem contar a string retornada)
# ---------------------------------------------------------------------------
class Solucao:
    def longestPalindrome(self, s: str) -> str:
        inicio_melhor = 0
        tamanho_melhor = 0

        for centro in range(len(s)):
            for esquerda, direita in ((centro, centro), (centro, centro + 1)):
                while esquerda >= 0 and direita < len(s) and s[esquerda] == s[direita]:
                    esquerda -= 1
                    direita += 1

                # Saímos do laço um passo além do palíndromo válido
                tamanho_atual = direita - esquerda - 1
                if tamanho_atual > tamanho_melhor:
                    tamanho_melhor = tamanho_atual
                    inicio_melhor = esquerda + 1

        return s[inicio_melhor:inicio_melhor + tamanho_melhor]
