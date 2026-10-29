# ---------------------------------------------------------------------------
# 124. Binary Tree Maximum Path Sum
# https://leetcode.com/problems/binary-tree-maximum-path-sum/
#
# Problema: Um caminho é uma sequência de nós conectados em que cada nó
# aparece no máximo uma vez (não precisa passar pela raiz). Dada a raiz,
# retorne a maior soma de caminho possível (caminho não vazio).
#
# Exemplo:
#   Entrada: root = [1,2,3]
#   Saída: 6
#   Explicação: O caminho ótimo é 2 -> 1 -> 3, com soma 2 + 1 + 3 = 6.
#
# Abordagem: DFS pós-ordem. Para cada nó, (1) a soma do caminho que o usa
# como "topo" (valor + ganho esquerdo + ganho direito) atualiza a resposta;
# (2) a função retorna ao pai o melhor ganho seguindo só UM lado (senão o
# caminho se bifurcaria). Ganhos negativos são trocados por 0 (ignorados).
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
 
 
def soma_maxima_do_caminho(raiz):
    maior_soma = float("-inf")
 
    def ganho_maximo(no):
        nonlocal maior_soma
 
        if no is None:
            return 0
 
        ganho_esquerda = max(0, ganho_maximo(no.esquerda))
        ganho_direita = max(0, ganho_maximo(no.direita))
 
        soma_passando_pelo_no = no.valor + ganho_esquerda + ganho_direita
        maior_soma = max(maior_soma, soma_passando_pelo_no)
 
        return no.valor + max(ganho_esquerda, ganho_direita)
 
    ganho_maximo(raiz)
    return maior_soma
