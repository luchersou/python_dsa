# ---------------------------------------------------------------------------
# 24. Swap Nodes in Pairs
# https://leetcode.com/problems/swap-nodes-in-pairs/
#
# Problema: troca os nós em pares adjacentes e retorna a cabeça, sem alterar
# os valores (apenas os próprios nós mudam de lugar).
#
# Exemplo:
#   Entrada: head = [1,2,3,4]
#   Saída: [2,1,4,3]
#
# Abordagem: usar um nó fictício antes da cabeça e, para cada par de nós,
# religar as três setas necessárias (fictício/anterior -> segundo,
# segundo -> primeiro, primeiro -> resto da lista).
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------

class No:
    def __init__(self, valor=0, proximo=None):
        self.valor = valor
        self.proximo = proximo


def trocar_pares(cabeca: No) -> No:
    no_fictício = No(valor=None, proximo=cabeca)
    no_anterior_ao_par = no_fictício

    while no_anterior_ao_par.proximo is not None and no_anterior_ao_par.proximo.proximo is not None:
        primeiro = no_anterior_ao_par.proximo
        segundo = primeiro.proximo

        # religa as setas para trocar a ordem do par
        primeiro.proximo = segundo.proximo
        segundo.proximo = primeiro
        no_anterior_ao_par.proximo = segundo

        # avança para o próximo par
        no_anterior_ao_par = primeiro

    return no_fictício.proximo
