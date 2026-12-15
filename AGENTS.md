<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Website architecture

- Keep the supplied product metadata and asset imports in src/lib/catalog.ts; search and category counts use this single source so catalogue paths agree.
- Keep site navigation and footer in the root layout; content pages remain separate file routes for direct links and discoverability.
- Product detail routes use products_.$id.tsx to avoid nesting under the catalogue UI.
- Keep colors and layout styles in src/styles.css using semantic oklch tokens to preserve the industrial visual system.
- Contact submissions use a validated server function and a private Cloud table; no public submission read path exists.
- Keep the support-topic controls and enquiry UI in src/components/contact-experience.tsx, shared by the homepage and contact route so both submission paths remain consistent.
- Keep editorial pull-quote content in src/components/social-proof.tsx and label it as editorial until verified customer stories are supplied; local adaptations must not be described as licensed React Bits Pro blocks.
- Keep the numbered service index in src/components/services-grid.tsx and reuse them on the homepage and service route so service scopes agree.
- Keep RWF formatting and WhatsApp message construction in src/lib/whatsapp.ts; all product purchase links must use the shared helper so recipient and indicative-price disclosures stay consistent.
- Keep homepage catalogue search and category filters in route search parameters so filtered views survive reloads and direct links.

- Reuse src/components/training-section.tsx on the homepage and training route so learning areas and enquiry links stay consistent.
- Scope studio-gradient tokens and editorial index styling in src/styles.css to dark chapters; preserve light product and contact surfaces for readability.
