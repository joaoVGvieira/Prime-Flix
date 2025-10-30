import { useEffect, useState } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import api from "../../services/api";
import './filme-info.css';
import { toast } from 'react-toastify';

function Filme() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [filme, setFilme] = useState({});
    const [loading, setLoading] = useState(true);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        async function loadFilme() {
            try {
                const response = await api.get(`/movie/${id}`, {
                    params: {
                        api_key: '66a106a7625b2257e33c6fc80eedf8b5',
                        language: 'pt-BR',
                    }
                });

                const minhaLista = localStorage.getItem("@primeflix");
                const filmesSalvos = JSON.parse(minhaLista) || [];
                const hasFilme = filmesSalvos.some((filmeSalvo) => filmeSalvo.id === response.data.id);

                setFilme(response.data);
                setIsSaved(hasFilme);
                setLoading(false);

            } catch (error) {
                console.log("Filme não encontrado", error);
                navigate("/", { replace: true });
            }
        }

        loadFilme();

        return () => {
            console.log("Componente desmontado");
        }
    }, [id, navigate]);

    function toggleSalvarFilme() {
        const minhaLista = localStorage.getItem("@primeflix");
        let filmesSalvos = JSON.parse(minhaLista) || [];

        const hasFilme = filmesSalvos.some((filmeSalvo) => filmeSalvo.id === filme.id);

        if (hasFilme) {
            filmesSalvos = filmesSalvos.filter((filmeSalvo) => filmeSalvo.id !== filme.id);
            localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));
            setIsSaved(false);
            toast.warn("Filme removido da sua lista!");
        } else {
            filmesSalvos.push(filme);
            localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));
            setIsSaved(true);
            toast.success("Filme salvo na sua lista!");
        }
    }

    if (loading) {
        return (
            <div className="loading-detalhes">
                <h2>Carregando detalhes do filme...</h2>
            </div>
        )
    }

    return (
        <div className="filme-container">
            <div
                className="filme-banner"
                style={{
                    backgroundImage: `url(https://image.tmdb.org/t/p/w1280/${filme.backdrop_path})`
                }}
            >
                <div className="filme-detalhes">
                    <h1>{filme.title}</h1>
                    <strong>Avaliação: {filme.vote_average.toFixed(1)} / 10</strong>
                    <h3>Sinopse</h3>
                    <p>{filme.overview}</p>

                    <div className="area-buttons">
                        <button onClick={toggleSalvarFilme} className="btn btn-primary">
                            {isSaved ? 'Remover da Lista' : 'Salvar na Lista'}
                        </button>
                        
                        <a
                            target="blank"
                            rel="external"
                            href={`https://www.youtube.com/results?search_query=${filme.title} Trailer`}
                            className="btn btn-secondary"
                        >
                            Trailer
                        </a>

                        {filme.imdb_id && (
                             <a
                                target="blank"
                                rel="external"
                                href={`https://www.imdb.com/title/${filme.imdb_id}`}
                                className="btn btn-secondary"
                            >
                                IMDB
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Filme;