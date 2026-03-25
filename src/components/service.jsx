import { personagemRepository } from "./Repository";

export const personagemService = {

    criar(nome, descricao) {
        if(nome == "" && descricao == ""){
            window.alert('Insira o nome ou a descrição')
            return console.error('não pode inserir personagens vazios');
        } 
        const personagem = {
            nome,
            descricao
        };

        personagemRepository.salvar(personagem);
    },

    listar() {
        return personagemRepository.listar();
    },

    buscar(nome) {
        return personagemRepository.buscarPorNome(nome);
    },

    remover(nome) {
        personagemRepository.remover(nome);
    },

    editar(nomeAntigo, nomeNovo, descricaoNova) {
        if (nomeNovo == "" && descricaoNova == "") {
            window.alert('AI AI AI AI AI AI AI AI AI AI AI AI AI AIA AI AIAI A IAI ')
            return console.error('é preciso colocar os dados certos no inputz');
        }
        personagemRepository.editar(nomeAntigo, {
            nome: nomeNovo,
            descricao: descricaoNova
        });
    }

}