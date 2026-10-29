# ---------------------------------------------------------------------------
# 20. Valid Parentheses
# https://leetcode.com/problems/valid-parentheses/
#
# Problema: dada uma string s com apenas '(', ')', '{', '}', '[' e ']',
# determinar se ela é válida: cada abertura é fechada pelo mesmo tipo e na
# ordem correta.
#
# Exemplo:
#   Entrada: s = "()"
#   Saída: true
#
# Abordagem: pilha de aberturas; cada fechamento deve corresponder ao topo
# da pilha. A string é válida se a pilha terminar vazia.
#
# Tempo: O(n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

def is_valid(s):
    pilha = []
    pares_correspondentes = {
        ')': '(',
        ']': '[',
        '}': '{'
    }

    for caractere in s:
        if caractere in pares_correspondentes:
            # É um fechamento: precisa corresponder ao topo da pilha
            if not pilha or pilha[-1] != pares_correspondentes[caractere]:
                return False
            pilha.pop()
        else:
            # É uma abertura: empilha
            pilha.append(caractere)

    # Válido só se todas as aberturas foram fechadas
    return len(pilha) == 0
