// ---------------------------------------------------------------------------
// 235. Lowest Common Ancestor of a Binary Search Tree
// https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
//
// Versão em TypeScript de lowest_common_ancestor_of_bst.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o .py não define a classe do nó; aqui ela
// é declarada para tipar os parâmetros.
//
// Tempo: O(h)   (h = altura da árvore)
// Espaço: O(1)   (iterativo, sem pilha de recursão)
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

export function menorAncestralComumBst(raiz: No | null, p: No, q: No): No | null {
    let noAtual: No | null = raiz;

    while (noAtual !== null) {
        if (p.valor < noAtual.valor && q.valor < noAtual.valor) {
            // Os dois são menores: o LCA está à esquerda
            noAtual = noAtual.esquerda;
        } else if (p.valor > noAtual.valor && q.valor > noAtual.valor) {
            // Os dois são maiores: o LCA está à direita
            noAtual = noAtual.direita;
        } else {
            // Os caminhos até p e q se separam aqui
            return noAtual;
        }
    }

    return null;
}
