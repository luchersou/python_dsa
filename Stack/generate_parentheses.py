# ---------------------------------------------------------------------------
# 22. Generate Parentheses
# https://leetcode.com/problems/generate-parentheses/
#
# Problema: dado n pares de parênteses, gerar todas as combinações de
# parênteses bem formados.
#
# Exemplo:
#   Entrada: n = 3
#   Saída: ["((()))","(()())","(())()","()(())","()()()"]
#
# Abordagem: backtracking construindo a string; adiciona '(' enquanto houver
# abertos disponíveis e ')' enquanto houver mais abertos que fechados.
#
# Tempo: O(4^n / sqrt(n) * n)   (número de Catalan de combinações, cada uma
#        construída por concatenação de string)
# Espaço: O(n) para a recursão (sem contar a saída)
# ---------------------------------------------------------------------------

def generate_parenthesis(n):
    resultado = []

    def backtrack(combinacao_atual, quantidade_abertos, quantidade_fechados):
        # Caso base: usamos todos os parênteses disponíveis
        if len(combinacao_atual) == 2 * n:
            resultado.append(combinacao_atual)
            return

        # Só pode abrir se ainda não usamos todos os '(' disponíveis
        if quantidade_abertos < n:
            backtrack(combinacao_atual + '(', quantidade_abertos + 1, quantidade_fechados)

        # Só pode fechar se houver mais abertos do que fechados
        if quantidade_fechados < quantidade_abertos:
            backtrack(combinacao_atual + ')', quantidade_abertos, quantidade_fechados + 1)

    backtrack('', 0, 0)
    return resultado
