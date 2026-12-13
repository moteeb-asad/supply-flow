import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import loginShot from "@/docs/screenshots/login.png";
import dashboardShot from "@/docs/screenshots/dashboard.png";
import suppliersShot from "@/docs/screenshots/suppliers.png";
import createSupplierShot from "@/docs/screenshots/create-supplier.png";
import purchaseOrdersShot from "@/docs/screenshots/purchase-orders.png";
import createPurchaseOrderShot from "@/docs/screenshots/create-purchase-order.png";

// Public project overview for reviewers. Static: no database calls, no user
// data. Middleware skips /docs (docs/decisions/0008).

export const metadata: Metadata = {
  title: "SupplyFlow - Project docs",
  description:
    "How SupplyFlow is built: features, architecture, database design, decisions and tests.",
};

const REPO_URL = "https://github.com/moteeb-asad/supply-flow";
const repoFile = (path: string) => `${REPO_URL}/blob/develop/${path}`;

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "screens", label: "Screens" },
  { id: "stack", label: "Tech stack" },
  { id: "architecture", label: "Architecture" },
  { id: "access", label: "Auth and roles" },
  { id: "database", label: "Database" },
  { id: "frontend", label: "Frontend patterns" },
  { id: "decisions", label: "Decision records" },
  { id: "quality", label: "Quality and tests" },
  { id: "roadmap", label: "Roadmap" },
];

const SCREENSHOTS: { src: StaticImageData; alt: string; caption: string }[] = [
  {
    src: dashboardShot,
    alt: "Dashboard",
    caption:
      "Dashboard: KPI cards, recent receiving per SKU line, supplier on-time delivery chart.",
  },
  {
    src: purchaseOrdersShot,
    alt: "Purchase orders list",
    caption: "Purchase orders: status tabs, metrics, filters and search.",
  },
  {
    src: createPurchaseOrderShot,
    alt: "Create purchase order drawer",
    caption: "Create purchase order: line items with live totals.",
  },
  {
    src: suppliersShot,
    alt: "Suppliers list",
    caption: "Suppliers: active count, on-time rate and spend this year.",
  },
  {
    src: createSupplierShot,
    alt: "Add supplier drawer",
    caption: "Add supplier drawer with field validation.",
  },
  {
    src: loginShot,
    alt: "Login",
    caption: "Login, with forgot and reset password flows.",
  },
];

const SCREENS = [
  {
    name: "Dashboard",
    roles: "All roles",
    text: "Open POs, pending deliveries, low stock and monthly spend; recent receiving activity; weekly supplier on-time delivery chart. Each widget loads on its own, so one slow query never blocks the page.",
  },
  {
    name: "Purchase orders",
    roles: "Super admin, operations manager",
    text: "List with status tabs (draft, pending, partially received, overdue, closed, cancelled), create and edit drawer with line items, and a detail page with receiving history.",
  },
  {
    name: "SKU receiving",
    roles: "All roles",
    text: "Receive goods against a PO: accepted and rejected quantity per line, variance reason, delivery note and vehicle. Receipts list with metrics.",
  },
  {
    name: "Inventory",
    roles: "Super admin, operations manager",
    text: "Stock per SKU with Good, Low and Critical status, filters by category, status and price, and an add item drawer that creates the SKU, its supplier link and opening stock in one transaction.",
  },
  {
    name: "Suppliers",
    roles: "Super admin, operations manager",
    text: "Supplier list and detail page, add and edit drawers, and metrics for active suppliers, on-time delivery rate and spend.",
  },
  {
    name: "Settings",
    roles: "All roles; user management for super admins",
    text: "Account details and password change. Super admins invite users by email and manage roles.",
  },
];

