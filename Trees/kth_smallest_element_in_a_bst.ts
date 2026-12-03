// ---------------------------------------------------------------------------
// 230. Kth Smallest Element in a BST
// https://leetcode.com/problems/kth-smallest-element-in-a-bst/
//
// Versão em TypeScript de kth_smallest_element_in_a_bst.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(h + k)   (h = altura da árvore; desce até o menor e visita k nós)
// Espaço: O(h)   (a pilha guarda no máximo um caminho raiz -> folha)
// ---------------------------------------------------------------------------

// Nó de uma árvore binária.
export class No {
    valor: number;
    esquerda: No | null;
    direita: No | null;

    constructor(valor: number = 0, esquerda: No | null = null, direita: No | null = null) {
        this.valor = valor;
        this.esquerda = esquerda;
        this.direita = direita;
    }
}

export function kEsimoMenorElemento(raiz: No | null, k: number): number | null {
    const pilha: No[] = [];
    let noAtual: No | null = raiz;
    let quantidadeVisitada = 0;

    while (pilha.length > 0 || noAtual !== null) {
        // Desce tudo à esquerda
        while (noAtual !== null) {
            pilha.push(noAtual);
            noAtual = noAtual.esquerda;
        }

        // Desempilha e conta (visita em ordem crescente)
        const visitado: No = pilha.pop()!;
        quantidadeVisitada += 1;

        if (quantidadeVisitada === k) {
            return visitado.valor;
        }

        // Vai para a direita
        noAtual = visitado.direita;
    }

    return null;
}
