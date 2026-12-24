Run the API locally with Node 22+ and MySQL. Copy .env.example to .env.local and set the connection values. Use an account with SELECT access only to filteredtable.transport. The table columns are id, date, name, quantity and distance. Process environment values take precedence. Never commit .env.local.

Run npm ci, npm test and npm start from this directory. The API listens on 127.0.0.1:3001. Its automated test mocks the database.
