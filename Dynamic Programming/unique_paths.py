# ---------------------------------------------------------------------------
# 62. Unique Paths
# https://leetcode.com/problems/unique-paths/
#
# Problema: um robô está no canto superior esquerdo de uma grade m x n e só
# pode andar para a direita ou para baixo. Quantos caminhos distintos levam
# ao canto inferior direito?
#
# Exemplo:
#   Entrada: m = 3, n = 7
#   Saída: 28
#
# Abordagem: caminhos(linha, coluna) = caminhos(linha-1, coluna) +
# caminhos(linha, coluna-1). Basta guardar uma linha da tabela:
# caminhos_da_linha[coluna] já tem o valor "de cima" e
# caminhos_da_linha[coluna-1] tem o valor "da esquerda".
#
# Versão otimizada (uniquePathsOtimizado): todo caminho tem (m-1) passos
# para baixo e (n-1) para a direita; a resposta é escolher quais dos
# m+n-2 passos são para baixo: C(m+n-2, min(m, n)-1), calculado na mão.
#
# Tempo: uniquePaths: O(m * n); uniquePathsOtimizado: O(min(m, n))
# Espaço: uniquePaths: O(n); uniquePathsOtimizado: O(1)
# ---------------------------------------------------------------------------
class Solucao:
    def uniquePaths(self, m: int, n: int) -> int:
        caminhos_da_linha = [1] * n  # a primeira linha só tem um caminho por célula

        for _ in range(1, m):
            for coluna in range(1, n):
                caminhos_da_linha[coluna] += caminhos_da_linha[coluna - 1]

        return caminhos_da_linha[-1]

    def uniquePathsOtimizado(self, m: int, n: int) -> int:
        total_passos = m + n - 2
        passos_escolhidos = min(m, n) - 1  # escolher o menor lado: menos iterações

        caminhos = 1
        for k in range(1, passos_escolhidos + 1):
            # Após esta linha, caminhos = C(total_passos - passos_escolhidos + k, k);
            # o produto é sempre divisível por k, então a divisão é exata
            caminhos = caminhos * (total_passos - passos_escolhidos + k) // k

        return caminhos
