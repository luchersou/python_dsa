// ---------------------------------------------------------------------------
// 239. Sliding Window Maximum
// https://leetcode.com/problems/sliding-window-maximum/
//
// Versão em TypeScript de sliding_window_maximum.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: o JavaScript não tem deque; usamos um
// array com um índice 'inicio' marcando a frente da fila. Remover do início
// é só avançar 'inicio' (O(1)), já que Array.shift() seria O(k).
//
// Tempo: O(n)   (cada índice entra e sai do deque no máximo uma vez)
// Espaço: O(k)   (além da lista de resposta; aqui o array pode crescer até
//   O(n), pois os índices removidos pela frente não são liberados)
// ---------------------------------------------------------------------------

export function maxSlidingWindow(nums: number[], k: number): number[] {
    const candidatos: number[] = [];
    let inicio = 0; // posição da frente do "deque" em candidatos
    const maximos: number[] = [];

    for (let indice = 0; indice < nums.length; indice++) {
        const numero = nums[indice];

        while (candidatos.length > inicio && nums[candidatos[candidatos.length - 1]] < numero) {
            candidatos.pop();
        }
        candidatos.push(indice);

        // O primeiro candidato ficou para trás da janela
        if (candidatos[inicio] <= indice - k) {
            inicio++;
        }

        // A janela só está completa a partir do índice k - 1
        if (indice >= k - 1) {
            maximos.push(nums[candidatos[inicio]]);
        }
    }

    return maximos;
}
