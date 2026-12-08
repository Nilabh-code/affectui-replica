import { t as e } from"../vendor/react-interop.js";
import { t } from"../vendor/jsx-runtime-interop.js";
import { t as n } from"../vendor/component.clean-5GlMLXWk.js";
/* empty css             */ var r = e(),
  i = t(),
  a = 520,
  o = 2e4;
function s() {
  let [e, t] = (0, r.useState)(a),
    [s, c] = (0, r.useState)([540, 600]);
  return (
    (0, r.useEffect)(() => {
      let e = performance.now(),
        n = setInterval(
          () => t(a + (((performance.now() - e) % o) / o) * 100),
          200,
        );
      return () => clearInterval(n);
    }, []),
    (0, i.jsx)(`div`, {
      className: `rwn-demo`,
      children: (0, i.jsx)(n, {
        title: `Nightly reindex`,
        range: [510, 690],
        start: s[0],
        end: s[1],
        now: e,
        onChange: (e, t) => c([e, t]),
        agent: { id: `indexer`, name: `Indexer` },
        label: `Reindex search`,
        onAction: () => {},
      }),
    })
  );
}
export { s as default };
