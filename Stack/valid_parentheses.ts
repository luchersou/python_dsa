// ---------------------------------------------------------------------------
// 20. Valid Parentheses
// https://leetcode.com/problems/valid-parentheses/
//
// Versão em TypeScript de valid_parentheses.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o dicionário de pares vira um Map.
//
// Tempo: O(n)
// Espaço: O(n)
// ---------------------------------------------------------------------------
export function isValid(s: string): boolean {
    const pilha: string[] = [];
    const paresCorrespondentes = new Map<string, string>([
        [")", "("],
        ["]", "["],
        ["}", "{"],
    ]);

    for (const caractere of s) {
        const abertura = paresCorrespondentes.get(caractere);

        if (abertura !== undefined) {
            // É um fechamento: precisa corresponder ao topo da pilha
            if (pilha.length === 0 || pilha[pilha.length - 1] !== abertura) {
                return false;
            }
            pilha.pop();
        } else {
            // É uma abertura: empilha
            pilha.push(caractere);
        }
    }

    // Válido só se todas as aberturas foram fechadas
    return pilha.length === 0;
}
