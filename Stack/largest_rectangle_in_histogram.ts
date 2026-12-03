// ---------------------------------------------------------------------------
// 84. Largest Rectangle in Histogram
// https://leetcode.com/problems/largest-rectangle-in-histogram/
//
// Versão em TypeScript de largest_rectangle_in_histogram.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: as tuplas (indice_inicial, altura) viram
// arrays [number, number]; como Array.pop retorna undefined com a pilha
// vazia, o topo é lido antes do pop.
//
// Tempo: O(n)
// Espaço: O(n)
// ---------------------------------------------------------------------------
export function largestRectangleArea(heights: number[]): number {
    let maiorArea = 0;
    const pilha: [number, number][] = []; // cada elemento é [indiceInicial, altura]

    for (let indiceAtual = 0; indiceAtual < heights.length; indiceAtual++) {
        const alturaAtual = heights[indiceAtual];
        let indiceInicial = indiceAtual;

        // Enquanto a barra atual for menor que o topo da pilha,
        // a barra do topo não consegue mais se expandir para a direita
        while (pilha.length > 0 && pilha[pilha.length - 1][1] > alturaAtual) {
            const [indiceAnterior, alturaAnterior] = pilha[pilha.length - 1];
            pilha.pop();
            const largura = indiceAtual - indiceAnterior;
            maiorArea = Math.max(maiorArea, alturaAnterior * largura);
            indiceInicial = indiceAnterior; // a barra atual "herda" esse início
        }

        pilha.push([indiceInicial, alturaAtual]);
    }

    // Esvazia o que sobrou na pilha: essas barras se estendem até o fim do histograma
    for (const [indiceInicial, altura] of pilha) {
        const largura = heights.length - indiceInicial;
        maiorArea = Math.max(maiorArea, altura * largura);
    }

    return maiorArea;
}
