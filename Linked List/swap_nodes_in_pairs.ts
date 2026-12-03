// ---------------------------------------------------------------------------
// 24. Swap Nodes in Pairs
// https://leetcode.com/problems/swap-nodes-in-pairs/
//
// Versão em TypeScript de swap_nodes_in_pairs.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o nó fictício usa o valor padrão 0 no
// lugar de None.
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

export function trocarPares(cabeca: No | null): No | null {
    const noFicticio = new No(0, cabeca);
    let noAnteriorAoPar: No = noFicticio;

    while (noAnteriorAoPar.proximo !== null && noAnteriorAoPar.proximo.proximo !== null) {
        const primeiro: No = noAnteriorAoPar.proximo;
        const segundo: No = primeiro.proximo!;

        // religa as setas para trocar a ordem do par
        primeiro.proximo = segundo.proximo;
        segundo.proximo = primeiro;
        noAnteriorAoPar.proximo = segundo;

        // avança para o próximo par
        noAnteriorAoPar = primeiro;
    }

    return noFicticio.proximo;
}
