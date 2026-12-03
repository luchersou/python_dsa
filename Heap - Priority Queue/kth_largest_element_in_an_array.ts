// ---------------------------------------------------------------------------
// 215. Kth Largest Element in an Array
// https://leetcode.com/problems/kth-largest-element-in-an-array/
//
// Versão em TypeScript de kth_largest_element_in_an_array.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: MinHeap de _shared no lugar de heapq;
// random.randint vira Math.random.
//
// Tempo: encontrarKthMaior: O(n log k);
//        encontrarKthMaiorOtimizado: O(n) médio (O(n²) no pior caso)
// Espaço: encontrarKthMaior: O(k); encontrarKthMaiorOtimizado: O(1)
// ---------------------------------------------------------------------------
import { MinHeap } from "../_shared/min_heap.ts";

export class Solucao {
    encontrarKthMaior(numeros: number[], k: number): number {
        const heapMinimo = new MinHeap<number>((a, b) => a - b);

        for (const numero of numeros) {
            heapMinimo.inserir(numero);

            if (heapMinimo.tamanho() > k) {
                heapMinimo.remover();
            }
        }

        return heapMinimo.topo()!;
    }

    encontrarKthMaiorOtimizado(numeros: number[], k: number): number {
        // o k-ésimo maior é quem ocuparia a posição n - k se ordenássemos
        const alvo = numeros.length - k;
        let esquerda = 0;
        let direita = numeros.length - 1;

        while (true) {
            const pivo = numeros[esquerda + Math.floor(Math.random() * (direita - esquerda + 1))];

            // partição em 3 vias:
            // [esquerda, menores) < pivo | [menores, i) == pivo | (maiores, direita] > pivo
            let menores = esquerda;
            let i = esquerda;
            let maiores = direita;
            while (i <= maiores) {
                if (numeros[i] < pivo) {
                    [numeros[menores], numeros[i]] = [numeros[i], numeros[menores]];
                    menores += 1;
                    i += 1;
                } else if (numeros[i] > pivo) {
                    [numeros[i], numeros[maiores]] = [numeros[maiores], numeros[i]];
                    maiores -= 1;
                } else {
                    i += 1;
                }
            }

            if (alvo < menores) {
                direita = menores - 1; // continua só na parte dos menores
            } else if (alvo > maiores) {
                esquerda = maiores + 1; // continua só na parte dos maiores
            } else {
                return pivo; // o alvo caiu no bloco igual ao pivô
            }
        }
    }
}
