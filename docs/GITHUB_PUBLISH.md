# GitHub 公開情報

公開先リポジトリ: https://github.com/shijun537/dsh-noto-sans-jp-font  
GitHub Pages: https://shijun537.github.io/dsh-noto-sans-jp-font/

## GitHub Pages の公開設定

1. リポジトリの **Settings → Pages** を開く
2. **Build and deployment** で Source を **Deploy from a branch** に設定
3. Branch を `main`、フォルダを `/docs` にして Save
4. 数十秒後に `https://shijun537.github.io/dsh-noto-sans-jp-font/` を開く

ランディングページは `docs/index.html` です。画像は `docs/banner.png` と `docs/icon.png`、CSS は `docs/site.css`、スクリプトは `docs/site.js` を使用し、ビルドは不要です。

2026-12-15 時点の確認です。名前の空き状況は後で変わるため、公開直前に再確認してください。

- GitHub 検索: `dsh-noto-sans-jp-font`、`dsh-font-noto-sans-jp`、`deepseek-harness-noto-sans-jp` はいずれも該当リポジトリ 0 件
- npm registry: `dsh-noto-sans-jp-font`、`dsh-font-noto-sans-jp`、`dsh-noto-jp` はいずれも HTTP 404（未登録）

## リポジトリ名の候補

| 候補 | 評価 |
|---|---|
| **`dsh-noto-sans-jp-font`**（推奨） | DSH・Noto Sans JP・font がすべて入り、検索性と一貫性が高い。npm パッケージ名と一致させやすい |
| `dsh-font-noto-sans-jp` | 「font」を先頭に置く別案。同じくらい分かりやすい |
| `deepseek-harness-noto-sans-jp` | フル名称で検索されやすいが長い |
| `dsh-noto-jp` | 短いが、フォント名としてはやや曖昧 |

推奨リポジトリ URL: `https://github.com/<OWNER>/dsh-noto-sans-jp-font`  
推奨 npm 名: `dsh-noto-sans-jp-font`

## About（GitHub リポジトリ説明）

英語（短く、GitHub の About 欄向け）:

> A drop-in DeepSeek Harness plugin that bundles Noto Sans JP and applies it to the Web UI automatically — no system font install or configuration required.

日本語:

> Noto Sans JP を同梱し、DeepSeek Harness の Web UI に追加設定なしで適用するプラグインです。OS へのフォントインストールは不要です。

英語の詳細版（リリースや README 冒頭向け）:

> A minimal DeepSeek Harness Web GUI plugin that bundles the Noto Sans JP variable font (weights 100–900) and applies it to interface, conversation, and brand text. Code, terminal, and math fonts are left unchanged. No system font installation, build step, or DSH settings changes are required.

## Topics（GitHub Topics）

`deepseek-harness`, `dsh`, `dsh-plugin`, `cordis`, `font`, `noto-sans-jp`, `typography`, `web-ui`

## 公開設定チェックリスト

1. GitHub にリポジトリ `dsh-noto-sans-jp-font` を作成する
2. About に上記の英語説明を貼り付け、Topics を設定する
3. Settings → Social preview に `docs/banner.png`（1280×640）をアップロードする
4. README の `<OWNER>` プレースホルダーを実際の GitHub ユーザー名／組織名に置換する
5. `package.json` に `repository` / `homepage` / `bugs` を追加する（下記）
6. Release `v1.0.0` を作成し、下記のリリースノートを貼り付ける
7. npm に公開する場合は、名前の空きを再確認してから `npm publish` する

## Release ノート（v1.0.0）

タイトル: `v1.0.0 — Noto Sans JP font plugin`

```markdown
## Initial release

- Bundles the Noto Sans JP variable font (weights 100–900).
- Applies Noto Sans JP to DeepSeek Harness Web UI, conversation, and brand text automatically.
- No system font installation, build step, or DSH settings changes are required.
- Code, terminal, and math fonts keep their existing stacks.
- Disabling the plugin restores the previous text font.

Requires DeepSeek Harness `^0.3.0-rc.2`. Tested with DSH 0.3.0-rc.2 on Windows 11.
```

## npm 公開用チェック

`package.json` の `name` は `dsh-noto-sans-jp-font`、`private` は削除済み、`license` は MIT です。

公開前に GitHub リポジトリの URL を確定したら、`package.json` に次を追加してください（`OWNER` を置換）:

```json
"repository": {
  "type": "git",
  "url": "https://github.com/OWNER/dsh-noto-sans-jp-font.git"
},
"homepage": "https://github.com/OWNER/dsh-noto-sans-jp-font#readme",
"bugs": {
  "url": "https://github.com/OWNER/dsh-noto-sans-jp-font/issues"
}
```

確認:

```powershell
node --check client.js
node --check index.js
npm pack --dry-run
```

`npm pack --dry-run` に次のファイルが含まれることを確認してください。

- `index.js`
- `client.js`
- `cordis.patch.yml`
- `locale/*.json`
- `icon.svg`
- `lib/assets/NotoSansJP-VariableFont_wght.ttf`
- `OFL.txt`
- `LICENSE`
- `README.md`
- `README.ja.md`

公開:

```powershell
npm publish
```

`OFL.txt` はフォントのライセンスファイルとして必ず同梱し、削除しないでください。

## 公開までの残作業

- GitHub に `shijun537/dsh-noto-sans-jp-font` リポジトリを作成して push（ローカルフォルダにはまだ `.git` がありません）
- Settings → Pages で `main` / `/docs` を設定してランディングページを公開
- Settings → Social preview に `docs/banner.png` をアップロード
- `v1.0.0` リリースを作成
- 任意: 実際の DSH 画面のスクリーンショットを撮影して README に追加（`docs/banner.png` は説明用のバナーであり、実際の DSH 画面のスクリーンショットではありません）
- npm に公開する場合は `npm pack --dry-run` → `npm publish`
