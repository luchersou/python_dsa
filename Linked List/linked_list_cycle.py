# ---------------------------------------------------------------------------
# 141. Linked List Cycle
# https://leetcode.com/problems/linked-list-cycle/
#
# Problema: dada a cabeça de uma lista encadeada, detectar se ela tem um
# ciclo (algum nó que pode ser alcançado de novo seguindo 'proximo').
#
# Exemplo:
#   Entrada: head = [3,2,0,-4], pos = 1
#   Saída: true
#   Explicação: há um ciclo na lista, onde a cauda se liga ao nó de índice 1.
#
# Abordagem: Tartaruga e Lebre (Floyd): dois ponteiros andando em velocidades
# diferentes. Se houver ciclo, o rápido eventualmente "dá a volta" e encontra
# o lento de novo.
#
# Tempo: O(n)
# Espaço: O(1)
# ---------------------------------------------------------------------------

class No:
    def __init__(self, valor=0, proximo=None):
        self.valor = valor
        self.proximo = proximo


def tem_ciclo(cabeca: No) -> bool:
    lento = cabeca
    rapido = cabeca

    while rapido is not None and rapido.proximo is not None:
        lento = lento.proximo
        rapido = rapido.proximo.proximo

        if lento is rapido:
            return True

    return False
