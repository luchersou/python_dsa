// ---------------------------------------------------------------------------
// 269. Alien Dictionary (Premium)
// https://leetcode.com/problems/alien-dictionary/
//
// Versão em TypeScript de alien_dictionary.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: dicionários viram Map (mantêm a ordem de
// inserção, como o dict); zip(words, words[1:]) vira words.slice(1) percorrido
// por índice; a deque vira array com índice do início da fila (em vez de
// Array.shift()); o for...else da versão otimizada vira uma flag booleana.
//
// Tempo: O(C)   (C = total de caracteres em todas as palavras)
// Espaço: alienOrder: O(n + U + E)   (words.slice(1) copia a lista de n palavras)
//         alienOrderOtimizado: O(U + E)
//         (U = letras distintas, E = arestas, E <= min(U², n))
// ---------------------------------------------------------------------------
export class Solucao {
    alienOrder(words: string[]): string {
        // Cada letra aponta para as letras que vêm DEPOIS dela
        const letrasSeguintes = new Map<string, Set<string>>();
        for (const palavra of words) {
            for (const letra of palavra) {
                if (!letrasSeguintes.has(letra)) {
                    letrasSeguintes.set(letra, new Set());
                }
            }
        }
        const anterioresPendentes = new Map<string, number>();
        for (const letra of letrasSeguintes.keys()) {
            anterioresPendentes.set(letra, 0);
        }

        // Compara palavras vizinhas para descobrir a ordem entre letras
        const proximasPalavras = words.slice(1);
        for (let indice = 0; indice < proximasPalavras.length; indice++) {
            const palavraA = words[indice];
            const palavraB = proximasPalavras[indice];
            const tamanhoMinimo = Math.min(palavraA.length, palavraB.length);

            // Caso inválido: "abc" aparece antes de "ab" (prefixo maior vem primeiro)
            if (palavraA.length > palavraB.length && palavraA.slice(0, tamanhoMinimo) === palavraB) {
                return "";
            }

            for (let posicao = 0; posicao < tamanhoMinimo; posicao++) {
                const letraA = palavraA[posicao];
                const letraB = palavraB[posicao];

                if (letraA !== letraB) {
                    // Primeira diferença: letraA vem antes de letraB
                    const seguintesDeA = letrasSeguintes.get(letraA)!;
                    if (!seguintesDeA.has(letraB)) {
                        seguintesDeA.add(letraB);
                        anterioresPendentes.set(letraB, anterioresPendentes.get(letraB)! + 1);
                    }
                    break;
                }
            }
        }

        // Ordenação topológica: começa pelas letras sem nenhuma anterior pendente
        const filaDeDisponiveis: string[] = [];
        for (const [letra, pendentes] of anterioresPendentes) {
            if (pendentes === 0) {
                filaDeDisponiveis.push(letra);
            }
        }
        let inicioDaFila = 0;

        const ordemDasLetras: string[] = [];

        while (inicioDaFila < filaDeDisponiveis.length) {
            const letra = filaDeDisponiveis[inicioDaFila];
            inicioDaFila += 1;
            ordemDasLetras.push(letra);

            for (const letraSeguinte of letrasSeguintes.get(letra)!) {
                const restantes = anterioresPendentes.get(letraSeguinte)! - 1;
                anterioresPendentes.set(letraSeguinte, restantes);

                if (restantes === 0) {
                    filaDeDisponiveis.push(letraSeguinte);
                }
            }
        }

        // Se alguma letra ficou de fora, há um ciclo e a ordem é impossível
        if (ordemDasLetras.length < letrasSeguintes.size) {
            return "";
        }

        return ordemDasLetras.join("");
    }

    alienOrderOtimizado(words: string[]): string {
        const letrasSeguintes = new Map<string, Set<string>>();
        for (const palavra of words) {
            for (const letra of palavra) {
                if (!letrasSeguintes.has(letra)) {
                    letrasSeguintes.set(letra, new Set());
                }
            }
        }
        const anterioresPendentes = new Map<string, number>();
        for (const letra of letrasSeguintes.keys()) {
            anterioresPendentes.set(letra, 0);
        }

        // Índices em vez de words.slice(1): nenhuma cópia da lista
        for (let indice = 0; indice < words.length - 1; indice++) {
            const palavraA = words[indice];
            const palavraB = words[indice + 1];
            const tamanhoMinimo = Math.min(palavraA.length, palavraB.length);
            let encontrouDiferenca = false;

            for (let posicao = 0; posicao < tamanhoMinimo; posicao++) {
                const letraA = palavraA[posicao];
                const letraB = palavraB[posicao];

                if (letraA !== letraB) {
                    // Primeira diferença: letraA vem antes de letraB
                    const seguintesDeA = letrasSeguintes.get(letraA)!;
                    if (!seguintesDeA.has(letraB)) {
                        seguintesDeA.add(letraB);
                        anterioresPendentes.set(letraB, anterioresPendentes.get(letraB)! + 1);
                    }
                    encontrouDiferenca = true;
                    break;
                }
            }

            if (!encontrouDiferenca) {
                // Nenhuma diferença: uma é prefixo da outra (sem fatiar strings).
                // Caso inválido se a palavra maior vem primeiro
                if (palavraA.length > palavraB.length) {
                    return "";
                }
            }
        }

        // Ordenação topológica: começa pelas letras sem nenhuma anterior pendente
        const filaDeDisponiveis: string[] = [];
        for (const [letra, pendentes] of anterioresPendentes) {
            if (pendentes === 0) {
                filaDeDisponiveis.push(letra);
            }
        }
        let inicioDaFila = 0;

        const ordemDasLetras: string[] = [];

        while (inicioDaFila < filaDeDisponiveis.length) {
            const letra = filaDeDisponiveis[inicioDaFila];
            inicioDaFila += 1;
            ordemDasLetras.push(letra);

            for (const letraSeguinte of letrasSeguintes.get(letra)!) {
                const restantes = anterioresPendentes.get(letraSeguinte)! - 1;
                anterioresPendentes.set(letraSeguinte, restantes);

                if (restantes === 0) {
                    filaDeDisponiveis.push(letraSeguinte);
                }
            }
        }

        // Se alguma letra ficou de fora, há um ciclo e a ordem é impossível
        if (ordemDasLetras.length < letrasSeguintes.size) {
            return "";
        }

        return ordemDasLetras.join("");
    }
}
