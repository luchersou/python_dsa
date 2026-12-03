// ---------------------------------------------------------------------------
// 22. Generate Parentheses
// https://leetcode.com/problems/generate-parentheses/
//
// Versão em TypeScript de generate_parentheses.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(4^n / sqrt(n) * n)   (número de Catalan de combinações, cada uma
//        construída por concatenação de string)
// Espaço: O(n) para a recursão (sem contar a saída)
// ---------------------------------------------------------------------------
export function generateParenthesis(n: number): string[] {
    const resultado: string[] = [];

    function backtrack(
        combinacaoAtual: string,
        quantidadeAbertos: number,
        quantidadeFechados: number,
    ): void {
        // Caso base: usamos todos os parênteses disponíveis
        if (combinacaoAtual.length === 2 * n) {
            resultado.push(combinacaoAtual);
            return;
        }

        // Só pode abrir se ainda não usamos todos os '(' disponíveis
        if (quantidadeAbertos < n) {
            backtrack(combinacaoAtual + "(", quantidadeAbertos + 1, quantidadeFechados);
        }

        // Só pode fechar se houver mais abertos do que fechados
        if (quantidadeFechados < quantidadeAbertos) {
            backtrack(combinacaoAtual + ")", quantidadeAbertos, quantidadeFechados + 1);
        }
    }

    backtrack("", 0, 0);
    return resultado;
}
