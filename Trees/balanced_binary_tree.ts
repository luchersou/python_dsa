// ---------------------------------------------------------------------------
// 110. Balanced Binary Tree
// https://leetcode.com/problems/balanced-binary-tree/
//
// Versão em TypeScript de balanced_binary_tree.py (problema, exemplo e abordagem estão lá).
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

export function eBalanceada(raiz: No | null): boolean {
    // Retorna a altura do nó, ou -1 como "sinal de desequilíbrio encontrado"
    function altura(no: No | null): number {
        if (no === null) {
            return 0;
        }

        const alturaEsquerda = altura(no.esquerda);
        if (alturaEsquerda === -1) {
            return -1;
        }

        const alturaDireita = altura(no.direita);
        if (alturaDireita === -1) {
            return -1;
        }

        if (Math.abs(alturaEsquerda - alturaDireita) > 1) {
            return -1;
        }

        return 1 + Math.max(alturaEsquerda, alturaDireita);
    }

    return altura(raiz) !== -1;
}
