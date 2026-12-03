// ---------------------------------------------------------------------------
// 252. Meeting Rooms (Premium)
// https://leetcode.com/problems/meeting-rooms/
//
// Versão em TypeScript de meeting_rooms.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n log n)
// Espaço: O(n)   (por causa da ordenação)
// ---------------------------------------------------------------------------
export class Solucao {
    canAttendMeetings(intervals: number[][]): boolean {
        const reunioesOrdenadas = [...intervals].sort((a, b) => a[0] - b[0]);

        for (let indice = 1; indice < reunioesOrdenadas.length; indice++) {
            const inicioAtual = reunioesOrdenadas[indice][0];
            const fimAnterior = reunioesOrdenadas[indice - 1][1];

            if (inicioAtual < fimAnterior) {
                return false;
            }
        }

        return true;
    }
}
