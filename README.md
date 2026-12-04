# GP Triage Demo

A standalone static triage demo, moved out of Terra Symposium Docs. It lets reviewers walk through the GP assessment, nurse intake, and ambulance dispatch workflows before they are built.

Live demo: <https://gp-triage-demo.netlify.app>

## Get started

Requires Node.js 22.19+ and pnpm 10.30.3. From this repository root:

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Astro. The home page links to the workflow views.

From the repository root, run `pnpm hygiene:all` and `pnpm build`.

## Demo behavior

This is a simulation, not a clinical service, patient record, or dispatch tool. The forms do not send information to a server or dispatch service. Nurse and GP assessments add mock patient records to the browser's `terra-patients` session storage key, which is also read by the ambulance dispatch queue. Older records in local storage are removed when an assessment view loads. Use synthetic data only; do not enter real patient information or rely on it for care.

The original general triage workflow is available at `/wireframes`, with a dedicated nurse intake at `/nurse` and the shared queue at `/ambulance`.

## Validation

| Command                | Checks                        |
| ---------------------- | ----------------------------- |
| `pnpm run hygiene`     | Changed and untracked files   |
| `pnpm run hygiene:all` | Full configured Hygiene scope |
| `pnpm run test`        | Project test suite            |
| `pnpm run build`       | Build output                  |

Quality can apply safe fixes; review the diff before committing. No separate browser or Playwright test command is defined here.

## Contributing

`src/pages/` defines the home, ambulance, nurse, and wireframe routes. `src/components/` contains reusable workflow UI; Astro configuration is in `config/`.

Keep changes within the prototype scope.

Open a pull request against `development` and review the results of [`repository-check.yml`](.github/workflows/repository-check.yml) before merging. Keep unrelated changes out of the pull request.

## Documentation

- [Astro configuration](config/astro.config.mjs)
- [MIT license](LICENSE)

## License

The repository declares the [MIT license](LICENSE).
