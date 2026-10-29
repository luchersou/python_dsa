# ---------------------------------------------------------------------------
# 235. Lowest Common Ancestor of a Binary Search Tree
# https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
#
# Problema: Dada uma árvore binária de busca (BST) e dois nós p e q dela,
# encontre o menor ancestral comum (LCA): o nó mais baixo que tem p e q como
# descendentes (um nó pode ser descendente de si mesmo).
#
# Exemplo:
#   Entrada: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
#   Saída: 6
#   Explicação: O LCA dos nós 2 e 8 é 6.
#
# Abordagem: Como é uma BST (esquerda < nó < direita), usamos os valores para
# descer na direção certa: se p e q são menores que o nó atual, vamos à
# esquerda; se são maiores, à direita; caso contrário, os caminhos até p e q
# se separam aqui e este é o LCA. Versão iterativa.
#
# Tempo: O(h)   (h = altura da árvore)
# Espaço: O(1)   (iterativo, sem pilha de recursão)
# ---------------------------------------------------------------------------


def menor_ancestral_comum_bst(raiz, p, q):
    no_atual = raiz
 
    while no_atual is not None:
        if p.valor < no_atual.valor and q.valor < no_atual.valor:
            no_atual = no_atual.esquerda
        elif p.valor > no_atual.valor and q.valor > no_atual.valor:
            no_atual = no_atual.direita
        else:
            return no_atual
 
    return None
