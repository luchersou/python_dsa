# ---------------------------------------------------------------------------
# 206. Reverse Linked List
# https://leetcode.com/problems/reverse-linked-list/
#
# Problema: inverte a lista encadeada e retorna a nova cabeça.
#
# Exemplo:
#   Entrada: head = [1,2,3,4,5]
#   Saída: [5,4,3,2,1]
#
# Abordagem: caminhar pela lista trocando a direção das setas (proximo) uma a
# uma, guardando sempre o nó anterior.
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------

class No:
    def __init__(self, valor=0, proximo=None):
        self.valor = valor
        self.proximo = proximo


def inverter_lista(cabeca: No) -> No:
    anterior = None
    atual = cabeca

    while atual is not None:
        proximo_no = atual.proximo  # guarda o próximo antes de perder a referência
        atual.proximo = anterior    # inverte a seta
        anterior = atual            # avança o "anterior"
        atual = proximo_no          # avança o "atual"

    return anterior  # anterior é a nova cabeça
