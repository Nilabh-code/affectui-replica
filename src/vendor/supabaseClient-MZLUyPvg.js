// Stub for the real site's supabaseClient chunk (not shipped in the dump).
// A chainable proxy stands in for the client: any call returns the proxy and
// awaiting it resolves to { data: [], error: null } so demos render empty-state.
const chain = new Proxy(function chainFn() {}, {
  get(_target, prop) {
    if (prop === 'then') return (resolve) => resolve({ data: [], error: null, count: 0 });
    if (prop === Symbol.toPrimitive) return () => '';
    return chain;
  },
  apply() {
    return chain;
  },
  construct() {
    return chain;
  },
});

export const supabase = chain;
export default '';
export const docs = {};
