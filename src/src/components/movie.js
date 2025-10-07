import React from 'react'
import { Link } from 'react-router-dom'


export class Movie extends React.Component {
    constructor(props) {
        super(props)

        this.setSelectedMovie = this.setSelectedMovie.bind(this);

        this.state = {
            selectedMovie: null
        }
    }

    setSelectedMovie(event) {
        this.setState({
            selectedMovie: this.props.movie
        })
        this.props.handleSelectedFilm(this.props.movie);
    }

    render() {
        const { movie } = this.props;
        const [year] = movie.release_date.split('-');
        const path = '/film/' + movie.id;

        return (
            <Link to={path} className='selectMovie'>
                <div className='movie' onClick={this.setSelectedMovie}>
                    <div className='flexdiv'>
                        <img className='filmImg' src={movie.poster_path}></img>
                    </div>
                    <div className='filmDeacription'>
                        <div className='nameYear'>
                            <div id='title' className='flexdiv'>
                                {movie.title}
                            </div>
                            <div id='year' className='flexdiv'>
                                {year}
                            </div>
                        </div>
                        <br></br>
                        <div id='genre' className='flexdiv'>
                            {movie.genres[0]}
                        </div>
                    </div>
                </div>
            </Link>
        )
    }
}