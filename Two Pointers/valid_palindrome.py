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
# Versão otimizada (is_palindrome_otimizado): dois ponteiros direto na string
# original, pulando os não alfanuméricos e comparando em minúsculo, sem montar
# a lista filtrada.
#
# Tempo: O(n)
# Espaço: is_palindrome: O(n) para a lista filtrada;
#         is_palindrome_otimizado: O(1)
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


def is_palindrome_otimizado(s: str) -> bool:
    esquerda, direita = 0, len(s) - 1
    
    while esquerda < direita:
        # Pula o que não é letra nem número, dos dois lados
        if not s[esquerda].isalnum():
            esquerda += 1
        elif not s[direita].isalnum():
            direita -= 1
        else:
            if s[esquerda].lower() != s[direita].lower():
                return False
            esquerda += 1
            direita -= 1
    
    return True
