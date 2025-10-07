# Movie Database Application

A React-based movie database application built with Webpack that allows users to browse, search, and filter movies.

## Features

- **Movie Browsing**: Browse through a collection of movies with detailed information
- **Search Functionality**: Search for movies by title
- **Genre Filtering**: Filter movies by different genres
- **Movie Details**: View detailed information about selected movies
- **Responsive Design**: Clean and responsive user interface
- **Routing**: Client-side routing with React Router
- **Error Handling**: Error boundary implementation for better user experience

## Technology Stack

- **Frontend Framework**: React 16.8.6
- **State Management**: Redux 4.0.1
- **Routing**: React Router DOM 5.0.1
- **Build Tool**: Webpack 4.31.0
- **Transpiler**: Babel
- **Styling**: CSS with CSS Loader
- **Development Server**: Webpack Dev Server
- **Testing**: Jest

## Project Structure

```
src/
├── index.js                 # Application entry point
├── index.html              # HTML template
├── assets/                 # Static assets
│   ├── styles.css         # Main stylesheet
│   └── NotFoundStyles.css # 404 page styles
├── components/            # React components
│   ├── app.js            # Main app component with routing
│   ├── Movies.js         # Movies container component
│   ├── header.js         # Header component
│   ├── headerSearch.js   # Search functionality
│   ├── content.js        # Content display component
│   ├── movie.js          # Individual movie component
│   ├── footer.js         # Footer component
│   ├── NotFound.js       # 404 error page
│   └── errorBoundary.js  # Error boundary component
└── data/
    └── films.json        # Movie database
```

## Installation

1. **Clone the repository**
   ```bash
   git clone git@git.epam.com:Pavlo_Piletskyi/CDP_FE.git
   cd CDP_FE
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Development

### Available Scripts

- **`npm run dev`** - Start development server with hot reload
- **`npm run build`** - Build for development
- **`npm run prod`** - Build for production
- **`npm run server`** - Start Express server
- **`npm test`** - Run Jest tests

### Development Server

Start the development server:
```bash
npm run dev
```

The application will open automatically in your default browser at `http://localhost:8080`.

### Production Build

Create a production build:
```bash
npm run prod
```

## Configuration

The project uses multiple Webpack configurations:

- **`webpack.common.config.js`** - Common configuration
- **`DEV.config.js`** - Development environment configuration
- **`PROD.config.js`** - Production environment configuration
- **`ENV.config.js`** - Environment-specific settings

## Application Routes

- **`/`** - Home page with all movies
- **`/film/:params`** - Movie details page
- **`/search/:params`** - Search results page
- **`*`** - 404 Not Found page

## Features in Detail

### Movie Search
- Real-time search functionality
- Search by movie title
- URL-based search parameters

### Movie Filtering
- Filter by genre
- Sort by date or other criteria
- Dynamic filtering with instant results

### Movie Details
- Detailed movie information including:
  - Title and tagline
  - Release date
  - Vote average and count
  - Overview and plot
  - Budget and revenue
  - Runtime
  - Genres

### Error Handling
- Error boundary component catches and displays errors gracefully
- 404 page for invalid routes
- Robust error handling throughout the application

## Dependencies

### Production Dependencies
- React & React DOM for UI components
- React Redux for state management
- Redux for application state
- React Router for navigation
- Express for server functionality
- Immutable.js for immutable data structures

### Development Dependencies
- Babel for JavaScript transpilation
- Webpack for bundling and development server
- Various loaders for assets (CSS, images, files)
- Jest for testing

## Browser Support

This application supports modern browsers that are compatible with:
- ES6+ features
- React 16.8+
- Modern CSS features

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the package.json for details.

## Author

**Pavlo Piletskyi**

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Open your browser to `http://localhost:8080`
4. Start browsing movies!

The application will load with a collection of movies that you can search, filter, and explore.