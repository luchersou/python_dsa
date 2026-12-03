// ---------------------------------------------------------------------------
// 11. Container With Most Water
// https://leetcode.com/problems/container-with-most-water/
//
// Versão em TypeScript de container_with_most_water.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export function maxArea(altura: number[]): number {
    let esquerda = 0;
    let direita = altura.length - 1;
    let maiorArea = 0;

    while (esquerda < direita) {
        const largura = direita - esquerda;
        const alturaLimite = Math.min(altura[esquerda], altura[direita]);
        const areaAtual = largura * alturaLimite;

        maiorArea = Math.max(maiorArea, areaAtual);

        // Move o ponteiro da menor altura — é o único que pode melhorar
        if (altura[esquerda] < altura[direita]) {
            esquerda++;
        } else {
            direita--;
        }
    }

    return maiorArea;
}
