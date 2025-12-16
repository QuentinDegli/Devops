# Music API

A simple REST API for managing music tracks using Express.js with in-memory storage.

## Installation

```bash
npm install
```

## Usage

Start the server:
```bash
npm start
```

For development with auto-reload (Node.js 18+):
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Get all musics
```
GET /api/musics
```

### Get single music
```
GET /api/musics/:id
```

### Create new music
```
POST /api/musics
Content-Type: application/json

{
  "title": "Song Title",
  "artist": "Artist Name",
  "album": "Album Name",
  "year": 2024
}
```

### Update music
```
PUT /api/musics/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "artist": "Updated Artist",
  "album": "Updated Album",
  "year": 2024
}
```

### Delete music
```
DELETE /api/musics/:id
```

## Data Structure

Each music object contains:
- `id` (number): Unique identifier
- `title` (string): Song title (required)
- `artist` (string): Artist name (required)
- `album` (string): Album name (optional)
- `year` (number): Release year (optional)

## Note

This API uses in-memory storage. All data will be lost when the server restarts.
