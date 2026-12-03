// ---------------------------------------------------------------------------
// 261. Graph Valid Tree (Premium)
// https://leetcode.com/problems/graph-valid-tree/
//
// Versão em TypeScript de graph_valid_tree.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário de vizinhos vira um array de
// listas (as chaves já são 0..n - 1).
//
// Tempo: O(n)   (após a checagem, há exatamente n - 1 arestas)
// Espaço: O(n)
// ---------------------------------------------------------------------------
export class Solucao {
    validTree(n: number, edges: number[][]): boolean {
        // Uma árvore com n nós tem exatamente n - 1 arestas
        if (edges.length !== n - 1) {
            return false;
        }

        const vizinhos: number[][] = Array.from({ length: n }, () => []);
        for (const [noA, noB] of edges) {
            vizinhos[noA].push(noB);
            vizinhos[noB].push(noA);
        }

        const visitados = new Set<number>();
        const nosAVisitar: number[] = [0];

        while (nosAVisitar.length > 0) {
            const noAtual = nosAVisitar.pop()!;

            if (visitados.has(noAtual)) {
                continue;
            }

            visitados.add(noAtual);
            nosAVisitar.push(...vizinhos[noAtual]);
        }

        // Se todos os nós foram alcançados, o grafo é conexo
        return visitados.size === n;
    }
}
