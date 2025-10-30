import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import './favoritos.css';

function Favoritos() {
    const [favoritos, setFavoritos] = useState([]);

    useEffect(() => {
        const minhaLista = localStorage.getItem("@primeflix");
        setFavoritos(minhaLista ? JSON.parse(minhaLista) : []);
    }, []);

    function excluirFilme(id) {
        let filtroFilmes = favoritos.filter((item) => {
            return (item.id !== id);
        });
        
        setFavoritos(filtroFilmes);
        localStorage.setItem("@primeflix", JSON.stringify(filtroFilmes));
    }

    return (
        <div className="favoritos-container">
            <h1>Minha Lista</h1>

            {favoritos.length === 0 && <span>Você não possui nenhum filme salvo.</span>}

            <ul className="lista-filmes">
                {favoritos.map((filme) => {
                    return (
                        <li key={filme.id} className="filme-card-favorito">
                            <Link to={`/filme/${filme.id}`} className="filme-card-link">
                                <img src={`https://image.tmdb.org/t/p/w500/${filme.poster_path}`} alt={filme.title} />
                                <strong>{filme.title}</strong>
                            </Link>

                            <div className="favorito-botoes">
                                <Link to={`/filme/${filme.id}`} className="btn btn-secondary">
                                    Detalhes
                                </Link>
                                <button onClick={() => excluirFilme(filme.id)} className="btn btn-primary">
                                    Excluir
                                </button>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default Favoritos;