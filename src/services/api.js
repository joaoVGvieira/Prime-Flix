//https://api.themoviedb.org/3/
//https://api.themoviedb.org/3/movie/now_playing?api_key=66a106a7625b2257e33c6fc80eedf8b5&language=pt-BR&region=BR

import axios from "axios";

const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3/',
});

export default api;
