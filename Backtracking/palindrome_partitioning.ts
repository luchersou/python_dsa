// ---------------------------------------------------------------------------
// 131. Palindrome Partitioning
// https://leetcode.com/problems/palindrome-partitioning/
//
// Versão em TypeScript de palindrome_partitioning.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: sub_texto[::-1] vira
// subTexto.split("").reverse().join(""); o fatiamento texto[i:j] vira
// texto.slice(i, j); particao_atual.copy() vira [...particaoAtual].
//
// Tempo: particionarEmPalindromos: O(n^2 * 2^n)   (até 2^n nós; cada um
//        testa até n pedaços em O(n));
//        particionarEmPalindromosOtimizado: O(n * 2^n)
// Espaço: particionarEmPalindromos: O(n) de recursão/partição atual;
//         particionarEmPalindromosOtimizado: O(n^2) da tabela DP
//         (sem contar a saída)
// ---------------------------------------------------------------------------
export function particionarEmPalindromos(texto: string): string[][] {
    const resultado: string[][] = [];

    function ehPalindromo(subTexto: string): boolean {
        return subTexto === subTexto.split("").reverse().join("");
    }

    function backtrack(indiceInicial: number, particaoAtual: string[]): void {
        // Chegou ao fim do texto -> a partição atual é válida
        if (indiceInicial === texto.length) {
            resultado.push([...particaoAtual]);
            return;
        }

        for (let indiceFinal = indiceInicial; indiceFinal < texto.length; indiceFinal++) {
            const pedaco = texto.slice(indiceInicial, indiceFinal + 1);

            if (ehPalindromo(pedaco)) {
                particaoAtual.push(pedaco);
                backtrack(indiceFinal + 1, particaoAtual);
                particaoAtual.pop(); // desfaz a escolha
            }
        }
    }

    backtrack(0, []);
    return resultado;
}

export function particionarEmPalindromosOtimizado(texto: string): string[][] {
    const tamanho = texto.length;
    const resultado: string[][] = [];

    // ehPal[i][j] = true se texto[i..j] (inclusive) é palíndromo.
    // Percorre 'inicio' de trás para frente para que ehPal[inicio + 1]
    // (o miolo) já esteja calculado.
    const ehPal: boolean[][] = Array.from({ length: tamanho }, () =>
        new Array<boolean>(tamanho).fill(false),
    );
    for (let inicio = tamanho - 1; inicio >= 0; inicio--) {
        for (let fim = inicio; fim < tamanho; fim++) {
            const pontasIguais = texto[inicio] === texto[fim];
            // Pedaços de tamanho <= 3 só dependem das pontas
            const mioloOk = fim - inicio < 3 || ehPal[inicio + 1][fim - 1];
            ehPal[inicio][fim] = pontasIguais && mioloOk;
        }
    }

    function backtrack(indiceInicial: number, particaoAtual: string[]): void {
        // Chegou ao fim do texto -> a partição atual é válida
        if (indiceInicial === tamanho) {
            resultado.push([...particaoAtual]);
            return;
        }

        for (let indiceFinal = indiceInicial; indiceFinal < tamanho; indiceFinal++) {
            // Consulta O(1) na tabela; só fatia quando o pedaço vai para a saída
            if (ehPal[indiceInicial][indiceFinal]) {
                particaoAtual.push(texto.slice(indiceInicial, indiceFinal + 1));
                backtrack(indiceFinal + 1, particaoAtual);
                particaoAtual.pop(); // desfaz a escolha
            }
        }
    }

    backtrack(0, []);
    return resultado;
}
