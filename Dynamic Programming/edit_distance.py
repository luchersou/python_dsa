# ---------------------------------------------------------------------------
# 72. Edit Distance
# https://leetcode.com/problems/edit-distance/
#
# Problema: dadas word1 e word2, retornar o menor número de operações
# (inserir, remover ou substituir um caractere) para transformar word1 em
# word2.
#
# Exemplo:
#   Entrada: word1 = "horse", word2 = "ros"
#   Saída: 3
#   Explicação: horse -> rorse (substitui 'h' por 'r')
#               rorse -> rose (remove 'r')
#               rose -> ros (remove 'e')
#
# Abordagem: tabela[i][j] = menor número de operações para transformar
# word1[:i] em word2[:j].
# - Caracteres iguais: não custa nada, tabela[i-1][j-1].
# - Diferentes: 1 + o menor entre
#     inserir   -> tabela[i][j-1]
#     remover   -> tabela[i-1][j]
#     substituir -> tabela[i-1][j-1]
# Caso base: transformar algo em string vazia custa o tamanho dela.
#
# Versão otimizada (minDistanceOtimizado): cada linha só depende da anterior,
# então guardamos uma linha só, indexada pela palavra mais curta (a distância
# é simétrica, podemos trocar as palavras).
#
# Tempo: O(m * n)   (m = len(word1), n = len(word2))
# Espaço: minDistance: O(m * n); minDistanceOtimizado: O(min(m, n))
# ---------------------------------------------------------------------------
class Solucao:
    def minDistance(self, word1: str, word2: str) -> int:
        linhas, colunas = len(word1), len(word2)
        tabela = [[0] * (colunas + 1) for _ in range(linhas + 1)]

        for i in range(linhas + 1):
            tabela[i][0] = i  # remover todos os i caracteres
        for j in range(colunas + 1):
            tabela[0][j] = j  # inserir todos os j caracteres

        for i in range(1, linhas + 1):
            for j in range(1, colunas + 1):
                if word1[i - 1] == word2[j - 1]:
                    tabela[i][j] = tabela[i - 1][j - 1]
                else:
                    tabela[i][j] = 1 + min(
                        tabela[i][j - 1],      # inserir
                        tabela[i - 1][j],      # remover
                        tabela[i - 1][j - 1],  # substituir
                    )

        return tabela[linhas][colunas]

    def minDistanceOtimizado(self, word1: str, word2: str) -> int:
        # A distância é simétrica: deixamos a palavra mais curta nas colunas
        if len(word2) > len(word1):
            word1, word2 = word2, word1

        colunas = len(word2)
        linha_anterior = list(range(colunas + 1))  # inserir todos os j caracteres

        for i in range(1, len(word1) + 1):
            linha_atual = [i] + [0] * colunas  # remover todos os i caracteres

            for j in range(1, colunas + 1):
                if word1[i - 1] == word2[j - 1]:
                    linha_atual[j] = linha_anterior[j - 1]
                else:
                    linha_atual[j] = 1 + min(
                        linha_atual[j - 1],        # inserir
                        linha_anterior[j],         # remover
                        linha_anterior[j - 1],     # substituir
                    )

            linha_anterior = linha_atual

        return linha_anterior[colunas]
