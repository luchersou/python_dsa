// ---------------------------------------------------------------------------
// 104. Maximum Depth of Binary Tree
// https://leetcode.com/problems/maximum-depth-of-binary-tree/
//
// Versão em TypeScript de maximum_depth_of_binary_tree.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)   (n = número de nós)
// Espaço: O(h)   (h = altura da árvore, pilha de recursão)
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

export function profundidadeMaxima(raiz: No | null): number {
    if (raiz === null) {
        return 0;
    }

    const profundidadeEsquerda = profundidadeMaxima(raiz.esquerda);
    const profundidadeDireita = profundidadeMaxima(raiz.direita);

    return 1 + Math.max(profundidadeEsquerda, profundidadeDireita);
}
