// ---------------------------------------------------------------------------
// 199. Binary Tree Right Side View
// https://leetcode.com/problems/binary-tree-right-side-view/
//
// Versão em TypeScript de binary_tree_right_side_view.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: no lugar de deque.popleft() (Array.shift()
// seria O(n) por chamada), cada nível é um array próprio: percorremos o nível
// atual e montamos o próximo nível num array novo.
//
// Tempo: O(n)   (n = número de nós; cada nó é visitado uma vez)
// Espaço: O(n)   (no pior caso, a fila guarda um nível inteiro)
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

export function visaoLadoDireito(raiz: No | null): number[] {
    if (raiz === null) {
        return [];
    }

    const visao: number[] = [];
    let nivelAtual: No[] = [raiz];

    while (nivelAtual.length > 0) {
        const tamanhoDoNivel = nivelAtual.length;
        const proximoNivel: No[] = [];

        for (let posicao = 0; posicao < tamanhoDoNivel; posicao++) {
            const noAtual = nivelAtual[posicao];

            // O último nó do nível é o mais à direita
            const eUltimoDoNivel = posicao === tamanhoDoNivel - 1;
            if (eUltimoDoNivel) {
                visao.push(noAtual.valor);
            }

            if (noAtual.esquerda !== null) {
                proximoNivel.push(noAtual.esquerda);
            }
            if (noAtual.direita !== null) {
                proximoNivel.push(noAtual.direita);
            }
        }

        nivelAtual = proximoNivel;
    }

    return visao;
}
