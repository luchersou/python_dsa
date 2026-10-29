# ---------------------------------------------------------------------------
# 23. Merge k Sorted Lists
# https://leetcode.com/problems/merge-k-sorted-lists/
#
# Problema: dado um array de k listas encadeadas, cada uma ordenada de forma
# crescente, mesclar todas em uma única lista ordenada e retorná-la.
#
# Exemplo:
#   Entrada: lists = [[1,4,5],[1,3,4],[2,6]]
#   Saída: [1,1,2,3,4,4,5,6]
#   Explicação: as listas são [1->4->5, 1->3->4, 2->6]; mesclando tudo
#   numa lista ordenada: 1->1->2->3->4->4->5->6.
#
# Abordagem: colocamos a cabeça de cada lista num min-heap. Sempre tiramos o
# menor, penduramos no resultado e colocamos no heap o próximo nó daquela
# lista. O índice da lista entra na tupla como desempate, porque nós não
# podem ser comparados entre si.
#
# Tempo: O(N log k)   (N = total de nós, k = quantidade de listas)
# Espaço: O(k)
# ---------------------------------------------------------------------------

import heapq


class No:
    def __init__(self, valor=0, proximo=None):
        self.valor = valor
        self.proximo = proximo


def mesclar_k_listas(listas: list[No]) -> No:
    heap_minimo = []

    for indice_lista, cabeca in enumerate(listas):
        if cabeca is not None:
            heapq.heappush(heap_minimo, (cabeca.valor, indice_lista, cabeca))

    no_ficticio = No()
    atual = no_ficticio

    while heap_minimo:
        _, indice_lista, menor_no = heapq.heappop(heap_minimo)
        atual.proximo = menor_no
        atual = atual.proximo

        if menor_no.proximo is not None:
            heapq.heappush(heap_minimo, (menor_no.proximo.valor, indice_lista, menor_no.proximo))

    return no_ficticio.proximo
