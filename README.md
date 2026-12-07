# Curio Cabinet

A responsive digital art gallery that allows users to discover, explore,
and curate artworks from the Art Institute of Chicago's public collection.

Curio Cabinet combines a museum-inspired interface with server-side
rendering, REST API integration, and persistent client-side storage.

## Live Demo

[Explore Curio Cabinet](https://curio-cabinet.onrender.com/)

Note: The application is hosted on Render's free tier.
The initial load may take up to a minute after inactivity.

## Features

- Search artworks by title, artist, and subject
- Filter artworks by category
- Numbered pagination with persistent search parameters
- Individual artwork details
- Personal favorites saved using localStorage
- Responsive design for desktop, tablet, and mobile
- Custom error pages and defensive error handling
- Automated pagination unit tests

## Tech Stack

| Technology          | Purpose                       |
| ------------------- | ----------------------------- |
| Node.js             | JavaScript runtime            |
| Express.js          | Backend framework and routing |
| EJS                 | Server-side rendering         |
| JavaScript (ES6+)   | Application logic             |
| HTML5 and CSS3      | Responsive user interface     |
| Fetch API           | External API integration      |
| localStorage        | Client-side persistence       |
| Node.js Test Runner | Automated unit testing        |
| Git and GitHub      | Version control               |
| Lucide              | Interface icons               |

## Application Architecture

The application follows a modular structure that separates routing,
API communication, utility functions, presentation, and configuration.

```text
curioCabinet/
├── config/
├── public/
│   ├── css/
│   ├── images/
│   └── js/
├── routes/
├── services/
├── tests/
├── utils/
├── views/
│   └── partials/
├── index.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm
- Git

### Installation

```bash
git clone https://github.com/Aiman-Siddiqui/curio-cabinet.git
cd curio-cabinet
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Production

```bash
npm start
```

### Running Tests

```bash
npm test
```

## Engineering Highlights

- Separation of concerns through modular routes, services, and utilities
- Server-side API integration and response transformation
- Input validation and query parameter management
- Reusable EJS components
- Safe rendering of external artwork data
- Defensive programming and graceful error handling
- Automated testing of pagination logic
- Responsive and accessible interface elements

## API and Attribution

Artwork data and collection images are provided by the
[Art Institute of Chicago API](https://api.artic.edu/docs/).

The searchable gallery focuses on public-domain artworks.

## Future Enhancements

- User authentication
- Database-backed personal collections
- Cross-device favorites synchronization
- Advanced search and filtering
- API response caching
- Expanded automated test coverage

## Author

**Aiman Siddiqui**

[GitHub](https://github.com/Aiman-Siddiqui)
