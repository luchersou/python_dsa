# ---------------------------------------------------------------------------
# 40. Combination Sum II
# https://leetcode.com/problems/combination-sum-ii/
#
# Problema: Dada uma lista 'candidates' (pode ter duplicatas) e um 'target',
# retornar todas as combinações únicas cuja soma seja 'target'. Cada posição
# só pode ser usada uma vez e a resposta não pode ter combinações repetidas.
#
# Exemplo:
#   Entrada: candidates = [10,1,2,7,6,1,5], target = 8
#   Saída: [[1,1,6],[1,2,5],[1,7],[2,6]]
#
# Abordagem: Ordena os candidatos e faz backtracking avançando o índice
# (indice + 1). Pula números iguais no mesmo nível da recursão para evitar
# duplicatas e interrompe o laço quando a soma passa do alvo (lista ordenada).
#
# Tempo: O(n * 2^n)   (n = qtd. de candidatos; inclui ordenação O(n log n))
# Espaço: O(n) (cópia ordenada + recursão, sem contar a saída)
# ---------------------------------------------------------------------------
def soma_combinacoes_com_duplicatas(candidatos: list[int], alvo: int) -> list[list[int]]:
    candidatos_ordenados = sorted(candidatos)
    resultado = []

    def backtrack(indice_inicial: int, combinacao_atual: list[int], soma_atual: int):
        if soma_atual == alvo:
            resultado.append(combinacao_atual.copy())
            return

        for indice in range(indice_inicial, len(candidatos_ordenados)):
            numero = candidatos_ordenados[indice]

            # Poda: se já passou do alvo, os próximos também vão passar (lista ordenada)
            if soma_atual + numero > alvo:
                break

            # Pula duplicatas no MESMO nível de recursão
            eh_duplicata = indice > indice_inicial and numero == candidatos_ordenados[indice - 1]
            if eh_duplicata:
                continue

            combinacao_atual.append(numero)
            # indice + 1 pois cada posição só pode ser usada uma vez
            backtrack(indice + 1, combinacao_atual, soma_atual + numero)
            combinacao_atual.pop()

    backtrack(0, [], 0)
    return resultado
