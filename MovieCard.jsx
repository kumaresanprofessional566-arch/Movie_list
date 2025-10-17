import React from 'react';
import './MovieCard.css';
import Star from "../../../assets/star.png";
import Fire from "../../../assets/fire.png";


const MovieCard = ({movie}) => {
  return (
    <a href={`https://www.themoviedb.org/movie/${movie.id}`} target='_blank' className="movie_card">
      <img 
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt="Movie Poster"
        className="movie_poster"
      />

      {/* All content inside overlay */}
      <div className="movie_details">
        <h3 className="movie_details_heading">{movie.original_title}</h3>

        <div className="movie_date_rate">
          <p>{movie.release_date}</p>
          <p className='align_center'>
            {movie.vote_average}
            5 <img src={Star} alt="rating" className="card_emoji" />
          </p>
        </div>

        <p className="movie_description">
          {movie.overview.slice(0,100)+"..."}
         
        </p>
      </div>
    </a>
  );
};

export default MovieCard;
