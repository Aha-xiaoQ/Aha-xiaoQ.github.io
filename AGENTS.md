# Website maintenance

Read this file in every checkout before changing this website. These rules apply
to content additions, generated pages, layout repairs and publishing work.

- Preserve the accepted site identity: existing navigation, colors, typography,
  content categories, bilingual behavior and download conventions. A content
  update does not authorize a redesign or a second template system.
- Inspect the current branch, remote and dirty state; fetch and reconcile the
  latest intended upstream before editing and again before publishing. Preserve
  concurrent changes and removed content. Never publish an older checkout over
  newer work. If a push fails, stop that release sequence and reconcile first.
- Read the actual source/template and its runtime dependencies. Update the
  generator or renderer as well as the generated page. Keep prerendered HTML and
  client-side rendering consistent; do not rely on styles left by another route.
- The home route uses `assets/promo.css` and `assets/promo.js`; the router disables
  `assets/site-shell.css` there. Home additions need home-owned styles. Sections
  beneath the two-column hero must explicitly span the intended grid columns.
- Shared headers have brand, navigation and a tool group. Search and language
  controls belong together in `.q-header-tools`. Standalone pages without `#app`
  must provide their own correctly scoped initialization/styles instead of
  assuming the application runtime will repair copied markup.
- Before delivery, inspect the changed regions in a fresh direct load, refresh,
  and internal navigation away/back where supported. Check desktop, mobile and
  affected breakpoint widths; test both languages for changed navigation. Verify
  intended rows, alignment, card styles, overlap and overflow visually. A passing
  HTTP request, full-page screenshot or scroll-width check alone is insufficient.
  For navigation changes, also click successive sections before entry animation
  finishes and use browser back/forward. URL, page body and the single current
  navigation marker must agree; decorative transitions must not absorb input.
- Check the served Regular and Medium WenKai faces against visible Chinese and
  English copy, including rare characters in titles, controls and card labels.
  Shared UI components inherit the site font on direct loads and after navigation.
- Keep text/font coverage, asset URLs and cache/import-map versions consistent.
  Use existing build/publication commands and update all intended destinations
  from the same reviewed source. Verify each deployment separately.
- Keep internal reports, local paths, credentials and assistant conversation out
  of visitor pages and downloads. Preserve useful usage instructions, provenance
  and third-party notices. Changes to these repository rules are part of source
  review, not visible visitor UI.
- Use current play, download, feedback and credit information in both languages.
  Check the search index, guide payloads, old URLs and downloadable readmes as
  well as the rendered pages. Expand related links on desktop and mobile and
  verify that each list fits inside its card above the next section.
- For every website video and asset upload, review the actual visitor-facing
  page, translations, titles, covers, captions, download labels and filenames.
  Keep internal revision codes, production-stage notes, test results and local
  paths in the project workbench. Use public work names and include the
  playback or download information, credits and licenses visitors need.
- Record source revision, changed routes, checks, known gaps and deployment
  receipts in the existing task workbench. Distinguish edited, tested and live.
  A local check or one successful destination does not prove both sites updated.

- Add one shelf card and one detail route for each game video. Preserve earlier
  episode records, covers and video destinations. Sibling releases can share a
  online playable build. A game recording offered as video only belongs
  in the standard game-card list and in video search. Keep its Game overview
  and Watch video actions, write its own introduction, and include the dated
  release once in the combined updates feed. All cards share the responsive
  grid and its equal-height rows. Verify both language settings at narrow and
  wide widths. The overview links to the original video.
  Keep recordings designated video-only in that format. Publishing a new
  development project or its source needs a separate request. Put updates to existing development projects under
  their owner and lab works under the lab. Verify both the owner's updates and the combined
  recent-updates page list each title once and link to its own work. Check the
  home latest/featured links, search and both prerendered and hydrated routes.

For video works, use the verified Bilibili watch link and a local poster. Keep movie files and embedded film data out of both Pages and the material store. Public artwork and MOD packages use the dedicated site-downloads repository with immutable asset URLs; verify anonymous downloads and the assembled MOD hash before switching the site.

For a game video, check the game project's playable deliveries as well as the
Bilibili post. For an episode with an approved web game, wire online Play on the shelf and detail page and enter its own level. Offer verified standalone playable HTML on the shelf and detail page. Use same-site delivery, verify the saved file offline, and exclude source projects, source archives and game Releases. Keep the video-only choice for works delivered that way.
Reverse Mario Mix follows Mario Mix's two-edition practice. The website uses the ordinary Mario edition, titled 反向混合马里奥. The separate Bilibili
Toy package is titled 红帽子大战街机厅. Preserve the models from each source package.
Bind each episode to the archived build that matches the footage. For the first
two Reverse Mario Mix videos, the online game must list
exactly the Contra and Cut Man cabinets, in that order.

When installed, use `q-html-interface-design` for targeted rendered checks and
`q-code-lifecycle` website release checks. Video-related updates also use
`q-video-publishing`. These supplement this repository contract; they do not
replace it or grant publishing authorization.

For a site-wide width change, use the shared page shell, including the home
stylesheet. Measure header and main content on all six navigation routes at
desktop and mobile widths. Before retiring a Release or tag, verify the
same-site downloads against the original asset hashes on the public build.
