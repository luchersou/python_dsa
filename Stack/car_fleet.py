# ---------------------------------------------------------------------------
# 853. Car Fleet
# https://leetcode.com/problems/car-fleet/
#
# Problema: n carros vão para a posição target em uma estrada de mão única,
# com posições e velocidades dadas. Um carro não ultrapassa o da frente: ao
# alcançá-lo forma um pelotão. Retornar quantos pelotões chegam ao destino.
#
# Exemplo:
#   Entrada: target = 12, position = [10,8,0,5,3], speed = [2,4,1,1,3]
#   Saída: 3
#   Explicação: os carros em 10 e 8 formam um pelotão em 12; o carro em 0
#   segue sozinho; os carros em 5 e 3 formam um pelotão em 6.
#
# Abordagem: ordena os carros do mais próximo ao mais distante do alvo e
# calcula o tempo de chegada; uma pilha guarda o tempo de cada pelotão e só
# empilha quando o carro é mais lento que o pelotão da frente.
#
# Tempo: O(n log n)
# Espaço: O(n)
# ---------------------------------------------------------------------------

def car_fleet(target, position, speed):
    carros = sorted(zip(position, speed), reverse=True)  # do mais próximo ao mais longe do alvo
    pilha_tempos = []  # tempo de chegada de cada pelotão já formado

    for posicao_atual, velocidade_atual in carros:
        tempo_para_chegar = (target - posicao_atual) / velocidade_atual

        # Se o carro atual é mais lento (leva mais tempo) que o pelotão da frente,
        # ele não alcança: forma um novo pelotão
        if not pilha_tempos or tempo_para_chegar > pilha_tempos[-1]:
            pilha_tempos.append(tempo_para_chegar)
        # Caso contrário, ele alcança o pelotão da frente e "gruda" nele
        # (não faz nada, pois já pertence ao pelotão cujo tempo está no topo)

    return len(pilha_tempos)
