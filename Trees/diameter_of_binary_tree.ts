// ---------------------------------------------------------------------------
// 543. Diameter of Binary Tree
// https://leetcode.com/problems/diameter-of-binary-tree/
//
// Versão em TypeScript de diameter_of_binary_tree.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o 'nonlocal maior_diametro' vira uma
// variável 'let' capturada pela closure.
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

export function diametroArvore(raiz: No | null): number {
    let maiorDiametro = 0;

    function altura(no: No | null): number {
        if (no === null) {
            return 0;
        }

        const alturaEsquerda = altura(no.esquerda);
        const alturaDireita = altura(no.direita);

        // Maior caminho que passa por este nó
        maiorDiametro = Math.max(maiorDiametro, alturaEsquerda + alturaDireita);

        return 1 + Math.max(alturaEsquerda, alturaDireita);
    }

    altura(raiz);
    return maiorDiametro;
}
