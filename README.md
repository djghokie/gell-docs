# gell-docs

Documentation for the gell packages.

- [PACKAGES.md](PACKAGES.md) - every gell package, grouped by role, with its npm and local versions, module system and dependency on `gell`
- [packages/](packages) - a page per package, linked from PACKAGES.md

## Updating PACKAGES.md

```bash
npm run update
```

This refreshes the **npm**, **Local**, **Module** and **gell** columns of every table:

- **npm** - the `latest` dist-tag from the npm registry, or `unpublished` if the package isn't on npm
- **Local** - the `version` from the package.json, in a `gell*` workspace directory, whose `name` matches the
  package, or `—` if there is none
- **Module** - `ESM`, `CommonJS` or `Mixed`, from the import/export or require/module.exports syntax of the
  package's `.js`, `.mjs` and `.cjs` files (node_modules and nested packages excluded), or `—` if it has no module
  code. Packages that exist only inside gell-promote are read from `gell-promote/<package>`
- **gell** - the version range of the legacy `gell` package in the package's `dependencies` (prefixed `peer` or `dev`
  when it is only in `peerDependencies` or `devDependencies`), `No` if it doesn't depend on `gell`, or `—` if it has no
  package.json

Groupings and summaries are written by hand and left as they are. The command also lists any `gell-*` directory in
the workspace that isn't in PACKAGES.md yet, and any package whose local version differs from npm.

It also writes `packages/<package>.md` for every package in PACKAGES.md and links each package name to its page.
Everything between `<!-- generated:start -->` and `<!-- generated:end -->` is regenerated on each run: the summary,
group, versions, module system, location, package.json description, and the gell packages it depends on and is used
by. Anything after `<!-- generated:end -->` (the `## Notes` section) is written by hand and kept. Pages for packages
removed from PACKAGES.md are listed, not deleted.

The workspace defaults to the directory containing `gell-docs`. Set `GELL_WORKSPACE` to point elsewhere, and
`NPM_REGISTRY` to use a registry other than `https://registry.npmjs.org`.

Requires Node 18 or later.
