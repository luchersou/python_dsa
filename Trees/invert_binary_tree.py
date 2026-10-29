# ---------------------------------------------------------------------------
# 226. Invert Binary Tree
# https://leetcode.com/problems/invert-binary-tree/
#
# Problema: Dada a raiz de uma árvore binária, inverta-a (espelhe-a) e
# retorne a sua raiz.
#
# Exemplo:
#   Entrada: root = [4,2,7,1,3,6,9]
#   Saída: [4,7,2,9,6,3,1]
#
# Abordagem: Recursão: em cada nó, troca a subárvore esquerda com a direita
# e repete o processo nos dois filhos.
#
# Tempo: O(n)   (n = número de nós; cada nó é visitado uma vez)
# Espaço: O(h)   (h = altura da árvore, pilha de recursão)
# ---------------------------------------------------------------------------


class No:
    """Nó de uma árvore binária."""
 
    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita


def inverter_arvore(raiz):
    if raiz is None:
        return None
 
    raiz.esquerda, raiz.direita = raiz.direita, raiz.esquerda
 
    inverter_arvore(raiz.esquerda)
    inverter_arvore(raiz.direita)
 
    return raiz
