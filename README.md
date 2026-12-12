# User Directory

Search users from an API, mark favorites, read their posts and sort the list.
Users and posts are cached in localStorage.

**Live:** https://YOUR-USERNAME.github.io/YOUR-REPO/

## Run locally

```
npm install
npm start
```

## Scripts

`npm test` · `npm run lint` · `npm run format` · `npm run format:check`

## Reflection

**Which SDLC phase was the hardest for you, and why?**

<!-- TODO: replace this with your own answer -->

Testing was the hardest phase for me. To write tests I first had to move the
filter logic out of main.js into a pure function, because code that touches
the DOM or localStorage is hard to test. Thinking about edge cases (empty list,
wrong input) before writing the code was new for me.
