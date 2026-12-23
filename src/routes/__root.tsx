import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-5">
      <div className="max-w-md border border-rule bg-paper p-8 text-center">
        <p className="type-display text-ink">404</p>
        <h1 className="type-card-title mt-3 text-ink">Page not found</h1>
        <p className="type-small mt-2 text-slate">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="type-action inline-flex min-h-[44px] items-center justify-center border border-blue bg-blue px-5 text-paper transition-colors hover:bg-[#1042BA]"
          >
            Back to Outpost
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-5">
      <div className="max-w-md border border-rule bg-paper p-8 text-center">
        <h1 className="type-card-title text-ink">This page didn't load</h1>
        <p className="type-small mt-2 text-slate">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="type-action inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-blue bg-blue px-5 text-paper transition-colors hover:bg-[#1042BA]"
          >
            Try again
          </button>
          <a
            href="/"
            className="type-action inline-flex min-h-[44px] items-center justify-center border border-rule bg-paper px-5 text-ink transition-colors hover:bg-mist"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Outpost — Stop re-explaining your company to Claude." },
      {
        name: "description",
        content:
          "Outpost gives Claude your company's context, memory and specialist marketing skills, so go-to-market work builds on itself.",
      },
      { name: "author", content: "Outpost" },
      { name: "theme-color", content: "#1450DC" },
      { property: "og:site_name", content: "Outpost" },
      { property: "og:title", content: "Outpost — Stop re-explaining your company to Claude." },
      {
        property: "og:description",
        content:
          "Outpost gives Claude your company's context, memory and specialist marketing skills, so go-to-market work builds on itself.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
