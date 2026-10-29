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
# Versão otimizada (check_inclusion_otimizado): conta quantos caracteres
# de s1 já têm na janela a mesma quantidade que em s1; cada caractere que
# entra ou sai atualiza esse contador em O(1), sem comparar os Counters.
#
# Tempo: check_inclusion: O(n1 + n2 * k);
#        check_inclusion_otimizado: O(n1 + n2)
#        (n1 = len(s1), n2 = len(s2), k = caracteres distintos, no máx. 26,
#        custo de comparar os Counters)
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


def check_inclusion_otimizado(s1, s2):
    tamanho_janela = len(s1)

    if tamanho_janela > len(s2):
        return False

    contagem_alvo = Counter(s1)
    contagem_janela = Counter()

    caracteres_distintos = len(contagem_alvo)
    caracteres_que_batem = 0  # caracteres de s1 com a mesma contagem na janela

    for i in range(len(s2)):
        caractere_entrando = s2[i]

        if caractere_entrando in contagem_alvo:
            contagem_janela[caractere_entrando] += 1

            # Acabou de atingir a contagem certa, ou acabou de passar dela
            if contagem_janela[caractere_entrando] == contagem_alvo[caractere_entrando]:
                caracteres_que_batem += 1
            elif contagem_janela[caractere_entrando] == contagem_alvo[caractere_entrando] + 1:
                caracteres_que_batem -= 1

        # A janela passou do tamanho de s1: remove o caractere mais à esquerda
        if i >= tamanho_janela:
            caractere_saindo = s2[i - tamanho_janela]

            if caractere_saindo in contagem_alvo:
                # Estava batendo e vai deixar de bater (ou o contrário)
                if contagem_janela[caractere_saindo] == contagem_alvo[caractere_saindo]:
                    caracteres_que_batem -= 1

                contagem_janela[caractere_saindo] -= 1

                if contagem_janela[caractere_saindo] == contagem_alvo[caractere_saindo]:
                    caracteres_que_batem += 1

        # Todos os caracteres de s1 batem: a janela é uma permutação de s1
        if caracteres_que_batem == caracteres_distintos:
            return True

    return False
