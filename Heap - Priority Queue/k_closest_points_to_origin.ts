// ---------------------------------------------------------------------------
// 973. K Closest Points to Origin
// https://leetcode.com/problems/k-closest-points-to-origin/
//
// Versão em TypeScript de k_closest_points_to_origin.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: MinHeap de _shared no lugar de heapq, com
// comparador de max-heap pela distância ((a, b) => b[0] - a[0]), então não
// precisa guardar distâncias negativas; random.randint vira Math.random. Como
// o MinHeap não expõe a lista interna, o resultado é montado esvaziando o heap.
//
// Tempo: kPontosMaisProximos: O(n log k);
//        kPontosMaisProximosOtimizado: O(n) médio (O(n²) no pior caso)
//        (n = quantidade de pontos)
// Espaço: kPontosMaisProximos: O(k);
//         kPontosMaisProximosOtimizado: O(1) extra (além do resultado)
// ---------------------------------------------------------------------------
import { MinHeap } from "../_shared/min_heap.ts";

export class Solucao {
    kPontosMaisProximos(pontos: number[][], k: number): number[][] {
        // guarda tuplas (distancia, ponto); o mais distante fica no topo
        const heapMaximo = new MinHeap<[number, number[]]>((a, b) => b[0] - a[0]);

        for (const ponto of pontos) {
            const distancia = this.distanciaAoQuadrado(ponto);
            heapMaximo.inserir([distancia, ponto]);

            if (heapMaximo.tamanho() > k) {
                heapMaximo.remover();
            }
        }

        const resultado: number[][] = [];
        while (!heapMaximo.estaVazio()) {
            resultado.push(heapMaximo.remover()![1]);
        }
        return resultado;
    }

    private distanciaAoQuadrado(ponto: number[]): number {
        const [x, y] = ponto;
        return x ** 2 + y ** 2;
    }

    kPontosMaisProximosOtimizado(pontos: number[][], k: number): number[][] {
        // quickselect: queremos que a posição k - 1 fique com o ponto certo e
        // que todos à esquerda dela sejam mais próximos (ou empatados)
        const alvo = k - 1;
        let esquerda = 0;
        let direita = pontos.length - 1;

        while (esquerda < direita) {
            // pivô aleatório evita o pior caso "fácil"
            const indicePivo = esquerda + Math.floor(Math.random() * (direita - esquerda + 1));
            const distanciaPivo = this.distanciaAoQuadrado(pontos[indicePivo]);

            // partição em 3 vias:
            // [esquerda, menores) < pivô | [menores, i) == pivô | (maiores, direita] > pivô
            let menores = esquerda;
            let i = esquerda;
            let maiores = direita;
            while (i <= maiores) {
                const distancia = this.distanciaAoQuadrado(pontos[i]);
                if (distancia < distanciaPivo) {
                    [pontos[menores], pontos[i]] = [pontos[i], pontos[menores]];
                    menores += 1;
                    i += 1;
                } else if (distancia > distanciaPivo) {
                    [pontos[i], pontos[maiores]] = [pontos[maiores], pontos[i]];
                    maiores -= 1;
                } else {
                    i += 1;
                }
            }

            if (alvo < menores) {
                direita = menores - 1; // o alvo está entre os mais próximos que o pivô
            } else if (alvo > maiores) {
                esquerda = maiores + 1; // o alvo está entre os mais distantes que o pivô
            } else {
                break; // o alvo caiu no bloco igual ao pivô: já está no lugar
            }
        }

        return pontos.slice(0, k);
    }
}
