# ---------------------------------------------------------------------------
# 48. Rotate Image
# https://leetcode.com/problems/rotate-image/
#
# Problema: dada uma matriz n x n representando uma imagem, girá-la 90° no
# sentido horário, modificando a própria matriz (sem alocar outra).
#
# Exemplo:
#   Entrada: matrix = [[1,2,3],[4,5,6],[7,8,9]]
#   Saída: [[7,4,1],[8,5,2],[9,6,3]]
#
# Abordagem: girar 90° no sentido horário = transpor (trocar linha por coluna)
# e depois inverter cada linha. Tudo é feito na própria matriz.
#
# Tempo: O(n²)   (n = lado da matriz)
# Espaço: O(1)
# ---------------------------------------------------------------------------

class Solucao:
    def rotate(self, matrix: list[list[int]]) -> None:
        tamanho = len(matrix)

        # Transpõe: só a metade acima da diagonal, senão desfaz a troca
        for linha in range(tamanho):
            for coluna in range(linha + 1, tamanho):
                matrix[linha][coluna], matrix[coluna][linha] = matrix[coluna][linha], matrix[linha][coluna]

        for linha in matrix:
            linha.reverse()
