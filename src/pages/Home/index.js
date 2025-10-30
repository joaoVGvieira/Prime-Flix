// src/pages/Home/index.js

import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from 'react-router-dom';
import './home.css';

function Home() {
    const [films, setFilmes] = useState([]);
    const [loading, setLoading] = useState(true);
    
    useEffect( () => {
        async function loadFilmes() {
            const response = await api.get('movie/now_playing', {
                params: {
                    api_key: '66a106a7625b2257e33c6fc80eedf8b5', 
                    language: 'pt-BR',
                    page: 1
                }
            });
            
            setFilmes(response.data.results.slice(0, 15));
            setLoading(false);
        }

        loadFilmes();
    }, []);

    if(loading) {
        return (
            <div className="loading">
                <h2>Carregando filmes...</h2>
            </div>
        )
    }

    return (
        <div className="home-container">
            <div className="lista-filmes">
                {films.map( (film) => {
                    return (
                        
                        <Link to={`/filme/${film.id}`} key={film.id} className="filme-card">
                            <img src={`https://image.tmdb.org/t/p/w500/${film.poster_path}`} alt={film.title} />
                            <strong>{film.title}</strong>
                        </Link>
                    )
                })}
            </div>
        </div>
    );
}

export default Home;