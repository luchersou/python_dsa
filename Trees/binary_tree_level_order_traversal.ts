// ---------------------------------------------------------------------------
// 102. Binary Tree Level Order Traversal
// https://leetcode.com/problems/binary-tree-level-order-traversal/
//
// Versão em TypeScript de binary_tree_level_order_traversal.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: no lugar de deque.popleft() (Array.shift()
// seria O(n) por chamada), cada nível é um array próprio: percorremos o nível
// atual e montamos o próximo nível num array novo.
//
// Tempo: O(n)   (n = número de nós)
// Espaço: O(n)   (no pior caso, o último nível tem até metade dos nós)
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

export function travessiaEmNivel(raiz: No | null): number[][] {
    if (raiz === null) {
        return [];
    }

    const resultado: number[][] = [];
    let nivelAtual: No[] = [raiz];

    while (nivelAtual.length > 0) {
        // Processamos exatamente os nós do nível atual
        const valoresDoNivel: number[] = [];
        const proximoNivel: No[] = [];

        for (const noAtual of nivelAtual) {
            valoresDoNivel.push(noAtual.valor);

            if (noAtual.esquerda !== null) {
                proximoNivel.push(noAtual.esquerda);
            }
            if (noAtual.direita !== null) {
                proximoNivel.push(noAtual.direita);
            }
        }

        resultado.push(valoresDoNivel);
        nivelAtual = proximoNivel;
    }

    return resultado;
}
