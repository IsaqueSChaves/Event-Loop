# event-loop-api

Sample HTTP API illustrating Node.js Event Loop concepts: blocking the main thread vs. async/await.

## Article

Based on the article: _link a ser adicionado_

## Routes

- `GET /` — returns a simple greeting.
- `GET /block` — blocks the main thread for 5 seconds via a busy-wait loop. While this request is in flight, the entire process stops responding.
- `GET /database-request` — simulates a 5-second async I/O operation using `setTimeout` + `await`. The event loop stays responsive: other routes continue to be served during the wait.

## Scripts

```bash
npm install         # install dev dependencies (eslint, prettier)
npm start           # run the HTTP server on port 3000
npm run lint        # run eslint
npm run lint:fix    # run eslint with autofix
npm run format      # format the project with prettier
npm run format:check # check formatting without writing
```

## Try it

```bash
npm start
# in another terminal:
curl http://localhost:3000/                  # instant
curl http://localhost:3000/block             # 5s, blocks every other request too
curl http://localhost:3000/database-request  # 5s, but other routes stay responsive
```
