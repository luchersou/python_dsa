# ---------------------------------------------------------------------------
# 1143. Longest Common Subsequence
# https://leetcode.com/problems/longest-common-subsequence/
#
# Problema: dadas text1 e text2, retornar o tamanho da maior subsequência
# comum entre elas (0 se não houver).
#
# Exemplo:
#   Entrada: text1 = "abcde", text2 = "ace"
#   Saída: 3
#   Explicação: a maior subsequência comum é "ace", de tamanho 3.
#
# Abordagem: tabela[i][j] = tamanho da LCS entre text1[:i] e text2[:j].
# - Se text1[i-1] == text2[j-1], esse caractere entra: tabela[i-1][j-1] + 1.
# - Senão, descartamos um caractere de um dos textos:
#   max(tabela[i-1][j], tabela[i][j-1]).
#
# Tempo: O(m * n)   (m = len(text1), n = len(text2))
# Espaço: O(m * n)
# ---------------------------------------------------------------------------
class Solucao:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        linhas, colunas = len(text1), len(text2)
        tabela = [[0] * (colunas + 1) for _ in range(linhas + 1)]

        for i in range(1, linhas + 1):
            for j in range(1, colunas + 1):
                if text1[i - 1] == text2[j - 1]:
                    tabela[i][j] = tabela[i - 1][j - 1] + 1
                else:
                    tabela[i][j] = max(tabela[i - 1][j], tabela[i][j - 1])

        return tabela[linhas][colunas]
