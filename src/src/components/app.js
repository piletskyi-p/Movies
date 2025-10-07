import React from 'react'
import { Movies } from './Movies.js'
import { ErrorBoundary } from './ErrorBoundary.js'
import { BrowserRouter, Route, Switch } from 'react-router-dom'
import NotFound from './NotFound.js'

export class App extends React.Component {

    render() {
        return (
            <ErrorBoundary>
                <BrowserRouter>
                    <Switch>
                        <Route exact path='/' component={(props) => <Movies {...props} />} />
                        <Route path='/film/:params' component={(props) => <Movies {...props} />} />
                        <Route path='/search/:params' component={(props) => <Movies {...props} />} />
                        <Route component={NotFound}></Route>
                    </Switch>
                </BrowserRouter>
            </ErrorBoundary>
        )
    }
}