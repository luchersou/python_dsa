// ---------------------------------------------------------------------------
// 347. Top K Frequent Elements
// https://leetcode.com/problems/top-k-frequent-elements/
//
// Versão em TypeScript de top_k_frequent_elements.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: não há Counter.most_common; topKFrequent
// faz o mesmo que ele faz por dentro (heapq.nlargest): um min-heap (por
// frequência) de tamanho no máximo k, usando o MinHeap de _shared. Quem sobra
// no heap são os k mais frequentes. A contagem usa Map<number, number>.
//
// Tempo: topKFrequent: O(n + m log k); topKFrequentOtimizado: O(n)
//   (m = quantidade de valores distintos)
// Espaço: topKFrequent: O(m); topKFrequentOtimizado: O(n)
// ---------------------------------------------------------------------------

import { MinHeap } from "../_shared/min_heap.ts";

function contar(nums: number[]): Map<number, number> {
    const contagem = new Map<number, number>();
    for (const numero of nums) {
        contagem.set(numero, (contagem.get(numero) ?? 0) + 1);
    }
    return contagem;
}

export function topKFrequent(nums: number[], k: number): number[] {
    const contagem = contar(nums);

    // Pega os k elementos com maior frequência: o heap guarda [numero, freq]
    // e o de menor frequência fica no topo, pronto para ser descartado
    const maisComuns = new MinHeap<[number, number]>((a, b) => a[1] - b[1]);
    for (const [numero, freq] of contagem) {
        if (maisComuns.tamanho() < k) {
            maisComuns.inserir([numero, freq]);
        } else {
            maisComuns.inserirERemover([numero, freq]);
        }
    }

    const resultado: number[] = [];
    while (!maisComuns.estaVazio()) {
        resultado.push(maisComuns.remover()![0]);
    }
    // O heap sai da menor para a maior frequência; invertemos para ficar
    // na mesma ordem do most_common (mais frequente primeiro)
    return resultado.reverse();
}

export function topKFrequentOtimizado(nums: number[], k: number): number[] {
    const contagem = contar(nums);

    // baldes[f] = números que aparecem exatamente f vezes
    const baldes: number[][] = Array.from({ length: nums.length + 1 }, (): number[] => []);
    for (const [numero, freq] of contagem) {
        baldes[freq].push(numero);
    }

    // Percorre das maiores frequências para as menores até juntar k números
    const resultado: number[] = [];
    for (let freq = baldes.length - 1; freq > 0; freq--) {
        for (const numero of baldes[freq]) {
            resultado.push(numero);
            if (resultado.length === k) {
                return resultado;
            }
        }
    }
    return resultado;
}
