export default defineNuxtRouteMiddleware(async to => {
  if (useRuntimeConfig().public.backendEnabled === false) {
    if (['/entrar', '/cadastro', '/conta', '/esqueci-senha', '/redefinir-senha'].includes(to.path.replace(/\/$/, ''))) throw createError({ statusCode: 404, statusMessage: 'Não encontrado.' });
    return;
  }
  if (!to.meta.clientOnly && !to.meta.guestOnly) return;
  const { auth } = useClientSession();
  let user;
  try { user = await auth.check(); }
  catch { if (to.meta.clientOnly) throw createError({ statusCode: 503, statusMessage: 'Não foi possível conferir sua sessão. Tente novamente.' }); return; }
  if (to.meta.clientOnly && !user) return navigateTo('/entrar/', { replace: true });
  if (to.meta.guestOnly && user) return navigateTo('/conta/', { replace: true });
});
