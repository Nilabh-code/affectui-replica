import { t as e } from"../vendor/react-interop.js";
import { t } from"../vendor/jsx-runtime-interop.js";
import { f as n, p as r, u as i } from"../vendor/site-index.js";
import { a } from"../vendor/component-CsU2zNUK.js";
var o = e(),
  s = t();
function c() {
  let e = (0, o.useContext)(i);
  return (0, s.jsx)(n, {
    children: (0, s.jsx)(a, {
      autoFocus: e,
      autoType: `northwind.com`,
      onContinue: () => r(`Onboarding: Brand`),
    }),
  });
}
export { c as default };
