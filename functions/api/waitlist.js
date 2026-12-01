export function onRequest() {
  return new Response('The 2000nl waiting list is closed.', { status: 410 });
}
