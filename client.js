window.__ModuleLoader__.load({
  id: 'dsh-noto-sans-jp-font',
  factory() {
    const FONT_CSS = `
@font-face {
  font-family: "Noto Sans JP";
  src: url("plugins/dsh-noto-sans-jp-font/assets/NotoSansJP-VariableFont_wght.ttf") format("truetype");
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}

:root {
  --dsh-font-family-text-default: "Noto Sans JP", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif !important;
}

body {
  --dsh-font-family-text: "Noto Sans JP" !important;
  --dsw-font-family-brand: "Noto Sans JP", var(--dsh-font-family-text-default) !important;
}
`;
    return {
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.dshPlugin = 'dsh-noto-sans-jp-font';
          style.textContent = FONT_CSS;
          document.head.append(style);
          return () => { style.remove(); };
        }, 'dsh-noto-sans-jp-font: @font-face and text font override');
      },
    };
  },
});
