import type Album from "@/interfaces/Album";
import type Usuario from "@/interfaces/Usuario";
import { defineStore } from "pinia";

interface State {
    usuarioLogado?: Usuario,
    carrinho: Album[]
}

export const useStore = defineStore('store', {
    state: (): State => ({
        carrinho: []
    }),
    getters: {
        quantidadeItens(state) {
            return state.carrinho.length
        },
        getUsuario(state) {
            return state.usuarioLogado
        } 
    },
    actions: {
        adicionarCarrinho(album: Album) {
            this.carrinho.push(album)
        },
        login(usuario: Usuario) {
            this.usuarioLogado = usuario
        },
        logout() {
            this.usuarioLogado = {} as Usuario
        }
    }
})

