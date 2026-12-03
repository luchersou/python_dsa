// ---------------------------------------------------------------------------
// 206. Reverse Linked List
// https://leetcode.com/problems/reverse-linked-list/
//
// Versão em TypeScript de reverse_linked_list.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class No {
    valor: number;
    proximo: No | null;

    constructor(valor: number = 0, proximo: No | null = null) {
        this.valor = valor;
        this.proximo = proximo;
    }
}

export function inverterLista(cabeca: No | null): No | null {
    let anterior: No | null = null;
    let atual: No | null = cabeca;

    while (atual !== null) {
        const proximoNo: No | null = atual.proximo; // guarda o próximo antes de perder a referência
        atual.proximo = anterior;                   // inverte a seta
        anterior = atual;                           // avança o "anterior"
        atual = proximoNo;                          // avança o "atual"
    }

    return anterior; // anterior é a nova cabeça
}
