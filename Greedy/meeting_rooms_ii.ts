// ---------------------------------------------------------------------------
// 253. Meeting Rooms II (Premium)
// https://leetcode.com/problems/meeting-rooms-ii/
//
// Versão em TypeScript de meeting_rooms_ii.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n log n)
// Espaço: O(n)
// ---------------------------------------------------------------------------
export class Solucao {
    minMeetingRooms(intervals: number[][]): number {
        const inicios = intervals.map((reuniao) => reuniao[0]).sort((a, b) => a - b);
        const fins = intervals.map((reuniao) => reuniao[1]).sort((a, b) => a - b);

        let salasNecessarias = 0;
        let indiceFim = 0;

        for (const inicio of inicios) {
            if (inicio >= fins[indiceFim]) {
                // Uma reunião terminou: a sala dela fica livre para esta
                indiceFim += 1;
            } else {
                salasNecessarias += 1;
            }
        }

        return salasNecessarias;
    }
}
