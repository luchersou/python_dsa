# ---------------------------------------------------------------------------
# 199. Binary Tree Right Side View
# https://leetcode.com/problems/binary-tree-right-side-view/
#
# Problema: Dada a raiz de uma árvore binária, imagine-se olhando pelo lado
# direito dela: retorne os valores dos nós visíveis, de cima para baixo
# (em cada nível, só o nó mais à direita).
#
# Exemplo:
#   Entrada: root = [1,2,3,null,5,null,4]
#   Saída: [1,3,4]
#         1            visão pela direita: [1, 3, 4]
#        / \
#       2   3
#        \   \
#         5   4
#
# Abordagem: Percurso por níveis (BFS) com uma fila, como no exercício 102.
# Em cada nível, o último nó que sai da fila é o mais à direita, e é ele que
# entra no resultado.
#
# Tempo: O(n)   (n = número de nós; cada nó é visitado uma vez)
# Espaço: O(n)   (no pior caso, a fila guarda um nível inteiro)
# ---------------------------------------------------------------------------


from collections import deque
 
 
class No:
    """Nó de uma árvore binária."""
 
    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita
 
 
def visao_lado_direito(raiz):
    if raiz is None:
        return []
 
    visao = []
    fila = deque([raiz])
 
    while fila:
        tamanho_do_nivel = len(fila)
 
        for posicao in range(tamanho_do_nivel):
            no_atual = fila.popleft()
 
            e_ultimo_do_nivel = posicao == tamanho_do_nivel - 1
            if e_ultimo_do_nivel:
                visao.append(no_atual.valor)
 
            if no_atual.esquerda is not None:
                fila.append(no_atual.esquerda)
            if no_atual.direita is not None:
                fila.append(no_atual.direita)
 
    return visao
