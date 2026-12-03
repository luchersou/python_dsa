// ---------------------------------------------------------------------------
// 91. Decode Ways
// https://leetcode.com/problems/decode-ways/
//
// Versão em TypeScript de decode_ways.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: int(s[i-1:i+1]) vira
// Number(s.slice(indice - 1, indice + 1)).
//
// Tempo: O(n)
// Espaço: O(1)
// ---------------------------------------------------------------------------

export class Solucao {
    numDecodings(s: string): number {
        let formasDoisAtras = 1; // string vazia: uma forma (não decodificar nada)
        let formasUmAtras = s[0] !== "0" ? 1 : 0;

        for (let indice = 1; indice < s.length; indice++) {
            let formasAtual = 0;

            if (s[indice] !== "0") {
                formasAtual += formasUmAtras;
            }

            const doisDigitos = Number(s.slice(indice - 1, indice + 1));
            if (10 <= doisDigitos && doisDigitos <= 26) {
                formasAtual += formasDoisAtras;
            }

            formasDoisAtras = formasUmAtras;
            formasUmAtras = formasAtual;
        }

        return formasUmAtras;
    }
}
