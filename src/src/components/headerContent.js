import React from 'react'

export class HeaderContent extends React.Component {
    constructor(props) {
        super(props)

        this.setDateSort = this.setDateSort.bind(this);
        this.setRaitingSort = this.setRaitingSort.bind(this);

        this.state = {
            sortBy: 'date'
        }
    }

    setDateSort(event) {
        this.setState({
            sortBy: 'date'
        }, () => this.props.handleMethodSortBy(this.state.sortBy));
    }

    setRaitingSort(event) {
        this.setState({
            sortBy: 'raiting'
        }, () => this.props.handleMethodSortBy(this.state.sortBy));
    }

    render() {
        const { selectedGenre, length } = this.props;

        if (!selectedGenre) {
            return (
                <div className='headerContent'>
                    <div className='flexdiv'>
                        <label className='filmNumber'> {length} movies found</label>
                    </div>
                    <div className='flexdiv'>
                        <div className="switch-field-sort">
                            <label>Sort by:</label>

                            <input type="radio" id="radio-one-sort" name="switch-filtre" onClick={this.setDateSort} defaultChecked />
                            <label htmlFor="radio-one-sort">release date</label>

                            <input type="radio" id="radio-two-sort" name="switch-filtre" onClick={this.setRaitingSort} />
                            <label htmlFor="radio-two-sort">raiting</label>
                        </div>
                    </div>
                </div>
            )
        }

        return (
            <div className='headerContentForGenre'>
                <label className='searchedGenre'> Films by {selectedGenre} genre:</label>
            </div>
        )
    }
}