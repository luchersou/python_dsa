# ---------------------------------------------------------------------------
# 150. Evaluate Reverse Polish Notation
# https://leetcode.com/problems/evaluate-reverse-polish-notation/
#
# Problema: avaliar uma expressão aritmética em notação polonesa reversa
# (tokens com +, -, *, / e inteiros). A divisão trunca em direção a zero.
#
# Exemplo:
#   Entrada: tokens = ["2","1","+","3","*"]
#   Saída: 9
#   Explicação: ((2 + 1) * 3) = 9
#
# Abordagem: pilha de números; ao encontrar um operador, desempilha os dois
# últimos operandos, aplica a operação e empilha o resultado.
#
# Tempo: O(n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

def eval_rpn(tokens):
    pilha = []
    operadores = {'+', '-', '*', '/'}

    for token in tokens:
        if token in operadores:
            # Retira os dois últimos números (a ordem importa para - e /)
            numero_2 = pilha.pop()
            numero_1 = pilha.pop()

            if token == '+':
                resultado = numero_1 + numero_2
            elif token == '-':
                resultado = numero_1 - numero_2
            elif token == '*':
                resultado = numero_1 * numero_2
            else:  # divisão
                # int() trunca em direção a zero, como pedido no problema
                resultado = int(numero_1 / numero_2)

            pilha.append(resultado)
        else:
            pilha.append(int(token))

    return pilha[0]
