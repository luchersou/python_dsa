# ---------------------------------------------------------------------------
# 647. Palindromic Substrings
# https://leetcode.com/problems/palindromic-substrings/
#
# Problema: dada uma string s, retornar quantas substrings dela são
# palíndromos (substrings em posições diferentes contam separadamente).
#
# Exemplo:
#   Entrada: s = "abc"
#   Saída: 3
#   Explicação: três palíndromos: "a", "b", "c".
#
# Abordagem: expandir a partir de cada centro (um caractere ou o espaço entre
# dois): cada expansão bem-sucedida é um palíndromo novo, então apenas
# contamos.
#
# Observação: existe o algoritmo de Manacher, O(n), raramente cobrado em
# entrevista; a expansão por centros é a resposta esperada.
#
# Tempo: O(n²)
# Espaço: O(1)
# ---------------------------------------------------------------------------
class Solucao:
    def countSubstrings(self, s: str) -> int:
        total_palindromos = 0

        for centro in range(len(s)):
            for esquerda, direita in ((centro, centro), (centro, centro + 1)):
                while esquerda >= 0 and direita < len(s) and s[esquerda] == s[direita]:
                    total_palindromos += 1
                    esquerda -= 1
                    direita += 1

        return total_palindromos
