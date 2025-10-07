import React from 'react'
import '../assets/styles.css'
import { Link } from 'react-router-dom'

export class HeaderSelectedFilm extends React.Component {
    constructor(props) {
        super(props);

        // this.GetBack = this.GetBack.bind(this);
    }

    GetBack() {
        this.props.getBack();
    }

    render() {
        const { film } = this.props;
        const [year] = film.release_date.split('-');

        return (
            <div className='headerSelectedFilm'>
                <div className='logoAndSearchBtn'>
                    <div className='logo'>
                        netflixroulette
                    </div>
                    <div className='flexdiv'>
                        <Link to='/' className='searchSelectedBtn' onClick={this.GetBack}>SEARCH</Link>
                    </div>
                </div>

                <div className='selectedFilm'>
                    <div className='selectedImage'>
                        <img className='selectedFilmImg' src={film.poster_path}></img>
                    </div>
                    <div className='selectedInfo'>
                        <p className='selectedTitle'>{film.title}</p>
                        <p>{year}</p>
                        <p>{film.overview}</p>
                    </div>
                </div>
            </div>
        )
    }
}