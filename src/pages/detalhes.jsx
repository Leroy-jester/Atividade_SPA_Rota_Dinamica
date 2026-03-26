import { useParams, Link, useNavigate } from "react-router-dom"
import { personagemController } from "../components/controller";
import '../assets/style.css'
import { useEffect, useState } from "react";

export function Detalhes() {

    const { nome } = useParams();
    const navigate = useNavigate();
    const [dados, setDados] = useState(null)

    const personagem = personagemController.buscarPersonagem(nome);

    const buscar = () => {
                fetch(`https://dog.ceo/api/breeds/image/random`)
                    .then(res => res.json())
                    .then(data => setDados(data))
            }

    useEffect (()=>{
            const el = document.getElementById('gradient');

            const randomColor1 = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
            const randomColor2 = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');

            el.style.background = `linear-gradient(${randomColor1}, ${randomColor2})`;

            buscar()
    }, [])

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

    return (<>
    <body id="gradient">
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

                <img src={dados}/>

            </div>
        </div>
    </body>
        </>
    )
}