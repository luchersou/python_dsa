// ---------------------------------------------------------------------------
// 210. Course Schedule II
// https://leetcode.com/problems/course-schedule-ii/
//
// Versão em TypeScript de course_schedule_ii.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário matéria -> dependentes vira
// um array de listas; a deque vira array com índice do início da fila (em
// vez de Array.shift()).
//
// Tempo: O(V + E)   (V = numCourses, E = prerequisites.length)
// Espaço: O(V + E)
// ---------------------------------------------------------------------------
export class Solucao {
    findOrder(numCourses: number, prerequisites: number[][]): number[] {
        const materiasDependentes: number[][] = Array.from({ length: numCourses }, () => []);
        const preRequisitosPendentes: number[] = new Array<number>(numCourses).fill(0);

        for (const [materia, preRequisito] of prerequisites) {
            materiasDependentes[preRequisito].push(materia);
            preRequisitosPendentes[materia] += 1;
        }

        // Começa pelas matérias que não exigem nenhum pré-requisito
        const filaDeDisponiveis: number[] = [];
        for (let materia = 0; materia < numCourses; materia++) {
            if (preRequisitosPendentes[materia] === 0) {
                filaDeDisponiveis.push(materia);
            }
        }
        let inicioDaFila = 0;

        const ordemDosCursos: number[] = [];

        while (inicioDaFila < filaDeDisponiveis.length) {
            const materia = filaDeDisponiveis[inicioDaFila];
            inicioDaFila += 1;
            ordemDosCursos.push(materia);

            for (const materiaDependente of materiasDependentes[materia]) {
                preRequisitosPendentes[materiaDependente] -= 1;

                // Todos os pré-requisitos dela foram cumpridos
                if (preRequisitosPendentes[materiaDependente] === 0) {
                    filaDeDisponiveis.push(materiaDependente);
                }
            }
        }

        // Se alguma matéria ficou de fora, havia um ciclo
        if (ordemDosCursos.length < numCourses) {
            return [];
        }

        return ordemDosCursos;
    }
}
