// ---------------------------------------------------------------------------
// 355. Design Twitter
// https://leetcode.com/problems/design-twitter/
//
// Versão em TypeScript de design_twitter.py (problema, exemplo e abordagem estão lá).
//
// Diferenças em relação ao Python: MinHeap de _shared no lugar de heapq,
// ordenando só pelo tempo (que é único, então substitui a comparação de
// tuplas); defaultdict vira Map com get-or-create explícito; o conjunto
// "seguidos | {usuario}" vira um novo Set copiado com o próprio usuário.
//
// Tempo: O(1) por postarTweet/seguir/deixarDeSeguir;
//        O(f log f) por obterFeedDeNoticias   (f = quantidade de usuários seguidos)
// Espaço: O(t + s)   (t = total de tweets, s = total de relações de seguir)
// ---------------------------------------------------------------------------
import { MinHeap } from "../_shared/min_heap.ts";

// (tempo, id_do_tweet, usuario, indice_do_tweet)
type Candidato = [number, number, number, number];

export class Twitter {
    private contadorDeTempo: number;
    private readonly tweetsPorUsuario: Map<number, [number, number][]>;
    private readonly seguidosPorUsuario: Map<number, Set<number>>;

    constructor() {
        this.contadorDeTempo = 0; // serve como "relógio": quanto maior, mais recente
        this.tweetsPorUsuario = new Map(); // usuario -> lista de (tempo, id_do_tweet)
        this.seguidosPorUsuario = new Map(); // usuario -> conjunto de usuarios que ele segue
    }

    private obterTweets(idUsuario: number): [number, number][] {
        let tweets = this.tweetsPorUsuario.get(idUsuario);
        if (tweets === undefined) {
            tweets = [];
            this.tweetsPorUsuario.set(idUsuario, tweets);
        }
        return tweets;
    }

    private obterSeguidos(idUsuario: number): Set<number> {
        let seguidos = this.seguidosPorUsuario.get(idUsuario);
        if (seguidos === undefined) {
            seguidos = new Set();
            this.seguidosPorUsuario.set(idUsuario, seguidos);
        }
        return seguidos;
    }

    postarTweet(idUsuario: number, idTweet: number): void {
        this.obterTweets(idUsuario).push([this.contadorDeTempo, idTweet]);
        this.contadorDeTempo -= 1; // decrescente: valores menores = mais recentes, facilita o heap depois
    }

    obterFeedDeNoticias(idUsuario: number): number[] {
        const heapCandidatos = new MinHeap<Candidato>((a, b) => a[0] - b[0]);

        const usuariosRelevantes = new Set(this.obterSeguidos(idUsuario));
        usuariosRelevantes.add(idUsuario);

        for (const usuario of usuariosRelevantes) {
            const tweetsDoUsuario = this.obterTweets(usuario);
            if (tweetsDoUsuario.length > 0) {
                const indiceDoUltimoTweet = tweetsDoUsuario.length - 1;
                const [tempo, idTweet] = tweetsDoUsuario[indiceDoUltimoTweet];
                heapCandidatos.inserir([tempo, idTweet, usuario, indiceDoUltimoTweet]);
            }
        }

        const osDezMaisRecentes: number[] = [];

        while (!heapCandidatos.estaVazio() && osDezMaisRecentes.length < 10) {
            const [, idTweet, usuario, indiceDoTweet] = heapCandidatos.remover()!;
            osDezMaisRecentes.push(idTweet);

            const proximoIndice = indiceDoTweet - 1;
            if (proximoIndice >= 0) {
                const tweetsDoUsuario = this.obterTweets(usuario);
                const [proximoTempo, proximoIdTweet] = tweetsDoUsuario[proximoIndice];
                heapCandidatos.inserir([proximoTempo, proximoIdTweet, usuario, proximoIndice]);
            }
        }

        return osDezMaisRecentes;
    }

    seguir(idSeguidor: number, idSeguido: number): void {
        if (idSeguidor !== idSeguido) {
            this.obterSeguidos(idSeguidor).add(idSeguido);
        }
    }

    deixarDeSeguir(idSeguidor: number, idSeguido: number): void {
        this.obterSeguidos(idSeguidor).delete(idSeguido);
    }
}
