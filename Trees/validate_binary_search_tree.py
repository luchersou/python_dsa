# ---------------------------------------------------------------------------
# 98. Validate Binary Search Tree
# https://leetcode.com/problems/validate-binary-search-tree/
#
# Problema: Dada a raiz de uma árvore binária, determine se ela é uma BST
# válida: a subárvore esquerda de um nó só tem valores menores que ele, a
# direita só valores maiores, e ambas também são BSTs.
#
# Exemplo:
#   Entrada: root = [2,1,3]
#   Saída: true
#
# Abordagem: Não basta comparar cada nó com os filhos diretos: um nó precisa
# respeitar TODOS os ancestrais. Por isso carregamos, na DFS, um intervalo
# (limite_minimo, limite_maximo) válido para cada nó, que vai se estreitando.
#
# Tempo: O(n)   (n = número de nós)
# Espaço: O(h)   (h = altura da árvore, pilha de recursão)
# ---------------------------------------------------------------------------


def e_arvore_busca_valida(raiz):
    def validar(no, limite_minimo, limite_maximo):
        if no is None:
            return True
 
        if not (limite_minimo < no.valor < limite_maximo):
            return False
 
        esquerda_valida = validar(no.esquerda, limite_minimo, no.valor)
        direita_valida = validar(no.direita, no.valor, limite_maximo)
 
        return esquerda_valida and direita_valida
 
    return validar(raiz, float("-inf"), float("inf"))
