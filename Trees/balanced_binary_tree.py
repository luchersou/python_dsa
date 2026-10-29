# ---------------------------------------------------------------------------
# 110. Balanced Binary Tree
# https://leetcode.com/problems/balanced-binary-tree/
#
# Problema: Dada uma árvore binária, determine se ela é balanceada em altura:
# para todo nó, a diferença de altura entre as subárvores esquerda e direita
# é no máximo 1.
#
# Exemplo:
#   Entrada: root = [3,9,20,null,null,15,7]
#   Saída: true
#
# Abordagem: DFS pós-ordem que calcula a altura de cada nó. Usamos -1 como
# "sinal de desequilíbrio encontrado" para parar de recalcular alturas assim
# que descobrimos que a árvore não está balanceada.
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


def e_balanceada(raiz):
    def altura(no):
        if no is None:
            return 0
 
        altura_esquerda = altura(no.esquerda)
        if altura_esquerda == -1:
            return -1
 
        altura_direita = altura(no.direita)
        if altura_direita == -1:
            return -1
 
        if abs(altura_esquerda - altura_direita) > 1:
            return -1
 
        return 1 + max(altura_esquerda, altura_direita)
 
    return altura(raiz) != -1
