const I18N = {
  ja: {
    title: "Noto Sans JP font plugin for DeepSeek Harness",
    description: "Noto Sans JP の可変フォントを同梱し、DeepSeek Harness の Web UI に追加設定なしで適用するプラグインです。OS へのフォントインストールは不要です。",
    skip: "本文へスキップ",
    navFeatures: "特徴",
    navInstall: "インストール",
    navHow: "仕組み",
    navNotes: "互換性",
    eyebrow: "DSH プラグイン",
    heroTitle: "DeepSeek Harness の文字を、Noto Sans JP に。",
    heroLead: "Noto Sans JP の可変フォントを同梱し、Web UI に追加設定なしで適用します。OS へのフォントインストールも、DSH の設定変更も不要です。",
    ctaGithub: "GitHub で見る",
    ctaInstall: "インストール方法",
    badgeDropIn: "プラグインを入れるだけ",
    badgeFont: "可変フォント 100–900",
    badgeVersion: "DSH 0.3.0-rc.2 で検証",
    featuresTitle: "入れるだけで、フォントが変わる",
    featuresLead: "Noto Sans JP を同梱しているので、環境を問わず同じ表示になります。設定画面での作業はありません。",
    feature1Title: "フォントを同梱",
    feature1Body: "可変フォント（ウェイト 100〜900）をプラグインに内包。OS に Noto Sans JP がなくても動作します。",
    feature2Title: "追加設定なし",
    feature2Body: "プラグインを有効にするだけで適用。設定画面でフォント名を入力する必要はありません。",
    feature3Title: "テキストとブランド",
    feature3Body: "インターフェース、会話本文、ブランドテキストに適用します。",
    feature4Title: "コード系はそのまま",
    feature4Body: "コード、ターミナル、数式のフォントと文字サイズは変更しません。",
    feature5Title: "すぐ戻せる",
    feature5Body: "無効化・削除すると元のテキストフォントに戻ります。",
    feature6Title: "設定を壊さない",
    feature6Body: "有効中はスタイルが優先されますが、保存済みのフォント設定は書き換えません。",
    installTitle: "インストール",
    installLead: "DeepSeek Harness のプロファイルに追加するだけ。ビルドや依存関係の準備は不要です。",
    installUiTitle: "DSH の画面から",
    installUi1: "Plugins を開く",
    installUi2: "Add plugin からこのリポジトリ／フォルダを追加",
    installUi3: "Noto Sans JP font を有効化",
    installUiNote: "反映されない場合はページを再読み込みしてください。",
    installCliTitle: "CLI（GitHub から）",
    installCliLead: "使用しているプロファイルに合わせて実行します。",
    installCliNote: "インストール後に DSH を再起動してください。",
    installLocalTitle: "ローカルから",
    installLocalLead: "リポジトリをクローン済みの場合。",
    installLocalNote: "パスはクローンしたフォルダに置き換えてください。",
    howTitle: "仕組み",
    howLead: "クライアント側の小さなプラグインで、フォントの読み込みと CSS の上書きだけを行います。",
    how1Title: "同梱フォントを読み込む",
    how1Body: "@font-face で DSH のパッケージアセット経路から Noto Sans JP の TTF を読み込みます。",
    how2Title: "CSS 変数を上書き",
    how2Body: "テキストとブランドのフォント変数を Noto Sans JP に設定します。コードやターミナルは変更しません。",
    how3Title: "アンロードで元に戻す",
    how3Body: "注入した style 要素はプラグインの無効化時に削除されます。",
    notesTitle: "互換性と制限",
    notes1: "DSH 0.3.0-rc.2 で検証済み（engines.dsh: ^0.3.0-rc.2）。",
    notes2: "DSH は 1.0 未満のため、将来のバージョンで API や CSS 変数名が変わる可能性があります。",
    notes3: "対象は Web GUI のテキストとブランドです。コード、ターミナル、数式は対象外です。",
    notes4: "同梱フォントは約 9.5 MB で、初回表示時に読み込まれます。",
    licenseTitle: "ライセンス",
    license1: "プラグインコード：MIT",
    license2: "同梱フォント：SIL Open Font License 1.1",
    license3: "フォントの著作権表示と OFL は OFL.txt に含まれます。",
    footerText: "DeepSeek Harness 用の Noto Sans JP フォントプラグイン。",
    footerNote: "非公式のコミュニティプラグインです。DeepSeek Harness 本体とは独立しています。",
    copy: "コピー",
    copied: "コピーしました"
  },
  en: {
    title: "Noto Sans JP font plugin for DeepSeek Harness",
    description: "A drop-in DeepSeek Harness plugin that bundles the Noto Sans JP variable font and applies it to the Web UI automatically. No system font install or configuration required.",
    skip: "Skip to content",
    navFeatures: "Features",
    navInstall: "Install",
    navHow: "How it works",
    navNotes: "Compatibility",
    eyebrow: "DSH plugin",
    heroTitle: "DeepSeek Harness, set in Noto Sans JP.",
    heroLead: "Bundles the Noto Sans JP variable font and applies it to the Web UI automatically. No system font installation and no DSH font settings changes required.",
    ctaGithub: "View on GitHub",
    ctaInstall: "Install",
    badgeDropIn: "Drop-in plugin",
    badgeFont: "Variable font 100–900",
    badgeVersion: "Tested on DSH 0.3.0-rc.2",
    featuresTitle: "Drop it in. The font changes.",
    featuresLead: "Because the font is bundled, every environment renders the same. There are no settings screens to fill in.",
    feature1Title: "Bundled font",
    feature1Body: "The variable font (weights 100–900) ships inside the plugin, so it works even when Noto Sans JP is not installed on your OS.",
    feature2Title: "No configuration",
    feature2Body: "Enable the plugin and the font is applied. No font names to type into Settings.",
    feature3Title: "Text and brand",
    feature3Body: "Applies to the interface, conversation text, and brand text.",
    feature4Title: "Code stays readable",
    feature4Body: "Code, terminal, and math fonts keep their existing stacks and sizes.",
    feature5Title: "Easy to undo",
    feature5Body: "Disable or remove the plugin to restore the previous text font.",
    feature6Title: "Settings untouched",
    feature6Body: "While enabled, the plugin's stylesheet takes precedence without rewriting your saved font settings.",
    installTitle: "Install",
    installLead: "Add it to a DeepSeek Harness profile. There is no build step or dependency setup.",
    installUiTitle: "From the DSH UI",
    installUi1: "Open Plugins",
    installUi2: "Choose Add plugin and add this repository or local folder",
    installUi3: "Enable Noto Sans JP font",
    installUiNote: "Reload the page if the font does not update automatically.",
    installCliTitle: "CLI (from GitHub)",
    installCliLead: "Pick the profile you use.",
    installCliNote: "Restart DeepSeek Harness after installing.",
    installLocalTitle: "From a local checkout",
    installLocalLead: "If you already cloned the repository.",
    installLocalNote: "Replace the path with your local checkout.",
    howTitle: "How it works",
    howLead: "A tiny client-side plugin that loads the font and overrides the theme's font variables.",
    how1Title: "Load the bundled font",
    how1Body: "@font-face loads the Noto Sans JP variable TTF through the DSH package-asset route.",
    how2Title: "Override CSS variables",
    how2Body: "Text and brand font variables point to Noto Sans JP. Code and terminal stacks are left alone.",
    how3Title: "Clean up on unload",
    how3Body: "The injected style element is removed when the plugin is disabled or removed.",
    notesTitle: "Compatibility and limits",
    notes1: "Tested with DSH 0.3.0-rc.2 (engines.dsh: ^0.3.0-rc.2).",
    notes2: "DSH is pre-1.0, so future releases may change client APIs or CSS variable names.",
    notes3: "Targets Web UI text and brand text only; code, terminal, and math fonts are unchanged.",
    notes4: "The bundled font is about 9.5 MB and loads on first use.",
    licenseTitle: "License",
    license1: "Plugin code: MIT",
    license2: "Bundled font: SIL Open Font License 1.1",
    license3: "The font copyright and OFL text are included in OFL.txt.",
    footerText: "Noto Sans JP font plugin for DeepSeek Harness.",
    footerNote: "Unofficial community plugin, independent of DeepSeek Harness itself.",
    copy: "Copy",
    copied: "Copied"
  }
};

