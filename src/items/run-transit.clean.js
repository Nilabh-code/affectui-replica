import { t as e } from"../vendor/react-interop.js";
import { t } from"../vendor/jsx-runtime-interop.js";
import { t as n } from"../vendor/component.clean-D7nTFqzw.js";
/* empty css             */ var r = e(),
  i = t(),
  a = 14e3,
  o = 846e3;
function s() {
  let [e, t] = (0, r.useState)(0);
  (0, r.useEffect)(() => {
    let e = performance.now(),
      n = setInterval(() => t((performance.now() - e) % 17500), 200);
    return () => clearInterval(n);
  }, []);
  let s = e >= a,
    c = Math.min(1, e / a),
    l = s ? 1 : c - Math.sin(c * Math.PI) * 0.06;
  return (0, i.jsx)(`div`, {
    className: `rtr-demo`,
    children: (0, i.jsx)(n, {
      title: `Customer migration`,
      from: { code: `Postgres`, label: `prod-eu-1` },
      to: { code: `Supabase`, label: `eu-central-1` },
      progress: l,
      eta: o * (1 - l),
      took: o,
      status: s ? `done` : `running`,
      agent: { id: `migrator`, name: `Migrator` },
      onAction: () => {},
    }),
  });
}
export { s as default };
