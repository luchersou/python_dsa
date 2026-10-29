# ---------------------------------------------------------------------------
# 572. Subtree of Another Tree
# https://leetcode.com/problems/subtree-of-another-tree/
#
# Problema: Dadas as raízes de duas árvores binárias root e subRoot, retorne
# true se existe uma subárvore de root com a mesma estrutura e os mesmos
# valores de subRoot (a própria root também conta como subárvore).
#
# Exemplo:
#   Entrada: root = [3,4,5,1,2], subRoot = [4,1,2]
#   Saída: true
#
# Abordagem: Para cada nó de raiz, verificamos se a árvore a partir dele é
# exatamente igual a sub_raiz (usando sao_iguais, do exercício 100).
#
# Tempo: O(n * m)   (n = nós de raiz, m = nós de sub_raiz; para cada nó de
#        raiz podemos comparar com os m nós de sub_raiz)
# Espaço: O(h)   (h = altura de raiz, pilha de recursão)
# ---------------------------------------------------------------------------


class No:
    """Nó de uma árvore binária."""
 
    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita


def sao_iguais(raiz1, raiz2):
    """Mesma função do 100. Same Tree: compara estrutura e valores."""
    if raiz1 is None and raiz2 is None:
        return True

    if raiz1 is None or raiz2 is None:
        return False

    if raiz1.valor != raiz2.valor:
        return False

    return (
        sao_iguais(raiz1.esquerda, raiz2.esquerda)
        and sao_iguais(raiz1.direita, raiz2.direita)
    )


def e_subarvore(raiz, sub_raiz):
    if sub_raiz is None:
        return True
 
    if raiz is None:
        return False
 
    if sao_iguais(raiz, sub_raiz):
        return True
 
    return e_subarvore(raiz.esquerda, sub_raiz) or e_subarvore(raiz.direita, sub_raiz)
