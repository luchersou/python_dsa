# ---------------------------------------------------------------------------
# 261. Graph Valid Tree (Premium)
# https://leetcode.com/problems/graph-valid-tree/
#
# Problema: Dados n nós (0 a n - 1) e uma lista de arestas não direcionadas,
# verificar se essas arestas formam uma árvore válida.
#
# Exemplo:
#   Entrada: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]
#   Saída: true
#
# Abordagem: Uma árvore tem exatamente n - 1 arestas e é conexa. Checa a
# quantidade de arestas e depois faz DFS iterativa a partir do nó 0 para
# verificar se todos os nós são alcançados.
#
# Tempo: O(n)   (após a checagem, há exatamente n - 1 arestas)
# Espaço: O(n)
# ---------------------------------------------------------------------------
class Solucao:
    def validTree(self, n: int, edges: list[list[int]]) -> bool:
        # Uma árvore com n nós tem exatamente n - 1 arestas
        if len(edges) != n - 1:
            return False

        vizinhos = {no: [] for no in range(n)}
        for no_a, no_b in edges:
            vizinhos[no_a].append(no_b)
            vizinhos[no_b].append(no_a)

        visitados = set()
        nos_a_visitar = [0]

        while nos_a_visitar:
            no_atual = nos_a_visitar.pop()

            if no_atual in visitados:
                continue

            visitados.add(no_atual)
            nos_a_visitar.extend(vizinhos[no_atual])

        # Se todos os nós foram alcançados, o grafo é conexo
        return len(visitados) == n
