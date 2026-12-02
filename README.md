# Mine Sweeper Game

[![CI](https://github.com/adrianeyre/mine-sweeper/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/adrianeyre/mine-sweeper/actions/workflows/ci.yml?query=branch%3Amaster)
[![Coverage](https://codecov.io/gh/adrianeyre/mine-sweeper/graph/badge.svg?branch=master)](https://codecov.io/gh/adrianeyre/mine-sweeper)
[![Release](https://github.com/adrianeyre/mine-sweeper/actions/workflows/release.yml/badge.svg?branch=master)](https://github.com/adrianeyre/mine-sweeper/actions/workflows/release.yml)
[![Pages](https://img.shields.io/github/deployments/adrianeyre/mine-sweeper/github-pages?label=pages&logo=github)](https://github.com/adrianeyre/mine-sweeper/deployments/github-pages)
[![Latest release](https://img.shields.io/github/v/release/adrianeyre/mine-sweeper?sort=semver)](https://github.com/adrianeyre/mine-sweeper/releases/latest)
[![Node](https://img.shields.io/badge/node-%3E%3D26-339933?logo=node.js&logoColor=white)](package.json)
[![pnpm](https://img.shields.io/badge/pnpm-%3E%3D12-F69220?logo=pnpm&logoColor=white)](package.json)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-FE5196?logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org)
[![semantic-release](https://img.shields.io/badge/semantic--release-conventionalcommits-e10079?logo=semantic-release)](https://github.com/semantic-release/semantic-release)

#### Technologies: TypeScript, React 19, SCSS, Vite, Vitest

## Index

- [Installation and Run](#Install)
- [Scripts](#Scripts)
- [Screen Shots](#Shots)
- [Play Mine Sweeper](#Play)

## <a name="Install">Installation and Run</a>

Requires Node 26 or later and pnpm 12 or later.

- To clone the repo and run the game

```shell
$ git clone https://github.com/adrianeyre/mine-sweeper
$ cd mine-sweeper
$ pnpm install
$ pnpm start
```

## <a name="Scripts">Scripts</a>

| Script              | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `pnpm start`        | Vite dev server on http://localhost:3000         |
| `pnpm build`        | Production build into `dist-web/`                |
| `pnpm preview`      | Serve the production build locally               |
| `pnpm typecheck`    | `tsc --noEmit`                                   |
| `pnpm lint`         | ESLint                                           |
| `pnpm format:check` | Prettier, check only (`pnpm format` to fix)      |
| `pnpm test`         | Vitest, single run (`pnpm test:watch` for watch) |

## <a name="Shots">Screen Shots</a>

[![Screenshot](https://raw.githubusercontent.com/adrianeyre/mine-sweeper/master/src/images/screenshot1.png)](https://raw.githubusercontent.com/adrianeyre/mine-sweeper/master/src/images/screenshot1.png 'Game View')

[![Screenshot](https://raw.githubusercontent.com/adrianeyre/mine-sweeper/master/src/images/screenshot2.png)](https://raw.githubusercontent.com/adrianeyre/mine-sweeper/master/src/images/screenshot2.png 'Game View')

## <a name="Play">Play Mine Sweeper</a>

- [Mine Sweeper](https://mine-sweeper.adrianeyre.co.uk/)

Every push to `master` cuts a release with semantic-release and publishes the
built site to GitHub Pages.
