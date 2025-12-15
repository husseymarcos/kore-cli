# Kore CLI

Developer-first CLI project management tool that lives natively within your codebase.

## Installation

### npm / bun

```bash
npm install -g kore-cli
```

Or using bun:

```bash
bun install -g kore-cli
```

### Manual Installation

1. Download the latest release for your platform from [Releases](https://github.com/YOUR_USERNAME/kore-cli/releases)
2. Extract the archive
3. Move the binary to your PATH:

```bash
mv kore /usr/local/bin/kore
chmod +x /usr/local/bin/kore
```

## Development

To install dependencies:

```bash
bun install
```

To run locally:

```bash
bun index.ts
```

To build binaries:

```bash
bun run build
```

To build all platforms:

```bash
bun run build:all
```

Or use the release script:

```bash
chmod +x scripts/build-release.sh
./scripts/build-release.sh 0.1.0
```

## Usage

```bash
kore                    # Launch interactive Kanban board
kore new -t "Title"     # Create a new ticket
kore start <id>         # Start working on a ticket
kore pr                 # Create a pull request
```

## License

MIT
