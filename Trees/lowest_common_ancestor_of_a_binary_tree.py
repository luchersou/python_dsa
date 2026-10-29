# ---------------------------------------------------------------------------
# 236. Lowest Common Ancestor of a Binary Tree
# https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/
#
# Problema: Dada uma árvore binária e dois nós p e q dela, encontre o menor
# ancestral comum (LCA): o nó mais baixo que tem p e q como descendentes
# (um nó pode ser descendente de si mesmo).
#
# Exemplo:
#   Entrada: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
#   Saída: 3
#   Explicação: O LCA dos nós 5 e 1 é 3.
#
# Abordagem: Diferente da BST, os valores não dizem para que lado ir, então
# procuramos p e q nos dois lados. Se o nó atual é p ou q, ele é a resposta
# da subárvore; se p está de um lado e q do outro, o nó atual é o LCA; se
# os dois estão do mesmo lado, repassamos o que aquele lado achou.
#
# Tempo: O(n)   (n = número de nós)
# Espaço: O(h)   (h = altura da árvore, pilha de recursão)
# ---------------------------------------------------------------------------


class No:
    """Nó de uma árvore binária."""

    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita


def menor_ancestral_comum(raiz, p, q):
    if raiz is None or raiz is p or raiz is q:
        return raiz

    achado_esquerda = menor_ancestral_comum(raiz.esquerda, p, q)
    achado_direita = menor_ancestral_comum(raiz.direita, p, q)

    if achado_esquerda is not None and achado_direita is not None:
        return raiz

    return achado_esquerda if achado_esquerda is not None else achado_direita
