// ---------------------------------------------------------------------------
// 25. Reverse Nodes in k-Group
// https://leetcode.com/problems/reverse-nodes-in-k-group/
//
// Versão em TypeScript de reverse_nodes_in_k_group.py (problema, exemplo e abordagem estão lá).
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

export function inverterEmGrupos(cabeca: No | null, k: number): No | null {
    const noFicticio = new No(0, cabeca);
    let antesDoGrupo: No = noFicticio;

    while (true) {
        // Encontra o k-ésimo nó do grupo atual
        let fimDoGrupo: No | null = antesDoGrupo;
        for (let i = 0; i < k; i++) {
            fimDoGrupo = fimDoGrupo.proximo;
            if (fimDoGrupo === null) {
                return noFicticio.proximo;
            }
        }

        // Aqui fimDoGrupo nunca é null (o laço acima retornaria antes)
        const fimConfirmado: No = fimDoGrupo;
        const depoisDoGrupo = fimConfirmado.proximo;

        // Inverte o grupo; o primeiro nó passa a apontar para depoisDoGrupo
        let anterior: No | null = depoisDoGrupo;
        let atual: No | null = antesDoGrupo.proximo;
        while (atual !== depoisDoGrupo) {
            const noAtual: No = atual!;
            const proximoNo = noAtual.proximo;
            noAtual.proximo = anterior;
            anterior = noAtual;
            atual = proximoNo;
        }

        // O antigo primeiro do grupo agora é o último
        const inicioAntigo: No = antesDoGrupo.proximo!;
        antesDoGrupo.proximo = fimConfirmado;
        antesDoGrupo = inicioAntigo;
    }
}
