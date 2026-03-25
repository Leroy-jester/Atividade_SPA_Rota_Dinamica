import { useParams, Link, useNavigate } from "react-router-dom"
import { personagemController } from "../components/controller";
import '../assets/style.css'

export function Detalhes() {

    const { nome } = useParams();
    const navigate = useNavigate();

    const personagem = personagemController.buscarPersonagem(nome);

    function editar(nomeAntigo) {

        const nomeNovo = prompt("Novo nome:");
        const novaDescricao = prompt("Nova descrição:");

        personagemController.editarPersonagem(
            nomeAntigo,
            nomeNovo,
            novaDescricao
        );

        alert("Personagem atualizado!");

        navigate("/"); // volta para home
    }

    return (
        <div className="container">

            <h1>{personagem?.nome}</h1>
            <p>{personagem?.descricao}</p>

            <div className="fazerbagui">

                <button onClick={() => editar(nome)}>
                    Editar
                </button>

                <Link to="/">
                    <button className="btn-voltar">
                        Voltar para Home
                    </button>
                </Link>

            </div>
        </div>
    )
}