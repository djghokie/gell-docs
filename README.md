# gell-docs

Documentation for the gell packages.

- [PACKAGES.md](PACKAGES.md) - every gell package, grouped by role, with its npm and local versions

## Updating PACKAGES.md

```bash
npm run update
```

This refreshes the **npm** and **Local** columns of every table:

- **npm** - the `latest` dist-tag from the npm registry, or `unpublished` if the package isn't on npm
- **Local** - the `version` from the package.json, in a `gell*` workspace directory, whose `name` matches the
  package, or `—` if there is none

Groupings and summaries are written by hand and left as they are. The command also lists any `gell-*` directory in
the workspace that isn't in PACKAGES.md yet, and any package whose local version differs from npm.

The workspace defaults to the directory containing `gell-docs`. Set `GELL_WORKSPACE` to point elsewhere, and
`NPM_REGISTRY` to use a registry other than `https://registry.npmjs.org`.

Requires Node 18 or later.
