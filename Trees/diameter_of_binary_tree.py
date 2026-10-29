# ---------------------------------------------------------------------------
# 543. Diameter of Binary Tree
# https://leetcode.com/problems/diameter-of-binary-tree/
#
# Problema: Dada a raiz de uma árvore binária, retorne o comprimento do seu
# diâmetro: o número de arestas do maior caminho entre dois nós quaisquer
# (o caminho pode ou não passar pela raiz).
#
# Exemplo:
#   Entrada: root = [1,2,3,4,5]
#   Saída: 3
#   Explicação: 3 é o comprimento do caminho [4,2,1,3] ou [5,2,1,3].
#
# Abordagem: DFS pós-ordem que calcula a altura de cada nó. Em cada nó, a
# soma das alturas esquerda + direita é o maior caminho que passa por ele;
# guardamos o máximo dessas somas em maior_diametro.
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


def diametro_arvore(raiz):
    maior_diametro = 0
 
    def altura(no):
        nonlocal maior_diametro
 
        if no is None:
            return 0
 
        altura_esquerda = altura(no.esquerda)
        altura_direita = altura(no.direita)
 
        maior_diametro = max(maior_diametro, altura_esquerda + altura_direita)
 
        return 1 + max(altura_esquerda, altura_direita)
 
    altura(raiz)
    return maior_diametro
