This is a replication and fix for:https://github.com/vercel/next.js/issues/87494#issue-3750009730.

I have added a require() line to the code in the re-exported TypeScript file in the package folder under packages\servercode\src\index.ts. 
This prevents any tree-shaking issues that may cause code intended for server side Node enviornment from being sent to the browser instead.
The Docs (https://nextjs.org/docs/messages/module-not-found) also recommend refactoring code so that Server code isn't accidentally sent to the browser.