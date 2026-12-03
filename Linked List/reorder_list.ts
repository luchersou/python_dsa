// ---------------------------------------------------------------------------
// 143. Reorder List
// https://leetcode.com/problems/reorder-list/
//
// Versão em TypeScript de reorder_list.py (problema, exemplo e abordagem estão lá).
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

export function reordenarLista(cabeca: No | null): void {
    if (cabeca === null || cabeca.proximo === null) {
        return;
    }

    // PASSO 1: achar o meio
    let lento: No = cabeca;
    let rapido: No = cabeca;
    while (rapido.proximo !== null && rapido.proximo.proximo !== null) {
        lento = lento.proximo!;
        rapido = rapido.proximo.proximo;
    }

    // separa a lista em duas: primeiraMetade e segundaMetade
    let segundaMetade: No | null = lento.proximo;
    lento.proximo = null; // corta a ligação entre as duas metades
    let primeiraMetade: No | null = cabeca;

    // PASSO 2: inverter a segunda metade (mesma lógica do 206. Reverse Linked List)
    let anterior: No | null = null;
    let atual: No | null = segundaMetade;
    while (atual !== null) {
        const proximoNo: No | null = atual.proximo;
        atual.proximo = anterior;
        anterior = atual;
        atual = proximoNo;
    }
    segundaMetade = anterior; // nova cabeça da segunda metade, agora invertida

    // PASSO 3: intercalar primeiraMetade e segundaMetade
    // (a primeira metade tem pelo menos o mesmo tamanho da segunda, então
    // primeiraMetade nunca é null enquanto segundaMetade não for)
    while (segundaMetade !== null) {
        const primeira: No = primeiraMetade!;
        const proximoPrimeira: No | null = primeira.proximo;
        const proximoSegunda: No | null = segundaMetade.proximo;

        primeira.proximo = segundaMetade;
        segundaMetade.proximo = proximoPrimeira;

        primeiraMetade = proximoPrimeira;
        segundaMetade = proximoSegunda;
    }
}
