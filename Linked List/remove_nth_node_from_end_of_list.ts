// ---------------------------------------------------------------------------
// 19. Remove Nth Node From End of List
// https://leetcode.com/problems/remove-nth-node-from-end-of-list/
//
// Versão em TypeScript de remove_nth_node_from_end_of_list.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o nó fictício usa o valor padrão 0 no
// lugar de None; como n é válido (1 <= n <= tamanho), os avanços usam '!'.
//
// Tempo: O(L)   (L = tamanho da lista)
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

export function removerEnesimoDoFim(cabeca: No | null, n: number): No | null {
    const noFicticio = new No(0, cabeca);
    let ponteiroFrente: No = noFicticio;
    let ponteiroTras: No = noFicticio;

    // avança o ponteiro da frente n posições
    for (let i = 0; i < n; i++) {
        ponteiroFrente = ponteiroFrente.proximo!;
    }

    // move os dois juntos até o da frente chegar no último nó
    while (ponteiroFrente.proximo !== null) {
        ponteiroFrente = ponteiroFrente.proximo;
        ponteiroTras = ponteiroTras.proximo!;
    }

    // ponteiroTras agora está logo antes do nó a ser removido
    ponteiroTras.proximo = ponteiroTras.proximo!.proximo;

    return noFicticio.proximo;
}
