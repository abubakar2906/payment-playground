# Changelog

All notable changes to this project are documented here.

## 2026-08-27
- Fixed 5 high-severity npm vulnerabilities in the client (brace-expansion, nanoid, postcss, react-router) via `npm audit fix`, applied safe in-range dependency bumps in both client and server (`npm update`), and removed an unused/incorrect `node:dns` import in `server/src/utils/sleep.ts`.
