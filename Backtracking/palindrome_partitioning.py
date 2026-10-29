# ---------------------------------------------------------------------------
# 131. Palindrome Partitioning
# https://leetcode.com/problems/palindrome-partitioning/
#
# Problema: Dada uma string 's', particioná-la de modo que toda substring da
# partição seja um palíndromo. Retornar todas as partições possíveis.
#
# Exemplo:
#   Entrada: s = "aab"
#   Saída: [["a","a","b"],["aa","b"]]
#
# Abordagem: Backtracking: a partir de 'indice_inicial', testa cada prefixo
# texto[indice_inicial:indice_final+1]; se for palíndromo (comparado com o
# reverso), adiciona à partição e continua do próximo índice.
#
# Tempo: O(n^2 * 2^n)   (até 2^n nós; cada um testa até n pedaços em O(n))
# Espaço: O(n) de recursão/partição atual (sem contar a saída)
# ---------------------------------------------------------------------------
def particionar_em_palindromos(texto: str) -> list[list[str]]:
    resultado = []

    def eh_palindromo(sub_texto: str) -> bool:
        return sub_texto == sub_texto[::-1]

    def backtrack(indice_inicial: int, particao_atual: list[str]):
        # Chegou ao fim do texto -> a partição atual é válida
        if indice_inicial == len(texto):
            resultado.append(particao_atual.copy())
            return

        for indice_final in range(indice_inicial, len(texto)):
            pedaco = texto[indice_inicial:indice_final + 1]

            if eh_palindromo(pedaco):
                particao_atual.append(pedaco)
                backtrack(indice_final + 1, particao_atual)
                particao_atual.pop()  # desfaz a escolha

    backtrack(0, [])
    return resultado
