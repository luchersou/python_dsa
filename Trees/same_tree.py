# ---------------------------------------------------------------------------
# 100. Same Tree
# https://leetcode.com/problems/same-tree/
#
# Problema: Dadas as raízes de duas árvores binárias p e q, verifique se são
# iguais: mesma estrutura e os mesmos valores em cada posição.
#
# Exemplo:
#   Entrada: p = [1,2,3], q = [1,2,3]
#   Saída: true
#
# Abordagem: Recursão comparando os nós em paralelo: dois vazios são iguais;
# um vazio e outro não, ou valores diferentes, são diferentes; senão, as
# subárvores esquerdas e as direitas também precisam ser iguais.
#
# Tempo: O(n)   (n = número de nós da menor árvore)
# Espaço: O(h)   (h = altura da menor árvore, pilha de recursão)
# ---------------------------------------------------------------------------


class No:
    """Nó de uma árvore binária."""
 
    def __init__(self, valor=0, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita
        

def sao_iguais(raiz1, raiz2):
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
