# ---------------------------------------------------------------------------
# 210. Course Schedule II
# https://leetcode.com/problems/course-schedule-ii/
#
# Problema: Há numCourses matérias e uma lista de pré-requisitos [a, b] (para
# cursar a, é preciso cursar b antes). Retornar uma ordem válida para cursar
# todas as matérias, ou [] se for impossível.
#
# Exemplo:
#   Entrada: numCourses = 2, prerequisites = [[1,0]]
#   Saída: [0,1]
#   Explicação: Há 2 matérias. Para cursar a 1 é preciso ter concluído a 0,
#   então a ordem correta é [0,1].
#
# Abordagem: Ordenação topológica de Kahn: conta os pré-requisitos pendentes
# de cada matéria, começa pelas que não têm nenhum e vai liberando as
# dependentes. Se nem todas entrarem na ordem, há ciclo.
#
# Tempo: O(V + E)   (V = numCourses, E = len(prerequisites))
# Espaço: O(V + E)
# ---------------------------------------------------------------------------
from collections import deque


class Solucao:
    def findOrder(self, numCourses: int, prerequisites: list[list[int]]) -> list[int]:
        materias_dependentes = {materia: [] for materia in range(numCourses)}
        pre_requisitos_pendentes = [0] * numCourses

        for materia, pre_requisito in prerequisites:
            materias_dependentes[pre_requisito].append(materia)
            pre_requisitos_pendentes[materia] += 1

        # Começa pelas matérias que não exigem nenhum pré-requisito
        fila_de_disponiveis = deque(
            materia for materia in range(numCourses)
            if pre_requisitos_pendentes[materia] == 0
        )

        ordem_dos_cursos = []

        while fila_de_disponiveis:
            materia = fila_de_disponiveis.popleft()
            ordem_dos_cursos.append(materia)

            for materia_dependente in materias_dependentes[materia]:
                pre_requisitos_pendentes[materia_dependente] -= 1

                # Todos os pré-requisitos dela foram cumpridos
                if pre_requisitos_pendentes[materia_dependente] == 0:
                    fila_de_disponiveis.append(materia_dependente)

        # Se alguma matéria ficou de fora, havia um ciclo
        if len(ordem_dos_cursos) < numCourses:
            return []

        return ordem_dos_cursos
