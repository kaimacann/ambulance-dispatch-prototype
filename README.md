# GP Triage Demo

## Overview

This static triage simulation lets reviewers walk through the GP assessment, nurse intake, and ambulance dispatch workflows before they are built.

- **Features:** GP, nurse, and dispatch simulation workflows.
- **Limitations:** Simulation only; use synthetic data, not for care.

Play the [GP Triage demo on Kai's Portfolio](https://kaimacann.netlify.app/gp/).

The forms do not send information to a server or dispatch service. Nurse and GP assessments add mock patient records to the browser's `terra-patients` session storage key, which is also read by the ambulance dispatch queue. Older records in local storage are removed when an assessment view loads.

The original general triage workflow is available at `/wireframes`, with a dedicated nurse intake at `/nurse` and the shared queue at `/ambulance`.

## Configuration

### Installation

Requires Node.js 22.19+ and pnpm 10.30.3. From this repository root:

```sh
pnpm install
```

## Development

### Local servers

Start the prototype and open its home page in your browser:

```sh
pnpm run dev
```

The home page links to the workflow views.

From the repository root, run `pnpm run hygiene:all` and `pnpm run build`.

### Checks

| Command                | Checks                        |
| ---------------------- | ----------------------------- |
| `pnpm run hygiene`     | Changed and untracked files   |
| `pnpm run hygiene:all` | Full configured Hygiene scope |
| `pnpm run test`        | Project test suite            |
| `pnpm run build`       | Build output                  |

Quality can apply safe fixes; review the diff before committing. No separate browser or Playwright test command is defined here.

### Contributing

`src/pages/` defines the home, ambulance, nurse, and wireframe routes. `src/components/` contains reusable workflow UI; Astro configuration is in `config/`.

Keep changes within the prototype scope.

Open a pull request against `development` and review the results of [`repository-check.yml`](.github/workflows/repository-check.yml) before merging. Keep unrelated changes out of the pull request.

### Documentation

- [Astro configuration](config/astro.config.mjs)
- [MIT license](LICENSE)

## License

The repository declares the [MIT license](LICENSE).
