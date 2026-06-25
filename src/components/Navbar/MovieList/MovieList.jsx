import React, { useEffect, useState } from 'react'
import _ from 'lodash'

import './MovieList.css'
import MovieCard from './MovieCard'

const MovieList = ({type, title}) => {

    const [movies, setMovies] = useState([]);
    const [filterMovies, setFilterMovies] = useState([]);
    const [minRating, setMinRating] = useState(0);
    const [sort, setSort] = useState({
        by: 'default',
        order: 'asc'
    });

    useEffect(() => {
        // fetch movies from api
        fetchMovies();
    }, [])

    useEffect(() => {
        if (sort.by !== 'default') {
            const sortedMovies = _.orderBy(filterMovies, [sort.by], [sort.order]);
            setFilterMovies(sortedMovies);
        }
    }, [sort])

    const fetchMovies = async () => {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${type}?api_key=6a2cffa0b57f1b87d70869ab307d603f`)

        const data = await response.json();
        setMovies(data.results);
        setFilterMovies(data.results);

    }

    const handleFilter = rate => {
        if (rate === minRating) {
            setMinRating(0);
            setFilterMovies(movies);
        } else{
        setMinRating(rate);

        const filtered = movies.filter(movie => movie.vote_average >= rate);
        setFilterMovies(filtered);
        }
    };

    const handleSort = e => {
        const { name, value } = e.target;
        setSort(prev => ({ ...prev, [name]: value }));

    }

   

  return (
    <section className='movie_list' id={type}>

        <header className='movie_list_header' >
            <h2 className='movie_list_heading'>{title}</h2>

            <div className="movie_list_fs">
                <ul className="movie_filter">
                    <li className={minRating === 8 ? 'movie_filter_item active' : 'movie_filter_item'} onClick={() => handleFilter(8)}>8+ Star</li>
                    <li className={minRating === 7 ? 'movie_filter_item active' : 'movie_filter_item'} onClick={() => handleFilter(7)}>7+ Star</li>
                    <li className={minRating === 6 ? 'movie_filter_item active' : 'movie_filter_item'} onClick={() => handleFilter(6)}>6+ Star</li>
                </ul>

                <select name="by" id="" onChange={handleSort} value={sort.by} className="movie_sorting">
                    <option value="default">Sort By</option>
                    <option value="release_date">Date</option>
                    <option value="vote_average">Rating</option>
                </select>

                <select name="order" id="" onChange={handleSort} value={sort.order} className="movie_sorting">
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                </select>
            </div>

        </header>

        <div className="movie_cards">
           {
            filterMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
           ))} 
        </div>

    </section>
  )
}


export default MovieList