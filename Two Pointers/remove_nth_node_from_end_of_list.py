# -----------------------------------------------------------------------------
# 19. Remove Nth Node From End of List
# https://leetcode.com/problems/remove-nth-node-from-end-of-list/
#
# Problema: Dado o head de uma lista ligada, remover o n-ésimo nó a partir do
# final e retornar o head da lista resultante.
#
# Exemplo:
#   Entrada: head = [1,2,3,4,5], n = 2
#   Saída: [1,2,3,5]
#
# Abordagem: Nó dummy antes do head e dois ponteiros (rápido e lento): o rápido
# avança n passos e depois os dois andam juntos até o rápido chegar ao último
# nó; o lento fica logo antes do nó a remover.
#
# Tempo: O(L)   (L = número de nós da lista)
# Espaço: O(1)
# -----------------------------------------------------------------------------

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def remove_nth_from_end(head: ListNode, n: int) -> ListNode:
    # Nó fantasma facilita remover o próprio head, se for o caso
    dummy = ListNode(0, head)
    
    rapido = dummy
    lento = dummy
    
    # Avança o ponteiro rápido n passos à frente
    for _ in range(n):
        rapido = rapido.next
    
    # Move os dois juntos até rapido chegar no fim
    while rapido.next:
        rapido = rapido.next
        lento = lento.next
    
    # 'lento' está logo antes do nó a ser removido
    lento.next = lento.next.next
    
    return dummy.next
