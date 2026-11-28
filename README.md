# `nest start --watch` ignores changes to `--env-file`

Minimal reproduction for `@nestjs/cli` 12.0.15 (Node 22, macOS).

`npm run start:dev` runs `nest start --watch --env-file .env`. The app serves `GREETING` from `.env` at `GET /`, and exits at startup if `GREETING` is missing (standing in for config validation).

## Setup

```sh
npm install
npm run start:dev
curl localhost:3123   # hello
```

## 1. Changed values are not picked up

1. In `.env`, change `GREETING=hello` to `GREETING=changed` and save.
2. `curl localhost:3123` still returns `hello`.
3. Edit any file in `src/`. Now it returns `changed`.

## 2. The app can't recover from a bad `.env`

1. Remove the `GREETING` line from `.env`, then edit a file in `src/` so the app restarts.
2. It exits: `The application exited with code 1. Waiting for file changes before restarting...`
3. Put `GREETING=fixed` back in `.env` and save. Nothing happens; the app stays down.
4. Only editing a file in `src/` (or restarting `nest start`) brings it back.

## Expected

With `--watch`, saving a file passed to `--env-file` restarts the app, the same way a code change does.
