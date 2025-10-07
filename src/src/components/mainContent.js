import React from 'react'
import { Movie } from './Movie.js'

export class MainContent extends React.Component {
    constructor(props) {
        super(props)
        this.HandleSelectedFilm = this.HandleSelectedFilm.bind(this);
        this.RenderMovies = this.RenderMovies.bind(this);
    }

    HandleSelectedFilm(selectedFilm) {
        this.props.handleSelectedFilm(selectedFilm);
    }

    RenderMovies(e) {
        const films = this.props.films.map((elem) => {
            return <Movie movie={elem} key={elem.id} handleSelectedFilm={this.HandleSelectedFilm} />;
        });

        return films;
    }

    render() {
        return (
            <div className='mainContent'>
                {this.RenderMovies()}
            </div>
        )
    }
}