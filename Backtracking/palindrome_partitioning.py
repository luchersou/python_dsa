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
# Versão otimizada (particionar_em_palindromos_otimizado): pré-calcula com DP
# eh_pal[i][j] (texto[i..j] é palíndromo se as pontas são iguais e o miolo
# também é), então cada teste no backtracking vira O(1).
#
# Tempo: particionar_em_palindromos: O(n^2 * 2^n)   (até 2^n nós; cada um
#        testa até n pedaços em O(n));
#        particionar_em_palindromos_otimizado: O(n * 2^n)
# Espaço: particionar_em_palindromos: O(n) de recursão/partição atual;
#         particionar_em_palindromos_otimizado: O(n^2) da tabela DP
#         (sem contar a saída)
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


def particionar_em_palindromos_otimizado(texto: str) -> list[list[str]]:
    tamanho = len(texto)
    resultado = []

    # eh_pal[i][j] = True se texto[i..j] (inclusive) é palíndromo.
    # Percorre 'inicio' de trás para frente para que eh_pal[inicio + 1]
    # (o miolo) já esteja calculado.
    eh_pal = [[False] * tamanho for _ in range(tamanho)]
    for inicio in range(tamanho - 1, -1, -1):
        for fim in range(inicio, tamanho):
            pontas_iguais = texto[inicio] == texto[fim]
            # Pedaços de tamanho <= 3 só dependem das pontas
            miolo_ok = fim - inicio < 3 or eh_pal[inicio + 1][fim - 1]
            eh_pal[inicio][fim] = pontas_iguais and miolo_ok

    def backtrack(indice_inicial: int, particao_atual: list[str]):
        # Chegou ao fim do texto -> a partição atual é válida
        if indice_inicial == tamanho:
            resultado.append(particao_atual.copy())
            return

        for indice_final in range(indice_inicial, tamanho):
            # Consulta O(1) na tabela; só fatia quando o pedaço vai para a saída
            if eh_pal[indice_inicial][indice_final]:
                particao_atual.append(texto[indice_inicial:indice_final + 1])
                backtrack(indice_final + 1, particao_atual)
                particao_atual.pop()  # desfaz a escolha

    backtrack(0, [])
    return resultado
