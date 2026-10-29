# ---------------------------------------------------------------------------
# 39. Combination Sum
# https://leetcode.com/problems/combination-sum/
#
# Problema: Dado um array de inteiros distintos 'candidates' e um 'target',
# retornar todas as combinações únicas de candidatos cuja soma seja 'target'.
# Cada número pode ser usado quantas vezes forem necessárias.
#
# Exemplo:
#   Entrada: candidates = [2,3,6,7], target = 7
#   Saída: [[2,2,3],[7]]
#   Explicação: 2 + 2 + 3 = 7 (o 2 pode ser repetido) e 7 = 7.
#   Essas são as únicas duas combinações.
#
# Abordagem: Backtracking escolhendo candidatos a partir de 'indice_inicial'
# (passando o MESMO índice para permitir reutilização, o que evita
# combinações repetidas em outra ordem). Poda quando a soma passa do alvo.
#
# Tempo: O(n^(T/M) * T/M)   (n = qtd. de candidatos, T = alvo,
#        M = menor candidato; T/M = profundidade máxima da recursão)
# Espaço: O(T/M) de recursão (sem contar a saída)
# ---------------------------------------------------------------------------
def soma_combinacoes(candidatos: list[int], alvo: int) -> list[list[int]]:
    resultado = []

    def backtrack(indice_inicial: int, combinacao_atual: list[int], soma_atual: int):
        if soma_atual == alvo:
            resultado.append(combinacao_atual.copy())
            return
        if soma_atual > alvo:
            return  # passou do alvo, esse caminho não serve

        for indice in range(indice_inicial, len(candidatos)):
            numero = candidatos[indice]
            combinacao_atual.append(numero)
            # Passa o MESMO índice (não indice + 1), pois pode reutilizar o número
            backtrack(indice, combinacao_atual, soma_atual + numero)
            combinacao_atual.pop()

    backtrack(0, [], 0)
    return resultado
