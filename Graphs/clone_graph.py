# ---------------------------------------------------------------------------
# 133. Clone Graph
# https://leetcode.com/problems/clone-graph/
#
# Problema: Dada a referência de um nó de um grafo não direcionado e conexo,
# retornar uma cópia profunda (clone) do grafo. Cada nó tem um valor e uma
# lista de vizinhos.
#
# Exemplo:
#   Entrada: adjList = [[2,4],[1,3],[2,4],[1,3]]
#   Saída: [[2,4],[1,3],[2,4],[1,3]]
#   Explicação: O grafo tem 4 nós. O nó 1 é vizinho de 2 e 4; o nó 2 de 1
#   e 3; o nó 3 de 2 e 4; o nó 4 de 1 e 3.
#
# Abordagem: DFS recursiva com um dicionário original -> clone. O clone é
# registrado antes de visitar os vizinhos, o que evita loops em ciclos.
#
# Tempo: O(V + E)   (V = nós, E = arestas)
# Espaço: O(V)   (dicionário + pilha de recursão)
# ---------------------------------------------------------------------------
class No:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


class Solucao:
    def cloneGraph(self, node: "No") -> "No":
        if node is None:
            return None

        nos_originais_para_clones = {}

        def clonar(no_original):
            if no_original in nos_originais_para_clones:
                return nos_originais_para_clones[no_original]

            no_clonado = No(no_original.val)
            nos_originais_para_clones[no_original] = no_clonado

            for vizinho in no_original.neighbors:
                no_clonado.neighbors.append(clonar(vizinho))

            return no_clonado

        return clonar(node)
