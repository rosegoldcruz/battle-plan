# SNRG Labs partner battle plan

A React and Vite briefing, portfolio directory, commissioning checklist and partner roundtable. Open the briefing on a shared screen to run a meeting. Participants opening the URL see the common plan. Editable budgets, owners, dates and decisions save in the current browser on the current origin. There is no account, shared database or funding transaction.

## Run locally

Use `npm ci`, then `npm run dev`. Run `npm test` and `npm run build` to check the project. Use `npm run preview` to serve the built site.

## Edit the plan

`src/strategy.js` holds the commercial worlds, ten freemium assets, commissioning checks, curriculum, meeting questions and budget categories. Preserve existing checklist IDs and the order of stored budget categories and scenarios when changing copy. Changing these identifiers requires a draft migration.

The commercial directory links to the public destinations listed by [SNRG Labs](https://www.snrglabs.com/). Asset prompts and the cabinet buyer journey are proposed discussion material. All three scenario budgets start blank.

The mission film panel displays a still until an approved video and English captions are available. Add the media to `public/` and set `film` in `src/strategy.js` to its local source and captions paths. No credentials are needed.
