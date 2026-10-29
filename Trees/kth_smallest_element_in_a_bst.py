# ---------------------------------------------------------------------------
# 230. Kth Smallest Element in a BST
# https://leetcode.com/problems/kth-smallest-element-in-a-bst/
#
# Problema: Dada a raiz de uma árvore binária de busca (BST) e um inteiro k,
# retorne o k-ésimo menor valor (contando a partir de 1) entre os nós.
#
# Exemplo:
#   Entrada: root = [3,1,4,null,2], k = 1
#   Saída: 1
#
# Abordagem: Numa BST, o percurso em ordem (esquerda -> nó -> direita)
# visita os valores em ordem crescente. Fazemos esse percurso iterativo com
# uma pilha (desce tudo à esquerda, desempilha, conta, vai para a direita)
# e PARAMOS assim que o contador chega em k.
#
# Tempo: O(h + k)   (h = altura da árvore; desce até o menor e visita k nós)
# Espaço: O(h)   (a pilha guarda no máximo um caminho raiz -> folha)
# ---------------------------------------------------------------------------


class No:
    """Nó de uma árvore binária."""
 
    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita
 
 
def k_esimo_menor_elemento(raiz, k):
    pilha = []
    no_atual = raiz
    quantidade_visitada = 0
 
    while pilha or no_atual is not None:
        while no_atual is not None:
            pilha.append(no_atual)
            no_atual = no_atual.esquerda
 
        no_atual = pilha.pop()
        quantidade_visitada += 1
 
        if quantidade_visitada == k:
            return no_atual.valor
 
        no_atual = no_atual.direita
 
    return None
