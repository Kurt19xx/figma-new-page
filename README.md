# Figma Add New Page Plugin

A simple Figma plugin that allows you to quickly add a new page to your current design file with a custom name.

## Features

- Create a new page with a custom name
- Automatically switches to the newly created page
- Clean and intuitive UI
- Keyboard shortcuts (Enter to create, Esc to cancel)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Build the plugin:
```bash
npm run build
```

This will compile the TypeScript code and generate `code.js`.

## Development

To watch for changes and automatically rebuild:
```bash
npm run watch
```

## Loading the Plugin in Figma

1. Open Figma desktop app
2. Go to `Plugins` > `Development` > `Import plugin from manifest...`
3. Select the `manifest.json` file from this directory
4. The plugin will now appear in your Plugins menu

## Usage

1. Open any Figma file
2. Go to `Plugins` > `Development` > `Add New Page`
3. Enter a name for your new page (or use the default "New Page")
4. Click "Create Page" or press Enter
5. The new page will be created and you'll be switched to it automatically

## Files Structure

- `manifest.json` - Plugin configuration
- `code.ts` - Main plugin logic (TypeScript)
- `code.js` - Compiled JavaScript (generated from code.ts)
- `ui.html` - Plugin user interface
- `package.json` - NPM dependencies and scripts
- `tsconfig.json` - TypeScript configuration

## License

MIT
