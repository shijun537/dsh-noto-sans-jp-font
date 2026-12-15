# Noto Sans JP font plugin for DeepSeek Harness

English | [日本語](README.ja.md)

<p align="center"><img src="docs/icon.png" width="112" alt="Noto Sans JP font plugin icon"></p>

![Noto Sans JP banner](docs/banner.png)

A drop-in [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH) plugin that bundles the **Noto Sans JP** variable font and applies it to the Web UI automatically. No system font installation, build step, or DSH font settings changes are required.

## Features

- **Bundled font** — ships `NotoSansJP-VariableFont_wght.ttf` (weight axis 100–900), so it works even if Noto Sans JP is not installed on the operating system.
- **Drop-in** — install and enable the plugin; the font is applied immediately without configuration.
- **Text and brand surfaces** — applies Noto Sans JP to the interface, conversation text, and brand text.
- **Keeps functional fonts** — code, terminal, and math fonts keep their existing stacks; font sizes are unchanged.
- **Reversible** — disabling or removing the plugin restores the previous text font.
- **No settings mutation** — while enabled, the plugin's style takes precedence over any text font saved in Settings without changing that saved setting.

## Requirements

- A DSH version with the Web GUI client module system (tested with **DSH 0.3.0-rc.2** on Windows 11).
- The bundled font uses the TrueType variable format (`wght` 100–900), supported by current Chromium/Electron.

This plugin is for the DSH **Web GUI**. It does not change the CLI, terminal, or native window chrome.

## Installation

### From the DSH UI

1. Open **Plugins** in DeepSeek Harness.
2. Choose **Add plugin** and install this repository/directory.
3. Enable the **Noto Sans JP font** plugin if it is not already enabled.
4. Reload the page if the font does not update automatically.

### From GitHub with the DSH CLI

```powershell
# Desktop profile
dsh plugin --profile desktop add github:shijun537/dsh-noto-sans-jp-font

# Web profile
dsh plugin --profile web add github:shijun537/dsh-noto-sans-jp-font
```

Restart DeepSeek Harness after installing. There is no build step; the client bundle and font asset are committed in the repository.

### From a local checkout

```powershell
dsh plugin --profile desktop add "link:$((Resolve-Path .).Path)"
```

## Usage

Enable the plugin. The interface and conversation text switch to Noto Sans JP automatically.

- To restore the previous font, disable or remove **Noto Sans JP font** in **Plugins**.
- The plugin does not edit your DSH settings. If you have configured a text font in **Settings → General → Fonts**, the plugin's stylesheet takes precedence while enabled, and your saved value is used again after the plugin is disabled.

## How it works

- The Host half (`index.js`) is a no-op; the plugin is implemented in the browser half (`client.js`).
- The client module registers through `window.__ModuleLoader__.load()` and injects one `<style>` element inside `ctx.effect()`; the element is removed when the plugin is unloaded.
- `@font-face` loads the bundled TTF from the DSH package-asset route (`plugins/dsh-noto-sans-jp-font/assets/...`).
- CSS overrides set `--dsh-font-family-text`, `--dsh-font-family-text-default`, and `--dsw-font-family-brand` so the theme's body-level font variables resolve to Noto Sans JP.
- No DSH internal packages are imported, and no slots or settings entries are registered.

## Repository layout

```text
.
├── client.js              # browser plugin: @font-face and CSS overrides
├── index.js               # host half (no-op)
├── cordis.patch.yml       # bundle patch inserting the plugin row
├── package.json           # DSH bundle + client manifest
├── icon.svg               # plugin icon (36×36)
├── locale/                # plugin manager metadata in 8 languages
├── lib/assets/
│   └── NotoSansJP-VariableFont_wght.ttf
├── docs/
│   ├── icon.png           # raster icon for README/GitHub
│   ├── banner.png         # 1280×640 social preview
│   └── GITHUB_PUBLISH.md  # repository description, topics, release notes
├── LICENSE                # MIT (plugin code and docs)
├── OFL.txt                # SIL OFL 1.1 (bundled font)
├── CHANGELOG.md
├── README.md
└── README.ja.md
```

## Verification and limitations

- Verified in DSH 0.3.0-rc.2: plugin installation reported `applied`, the plugin row was active, and the bundled font asset was served with HTTP 200 (`font/ttf`).
- JavaScript syntax, JSON metadata, and icon XML were validated.
- Visual rendering was not independently verified in an automated browser in this environment.
- DSH is pre-1.0; future DSH releases may change the client module API, asset route, or CSS variable names. The `engines.dsh` range is `^0.3.0-rc.2`.
- The bundled font is about 9.5 MB and is loaded on first use.

## Contributing

Issues and pull requests are welcome. Keep the bundled font under the SIL Open Font License 1.1, run `node --check client.js index.js`, and test with a supported DSH Web GUI version.

## License

- Plugin code and documentation: [MIT](LICENSE)
- Bundled Noto Sans JP font: [SIL Open Font License 1.1](OFL.txt) — Copyright 2014–2021 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'.
