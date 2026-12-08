import { defineEventHandler, getRequestURL, createError, setHeader } from 'h3';
export default defineEventHandler(event => {
  if (useRuntimeConfig(event).clientBackend.backendEnabled !== false) return;
  if (/^\/(api|sanctum|up|status|_session|_content)(\/|$)/.test(getRequestURL(event).pathname)) {
    setHeader(event, 'Cache-Control', 'no-store');
    throw createError({ statusCode: 404, statusMessage: 'Não encontrado.' });
  }
});
