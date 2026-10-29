# ---------------------------------------------------------------------------
# 17. Letter Combinations of a Phone Number
# https://leetcode.com/problems/letter-combinations-of-a-phone-number/
#
# Problema: Dada uma string com dígitos de 2 a 9, retornar todas as
# combinações de letras que o número pode representar, de acordo com o
# mapeamento de um teclado de telefone.
#
# Exemplo:
#   Entrada: digits = "23"
#   Saída: ["ad","ae","af","bd","be","bf","cd","ce","cf"]
#
# Abordagem: Backtracking dígito a dígito: para cada letra do dígito atual,
# concatena à combinação parcial e desce para o próximo dígito. Quando o
# tamanho da combinação iguala o da entrada, salva o resultado.
#
# Versão otimizada (combinacoes_de_letras_otimizada): monta a combinação numa
# única lista de letras (append/pop) e só gera a string com join ao salvar,
# sem criar uma string nova em cada nível da recursão.
#
# Tempo: O(n * 4^n)   (n = qtd. de dígitos; até 4 letras por dígito)
# Espaço: combinacoes_de_letras: O(n^2) (n frames com strings de até n
#         chars); combinacoes_de_letras_otimizada: O(n) (sem contar a saída)
# ---------------------------------------------------------------------------
def combinacoes_de_letras(digitos: str) -> list[str]:
    if not digitos:
        return []

    mapa_digito_para_letras = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
    }

    resultado = []

    def backtrack(indice_digito: int, combinacao_atual: str):
        # Já formamos uma combinação do tamanho da entrada -> salva
        if indice_digito == len(digitos):
            resultado.append(combinacao_atual)
            return

        digito_atual = digitos[indice_digito]
        letras_possiveis = mapa_digito_para_letras[digito_atual]

        for letra in letras_possiveis:
            backtrack(indice_digito + 1, combinacao_atual + letra)

    backtrack(0, "")
    return resultado


def combinacoes_de_letras_otimizada(digitos: str) -> list[str]:
    if not digitos:
        return []

    mapa_digito_para_letras = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
    }

    resultado = []
    letras_atuais = []  # combinação parcial compartilhada por toda a recursão

    def backtrack(indice_digito: int):
        # Já formamos uma combinação do tamanho da entrada -> gera a string
        if indice_digito == len(digitos):
            resultado.append("".join(letras_atuais))
            return

        for letra in mapa_digito_para_letras[digitos[indice_digito]]:
            letras_atuais.append(letra)  # escolhe
            backtrack(indice_digito + 1)  # explora
            letras_atuais.pop()  # desfaz a escolha

    backtrack(0)
    return resultado
