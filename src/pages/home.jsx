import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { personagemController } from "../components/controller";
import '../assets/style.css'

export function Home() {

    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [personagens, setPersonagens] = useState([]);

    useEffect(() => {
        const lista = personagemController.listarPersonagens();
        setPersonagens(lista);
    }, []);

    function adicionar() {
        personagemController.criarPersonagem(nome, descricao);

        const listaAtualizada = personagemController.listarPersonagens();
        setPersonagens([...listaAtualizada]);

        setNome('');
        setDescricao('');
    }

    function remover(nome) {
        personagemController.removerPersonagem(nome);

        const lista = personagemController.listarPersonagens();
        setPersonagens([...lista]);
    }


    return(
        <div className="container">

            <h1>Seleção de Personagens</h1>

            <div className="lista-personagens">
                {personagens.map((p, index) => (
                    <div key={index} className="div-personagem">

                        <Link key={index} 
                        to={`/personagem/${p.nome}`} 
                        className="link-personagem">
                            {p.nome}
                        </Link>

                        <button onClick={() => remover(p.nome)}>
                            Remover
                        </button>
                    </div>
                ))}
            </div>

            <div className="form-personagem">
                <input
                    placeholder="Nome do personagem"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />

                <input
                    placeholder="Descrição"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                />

                <button onClick={adicionar}>
                    Adicionar personagem
                </button>
            </div>

        </div>
    )
}