# A11y

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.0.7.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Deploying to GitHub Pages

The app is published at <https://Ocunidee.github.io/a11y-demo/> (cheat sheet: `/antiseche`) by the [deploy workflow](.github/workflows/deploy.yml):

- every push to `main` and every pull request runs `npm run build:pages`; the build is the only check;
- only pushes to `main` then deploy the result. Tags and other branches are never deployed, so the `broken` / `step-N-fixed` states stay local.

`npm run build:pages` runs a production build with `--base-href /a11y-demo/` and copies `index.html` to `404.html`, so deep links such as `/a11y-demo/antiseche` fall back to the Angular router.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
