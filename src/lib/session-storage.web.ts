/**
 * Session storage for supabase-js — web.
 *
 * A browser already provides localStorage. Metro also evaluates this module in
 * Node while exporting the server manifest, where localStorage does not exist,
 * so the value is optional there.
 */
export const sessionStorage =
  typeof localStorage === 'undefined' ? undefined : localStorage;
