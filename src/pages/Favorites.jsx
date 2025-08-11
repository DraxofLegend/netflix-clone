import '../css/Favorites.css';
import { useMovieContext } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';

function Favorites()
{
    const {Favorites} = useMovieContext();

    if (Favorites)
    {
        return(
        <div className="favorites">
            <h2>Favorite Movies</h2>
        <div className="movies-grid">
            {Favorites.map((movie) =>
            (<MovieCard movie={movie} key={movie.id}/>))}
        </div>
        </div>)
    }
}




export default Favorites;