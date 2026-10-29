# ---------------------------------------------------------------------------
# 207. Course Schedule
# https://leetcode.com/problems/course-schedule/
#
# Problema: Há numCourses matérias (0 a numCourses - 1) e uma lista de
# pré-requisitos [a, b] (para cursar a, é preciso cursar b antes). Retornar
# true se for possível concluir todas as matérias.
#
# Exemplo:
#   Entrada: numCourses = 2, prerequisites = [[1,0]]
#   Saída: true
#   Explicação: Há 2 matérias. Para cursar a 1 é preciso ter concluído a 0,
#   então é possível.
#
# Abordagem: Monta o grafo pré-requisito -> dependentes e faz DFS com três
# estados (não visitada, no caminho atual, concluída). Encontrar uma matéria
# que já está no caminho atual significa ciclo, logo é impossível.
#
# Tempo: O(V + E)   (V = numCourses, E = len(prerequisites))
# Espaço: O(V + E)
# ---------------------------------------------------------------------------
class Solucao:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
        materias_dependentes = {materia: [] for materia in range(numCourses)}
        for materia, pre_requisito in prerequisites:
            materias_dependentes[pre_requisito].append(materia)

        # 0 = não visitada | 1 = sendo visitada agora (no caminho atual) | 2 = já concluída
        estado_da_materia = [0] * numCourses

        def existe_ciclo(materia):
            if estado_da_materia[materia] == 1:
                # Encontrou a mesma matéria no caminho atual: ciclo!
                return True

            if estado_da_materia[materia] == 2:
                # Já foi verificada antes e não gerou ciclo
                return False

            estado_da_materia[materia] = 1

            for proxima_materia in materias_dependentes[materia]:
                if existe_ciclo(proxima_materia):
                    return True

            estado_da_materia[materia] = 2
            return False

        for materia in range(numCourses):
            if existe_ciclo(materia):
                return False

        return True
