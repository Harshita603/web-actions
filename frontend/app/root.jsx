import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation, useNavigation } from "react-router";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import useReveal from "./hooks/useReveal";
import Loader from "./components/ui/Loader";
import ErrorState from "./components/ui/ErrorState";
import stylesheet from "./styles/app.css?url";
import font from "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url";

export const links = () => [
  { rel: "preload", as: "font", type: "font/woff2", href: font, crossOrigin: "anonymous" },
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", type: "image/png", href: "/logo-mark.png" },
];

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useReveal(useLocation().key, !/^\/admin(\/|$)/.test(useLocation().pathname));
  const loading = useNavigation().state === "loading";
  const { pathname } = useLocation();
  if (/^\/admin(\/|$)/.test(pathname)) return <Outlet />;
  return (
    <div className="site">
      <a href="#content" className="sr-only focus:not-sr-only">Skip to content</a>
      <Header />
      <main id="content" key={pathname} className="page-in isolate">
        {loading && <Loader label="Loading page" />}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export function ErrorBoundary({ error }) {
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <ErrorState
      title={missing ? "Page not found" : "Something went wrong"}
      message={missing ? "Check the address or start from the home page." : "Reload the page to try again."}
      onRetry={missing ? undefined : () => window.location.reload()}
    />
  );
}
