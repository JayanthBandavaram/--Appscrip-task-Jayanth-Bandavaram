## Server Side Rendering (SSR)

This project is built using React.js.

### What is SSR?
Server Side Rendering means rendering the HTML on the server and sending
a fully populated HTML page to the browser instead of an empty div.

### Benefits of SSR
- Better SEO
- Faster first contentful paint
- Improved social sharing previews

### Why SSR is not fully implemented here
Pure React setups (Vite / CRA) do not support JSX on the server without
additional transpilers like Babel or frameworks like Next.js.

In production environments, Next.js is the preferred solution for SSR.

### SEO Implementation in this Project
- Page title and meta description
- Proper H1 and H2 usage
- Schema markup
- SEO-friendly image names
- Alt attributes on images

This project demonstrates understanding of SSR concepts and applies
SEO best practices.
