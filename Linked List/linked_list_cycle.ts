// ---------------------------------------------------------------------------
// 141. Linked List Cycle
// https://leetcode.com/problems/linked-list-cycle/
//
// Versão em TypeScript de linked_list_cycle.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a comparação por identidade 'is' vira '==='
// (para objetos, compara referência).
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

export function temCiclo(cabeca: No | null): boolean {
    let lento: No | null = cabeca;
    let rapido: No | null = cabeca;

    while (rapido !== null && rapido.proximo !== null) {
        // O rápido está sempre à frente, então o lento nunca é null aqui
        lento = lento!.proximo;
        rapido = rapido.proximo.proximo;

        if (lento === rapido) {
            return true;
        }
    }

    return false;
}
