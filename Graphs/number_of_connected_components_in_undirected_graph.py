# ---------------------------------------------------------------------------
# 323. Number of Connected Components in an Undirected Graph (Premium)
# https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/
#
# Problema: Dados n nós (0 a n - 1) e uma lista de arestas não direcionadas,
# retornar o número de componentes conexos do grafo.
#
# Exemplo:
#   Entrada: n = 5, edges = [[0,1],[1,2],[3,4]]
#   Saída: 2
#
# Abordagem: Monta a lista de adjacência e, para cada nó ainda não visitado,
# conta um novo componente e o percorre inteiro com DFS iterativa (pilha).
#
# Tempo: O(n + e)   (e = quantidade de arestas)
# Espaço: O(n + e)
# ---------------------------------------------------------------------------
class Solucao:
    def countComponents(self, n: int, edges: list[list[int]]) -> int:
        vizinhos = {no: [] for no in range(n)}
        for no_a, no_b in edges:
            vizinhos[no_a].append(no_b)
            vizinhos[no_b].append(no_a)

        visitados = set()
        quantidade_componentes = 0

        def visitar_componente(no):
            nos_a_visitar = [no]

            while nos_a_visitar:
                no_atual = nos_a_visitar.pop()

                if no_atual in visitados:
                    continue

                visitados.add(no_atual)
                nos_a_visitar.extend(vizinhos[no_atual])

        for no in range(n):
            if no not in visitados:
                # Achou um nó fora de qualquer componente já contado
                quantidade_componentes += 1
                visitar_componente(no)

        return quantidade_componentes
