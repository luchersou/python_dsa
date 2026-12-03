// ---------------------------------------------------------------------------
// 76. Minimum Window Substring
// https://leetcode.com/problems/minimum-window-substring/
//
// Versão em TypeScript de minimum_window_substring.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: Counter vira Map<string, number> com
// get-or-default explícito (?? 0); Infinity no lugar de float('inf'); o
// fatiamento s[a : b] vira s.slice(a, b).
//
// Tempo: O(n + m)   (n = len(s), m = len(t))
// Espaço: O(k)   (k = caracteres distintos em s e t)
// ---------------------------------------------------------------------------
export function minWindow(s: string, t: string): string {
    if (t.length === 0 || t.length > s.length) {
        return "";
    }

    const contagemNecessaria = new Map<string, number>();
    for (const caractere of t) {
        contagemNecessaria.set(caractere, (contagemNecessaria.get(caractere) ?? 0) + 1);
    }
    const contagemJanela = new Map<string, number>();

    const caracteresDistintosNecessarios = contagemNecessaria.size;
    let caracteresSatisfeitos = 0; // quantos caracteres de t já têm a quantidade exigida na janela

    let esquerda = 0;
    let menorTamanho = Infinity;
    let inicioMelhorJanela = 0;

    for (let direita = 0; direita < s.length; direita++) {
        const caractereEntrando = s[direita];
        contagemJanela.set(caractereEntrando, (contagemJanela.get(caractereEntrando) ?? 0) + 1);

        // Se acabou de atingir a quantidade exigida, esse caractere ficou satisfeito
        if (
            contagemNecessaria.has(caractereEntrando) &&
            contagemJanela.get(caractereEntrando) === contagemNecessaria.get(caractereEntrando)
        ) {
            caracteresSatisfeitos += 1;
        }

        // Janela válida: tenta encolher pela esquerda para achar a menor possível
        while (caracteresSatisfeitos === caracteresDistintosNecessarios) {
            const tamanhoAtual = direita - esquerda + 1;
            if (tamanhoAtual < menorTamanho) {
                menorTamanho = tamanhoAtual;
                inicioMelhorJanela = esquerda;
            }

            const caractereSaindo = s[esquerda];
            const novaContagem = (contagemJanela.get(caractereSaindo) ?? 0) - 1;
            contagemJanela.set(caractereSaindo, novaContagem);

            // Se caiu abaixo do exigido, esse caractere deixou de estar satisfeito
            const exigido = contagemNecessaria.get(caractereSaindo);
            if (exigido !== undefined && novaContagem < exigido) {
                caracteresSatisfeitos -= 1;
            }

            esquerda += 1;
        }
    }

    if (menorTamanho === Infinity) {
        return "";
    }
    return s.slice(inicioMelhorJanela, inicioMelhorJanela + menorTamanho);
}
