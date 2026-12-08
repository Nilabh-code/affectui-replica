import { t as e } from"../vendor/jsx-runtime-interop.js";
import { f as t, p as n } from"../vendor/site-index.js";
import { E as r, T as i, a, t as o } from"../vendor/component-BOmXiRtd.js";
var s = e();
function c() {
  return (0, s.jsx)(t, {
    children: (0, s.jsx)(o, {
      layout: `inset`,
      active: `New chat`,
      onNavigate: n,
      workArea: { artifacts: i, newTab: { sources: r } },
      children: (0, s.jsx)(`div`, {
        className: `ui-as-center`,
        children: (0, s.jsx)(a, {
          bare: !0,
          title: `Your page goes here`,
          text: `The shell brings both sidebars and the scroll container – put any screen inside.`,
        }),
      }),
    }),
  });
}
export { c as default };
