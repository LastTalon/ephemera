# Ephemera [![CI status][ci-badge]][ci] [![NPM package version][npm-badge]][package]

**Ephemera** is a library for managing disposable, non-critical, ephemeral
remnants in _[Roblox]_.

Roblox Debris is commonly mistaken for a delayed-destroy timer. This library is
meant to provide a clearer abstraction for managing world ephemera under
explicit budgets.

[ci-badge]: https://github.com/lasttalon/ephemera/actions/workflows/ci.yaml/badge.svg
[npm-badge]: https://img.shields.io/npm/v/%40rbxts/ephemera?color=34D058
[ci]: https://github.com/lasttalon/ephemera/actions/workflows/ci.yaml
[package]: https://www.npmjs.com/package/@rbxts/ephemera
[roblox]: https://www.roblox.com/

## Installation

Ephemera can be installed with [npm] in your project by running the following
command.

```sh
npm install @rbxts/ephemera
```

[npm]: https://www.npmjs.com/

## Contributing

Contributions are welcome, please make a pull request!

Please read our [contribution] guide and [code of conduct] when getting
involved.

[contribution]: https://github.com/lasttalon/ephemera/blob/main/CONTRIBUTING.md
[code of conduct]: https://github.com/lasttalon/ephemera/blob/main/CODE_OF_CONDUCT.md

## Building

We use [mise] to manage our toolchain. Install it and run `mise install` or
(after installing mise) `npm run tools` to get all the tools we need to build
the project.

Ephemera is built by compiling it with [roblox-ts]. Additionally it will
need all of its dependencies installed from `package.json`. Run `npm install` to
get those and then `npm run build` to compile the project.

You can then sync or build the project using [Rojo]. You can use `npm run sync`
to sync the project to Roblox Studio or `npm run rojo:build` to build a .rbxl
file. See our `package.json` for more related scripts.

[roblox-ts]: https://roblox-ts.com/
[mise]: https://mise.jdx.dev/
[rojo]: https://rojo.space/

## License

Ephemera is free software available under the MIT license. See the [license]
for details.

[license]: LICENSE.md
