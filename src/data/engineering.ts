export type FlowStep = {
  title: string;
  detail: string;
  tag: string;
};

export type EngineeringFlow = {
  id: string;
  label: string;
  title: string;
  description: string;
  steps: FlowStep[];
  trace: string;
  note: string;
};

export const engineeringFlows: EngineeringFlow[] = [
  {
    id: "request",
    label: "Request lifecycle",
    title: "From a click to a rendered screen",
    description:
      "A single interaction crosses the browser, the network, a server runtime, a data layer, and back again. This is the path I keep in mind when debugging or designing a feature.",
    steps: [
      {
        title: "Browser event",
        detail:
          "A navigation or fetch starts on the client. The browser checks its cache before anything leaves the device.",
        tag: "Client",
      },
      {
        title: "Edge and network",
        detail:
          "DNS resolves, TLS is established, and a CDN may answer directly from cache. Otherwise the request reaches the origin.",
        tag: "CDN",
      },
      {
        title: "Next.js server",
        detail:
          "Server components and route handlers resolve the request, applying auth and data requirements on the server.",
        tag: "Next.js",
      },
      {
        title: "Data access",
        detail:
          "A typed Prisma query hits PostgreSQL. Cached or repeated reads may be served from Redis before the database.",
        tag: "Prisma",
      },
      {
        title: "Response",
        detail:
          "The server returns an RSC payload or JSON with an explicit status. Errors are shaped, not leaked.",
        tag: "HTTP",
      },
      {
        title: "Hydration",
        detail:
          "React hydrates the interactive islands. The user sees a finished surface, not a loading shell.",
        tag: "React",
      },
    ],
    trace: "GET /dashboard → 200 OK",
    note:
      "The same mental model applies whether the boundary is an RSC payload, a REST response, or a server action.",
  },
  {
    id: "api",
    label: "REST API design",
    title: "Thin controllers, deliberate services",
    description:
      "A route is a transport concern. Business decisions belong in a service, and persistence belongs in a repository. Keeping those layers separate makes APIs easier to test and change.",
    steps: [
      {
        title: "Client request",
        detail:
          "The client sends a typed request with an auth header, an idempotency key where needed, and a validated body.",
        tag: "Client",
      },
      {
        title: "Route and validation",
        detail:
          "The route validates shape and types at the boundary. Invalid input fails fast with a consistent error envelope.",
        tag: "Validation",
      },
      {
        title: "Controller",
        detail:
          "The controller maps HTTP to a domain action. It contains no business rules and no SQL.",
        tag: "NestJS",
      },
      {
        title: "Service",
        detail:
          "The service owns authorization, invariants, and orchestration. This is where a preorder becomes payable or stays pending.",
        tag: "Domain",
      },
      {
        title: "Repository",
        detail:
          "The repository owns persistence through Prisma. Queries are parameterized and transactions guard multi-step writes.",
        tag: "Prisma",
      },
      {
        title: "HTTP response",
        detail:
          "The result becomes a DTO and a status code: 200, 201, 400, 401, 404, or 500. Every failure is explainable.",
        tag: "HTTP",
      },
    ],
    trace: "POST /api/campaigns → 201 Created",
    note:
      "Controllers stay thin; services own decisions; repositories own persistence. That separation is what makes a backend maintainable.",
  },
  {
    id: "database",
    label: "Data relationships",
    title: "Model the relationships first",
    description:
      "Relational design starts with the questions the product asks. Foreign keys, indexes, and transactions protect the answers once the shape is right.",
    steps: [
      {
        title: "Users",
        detail:
          "Identity lives here. A primary key, an email uniqueness constraint, and timestamps are enough to start.",
        tag: "1",
      },
      {
        title: "Orders",
        detail:
          "One user has many orders, so orders carry a foreign key to users. Order state is explicit, not inferred.",
        tag: "N",
      },
      {
        title: "Order items",
        detail:
          "Items snapshot product data at purchase time so history cannot be rewritten by a later catalogue change.",
        tag: "N",
      },
      {
        title: "Campaigns and products",
        detail:
          "A campaign references the product it sells. Preorder rules live with the campaign, not on the product.",
        tag: "N",
      },
      {
        title: "Constraints",
        detail:
          "Foreign keys, unique indexes, and transactions enforce the invariants the application depends on.",
        tag: "SQL",
      },
      {
        title: "Queries",
        detail:
          "Joins serve detail views; measured denormalization serves hot reads. Indexes follow the query, not the other way around.",
        tag: "Prisma",
      },
    ],
    trace: "users.id → orders.user_id → order_items.order_id",
    note:
      "A schema is a product decision. I model it around real access patterns, then optimize with evidence.",
  },
  {
    id: "auth",
    label: "Authentication",
    title: "Identity, session, authorization",
    description:
      "Authentication is a sequence of trust boundaries. Each hop validates something: the redirect, the code exchange, the session cookie, and the server-side guard.",
    steps: [
      {
        title: "Protected request",
        detail:
          "An anonymous request arrives for a protected route. The server does not render private data while deciding.",
        tag: "Client",
      },
      {
        title: "Redirect to identity",
        detail:
          "The app redirects to Auth0 with a state value and a callback URL that must be allow-listed.",
        tag: "Auth0",
      },
      {
        title: "Credentials",
        detail:
          "The identity provider handles login, social providers, and MFA. The app never touches a raw password.",
        tag: "Identity",
      },
      {
        title: "Callback and exchange",
        detail:
          "The authorization code is exchanged server-side for tokens. Tokens are not placed in localStorage.",
        tag: "OAuth",
      },
      {
        title: "Session",
        detail:
          "A short-lived session is stored in an HTTP-only, secure cookie. CSRF and refresh are handled explicitly.",
        tag: "Session",
      },
      {
        title: "Guarded access",
        detail:
          "Middleware protects routes, and every server action re-validates the session. Never trust the client.",
        tag: "Guard",
      },
    ],
    trace: "GET /account → 302 /login → 200 OK",
    note:
      "Authentication proves who you are; authorization decides what you can do. I keep those checks separate and server-side.",
  },
  {
    id: "deployment",
    label: "Deployment pipeline",
    title: "Ship reversible, observable releases",
    description:
      "Deployment is a pipeline, not a button. Every change should be verifiable before production and reversible after it.",
    steps: [
      {
        title: "Commit and review",
        detail:
          "Work lands on a feature branch. Small commits, a readable diff, and a focused pull request make review useful.",
        tag: "Git",
      },
      {
        title: "Continuous integration",
        detail:
          "Lint, typecheck, tests, and a production build run on every push. A failed check blocks the merge.",
        tag: "CI",
      },
      {
        title: "Build artifact",
        detail:
          "The app is compiled into a standalone Next.js build or a Docker image. The same artifact should move through environments.",
        tag: "Build",
      },
      {
        title: "Preview and release",
        detail:
          "A preview URL is verified, then promoted. Environment variables and migrations are handled deliberately.",
        tag: "Vercel",
      },
      {
        title: "Edge delivery",
        detail:
          "Cloudflare handles DNS, TLS, caching, and basic protection. Static assets are cached; dynamic routes are not.",
        tag: "CDN",
      },
      {
        title: "Observe and roll back",
        detail:
          "Logs, error tracking, and health checks make regressions visible. Rollback is a prepared path, not an improvisation.",
        tag: "Ops",
      },
    ],
    trace: "git push → preview → production",
    note:
      "The goal is confidence: if a release goes wrong, I should know quickly and be able to undo it.",
  },
];
