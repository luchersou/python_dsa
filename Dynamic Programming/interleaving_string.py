# ---------------------------------------------------------------------------
# 97. Interleaving String
# https://leetcode.com/problems/interleaving-string/
#
# Problema: dadas s1, s2 e s3, verificar se s3 pode ser formada intercalando
# s1 e s2 (mantendo a ordem relativa dos caracteres de cada uma).
#
# Exemplo:
#   Entrada: s1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"
#   Saída: true
#   Explicação: s1 = "aa" + "bc" + "c" e s2 = "dbbc" + "a"; intercalando:
#               "aa" + "dbbc" + "bc" + "a" + "c" = "aadbbcbcac".
#
# Abordagem: tabela[i][j] = True se s3[:i+j] pode ser formada intercalando
# s1[:i] e s2[:j]. O próximo caractere de s3 vem de s1 ou de s2:
# - de s1: tabela[i-1][j] e s1[i-1] == s3[i+j-1]
# - de s2: tabela[i][j-1] e s2[j-1] == s3[i+j-1]
#
# Versão otimizada (isInterleaveOtimizado): cada linha só depende da
# anterior e da própria linha, então basta um vetor do tamanho da string
# mais curta (o problema é simétrico em s1 e s2, podemos trocá-las).
#
# Tempo: O(m * n)   (m = len(s1), n = len(s2))
# Espaço: isInterleave: O(m * n); isInterleaveOtimizado: O(min(m, n))
# ---------------------------------------------------------------------------
class Solucao:
    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:
        tamanho1, tamanho2 = len(s1), len(s2)

        if tamanho1 + tamanho2 != len(s3):
            return False

        tabela = [[False] * (tamanho2 + 1) for _ in range(tamanho1 + 1)]
        tabela[0][0] = True  # strings vazias formam string vazia

        for i in range(tamanho1 + 1):
            for j in range(tamanho2 + 1):
                proximo_de_s3 = i + j - 1

                if i > 0 and tabela[i - 1][j] and s1[i - 1] == s3[proximo_de_s3]:
                    tabela[i][j] = True
                if j > 0 and tabela[i][j - 1] and s2[j - 1] == s3[proximo_de_s3]:
                    tabela[i][j] = True

        return tabela[tamanho1][tamanho2]

    def isInterleaveOtimizado(self, s1: str, s2: str, s3: str) -> bool:
        if len(s1) + len(s2) != len(s3):
            return False

        # Simétrico em s1 e s2: deixamos a string mais curta nas colunas
        if len(s2) > len(s1):
            s1, s2 = s2, s1

        tamanho1, tamanho2 = len(s1), len(s2)
        # linha[j] guarda tabela[i][j] da linha i atual (sobrescrita a cada i)
        linha = [False] * (tamanho2 + 1)

        for i in range(tamanho1 + 1):
            for j in range(tamanho2 + 1):
                proximo_de_s3 = i + j - 1

                if i == 0 and j == 0:
                    linha[j] = True  # strings vazias formam string vazia
                    continue

                # Antes de sobrescrever, linha[j] ainda é o valor "de cima"
                veio_de_s1 = i > 0 and linha[j] and s1[i - 1] == s3[proximo_de_s3]
                # linha[j-1] já foi atualizada: é o valor "da esquerda"
                veio_de_s2 = (
                    j > 0 and linha[j - 1] and s2[j - 1] == s3[proximo_de_s3]
                )
                linha[j] = veio_de_s1 or veio_de_s2

        return linha[tamanho2]
