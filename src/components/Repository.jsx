const KEY = "personagens";

function carregar() {
    const dados = sessionStorage.getItem(KEY);
    return dados ? JSON.parse(dados) : [];
}

function salvar(personagens) {
    sessionStorage.setItem(KEY, JSON.stringify(personagens));
}

export const personagemRepository = {

    salvar(personagem) {
        const personagens = carregar();
        personagens.push(personagem);
        salvar(personagens);
    },

    listar() {
        return carregar();
    },

    buscarPorNome(nome) {
        const personagens = carregar();
        return personagens.find(p => p.nome === nome);
    },

    remover(nome) {
        const personagens = carregar();
        const novaLista = personagens.filter(p => p.nome !== nome);
        salvar(novaLista);
    },

    editar(nomeAntigo, novoPersonagem) {
        const personagens = carregar();

        const atualizados = personagens.map(p => {
            if (p.nome === nomeAntigo) {
                return novoPersonagem;
            }
            return p;
        });

        salvar(atualizados);
    }

}