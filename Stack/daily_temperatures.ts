// ---------------------------------------------------------------------------
// 739. Daily Temperatures
// https://leetcode.com/problems/daily-temperatures/
//
// Versão em TypeScript de daily_temperatures.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: -Infinity no lugar de float('-inf'); como
// Array.pop retorna number | undefined, o valor é lido do topo antes do pop.
//
// Tempo: O(n)
// Espaço: dailyTemperatures: O(n); dailyTemperaturesOtimizado: O(1)
//         (sem contar a saída)
// ---------------------------------------------------------------------------
export function dailyTemperatures(temperatures: number[]): number[] {
    const resultado: number[] = new Array<number>(temperatures.length).fill(0);
    const pilhaIndices: number[] = []; // guarda índices de dias esperando por um dia mais quente

    for (let diaAtual = 0; diaAtual < temperatures.length; diaAtual++) {
        const temperaturaAtual = temperatures[diaAtual];

        // Enquanto o dia atual for mais quente que o topo da pilha, resolve o topo
        while (
            pilhaIndices.length > 0 &&
            temperaturaAtual > temperatures[pilhaIndices[pilhaIndices.length - 1]]
        ) {
            const diaAnterior = pilhaIndices[pilhaIndices.length - 1];
            pilhaIndices.pop();
            resultado[diaAnterior] = diaAtual - diaAnterior;
        }

        pilhaIndices.push(diaAtual);
    }

    return resultado;
}

export function dailyTemperaturesOtimizado(temperatures: number[]): number[] {
    const quantidadeDias = temperatures.length;
    const resultado: number[] = new Array<number>(quantidadeDias).fill(0);
    let maiorTemperaturaADireita = -Infinity;

    for (let diaAtual = quantidadeDias - 1; diaAtual >= 0; diaAtual--) {
        const temperaturaAtual = temperatures[diaAtual];

        // Nenhum dia à direita é mais quente: a resposta fica 0
        if (temperaturaAtual >= maiorTemperaturaADireita) {
            maiorTemperaturaADireita = temperaturaAtual;
            continue;
        }

        // Pula usando as respostas já calculadas até achar um dia mais quente
        let diasDeEspera = 1;
        while (temperatures[diaAtual + diasDeEspera] <= temperaturaAtual) {
            diasDeEspera += resultado[diaAtual + diasDeEspera];
        }

        resultado[diaAtual] = diasDeEspera;
    }

    return resultado;
}
