import React from 'react'
import { HeaderSearch } from './HeaderSearch.js'
import { HeaderSelectedFilm } from './HeaderSelectedFilm.js'
import '../assets/styles.css'

export class Header extends React.Component {
    constructor(props) {
        super(props)

        this.HandleFilterFilmChange = this.HandleFilterFilmChange.bind(this);
        this.GetBack = this.GetBack.bind(this);

        this.state = {
            searchFilm: null
        }
    }

    GetBack() {
        this.props.getBack();
    }

    HandleFilterFilmChange(filterFilm) {
        this.setState({
            searchFilm: filterFilm
        }, () => this.props.onFilterFilm(this.state.searchFilm));
    }

    render() {
        const { film } = this.props;

        if (!film) {
            return (
                <div className='mainheader'>
                    <HeaderSearch
                        onFilterFilmChange={this.HandleFilterFilmChange} />
                </div>
            )
        }

        return (
            <div className='mainheader'>
                <HeaderSelectedFilm
                    film={film}
                    getBack={this.GetBack} />
            </div>
        )
    }
}