# DeepSeek Harness 用 Noto Sans JP フォントプラグイン

[English](README.md) | 日本語

<p align="center"><img src="docs/icon.png" width="112" alt="Noto Sans JP フォントプラグインのアイコン"></p>

![Noto Sans JP バナー](docs/banner.png)

**Noto Sans JP** の可変フォントを同梱し、[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）の Web UI に追加設定なしで自動適用するプラグインです。OS へのフォントインストール、ビルド、DSH のフォント設定変更は不要です。

## 特徴

- **フォント同梱** — `NotoSansJP-VariableFont_wght.ttf`（ウェイト 100〜900）を内蔵するため、OS に Noto Sans JP が入っていなくても動作します。
- **プラグインを入れるだけ** — インストール・有効化だけでフォントが適用され、設定作業は不要です。
- **テキストとブランド** — インターフェース、会話本文、ブランドテキストに Noto Sans JP を適用します。
- **機能フォントは維持** — コード、ターミナル、数式のフォントと文字サイズは変更しません。
- **元に戻せる** — プラグインを無効化・削除すると元のテキストフォントに戻ります。
- **設定は変更しない** — 有効中は設定で保存されたテキストフォントより優先されますが、保存済みの設定値自体は書き換えません。

## 動作環境

- Web GUI のクライアントモジュールシステムを備えた DSH（**DSH 0.3.0-rc.2** / Windows 11 で確認）。
- 同梱フォントは TrueType 可変フォント形式（`wght` 100〜900）で、現行の Chromium / Electron で利用できます。

このプラグインは DSH の **Web GUI** 用です。CLI、ターミナル、ネイティブウィンドウの装飾は変更しません。

## インストール方法

### DSH の画面から

1. DeepSeek Harness で **Plugins** を開きます。
2. **Add plugin** から、このリポジトリまたはディレクトリを追加します。
3. 一覧に表示される **Noto Sans JP font** プラグインを有効にします（通常は自動で有効になります）。
4. すぐに反映されない場合はページを再読み込みしてください。

### DSH CLI から（GitHub）

```powershell
# Desktop プロファイル
dsh plugin --profile desktop add github:shijun537/dsh-noto-sans-jp-font

# Web プロファイル
dsh plugin --profile web add github:shijun537/dsh-noto-sans-jp-font
```

インストール後は DeepSeek Harness を再起動してください。クライアントバンドルとフォントアセットはリポジトリに含まれているため、ビルド作業はありません。

### ローカルのチェックアウトから

```powershell
dsh plugin --profile desktop add "link:$((Resolve-Path .).Path)"
```

## 使い方

プラグインを有効にすると、インターフェースと会話テキストが Noto Sans JP に切り替わります。

- 元のフォントに戻すには、**Plugins** で **Noto Sans JP font** を無効化または削除します。
- プラグインは DSH の設定を編集しません。**設定 → 一般 → フォント** でテキストフォントを設定している場合、有効中はプラグインのスタイルが優先され、無効化すると保存済みの設定が再び使われます。

## 仕組み

- Host 側（`index.js`）は何もしないプラグインで、機能はブラウザ側（`client.js`）にあります。
- クライアントモジュールが `window.__ModuleLoader__.load()` で登録され、`ctx.effect()` の中で `<style>` 要素を 1 つ注入します。プラグインのアンロード時にその要素を削除します。
- `@font-face` が DSH のパッケージアセット経路（`plugins/dsh-noto-sans-jp-font/assets/...`）から同梱 TTF を読み込みます。
- CSS で `--dsh-font-family-text`、`--dsh-font-family-text-default`、`--dsw-font-family-brand` を上書きし、テーマのフォント変数を Noto Sans JP に解決させます。
- DSH の内部パッケージは import せず、スロットや設定エントリも登録しません。

## リポジトリ構成

```text
.
├── client.js              # ブラウザ側: @font-face と CSS 上書き
├── index.js               # Host 側（no-op）
├── cordis.patch.yml       # プラグイン行を挿入するバンドルパッチ
├── package.json           # DSH バンドル + クライアント宣言
├── icon.svg               # プラグインアイコン（36×36）
├── locale/                # 8 言語のプラグインマネージャ用メタデータ
├── lib/assets/
│   └── NotoSansJP-VariableFont_wght.ttf
├── docs/
│   ├── icon.png           # README / GitHub 用アイコン
│   ├── banner.png         # 1280×640 ソーシャルプレビュー
│   └── GITHUB_PUBLISH.md  # リポジトリ紹介文・Topics・リリース文
├── LICENSE                # MIT（プラグインコードとドキュメント）
├── OFL.txt                # SIL OFL 1.1（同梱フォント）
├── CHANGELOG.md
├── README.md
└── README.ja.md
```

## 確認済み事項と制限

- DSH 0.3.0-rc.2 で、プラグインインストール結果 `applied`、プラグイン行の有効化、同梱フォントの配信 HTTP 200（`font/ttf`）を確認済み。
- JavaScript 構文、JSON メタデータ、アイコン XML を検証済み。
- この環境ではブラウザ自動操作による実際の描画確認は未実施。
- DSH は 1.0 未満のため、将来のバージョンでクライアントモジュール API、アセット経路、CSS 変数名が変わる可能性があります。`engines.dsh` は `^0.3.0-rc.2` です。
- 同梱フォントは約 9.5 MB で、初回表示時に読み込まれます。

## コントリビュート

Issues や Pull Request を歓迎します。同梱フォントは SIL Open Font License 1.1 のまま維持し、`node --check client.js index.js` を実行し、対応する DSH Web GUI バージョンで確認してください。

## ライセンス

- プラグインコードおよびドキュメント: [MIT](LICENSE)
- 同梱している Noto Sans JP フォント: [SIL Open Font License 1.1](OFL.txt) — Copyright 2014–2021 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'.
