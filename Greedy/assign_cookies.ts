// ---------------------------------------------------------------------------
// 455. Assign Cookies
// https://leetcode.com/problems/assign-cookies/
//
// Versão em TypeScript de assign_cookies.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: sorted() vira [...arr].sort((a, b) => a - b),
// pois o sort padrão do JS compara como string.
//
// Tempo: O(n log n + m log m)   (n = crianças, m = biscoitos)
// Espaço: O(n + m)   (cópias ordenadas)
// ---------------------------------------------------------------------------
export class Solucao {
    findContentChildren(g: number[], s: number[]): number {
        const gulasDasCriancas = [...g].sort((a, b) => a - b);
        const tamanhosDosBiscoitos = [...s].sort((a, b) => a - b);

        let indiceCrianca = 0;
        let indiceBiscoito = 0;
        let criancasSatisfeitas = 0;

        while (indiceCrianca < gulasDasCriancas.length && indiceBiscoito < tamanhosDosBiscoitos.length) {
            const gulaDaCrianca = gulasDasCriancas[indiceCrianca];
            const tamanhoDoBiscoito = tamanhosDosBiscoitos[indiceBiscoito];

            if (tamanhoDoBiscoito >= gulaDaCrianca) {
                // O biscoito é grande o suficiente: satisfaz essa criança
                criancasSatisfeitas += 1;
                indiceCrianca += 1;
            }

            // Independentemente de satisfazer ou não, esse biscoito já foi avaliado
            indiceBiscoito += 1;
        }

        return criancasSatisfeitas;
    }
}
