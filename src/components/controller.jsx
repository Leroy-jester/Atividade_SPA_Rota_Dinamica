import { personagemService } from "./service";

export const personagemController = {

    criarPersonagem(nome, descricao) {
        personagemService.criar(nome, descricao);
    },

    listarPersonagens() {
        return personagemService.listar();
    },

    buscarPersonagem(nome) {
        return personagemService.buscar(nome);
    },

    removerPersonagem(nome) {
        personagemService.remover(nome);
    },

    editarPersonagem(nomeAntigo, nomeNovo, descricaoNova) {
        personagemService.editar(nomeAntigo, nomeNovo, descricaoNova);
    }

}