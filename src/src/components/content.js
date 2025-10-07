import React from 'react'
import { HeaderContent } from './HeaderContent.js'
import { MainContent } from './MainContent.js'
import NotFoundContent from './NotFoundContent.js'

export class Content extends React.Component {
    constructor(props) {
        super(props)

        this.handleSortBy = this.handleSortBy.bind(this);
        this.sortFilms = this.sortFilms.bind(this);
        this.HandleSelectedFilm = this.HandleSelectedFilm.bind(this);

        this.state = {
            sortBy: 'date'
        }
    }

    HandleSelectedFilm(selectedFilm) {
        this.props.handleSelectedFilm(selectedFilm);
    }

    sortFilms(films) {
        if (this.state.sortBy === 'date') {
            return films.sort((a, b) => a.release_date < b.release_date ? 1 : -1)
        }
        else if (this.state.sortBy === 'raiting') {
            return films.sort((a, b) => b.vote_count - a.vote_count);
        }
    }

    handleSortBy(sortType) {
        this.setState({
            sortBy: sortType
        })
    }

    render() {
        const { films, selectedGenre } = this.props;

        if (!films.length) {
            return (
                <div className='content'>
                    <NotFoundContent />
                </div>
            );
        }

        const movies = this.sortFilms(films);
        return (
            <div className='content'>
                <HeaderContent
                    length={movies.length}
                    handleMethodSortBy={this.handleSortBy}
                    selectedGenre={selectedGenre} />
                <MainContent
                    films={movies}
                    handleSelectedFilm={this.HandleSelectedFilm} />
            </div>
        )
    }
}