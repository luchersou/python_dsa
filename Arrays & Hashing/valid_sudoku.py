# ---------------------------------------------------------------------------
# 36. Valid Sudoku
# https://leetcode.com/problems/valid-sudoku/
#
# Problema: determinar se um tabuleiro de Sudoku 9x9 é válido. Só as células
# preenchidas precisam ser validadas: cada linha, cada coluna e cada um dos
# nove sub-quadros 3x3 não pode ter dígitos 1-9 repetidos.
#
# Exemplo:
#   Entrada: board =
#     [["5","3",".",".","7",".",".",".","."]
#     ,["6",".",".","1","9","5",".",".","."]
#     ,[".","9","8",".",".",".",".","6","."]
#     ,["8",".",".",".","6",".",".",".","3"]
#     ,["4",".",".","8",".","3",".",".","1"]
#     ,["7",".",".",".","2",".",".",".","6"]
#     ,[".","6",".",".",".",".","2","8","."]
#     ,[".",".",".","4","1","9",".",".","5"]
#     ,[".",".",".",".","8",".",".","7","9"]]
#   Saída: true
#
# Abordagem: uma passada pelo tabuleiro guardando, em sets, os valores já
# vistos em cada linha, coluna e quadrante (chave (linha//3, coluna//3)); se
# um valor repetir em qualquer um deles, o tabuleiro é inválido.
#
# Tempo: O(1)   (tabuleiro fixo de 81 células; O(n^2) para um n x n)
# Espaço: O(1)   (no máximo 81 valores guardados)
# ---------------------------------------------------------------------------

from collections import defaultdict

def is_valid_sudoku(board):
    linhas = defaultdict(set)
    colunas = defaultdict(set)
    quadrantes = defaultdict(set)  # chave: (linha//3, coluna//3)
    
    for r in range(9):
        for c in range(9):
            valor = board[r][c]
            
            if valor == '.':
                continue
            
            quadrante_id = (r // 3, c // 3)
            
            # Se o valor já apareceu na linha, coluna ou quadrante, é inválido
            if (valor in linhas[r] or 
                valor in colunas[c] or 
                valor in quadrantes[quadrante_id]):
                return False
            
            linhas[r].add(valor)
            colunas[c].add(valor)
            quadrantes[quadrante_id].add(valor)
    
    return True
