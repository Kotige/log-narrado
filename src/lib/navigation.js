// O item de menu que leva a `to` deve aparecer como ativo em `pathname`?
// A Home só na própria Home; as outras seções também nas páginas de dentro
// delas (ex.: /posts/meu-texto marca "Crônicas").
export function isActivePath(pathname, to) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}
