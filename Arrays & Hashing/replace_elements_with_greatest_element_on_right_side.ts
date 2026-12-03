// ---------------------------------------------------------------------------
// 1299. Replace Elements with Greatest Element on Right Side
// https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/
//
// Versão em TypeScript de replace_elements_with_greatest_element_on_right_side.py (problema, exemplo e abordagem estão lá).
//
// Tempo: O(n)
// Espaço: O(n) para o array de resultado
// ---------------------------------------------------------------------------

export function replaceElements(arr: number[]): number[] {
    const resultado: number[] = new Array<number>(arr.length).fill(0);
    let maiorAteAgora = -1;

    // Percorre de trás pra frente
    for (let i = arr.length - 1; i >= 0; i--) {
        resultado[i] = maiorAteAgora;
        maiorAteAgora = Math.max(maiorAteAgora, arr[i]);
    }

    return resultado;
}
