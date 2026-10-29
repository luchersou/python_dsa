# ---------------------------------------------------------------------------
# 105. Construct Binary Tree from Preorder and Inorder Traversal
# https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
#
# Problema: Dados os arrays preorder (pré-ordem) e inorder (in-ordem) de uma
# mesma árvore binária (com valores únicos), construa e retorne a árvore.
#
# Exemplo:
#   Entrada: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
#   Saída: [3,9,20,null,null,15,7]
#
# Abordagem: O próximo valor da pré-ordem é sempre a raiz da (sub)árvore
# atual. Achando-o na in-ordem, o que está à esquerda pertence à subárvore
# esquerda e o que está à direita, à direita; repetimos recursivamente. Um
# dicionário (valor -> índice na in-ordem) evita busca linear a cada chamada.
#
# Tempo: O(n)   (n = número de nós)
# Espaço: O(n)   (dicionário + pilha de recursão O(h))
# ---------------------------------------------------------------------------

class No:
    """Nó de uma árvore binária."""

    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita


def construir_arvore(preordem, inordem):
    indice_na_inordem = {valor: indice for indice, valor in enumerate(inordem)}
    ponteiro_preordem = 0
 
    def construir(inicio_inordem, fim_inordem):
        nonlocal ponteiro_preordem
 
        if inicio_inordem > fim_inordem:
            return None
 
        valor_raiz = preordem[ponteiro_preordem]
        ponteiro_preordem += 1
 
        raiz = No(valor_raiz)
 
        indice_raiz = indice_na_inordem[valor_raiz]
 
        raiz.esquerda = construir(inicio_inordem, indice_raiz - 1)
        raiz.direita = construir(indice_raiz + 1, fim_inordem)
 
        return raiz
 
    return construir(0, len(inordem) - 1)
