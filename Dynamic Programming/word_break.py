# ---------------------------------------------------------------------------
# 139. Word Break
# https://leetcode.com/problems/word-break/
#
# Problema: dada uma string s e um dicionário wordDict, verificar se s pode
# ser segmentada em uma sequência de uma ou mais palavras do dicionário
# (palavras podem ser reutilizadas).
#
# Exemplo:
#   Entrada: s = "leetcode", wordDict = ["leet","code"]
#   Saída: true
#   Explicação: "leetcode" pode ser segmentada como "leet code".
#
# Abordagem: pode_quebrar[i] = True se o prefixo s[:i] pode ser dividido em
# palavras do dicionário. Para cada fim, procuramos um corte onde s[:corte]
# já é válido e s[corte:fim] é uma palavra.
#
# Versão otimizada (wordBreakOtimizado): guardamos as palavras numa trie. De
# cada início válido, andamos pela trie caractere a caractere (no máximo L
# passos, L = maior palavra), marcando os fins onde uma palavra termina.
#
# Tempo: wordBreak: O(n³)   (n² cortes, cada fatia/hash custa O(n))
#        wordBreakOtimizado: O(n * L + D)   (D = total de letras do dicionário)
# Espaço: O(n + D)
# ---------------------------------------------------------------------------
class Solucao:
    def wordBreak(self, s: str, wordDict: list[str]) -> bool:
        dicionario = set(wordDict)
        pode_quebrar = [True] + [False] * len(s)  # prefixo vazio é sempre válido

        for fim in range(1, len(s) + 1):
            for corte in range(fim):
                if pode_quebrar[corte] and s[corte:fim] in dicionario:
                    pode_quebrar[fim] = True
                    break

        return pode_quebrar[len(s)]

    def wordBreakOtimizado(self, s: str, wordDict: list[str]) -> bool:
        # Trie: cada nó é um dict letra -> filho; a chave FIM marca palavra completa
        # (FIM tem mais de um caractere, então nunca colide com uma letra de s)
        FIM = "fim"
        raiz = {}
        for palavra in wordDict:
            no = raiz
            for letra in palavra:
                no = no.setdefault(letra, {})
            no[FIM] = True

        pode_quebrar = [True] + [False] * len(s)  # prefixo vazio é sempre válido

        for inicio in range(len(s)):
            if not pode_quebrar[inicio]:
                continue

            # Andamos pela trie a partir de s[inicio]; para quando sai da trie
            no = raiz
            for fim in range(inicio, len(s)):
                no = no.get(s[fim])
                if no is None:
                    break
                if FIM in no:
                    pode_quebrar[fim + 1] = True

        return pode_quebrar[len(s)]
