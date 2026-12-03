// ---------------------------------------------------------------------------
// 42. Trapping Rain Water
// https://leetcode.com/problems/trapping-rain-water/
//
// Versão em TypeScript de trapping_rain_water.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export function trap(altura: number[]): number {
    if (altura.length === 0) {
        return 0;
    }

    let esquerda = 0;
    let direita = altura.length - 1;
    let maxEsquerda = altura[esquerda];
    let maxDireita = altura[direita];
    let aguaTotal = 0;

    while (esquerda < direita) {
        if (maxEsquerda < maxDireita) {
            esquerda++;
            maxEsquerda = Math.max(maxEsquerda, altura[esquerda]);
            aguaTotal += maxEsquerda - altura[esquerda];
        } else {
            direita--;
            maxDireita = Math.max(maxDireita, altura[direita]);
            aguaTotal += maxDireita - altura[direita];
        }
    }

    return aguaTotal;
}
