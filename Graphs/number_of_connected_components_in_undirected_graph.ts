// ---------------------------------------------------------------------------
// 323. Number of Connected Components in an Undirected Graph (Premium)
// https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/
//
// Versão em TypeScript de number_of_connected_components_in_undirected_graph.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário de vizinhos vira um array de
// listas (as chaves já são 0..n - 1).
//
// Tempo: O(n + e)   (e = quantidade de arestas)
// Espaço: O(n + e)
// ---------------------------------------------------------------------------
export class Solucao {
    countComponents(n: number, edges: number[][]): number {
        const vizinhos: number[][] = Array.from({ length: n }, () => []);
        for (const [noA, noB] of edges) {
            vizinhos[noA].push(noB);
            vizinhos[noB].push(noA);
        }

        const visitados = new Set<number>();
        let quantidadeComponentes = 0;

        const visitarComponente = (no: number): void => {
            const nosAVisitar: number[] = [no];

            while (nosAVisitar.length > 0) {
                const noAtual = nosAVisitar.pop()!;

                if (visitados.has(noAtual)) {
                    continue;
                }

                visitados.add(noAtual);
                nosAVisitar.push(...vizinhos[noAtual]);
            }
        };

        for (let no = 0; no < n; no++) {
            if (!visitados.has(no)) {
                // Achou um nó fora de qualquer componente já contado
                quantidadeComponentes += 1;
                visitarComponente(no);
            }
        }

        return quantidadeComponentes;
    }
}
