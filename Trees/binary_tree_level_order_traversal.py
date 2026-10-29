# ---------------------------------------------------------------------------
# 102. Binary Tree Level Order Traversal
# https://leetcode.com/problems/binary-tree-level-order-traversal/
#
# Problema: Dada a raiz de uma árvore binária, retorne os valores dos nós
# percorridos nível por nível (da esquerda para a direita, nível a nível).
#
# Exemplo:
#   Entrada: root = [3,9,20,null,null,15,7]
#   Saída: [[3],[9,20],[15,7]]
#
# Abordagem: BFS com uma fila. Em cada volta do laço externo, processamos
# exatamente os nós do nível atual (guardando quantos são antes de começar
# a esvaziar a fila).
#
# Tempo: O(n)   (n = número de nós)
# Espaço: O(n)   (no pior caso, o último nível tem até metade dos nós)
# ---------------------------------------------------------------------------

from collections import deque


class No:
    """Nó de uma árvore binária."""

    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita


def travessia_em_nivel(raiz):
    if raiz is None:
        return []
 
    resultado = []
    fila = deque([raiz])
 
    while fila:
        tamanho_do_nivel = len(fila)
        valores_do_nivel = []
 
        for _ in range(tamanho_do_nivel):
            no_atual = fila.popleft()
            valores_do_nivel.append(no_atual.valor)
 
            if no_atual.esquerda is not None:
                fila.append(no_atual.esquerda)
            if no_atual.direita is not None:
                fila.append(no_atual.direita)
 
        resultado.append(valores_do_nivel)
 
    return resultado
