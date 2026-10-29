# ---------------------------------------------------------------------------
# 695. Max Area of Island
# https://leetcode.com/problems/max-area-of-island/
#
# Problema: Dada uma matriz binária m x n (1 = terra, 0 = água), uma ilha é
# um grupo de 1s conectados nas 4 direções. Retornar a maior área de ilha
# (número de células), ou 0 se não houver ilha.
#
# Exemplo:
#   Entrada: grid = [[0,0,1,0,0,0,0,1,0,0,0,0,0],
#                    [0,0,0,0,0,0,0,1,1,1,0,0,0],
#                    [0,1,1,0,1,0,0,0,0,0,0,0,0],
#                    [0,1,0,0,1,1,0,0,1,0,1,0,0],
#                    [0,1,0,0,1,1,0,0,1,1,1,0,0],
#                    [0,0,0,0,0,0,0,0,0,0,1,0,0],
#                    [0,0,0,0,0,0,0,1,1,1,0,0,0],
#                    [0,0,0,0,0,0,0,1,1,0,0,0,0]]
#   Saída: 6
#   Explicação: A resposta não é 11, pois a ilha precisa estar conectada
#   nas 4 direções.
#
# Abordagem: Para cada célula, DFS recursiva que soma 1 + a área dos quatro
# vizinhos, marcando as células visitadas num set. Guarda a maior área.
#
# Tempo: O(m * n)
# Espaço: O(m * n)   (set de visitados + pilha de recursão)
# ---------------------------------------------------------------------------
class Solucao:
    def maxAreaOfIsland(self, grid: list[list[int]]) -> int:
        linhas = len(grid)
        colunas = len(grid[0])
        visitados = set()
        maior_area = 0

        def calcular_area(linha, coluna):
            fora_do_grid = (
                linha < 0 or linha >= linhas or
                coluna < 0 or coluna >= colunas
            )
            if fora_do_grid:
                return 0

            eh_agua = grid[linha][coluna] == 0
            if eh_agua or (linha, coluna) in visitados:
                return 0

            visitados.add((linha, coluna))

            # Conta a célula atual (1) + a área dos quatro vizinhos
            return (
                1
                + calcular_area(linha + 1, coluna)
                + calcular_area(linha - 1, coluna)
                + calcular_area(linha, coluna + 1)
                + calcular_area(linha, coluna - 1)
            )

        for linha in range(linhas):
            for coluna in range(colunas):
                area_da_ilha = calcular_area(linha, coluna)
                maior_area = max(maior_area, area_da_ilha)

        return maior_area