const STACK = [
  ["Framework", "Next.js 16 (App Router), React 19, TypeScript strict mode"],
  ["Styling", "Tailwind CSS v4 with design tokens, self-hosted IBM Plex fonts"],
  [
    "Database and auth",
    "Supabase: PostgreSQL, Auth, row-level security, pg_cron",
  ],
  ["Server state", "TanStack React Query"],
  ["Forms", "React Hook Form with Zod schemas, shared by client and server"],
  ["Charts", "Chart.js via react-chartjs-2, loaded lazily"],
  [
    "Tooling",
    "ESLint (type-aware, zero warnings), Prettier, knip, GitHub Actions",
  ],
  ["Tests", "Playwright end-to-end tests"],
  ["Hosting", "Vercel"],
];

const DECISIONS = [
  [
    "0001",
    "Store when a purchase order was closed",
    "0001-po-closed-at-column.md",
  ],
  [
    "0002",
    "Mark purchase orders overdue automatically (pg_cron)",
    "0002-auto-overdue-with-pg-cron.md",
  ],
  [
    "0003",
    "Screen metrics are computed in the database on read",
    "0003-metrics-computed-on-read.md",
  ],
  [
    "0004",
    "Inventory metrics: what each card counts",
    "0004-inventory-metrics.md",
  ],
  [
    "0005",
    "Supplier list metrics: performance means on-time delivery",
    "0005-supplier-overview-metrics.md",
  ],
  [
    "0006",
    "Shared demo account: password change and invites are turned off",
    "0006-demo-account-guard.md",
  ],
  [
    "0007",
    "RLS role and user checks run once per query",
    "0007-rls-checks-once-per-query.md",
  ],
  [
    "0008",
    "Public project docs page at /docs",
    "0008-public-project-docs-page.md",
  ],
];

