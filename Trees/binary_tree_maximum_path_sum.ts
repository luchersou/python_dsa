// ---------------------------------------------------------------------------
// 124. Binary Tree Maximum Path Sum
// https://leetcode.com/problems/binary-tree-maximum-path-sum/
//
// Versão em TypeScript de binary_tree_maximum_path_sum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o 'nonlocal maior_soma' vira uma variável
// 'let' capturada pela closure; float("-inf") vira -Infinity.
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

export function somaMaximaDoCaminho(raiz: No | null): number {
    let maiorSoma = -Infinity;

    function ganhoMaximo(no: No | null): number {
        if (no === null) {
            return 0;
        }

        // Ganhos negativos são trocados por 0 (ignorados)
        const ganhoEsquerda = Math.max(0, ganhoMaximo(no.esquerda));
        const ganhoDireita = Math.max(0, ganhoMaximo(no.direita));

        // Caminho que usa este nó como "topo"
        const somaPassandoPeloNo = no.valor + ganhoEsquerda + ganhoDireita;
        maiorSoma = Math.max(maiorSoma, somaPassandoPeloNo);

        // Ao pai, só pode seguir UM lado (senão o caminho se bifurcaria)
        return no.valor + Math.max(ganhoEsquerda, ganhoDireita);
    }

    ganhoMaximo(raiz);
    return maiorSoma;
}
