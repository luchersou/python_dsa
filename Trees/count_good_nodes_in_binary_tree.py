# ---------------------------------------------------------------------------
# 1448. Count Good Nodes in Binary Tree
# https://leetcode.com/problems/count-good-nodes-in-binary-tree/
#
# Problema: Um nó X é "bom" se no caminho da raiz até X não há nenhum nó com
# valor maior que o de X. Dada a raiz de uma árvore binária, retorne a
# quantidade de nós bons.
#
# Exemplo:
#   Entrada: root = [3,1,4,3,null,1,5]
#   Saída: 4
#   Explicação: A raiz (3) é sempre boa. O nó 4 -> (3,4), o nó 5 -> (3,4,5)
#   e o nó 3 -> (3,1,3) também são o maior valor em seus caminhos.
#
# Abordagem: DFS descendo pela árvore e carregando o maior valor visto no
# caminho (maior_ate_aqui). Se o valor do nó >= maior_ate_aqui, ele é bom;
# atualizamos o máximo e somamos os bons das subárvores esquerda e direita.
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
 
 
def contar_nos_bons(raiz):
    def contar(no, maior_ate_aqui):
        if no is None:
            return 0
 
        no_e_bom = 1 if no.valor >= maior_ate_aqui else 0
 
        novo_maior = max(maior_ate_aqui, no.valor)
 
        bons_na_esquerda = contar(no.esquerda, novo_maior)
        bons_na_direita = contar(no.direita, novo_maior)
 
        return no_e_bom + bons_na_esquerda + bons_na_direita
 
    return contar(raiz, float("-inf"))
