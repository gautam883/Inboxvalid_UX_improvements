# InboxValid UX Improvements

React and Vite prototype of the InboxValid Email Verification workspace.

## Local development

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Run `npm run build` to produce a build in `dist/` or `npm run preview` to preview that build locally.

Email Verification opens with a result and history from the supplied reference screenshots. New submissions check address format and apply allow/block rules in the current session. The prototype does not contact InboxValid, verify mailbox deliverability, charge credits, or persist addresses.
