# React Custom Hooks: useFetch

A photo gallery that loads products through a reusable `useFetch(url)` hook.

## Run
    npm install
    npm run dev

## Decisions
- The hook returns `data`, `loading`, `error` and `refetch`.
- `AbortController` cancels outdated requests.
- HTTP errors and invalid JSON are reported as errors.
- `loading` is derived from the request key, so old data never shows for a new URL.
- Bad image URLs fall back to a placeholder.
- The responsive grid follows the assignment's demo.
