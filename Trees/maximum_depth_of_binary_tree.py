# ---------------------------------------------------------------------------
# 104. Maximum Depth of Binary Tree
# https://leetcode.com/problems/maximum-depth-of-binary-tree/
#
# Problema: Dada a raiz de uma árvore binária, retorne sua profundidade
# máxima: o número de nós no caminho mais longo da raiz até a folha mais
# distante.
#
# Exemplo:
#   Entrada: root = [3,9,20,null,null,15,7]
#   Saída: 3
#
# Abordagem: Recursão: profundidade máxima = 1 + a maior profundidade entre
# as duas subárvores (árvore vazia tem profundidade 0).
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


def profundidade_maxima(raiz):
    if raiz is None:
        return 0
 
    profundidade_esquerda = profundidade_maxima(raiz.esquerda)
    profundidade_direita = profundidade_maxima(raiz.direita)
 
    return 1 + max(profundidade_esquerda, profundidade_direita)
