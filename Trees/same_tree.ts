// ---------------------------------------------------------------------------
// 100. Same Tree
// https://leetcode.com/problems/same-tree/
//
// Versão em TypeScript de same_tree.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)   (n = número de nós da menor árvore)
// Espaço: O(h)   (h = altura da menor árvore, pilha de recursão)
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

export function saoIguais(raiz1: No | null, raiz2: No | null): boolean {
    if (raiz1 === null && raiz2 === null) {
        return true;
    }

    if (raiz1 === null || raiz2 === null) {
        return false;
    }

    if (raiz1.valor !== raiz2.valor) {
        return false;
    }

    return (
        saoIguais(raiz1.esquerda, raiz2.esquerda)
        && saoIguais(raiz1.direita, raiz2.direita)
    );
}
