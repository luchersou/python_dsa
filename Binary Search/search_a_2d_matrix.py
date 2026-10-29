# ---------------------------------------------------------------------------
# 74. Search a 2D Matrix
# https://leetcode.com/problems/search-a-2d-matrix/
#
# Problema: Dada uma matriz m x n em que cada linha é crescente e o primeiro
# elemento de cada linha é maior que o último da anterior, retornar true se
# 'target' estiver na matriz, em O(log(m * n)).
#
# Exemplo:
#   Entrada: matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3
#   Saída: true
#
# Abordagem: Trata a matriz como um array "achatado" de m * n elementos e faz
# busca binária, convertendo o índice do meio em linha (meio // colunas) e
# coluna (meio % colunas).
#
# Tempo: O(log(m * n))
# Espaço: O(1)
# ---------------------------------------------------------------------------
def search_matrix(matrix: list[list[int]], target: int) -> bool:
    linhas, colunas = len(matrix), len(matrix[0])
    esquerda, direita = 0, (linhas * colunas) - 1

    while esquerda <= direita:
        meio = (esquerda + direita) // 2

        # Converte o índice "achatado" (meio) para linha/coluna reais
        linha = meio // colunas
        coluna = meio % colunas
        valor = matrix[linha][coluna]

        if valor == target:
            return True
        elif valor < target:
            esquerda = meio + 1
        else:
            direita = meio - 1

    return False
