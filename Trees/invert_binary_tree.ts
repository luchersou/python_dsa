// ---------------------------------------------------------------------------
// 226. Invert Binary Tree
// https://leetcode.com/problems/invert-binary-tree/
//
// Versão em TypeScript de invert_binary_tree.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: a troca 'a, b = b, a' vira desestruturação
// de array.
//
// Tempo: O(n)   (n = número de nós; cada nó é visitado uma vez)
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

export function inverterArvore(raiz: No | null): No | null {
    if (raiz === null) {
        return null;
    }

    [raiz.esquerda, raiz.direita] = [raiz.direita, raiz.esquerda];

    inverterArvore(raiz.esquerda);
    inverterArvore(raiz.direita);

    return raiz;
}
