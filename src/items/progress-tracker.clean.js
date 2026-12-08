import { t as e } from"../vendor/jsx-runtime-interop.js";
import { t } from"../vendor/component.clean-DVcXsAHF.js";
/* empty css             */ var n = e(),
  r = [
    { id: `tools`, label: `Connect your tools` },
    { id: `notify`, label: `Turn on notifications` },
    { id: `updates`, label: `Catch up on blockers` },
    { id: `priorities`, label: `Summarize priorities` },
    { id: `project`, label: `Create a project`, done: !0 },
  ];
function i() {
  return (0, n.jsx)(`div`, {
    className: `progress-demo`,
    children: (0, n.jsx)(t, { steps: r, autoPlay: !0 }),
  });
}
export { i as default };
