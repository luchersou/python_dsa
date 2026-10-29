# ---------------------------------------------------------------------------
# 455. Assign Cookies
# https://leetcode.com/problems/assign-cookies/
#
# Problema: Cada criança i tem uma gula g[i] e cada biscoito j um tamanho
# s[j]. A criança fica satisfeita se receber um biscoito com s[j] >= g[i]
# (no máximo um por criança). Retornar o máximo de crianças satisfeitas.
#
# Exemplo:
#   Entrada: g = [1,2,3], s = [1,1]
#   Saída: 1
#   Explicação: Há 3 crianças e 2 biscoitos. Como os dois biscoitos têm
#   tamanho 1, só a criança com gula 1 pode ser satisfeita.
#
# Abordagem: Ordena gulas e biscoitos e usa dois ponteiros: cada biscoito é
# dado à criança menos gulosa ainda não satisfeita, se couber; senão, é
# descartado.
#
# Tempo: O(n log n + m log m)   (n = crianças, m = biscoitos)
# Espaço: O(n + m)   (cópias ordenadas)
# ---------------------------------------------------------------------------
class Solucao:
    def findContentChildren(self, g: list[int], s: list[int]) -> int:
        gulas_das_criancas = sorted(g)
        tamanhos_dos_biscoitos = sorted(s)

        indice_crianca = 0
        indice_biscoito = 0
        criancas_satisfeitas = 0

        while indice_crianca < len(gulas_das_criancas) and indice_biscoito < len(tamanhos_dos_biscoitos):
            gula_da_crianca = gulas_das_criancas[indice_crianca]
            tamanho_do_biscoito = tamanhos_dos_biscoitos[indice_biscoito]

            if tamanho_do_biscoito >= gula_da_crianca:
                # O biscoito é grande o suficiente: satisfaz essa criança
                criancas_satisfeitas += 1
                indice_crianca += 1

            # Independentemente de satisfazer ou não, esse biscoito já foi avaliado
            indice_biscoito += 1

        return criancas_satisfeitas
