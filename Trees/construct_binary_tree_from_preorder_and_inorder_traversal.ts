// ---------------------------------------------------------------------------
// 105. Construct Binary Tree from Preorder and Inorder Traversal
// https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
//
// Versão em TypeScript de construct_binary_tree_from_preorder_and_inorder_traversal.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário vira Map<number, number>; o
// 'nonlocal ponteiro_preordem' vira uma variável 'let' capturada pela closure.
//
// Tempo: O(n)   (n = número de nós)
// Espaço: O(n)   (dicionário + pilha de recursão O(h))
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

export function construirArvore(preordem: number[], inordem: number[]): No | null {
    // valor -> índice na in-ordem (evita busca linear a cada chamada)
    const indiceNaInordem = new Map<number, number>();
    inordem.forEach((valor, indice) => {
        indiceNaInordem.set(valor, indice);
    });
    let ponteiroPreordem = 0;

    function construir(inicioInordem: number, fimInordem: number): No | null {
        if (inicioInordem > fimInordem) {
            return null;
        }

        // O próximo valor da pré-ordem é a raiz da (sub)árvore atual
        const valorRaiz = preordem[ponteiroPreordem];
        ponteiroPreordem += 1;

        const raiz = new No(valorRaiz);

        const indiceRaiz = indiceNaInordem.get(valorRaiz)!;

        // À esquerda na in-ordem: subárvore esquerda; à direita: direita
        raiz.esquerda = construir(inicioInordem, indiceRaiz - 1);
        raiz.direita = construir(indiceRaiz + 1, fimInordem);

        return raiz;
    }

    return construir(0, inordem.length - 1);
}
