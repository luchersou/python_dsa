// ---------------------------------------------------------------------------
// 236. Lowest Common Ancestor of a Binary Tree
// https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/
//
// Versão em TypeScript de lowest_common_ancestor_of_a_binary_tree.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a comparação por identidade 'is' vira '==='
// (para objetos, compara referência, não valor).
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

export function menorAncestralComum(raiz: No | null, p: No, q: No): No | null {
    // Se o nó atual é p ou q, ele é a resposta da subárvore
    if (raiz === null || raiz === p || raiz === q) {
        return raiz;
    }

    const achadoEsquerda = menorAncestralComum(raiz.esquerda, p, q);
    const achadoDireita = menorAncestralComum(raiz.direita, p, q);

    // p de um lado e q do outro: o nó atual é o LCA
    if (achadoEsquerda !== null && achadoDireita !== null) {
        return raiz;
    }

    // Os dois do mesmo lado: repassa o que aquele lado achou
    return achadoEsquerda !== null ? achadoEsquerda : achadoDireita;
}
