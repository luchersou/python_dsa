// ---------------------------------------------------------------------------
// 239. Sliding Window Maximum
// https://leetcode.com/problems/sliding-window-maximum/
//
// Versão em TypeScript de sliding_window_maximum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: não há deque nativo; o deque é um array
// com um ponteiro 'inicio' para o primeiro elemento válido. O popleft vira
// inicio += 1 (Array.shift seria O(n)); pop e append no fim são pop/push.
//
// Tempo: O(n)
// Espaço: O(k)   (deque; sem contar a saída)
//        (no array com ponteiro os índices removidos do início continuam
//        guardados, então o espaço real é O(n))
// ---------------------------------------------------------------------------
export function maxSlidingWindow(nums: number[], k: number): number[] {
    const resultado: number[] = [];
    const indicesCandidatos: number[] = []; // índices em ordem decrescente de valor
    let inicio = 0; // posição do primeiro elemento do "deque"

    for (let direita = 0; direita < nums.length; direita++) {
        const esquerda = direita - k + 1; // primeiro índice que ainda pertence à janela

        // Remove do início o índice que já saiu da janela
        if (inicio < indicesCandidatos.length && indicesCandidatos[inicio] < esquerda) {
            inicio += 1;
        }

        // Remove do fim os candidatos menores ou iguais ao número novo
        while (
            inicio < indicesCandidatos.length &&
            nums[indicesCandidatos[indicesCandidatos.length - 1]] <= nums[direita]
        ) {
            indicesCandidatos.pop();
        }

        indicesCandidatos.push(direita);

        // A janela só está completa a partir do índice k - 1
        if (direita >= k - 1) {
            resultado.push(nums[indicesCandidatos[inicio]]);
        }
    }

    return resultado;
}
