// ---------------------------------------------------------------------------
// 133. Clone Graph
// https://leetcode.com/problems/clone-graph/
//
// Versão em TypeScript de clone_graph.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário original -> clone vira um
// Map<No, No> (chave pela referência do objeto).
//
// Tempo: O(V + E)   (V = nós, E = arestas)
// Espaço: O(V)   (Map + pilha de recursão)
// ---------------------------------------------------------------------------
export class No {
    val: number;
    neighbors: No[];

    constructor(val: number = 0, neighbors: No[] | null = null) {
        this.val = val;
        this.neighbors = neighbors !== null ? neighbors : [];
    }
}

export class Solucao {
    cloneGraph(node: No | null): No | null {
        if (node === null) {
            return null;
        }

        const nosOriginaisParaClones = new Map<No, No>();

        const clonar = (noOriginal: No): No => {
            const jaClonado = nosOriginaisParaClones.get(noOriginal);
            if (jaClonado !== undefined) {
                return jaClonado;
            }

            const noClonado = new No(noOriginal.val);
            nosOriginaisParaClones.set(noOriginal, noClonado);

            for (const vizinho of noOriginal.neighbors) {
                noClonado.neighbors.push(clonar(vizinho));
            }

            return noClonado;
        };

        return clonar(node);
    }
}
