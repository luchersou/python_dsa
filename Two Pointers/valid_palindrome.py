# -----------------------------------------------------------------------------
# 125. Valid Palindrome
# https://leetcode.com/problems/valid-palindrome/
#
# Problema: Uma frase é palíndromo se, após converter maiúsculas em minúsculas
# e remover todos os caracteres não alfanuméricos, ela é lida igual de trás
# para frente. Dada uma string s, retornar true se for palíndromo.
#
# Exemplo:
#   Entrada: s = "A man, a plan, a canal: Panama"
#   Saída: true
#   Explicação: "amanaplanacanalpanama" é um palíndromo.
#
# Abordagem: Monta uma lista só com os caracteres alfanuméricos em minúsculo e
# compara as extremidades com dois ponteiros que se aproximam.
#
# Tempo: O(n)
# Espaço: O(n) para a lista filtrada
# -----------------------------------------------------------------------------

def is_palindrome(s: str) -> bool:
    # Mantém só letras e números, tudo em minúsculo
    limpo = [c.lower() for c in s if c.isalnum()]
    
    esquerda, direita = 0, len(limpo) - 1
    
    while esquerda < direita:
        if limpo[esquerda] != limpo[direita]:
            return False
        esquerda += 1
        direita -= 1
    
    return True
