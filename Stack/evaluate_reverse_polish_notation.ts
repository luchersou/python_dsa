// ---------------------------------------------------------------------------
// 150. Evaluate Reverse Polish Notation
// https://leetcode.com/problems/evaluate-reverse-polish-notation/
//
// Versão em TypeScript de evaluate_reverse_polish_notation.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Math.trunc no lugar de int(a / b) para a
// divisão que trunca em direção a zero (Math.floor daria errado com
// negativos); Number(token) no lugar de int(token); Array.pop retorna
// number | undefined, então o operador ! afirma que a pilha não está vazia
// (a expressão é válida pelo enunciado).
//
// Tempo: O(n)
// Espaço: O(n)
// ---------------------------------------------------------------------------
export function evalRPN(tokens: string[]): number {
    const pilha: number[] = [];
    const operadores = new Set<string>(["+", "-", "*", "/"]);

    for (const token of tokens) {
        if (operadores.has(token)) {
            // Retira os dois últimos números (a ordem importa para - e /)
            const numero2 = pilha.pop()!;
            const numero1 = pilha.pop()!;
            let resultado: number;

            if (token === "+") {
                resultado = numero1 + numero2;
            } else if (token === "-") {
                resultado = numero1 - numero2;
            } else if (token === "*") {
                resultado = numero1 * numero2;
            } else {
                // divisão
                // Math.trunc trunca em direção a zero, como pedido no problema
                resultado = Math.trunc(numero1 / numero2);
            }

            pilha.push(resultado);
        } else {
            pilha.push(Number(token));
        }
    }

    return pilha[0];
}
