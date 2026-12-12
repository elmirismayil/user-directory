# User Directory through the SDLC

1. Plan goal: list users from an API, search, favorites, posts
2. Requirements 3 user stories as GitHub Issues (docs/issues.md)
3. Design api / posts / storage / ui / filter / main (one job each)
4. Build code on branches, small commits (feat:, fix:, docs:, test:)
5. Test npm test (node:test) + manual checks in the browser
6. Deploy GitHub Pages (branch main, root folder)
7. Maintain bug reports and new features -> new versions

## Modules

- api.js fetch users from the server
- posts.js fetch the posts of one user
- storage.js localStorage helpers and cache
- filter.js pure functions: filter (and sort) the user list
- ui.js build and update the DOM
- main.js state + events (entry file)
