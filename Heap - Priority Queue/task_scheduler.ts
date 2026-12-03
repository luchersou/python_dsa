// ---------------------------------------------------------------------------
// 621. Task Scheduler
// https://leetcode.com/problems/task-scheduler/
//
// Versão em TypeScript de task_scheduler.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Counter vira Map de contagem; MinHeap de
// _shared no lugar de heapq, com comparador de max-heap ((a, b) => b - a),
// então não precisa das contagens negativas; a deque vira array com índice
// do início da fila (em vez de Array.shift(), que é O(n)).
//
// Tempo: menorTempoTotal: O(t + T); menorTempoTotalOtimizado: O(t)
//        (t = quantidade de tarefas, T = tempo total retornado;
//        o heap tem no máximo 26 tarefas distintas)
// Espaço: O(1)   (no máximo 26 tarefas distintas no heap, fila e contagem)
// ---------------------------------------------------------------------------
import { MinHeap } from "../_shared/min_heap.ts";

function contarTarefas(tarefas: string[]): Map<string, number> {
    const contagem = new Map<string, number>();
    for (const tarefa of tarefas) {
        contagem.set(tarefa, (contagem.get(tarefa) ?? 0) + 1);
    }
    return contagem;
}

export class Solucao {
    menorTempoTotal(tarefas: string[], tempoDeEspera: number): number {
        const contagemPorTarefa = contarTarefas(tarefas);

        // max-heap com as contagens (direto pelo comparador)
        const heapMaximo = new MinHeap<number>((a, b) => b - a, [...contagemPorTarefa.values()]);

        // guarda tuplas (contagem_restante, momento_em_que_pode_voltar_ao_heap)
        // fila feita com array + índice do início (em vez de deque)
        const filaDeEspera: [number, number][] = [];
        let inicioDaFila = 0;
        let tempoAtual = 0;

        while (!heapMaximo.estaVazio() || inicioDaFila < filaDeEspera.length) {
            tempoAtual += 1;

            if (!heapMaximo.estaVazio()) {
                const contagemRestante = heapMaximo.remover()! - 1; // executa uma unidade dessa tarefa
                if (contagemRestante > 0) {
                    const momentoDeRetorno = tempoAtual + tempoDeEspera;
                    filaDeEspera.push([contagemRestante, momentoDeRetorno]);
                }
            }

            // tarefas que já cumpriram o tempo de espera voltam para o heap
            if (inicioDaFila < filaDeEspera.length && filaDeEspera[inicioDaFila][1] === tempoAtual) {
                const [contagemRestante] = filaDeEspera[inicioDaFila];
                inicioDaFila += 1;
                heapMaximo.inserir(contagemRestante);
            }
        }

        return tempoAtual;
    }

    menorTempoTotalOtimizado(tarefas: string[], tempoDeEspera: number): number {
        const contagemPorTarefa = contarTarefas(tarefas);

        const maiorFrequencia = Math.max(...contagemPorTarefa.values());
        // quantas tarefas empatam na maior frequência (formam a última rodada)
        let tarefasComMaiorFrequencia = 0;
        for (const contagem of contagemPorTarefa.values()) {
            if (contagem === maiorFrequencia) {
                tarefasComMaiorFrequencia += 1;
            }
        }

        // f - 1 blocos completos de tamanho n + 1, mais a última rodada
        const tempoComOciosidade = (maiorFrequencia - 1) * (tempoDeEspera + 1) + tarefasComMaiorFrequencia;

        // se as tarefas não cabem nos blocos, não sobra ociosidade nenhuma
        return Math.max(tarefas.length, tempoComOciosidade);
    }
}
