import React from 'react'
import '../assets/styles.css'
import Films from '../data/films.json'

export class HeaderSearch extends React.Component {
    constructor(props) {
        super(props)

        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.setTitleSearch = this.setTitleSearch.bind(this);
        this.setGenreSearch = this.setGenreSearch.bind(this);
        this.getPath = this.getPath.bind(this);

        this.state = {
            filmName: '',
            findBy: 'title'
        }
    }

    setTitleSearch(event) {
        this.setState({ findBy: 'title' });
    }

    setGenreSearch(event) {
        this.setState({ findBy: 'genre' });
    }

    handleChange(event) {
        this.setState({ filmName: event.target.value });
    }


    getPath(event) {
        const { filmName, findBy } = this.state;
        const path = findBy + '%20' + filmName;

        return path;
    }

    handleSubmit(event) {
        const { filmName, findBy } = this.state;
        const films = Films.data;

        if (!filmName || !findBy) {
            return;
          }
          
          const filteredProperty = findBy === 'title' ? 'title' : 'genres';
          const result = films.filter((film) => film[filteredProperty].includes(filmName));
          window.location = '/search/' + this.getPath();
          this.props.onFilterFilmChange(result);
          event.preventDefault();
          
    }

    render() {


        return <form onSubmit={this.handleSubmit}>
            <div className='headerSearch'>
                <h1>FIND YOUR MOVIE</h1>
                <input type='text' className='textsearch' placeholder='Search' value={this.state.filmName} onChange={this.handleChange}></input>
                <div className='headerContainer'>
                    <div className='flexdiv'>
                        <p className='searchBy'>SEARCH BY</p>
                        <div className="switch-field">
                            <input type="radio" id="radio-one" name="switch-filtre" value='title' onClick={this.setTitleSearch} defaultChecked />
                            <label htmlFor="radio-one">Title</label>
                            <input type="radio" id="radio-two" name="switch-filtre" value='genre' onClick={this.setGenreSearch} />
                            <label htmlFor="radio-two">Genre</label>
                        </div>
                    </div>
                    <div className='flexdiv'>
                        <input type="submit" className='searchBtn' value="SEARCH" />
                    </div>
                </div>
            </div>
        </form>
    }
}