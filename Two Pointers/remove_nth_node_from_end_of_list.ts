// ---------------------------------------------------------------------------
// 19. Remove Nth Node From End of List
// https://leetcode.com/problems/remove-nth-node-from-end-of-list/
//
// Versão em TypeScript de remove_nth_node_from_end_of_list.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: next é ListNode | null; como o problema
// garante 1 <= n <= tamanho da lista, usamos ! (non-null) onde o Python
// simplesmente confia que o nó existe.
//
// Tempo: O(L)   (L = número de nós da lista)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class ListNode {
    val: number;
    next: ListNode | null;

    constructor(val: number = 0, next: ListNode | null = null) {
        this.val = val;
        this.next = next;
    }
}

export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
    // Nó fantasma facilita remover o próprio head, se for o caso
    const dummy = new ListNode(0, head);

    let rapido: ListNode = dummy;
    let lento: ListNode = dummy;

    // Avança o ponteiro rápido n passos à frente
    for (let passo = 0; passo < n; passo++) {
        rapido = rapido.next!;
    }

    // Move os dois juntos até rapido chegar no fim
    while (rapido.next) {
        rapido = rapido.next;
        lento = lento.next!;
    }

    // 'lento' está logo antes do nó a ser removido
    lento.next = lento.next!.next;

    return dummy.next;
}
