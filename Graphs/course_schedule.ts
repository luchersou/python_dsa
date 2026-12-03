// ---------------------------------------------------------------------------
// 207. Course Schedule
// https://leetcode.com/problems/course-schedule/
//
// Versão em TypeScript de course_schedule.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário matéria -> dependentes vira
// um array de listas (as chaves já são 0..numCourses - 1).
//
// Tempo: O(V + E)   (V = numCourses, E = prerequisites.length)
// Espaço: O(V + E)
// ---------------------------------------------------------------------------
export class Solucao {
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
        const materiasDependentes: number[][] = Array.from({ length: numCourses }, () => []);
        for (const [materia, preRequisito] of prerequisites) {
            materiasDependentes[preRequisito].push(materia);
        }

        // 0 = não visitada | 1 = sendo visitada agora (no caminho atual) | 2 = já concluída
        const estadoDaMateria: number[] = new Array<number>(numCourses).fill(0);

        const existeCiclo = (materia: number): boolean => {
            if (estadoDaMateria[materia] === 1) {
                // Encontrou a mesma matéria no caminho atual: ciclo!
                return true;
            }

            if (estadoDaMateria[materia] === 2) {
                // Já foi verificada antes e não gerou ciclo
                return false;
            }

            estadoDaMateria[materia] = 1;

            for (const proximaMateria of materiasDependentes[materia]) {
                if (existeCiclo(proximaMateria)) {
                    return true;
                }
            }

            estadoDaMateria[materia] = 2;
            return false;
        };

        for (let materia = 0; materia < numCourses; materia++) {
            if (existeCiclo(materia)) {
                return false;
            }
        }

        return true;
    }
}