const root = document.documentElement;
const langToggle = document.getElementById("lang-toggle");
const themeToggle = document.getElementById("theme-toggle");
const metaDescription = document.querySelector('meta[name="description"]');
const copyButtons = Array.from(document.querySelectorAll(".copy-button"));
const storedLang = localStorage.getItem("lang");
const browserLang = (navigator.language || "ja").toLowerCase();
let currentLang = storedLang === "en" || storedLang === "ja" ? storedLang : (browserLang.startsWith("ja") ? "ja" : "en");

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || (I18N.ja[key] || key);
}

function applyLanguage() {
  root.lang = currentLang;
  document.title = t("title");
  if (metaDescription) metaDescription.setAttribute("content", t("description"));
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.getAttribute("data-i18n"));
  });
  langToggle.textContent = currentLang === "ja" ? "English" : "日本語";
}

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "ja" ? "en" : "ja";
  localStorage.setItem("lang", currentLang);
  applyLanguage();
});

const storedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
let currentTheme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : (prefersDark ? "dark" : "light");
root.dataset.theme = currentTheme;

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  root.dataset.theme = currentTheme;
  localStorage.setItem("theme", currentTheme);
});

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      resolve();
    } catch (error) {
      reject(error);
    } finally {
      area.remove();
    }
  });
}

copyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const pre = button.parentElement.querySelector("pre");
    if (!pre) return;
    const text = pre.innerText;
    copyText(text).then(() => {
      button.textContent = t("copied");
      window.setTimeout(() => {
        button.textContent = t("copy");
      }, 1600);
    }).catch(() => {
      button.textContent = t("copy");
    });
  });
});

applyLanguage();