function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-8 border-t border-line-soft py-12 first:border-t-0 first:pt-0"
    >
      <h2
        id={`${id}-title`}
        className="text-xl font-semibold tracking-[-0.01em] text-ink"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{intro}</p>
      ) : null}
      <div className="mt-6 space-y-6 text-sm leading-6 text-ink">
        {children}
      </div>
    </section>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <h3 className="font-semibold text-ink">{title}</h3>
      <div className="mt-2 space-y-2 text-muted">{children}</div>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-background-light px-1 py-0.5 font-mono text-[0.8125rem] text-ink">
      {children}
    </code>
  );
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-subtle">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-frame p-2 sm:p-3">
      <div className="mx-auto max-w-6xl rounded-sheet border border-line bg-surface">
        <header className="border-b border-line-soft px-6 pb-10 pt-10 sm:px-10">
          <p className="text-sm font-medium text-muted">Project docs</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-ink">
            SupplyFlow
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            A warehouse operations app that ties purchasing, goods receiving and
            stock to the purchase order, with role-based access enforced in the
            app and in the database.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/login"
              className="inline-flex h-9 items-center rounded-control bg-ink px-4 text-sm font-medium text-white hover:bg-ink/90"
            >
              Try the live demo
            </Link>
            <a
              href={REPO_URL}
              className="inline-flex h-9 items-center rounded-control border border-line px-4 text-sm font-medium text-ink hover:bg-background-light"
            >
              Source on GitHub
            </a>
          </div>
          <p className="mt-3 text-xs text-subtle">
            The demo signs in as a shared super admin. Its password change and
            user invites are turned off, so it keeps working for everyone.
          </p>
        </header>

        <div className="lg:grid lg:grid-cols-[200px_1fr] lg:gap-10 px-6 sm:px-10">
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="sticky top-8 space-y-1 py-12 text-sm">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-control px-2 py-1 text-muted hover:bg-background-light hover:text-ink"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <main className="min-w-0 py-12">
            <Section
              id="overview"
              title="Overview"
              intro="In many warehouses, what was ordered, what arrived and what is on the shelf live in different places: a PO spreadsheet, paper delivery notes and a stock file. Shortfalls show up late, and supplier decisions rest on memory."
            >
              <p>SupplyFlow links every step to the purchase order:</p>
              <Bullets
                items={[
                  "Receiving happens against the order. Store keepers record accepted and rejected quantities per PO line, so a shortfall is visible the moment goods arrive.",
                  "Stock follows the receipts. Levels come from what was received, and low or critical items are flagged.",
                  "Supplier performance comes from real deliveries: on-time rate is measured from recorded receipts.",
                  "Each role sees only its part: super admins, operations managers and store keepers get the screens and actions their job needs.",
                ]}
              />
            </Section>

            <Section
              id="screens"
              title="Screens"
              intro="Every list uses one shared table component with search, filters and pagination, and every screen has metric cards computed in the database."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {SCREENS.map((screen) => (
                  <Card key={screen.name} title={screen.name}>
                    <p className="text-xs font-medium text-subtle">
                      {screen.roles}
                    </p>
                    <p>{screen.text}</p>
                  </Card>
                ))}
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {SCREENSHOTS.map((shot) => (
                  <figure key={shot.alt}>
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                      className="rounded-card border border-line shadow-raised"
                    />
                    <figcaption className="mt-2 text-xs text-muted">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Section>

            <Section id="stack" title="Tech stack">
              <dl className="divide-y divide-line-soft rounded-card border border-line">
                {STACK.map(([term, detail]) => (
                  <div
                    key={term}
                    className="grid gap-1 px-5 py-3 sm:grid-cols-[180px_1fr]"
                  >
                    <dt className="font-medium text-ink">{term}</dt>
                    <dd className="text-muted">{detail}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section
              id="architecture"
              title="Architecture"
              intro="Server-first App Router. The browser never talks to the database directly: data goes through server actions and server loaders, and the database applies row-level security to every read and write."
            >
              <ol className="grid gap-3 sm:grid-cols-3">
                {[
                  [
                    "1. Browser",
                    "Client components and React Query hooks. No Supabase imports here: a lint rule blocks them.",
                  ],
                  [
                    "2. Next.js server",
                    "Server actions validate input with Zod, check the user's permission and call Supabase as that user.",
                  ],
                  [
                    "3. Supabase",
                    "RLS policies, SQL functions for metrics and multi-step writes, triggers, and an hourly pg_cron job.",
                  ],
                ].map(([title, text]) => (
                  <li
                    key={title}
                    className="rounded-card border border-line bg-background-light p-4"
                  >
                    <p className="font-semibold text-ink">{title}</p>
                    <p className="mt-1 text-muted">{text}</p>
                  </li>
                ))}
              </ol>
              <Bullets
                items={[
                  <>
                    Route groups: <Code>(auth)</Code> for login and password
                    flows, <Code>(main)</Code> for the signed-in app with a
                    persistent sidebar layout.
                  </>,
                  <>
                    Feature folders under <Code>src/features</Code> (auth,
                    dashboard, inventory, purchase-orders, sku-receiving,
                    suppliers, settings). Each has its own <Code>actions/</Code>
                    , <Code>components/</Code>, <Code>hooks/</Code>,{" "}
                    <Code>validators/</Code> and a table config.
                  </>,
                  <>
                    Shared UI in <Code>src/components</Code>: the data table,
                    form drawer, modal, stat card and status pill.
                  </>,
                  <>
                    Three Supabase clients: browser, server (acts as the
                    signed-in user) and admin (service role, server only, used
                    after an explicit permission check).
                  </>,
                ]}
              />
            </Section>

            <Section
              id="access"
              title="Auth and roles"
              intro="Three roles: super admin, operations manager and store keeper. The same rules are enforced in three places, so hiding a button is never the only protection."
            >
              <div className="grid gap-4 sm:grid-cols-3">
                <Card title="Middleware">
                  <p>
                    Verifies the session JWT locally with{" "}
                    <Code>getClaims()</Code> (no Auth round trip per request),
                    reads the role and redirects users without the route&apos;s
                    permission.
                  </p>
                </Card>
                <Card title="Server actions">
                  <p>
                    Check the permission again before any write. One map,{" "}
                    <Code>ROLE_PERMISSIONS</Code>, defines what each role can
                    do.
                  </p>
                </Card>
                <Card title="Database">
                  <p>
                    RLS policies on every table. The role lives in{" "}
                    <Code>app_metadata</Code>, which users cannot edit, and a
                    trigger keeps it in sync with the roles table.
                  </p>
                </Card>
              </div>
              <p className="text-muted">
                The shared demo account is a super admin, so password change and
                invites are turned off for it in both the UI and the server
                actions (
                <a
                  className="text-primary underline-offset-2 hover:underline"
                  href={repoFile("docs/decisions/0006-demo-account-guard.md")}
                >
                  decision 0006
                </a>
                ).
              </p>
            </Section>

            <Section
              id="database"
              title="Database"
              intro="PostgreSQL on Supabase, built up through 50 versioned migrations. Business rules that must always hold live in the database, not only in the app."
            >
              <Card title="Goods receiving in one transaction">
                <p>
                  <Code>confirm_sku_receiving</Code> locks the PO row and its
                  items with <Code>FOR UPDATE</Code>, so two receipts for the
                  same PO queue instead of counting stock twice. It checks that
                  each line belongs to the PO and does not exceed the remaining
                  quantity, then writes the receipt, its lines, the stock and
                  the PO status together.
                </p>
                <p>
                  The app sends only ids and quantities; the database works out
                  the rest. The function is <Code>SECURITY DEFINER</Code> with
                  the permission check inside it, because store keepers may
                  receive goods but may not update POs directly.
                </p>
              </Card>
              <Card title="Overdue status kept by the database">
                <p>
                  A trigger marks a PO overdue as soon as it is saved past its
                  expected date, and an hourly <Code>pg_cron</Code> job catches
                  POs that became late only because time passed. No app-side
                  scheduler needed (
                  <a
                    className="text-primary underline-offset-2 hover:underline"
                    href={repoFile(
                      "docs/decisions/0002-auto-overdue-with-pg-cron.md",
                    )}
                  >
                    decision 0002
                  </a>
                  ).
                </p>
              </Card>
              <Card title="Metrics computed on read">
                <p>
                  Each screen has one SQL function that returns a single small
                  row of figures, for example{" "}
                  <Code>get_purchase_order_metrics</Code>. They run as the
                  caller (<Code>SECURITY INVOKER</Code>) so RLS applies, store
                  nothing, and ignore the table&apos;s filters: the cards always
                  show whole-business figures. A failed load shows a dash, never
                  a fake zero.
                </p>
              </Card>
              <Card title="RLS that scales">
                <p>
                  On a seeded database with 100,000 POs, role checks in RLS ran
                  once per row and hit the 8 s statement timeout. Wrapping them
                  in <Code>(SELECT ...)</Code> makes Postgres run each once per
                  query: the receiving list went from 12.9 s to 0.31 s and the
                  dashboard metrics from 9.3 s to 0.05 s, with identical results
                  per role (
                  <a
                    className="text-primary underline-offset-2 hover:underline"
                    href={repoFile(
                      "docs/decisions/0007-rls-checks-once-per-query.md",
                    )}
                  >
                    decision 0007
                  </a>
                  ).
                </p>
              </Card>
              <Bullets
                items={[
                  "Main tables: suppliers, purchase_orders, purchase_order_items, skus, sku_suppliers, categories, inventory_stock, sku_receivings, sku_receiving_line_items, profiles, roles, user_roles.",
                  "Stock status (Good, Low, Critical) is a computed column, so the table, filters and metric cards share one threshold.",
                  "Adding an inventory item is one database function: SKU, supplier link and opening stock succeed or fail together.",
                  "A trigger records when a PO was closed, whichever screen closed it.",
                ]}
              />
            </Section>

            <Section
              id="frontend"
              title="Frontend patterns"
              intro="A small set of patterns that every screen follows."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Card title="One generic data table">
                  <p>
                    A config-driven table (columns, fetcher, filters, URL
                    parsing) used by every list. Filters live in the URL, so a
                    filtered view survives a reload and can be shared.
                  </p>
                </Card>
                <Card title="React Query for server state">
                  <p>
                    Query keys are grouped per feature, so creating or receiving
                    something refreshes that feature&apos;s table and metrics in
                    one invalidation. Data refetches on focus after 60 s and on
                    an interval for other users&apos; changes.
                  </p>
                </Card>
                <Card title="Forms">
                  <p>
                    Zod schemas validate in the drawer and again in the server
                    action. Drawers show field errors and a summary banner.
                  </p>
                </Card>
                <Card title="Bundle size">
                  <p>
                    The supplier chart is loaded with <Code>next/dynamic</Code>{" "}
                    and <Code>ssr: false</Code>, so Chart.js is not in the
                    dashboard&apos;s first load. Fonts are self-hosted and
                    subset.
                  </p>
                </Card>
                <Card title="Design tokens">
                  <p>
                    Colours, radii and shadows are Tailwind v4 theme tokens
                    (surfaces, text, status tones). Every status colour pair
                    passes WCAG AA contrast.
                  </p>
                </Card>
                <Card title="No database access in UI">
                  <p>
                    An ESLint rule blocks Supabase imports in components. Data
                    access goes through a hook, a server action or a server
                    loader.
                  </p>
                </Card>
              </div>
            </Section>

            <Section
              id="decisions"
              title="Decision records"
              intro="Every choice that is hard to reverse is written down with its context, the reasons, the alternatives turned down and the consequences."
            >
              <ul className="divide-y divide-line-soft rounded-card border border-line">
                {DECISIONS.map(([number, title, file]) => (
                  <li key={number}>
                    <a
                      href={repoFile(`docs/decisions/${file}`)}
                      className="flex gap-4 px-5 py-3 hover:bg-background-light"
                    >
                      <span className="font-mono text-subtle">{number}</span>
                      <span className="text-ink">{title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Section>

            <Section
              id="quality"
              title="Quality and tests"
              intro="Checks run on every pull request, and end-to-end tests cover what a user actually does, including slow and failing networks."
            >
              <Card title="CI on every pull request">
                <p>
                  Format check, type-aware lint with zero warnings, TypeScript
                  strict typecheck, unused-code check (knip) and a production
                  build, on pull requests to <Code>develop</Code> and{" "}
                  <Code>main</Code>.
                </p>
              </Card>
              <Card title="End-to-end tests (Playwright, in progress)">
                <p>
                  Over 100 tests so far across sign-in, sessions and protected
                  routes, suppliers, inventory and purchase order metrics. They
                  run against a local Supabase seeded with 3,000 SKUs, and clean
                  up the records they create.
                </p>
                <p>
                  Beyond the happy path, each suite intercepts the network to
                  test slow responses, failed requests, double clicks and
                  retries. That found real bugs, for example:
                </p>
                <Bullets
                  items={[
                    "Applying a filter while the category list was still loading silently dropped the filter.",
                    "A failed load showed “No results found”, the same as an empty table.",
                    "% and _ in search were treated as SQL wildcards.",
                    "Searching from a later page stayed on that page instead of going back to page 1.",
                  ]}
                />
                <p>
                  Each failing test stays in the suite as the specification for
                  its fix.
                </p>
              </Card>
            </Section>

            <Section id="roadmap" title="Roadmap">
              <div className="grid gap-4 sm:grid-cols-3">
                <Card title="Next">
                  <Bullets
                    items={[
                      "Fix the bugs the end-to-end tests found",
                      "Run the tests in CI",
                      "Reports with CSV export",
                      "Purchase order approvals",
                    ]}
                  />
                </Card>
                <Card title="Later">
                  <Bullets
                    items={[
                      "Outlet-level stock planning",
                      "Alerts for late deliveries and low stock",
                      "Category management",
                    ]}
                  />
                </Card>
                <Card title="Long term">
                  <Bullets
                    items={[
                      "Multiple warehouses",
                      "Barcode scanning",
                      "Replenishment suggestions",
                    ]}
                  />
                </Card>
              </div>
            </Section>
          </main>
        </div>
      </div>
    </div>
  );
}
