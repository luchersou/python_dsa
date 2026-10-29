# ---------------------------------------------------------------------------
# 567. Permutation in String
# https://leetcode.com/problems/permutation-in-string/
#
# Problema: dadas as strings s1 e s2, retornar true se s2 contém alguma
# permutação de s1 como substring, ou false caso contrário.
#
# Exemplo:
#   Entrada: s1 = "ab", s2 = "eidbaooo"
#   Saída: true
#   Explicação: s2 contém uma permutação de s1 ("ba").
#
# Abordagem: janela de tamanho fixo len(s1) sobre s2 com um Counter; a cada
# passo adiciona o caractere que entra, remove o que sai e compara com o
# Counter de s1.
#
# Tempo: O(n1 + n2 * k)   (n1 = len(s1), n2 = len(s2), k = caracteres
#        distintos, no máx. 26, custo de comparar os Counters)
# Espaço: O(k)
# ---------------------------------------------------------------------------

from collections import Counter

def check_inclusion(s1, s2):
    tamanho_janela = len(s1)
    contagem_alvo = Counter(s1)

    if tamanho_janela > len(s2):
        return False

    contagem_janela = Counter(s2[:tamanho_janela])

    if contagem_janela == contagem_alvo:
        return True

    for i in range(tamanho_janela, len(s2)):
        caractere_entrando = s2[i]
        caractere_saindo = s2[i - tamanho_janela]

        contagem_janela[caractere_entrando] += 1
        contagem_janela[caractere_saindo] -= 1

        # Remove do dicionário para a comparação com contagem_alvo funcionar certo
        if contagem_janela[caractere_saindo] == 0:
            del contagem_janela[caractere_saindo]

        if contagem_janela == contagem_alvo:
            return True

    return False
