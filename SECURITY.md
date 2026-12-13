# Security policy

## Supported version

Only the `main` branch and the live deployment at https://shay-acoca.onrender.com are maintained. Older branches and tags do not receive fixes.

## Reporting a vulnerability

Please do not open a public issue. Report it privately through GitHub (**Security** tab, **Report a vulnerability**) or by a message on [LinkedIn](https://www.linkedin.com/in/shay-acoca-046311302/), with the affected page, route or file, the steps to reproduce and the impact you expect. I reply within 7 days, and a confirmed issue is fixed before anything is made public. This is a portfolio project: there is no bug bounty.

## Scope

The Next.js site in this repository, including the admin page and API routes of the server build.

## Measures in place

- The public site is a static export: no server code runs for visitors.
- The admin password is compared in constant time (`lib/security.ts`) and the login route is rate limited.
- `MONGODB_URI` is read from the environment only and used only by the contact, comments and admin routes.
- Type checks, the build and the Playwright suite run in CI on every pull request.
