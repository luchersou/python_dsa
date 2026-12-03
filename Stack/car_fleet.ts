// ---------------------------------------------------------------------------
// 853. Car Fleet
// https://leetcode.com/problems/car-fleet/
//
// Versão em TypeScript de car_fleet.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: não há zip nem ordenação de tuplas; os
// pares [posição, velocidade] são montados com map e ordenados com um
// comparador explícito (decrescente por posição e, no empate, por
// velocidade, como sorted(..., reverse=True) faz com tuplas).
//
// Tempo: O(n log n)
// Espaço: O(n)
// ---------------------------------------------------------------------------
export function carFleet(target: number, position: number[], speed: number[]): number {
    const carros: [number, number][] = position
        .map((posicao, i): [number, number] => [posicao, speed[i]])
        .sort((a, b) => b[0] - a[0] || b[1] - a[1]); // do mais próximo ao mais longe do alvo
    const pilhaTempos: number[] = []; // tempo de chegada de cada pelotão já formado

    for (const [posicaoAtual, velocidadeAtual] of carros) {
        const tempoParaChegar = (target - posicaoAtual) / velocidadeAtual;

        // Se o carro atual é mais lento (leva mais tempo) que o pelotão da frente,
        // ele não alcança: forma um novo pelotão
        if (pilhaTempos.length === 0 || tempoParaChegar > pilhaTempos[pilhaTempos.length - 1]) {
            pilhaTempos.push(tempoParaChegar);
        }
        // Caso contrário, ele alcança o pelotão da frente e "gruda" nele
        // (não faz nada, pois já pertence ao pelotão cujo tempo está no topo)
    }

    return pilhaTempos.length;
}
