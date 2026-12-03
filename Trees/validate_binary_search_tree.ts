// ---------------------------------------------------------------------------
// 98. Validate Binary Search Tree
// https://leetcode.com/problems/validate-binary-search-tree/
//
// Versão em TypeScript de validate_binary_search_tree.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o .py não define a classe do nó; aqui ela
// é declarada para tipar os parâmetros. A comparação encadeada
// 'a < x < b' vira 'a < x && x < b'; float("inf") vira Infinity.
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

export function eArvoreBuscaValida(raiz: No | null): boolean {
    // Cada nó precisa respeitar TODOS os ancestrais: o intervalo
    // (limiteMinimo, limiteMaximo) vai se estreitando na descida.
    function validar(no: No | null, limiteMinimo: number, limiteMaximo: number): boolean {
        if (no === null) {
            return true;
        }

        if (!(limiteMinimo < no.valor && no.valor < limiteMaximo)) {
            return false;
        }

        const esquerdaValida = validar(no.esquerda, limiteMinimo, no.valor);
        const direitaValida = validar(no.direita, no.valor, limiteMaximo);

        return esquerdaValida && direitaValida;
    }

    return validar(raiz, -Infinity, Infinity);
}
