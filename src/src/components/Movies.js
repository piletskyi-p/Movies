import React, { Component } from 'react'
import { Header } from './Header.js'
import { Content } from './Content.js'
import Footer from './Footer.js'
import { data } from '../data/films.json';

export class Movies extends Component {
	constructor(props) {
		super(props)

		this.handleFilterFilmChange = this.handleFilterFilmChange.bind(this);
		this.HandleSelectedFilm = this.HandleSelectedFilm.bind(this);
		this.GetBack = this.GetBack.bind(this);
		this.handleMovieChoice = this.handleMovieChoice.bind(this);
		this.handleMovieSearch = this.handleMovieSearch.bind(this);
		this.handleUrlAction = this.handleUrlAction.bind(this);

		this.state = {
			selectedFilm: null,
			searchedFilms: data,
			sortBy: 'date',
			selectedGenre: null
		}
	}

	componentDidMount() {
		var { params } = this.props.match.params;
		var path = window.location.pathname.split('/')[1];

		if(path){
			this.handleUrlAction(path, params);
		}	
	}

	handleUrlAction(path, params) {
		if (path === 'film') {
			this.handleMovieChoice(params);
		}

		if (path === 'search') {
			this.handleMovieSearch(params);
		}
	}

	handleMovieSearch(params) {
		const temp = params.split(' ');
		const type = temp[0];
		const value = temp.slice(1, temp.length).join(' ');

		const films = data;
		if (!value || !type) {
			return;
		  }
		  const filteredProperty = type === 'title' ? 'title' : 'genres';
		  const result = films.filter((film) => film[filteredProperty].includes(value));
		  this.handleFilterFilmChange(result);
	}

	handleMovieChoice(movieId) {
		const movie = data.filter(film => film.id == movieId)[0];
		if (movie !== null) {
			const result = data.filter(film => film.genres.includes(movie.genres[0]))
			this.setState({
				selectedFilm: movie,
				selectedGenre: movie.genres[0],
				searchedFilms: result
			});
		}
	}

	GetBack() {
		this.setState({
			selectedFilm: null,
			searchedFilms: data,
			sortBy: 'date',
			selectedGenre: null
		})
	}

	HandleSelectedFilm(selected) {
		const result = data.filter(film => film.genres.includes(selected.genres[0]))
		this.setState({
			selectedFilm: selected,
			selectedGenre: selected.genres[0],
			searchedFilms: result
		});
	}

	handleFilterFilmChange(filterFilm) {
		this.setState({
			searchedFilms: filterFilm
		});
	}

	handleSortByChange(sortByValue) {
		this.setState({
			sortBy: sortByValue
		});
	}

	render() {
		const { selectedFilm, searchedFilms, selectedGenre } = this.state;

		return (
			<div>
				<Header
					film={selectedFilm}
					onFilterFilm={this.handleFilterFilmChange}
					getBack={this.GetBack} />
				<Content
					films={searchedFilms}
					handleSortBy={this.handleSortByChange}
					handleSelectedFilm={this.HandleSelectedFilm}
					selectedGenre={selectedGenre} />
				<Footer />
			</div>
		)
	}
}