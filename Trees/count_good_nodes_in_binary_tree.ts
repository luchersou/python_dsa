// ---------------------------------------------------------------------------
// 1448. Count Good Nodes in Binary Tree
// https://leetcode.com/problems/count-good-nodes-in-binary-tree/
//
// Versão em TypeScript de count_good_nodes_in_binary_tree.py (problema, exemplo e abordagem estão lá).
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

export function contarNosBons(raiz: No | null): number {
    // maiorAteAqui = maior valor visto no caminho da raiz até este nó
    function contar(no: No | null, maiorAteAqui: number): number {
        if (no === null) {
            return 0;
        }

        const noEBom = no.valor >= maiorAteAqui ? 1 : 0;

        const novoMaior = Math.max(maiorAteAqui, no.valor);

        const bonsNaEsquerda = contar(no.esquerda, novoMaior);
        const bonsNaDireita = contar(no.direita, novoMaior);

        return noEBom + bonsNaEsquerda + bonsNaDireita;
    }

    return contar(raiz, -Infinity);
}
