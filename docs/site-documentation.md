# KMS Brass website: documentation

Private notes for the owner. This file lives in `docs/`, outside `content/` and `static/`, so Hugo never publishes it on the website. The GitHub repository is private. Last updated 20 December 2026.

## 1. What the site is for

kmsbrass.in is a Hugo website for a wholesale business selling brass and copper pooja items and cookware across India. It is built to rank for the searches buyers make and to make a visitor feel, within three seconds, that they are dealing with a straightforward, honest, caring person running a real business.

**Who it is written for, in priority order**

1. Wholesale shops and dealers (the main audience)
2. Temple and kumbabishekam committees
3. Bulk gift buyers
4. Homes buying brass pooja items and cookware
5. People who love brass: history, antiques, meaning

**The main selling point:** wholesale is what you do. Anyone who needs only a few and cannot find them anywhere else is invited to message you.

**Voice rules**

- Plain words. Short sentences. No hype.
- Every label should work in three seconds and carry the honest, caring tone (for example "Don't take our word for it" instead of "Testimonials").
- Product and category names stay plain, because buyers search for them (kodam, kalasam, lamps).
- Never claim what you cannot prove. See section 12.

## 2. Technology and hosting

- **Generator:** Hugo. The live site was built with Hugo 0.157.0. Use version 0.123 or newer.
- **Code:** GitHub repository 1kmsbrass/brass-kodam-site (private).
- **Hosting:** Cloudflare Pages. Every push to GitHub rebuilds the site.
- **Domain:** kmsbrass.in.
- **Cloudflare Pages settings:** build command `hugo --minify`, output directory `public`, environment variable `HUGO_VERSION` set to your version.
- **If a build fails after the repo was made private:** re-authorise Cloudflare's GitHub access to the repository, then run the build again.
- **No CMS.** You edit the Markdown files directly. Decap CMS is not used.
- **No frameworks.** Plain CSS and one small JavaScript file.

**Run it on your computer:** `hugo server -D` (the `-D` shows draft pages). Open the address it prints.

## 3. The folder map

```
hugo.toml                    site settings (phone, WhatsApp, GST, address, hours, minimum order)
archetypes/                  templates for new files (hugo new)
docs/                        this documentation (never published)
content/                     everything you write
  _index.md                  home page text
  products/<type>/<family>/<design>/index.md
  guides/<audience>/<group>/<article>.md
  made/<group>/<page>.md
  glossary/<group>/<term>.md
  temples/<state>/<district>/<temple>/index.md
  about/                     Know who you buy from
  quick-order.md
data/delivery.yaml           delivery days per state
layouts/                     page templates (the design in code)
static/                      files copied as they are
  css/main.css               all styling
  js/main.js                 all behaviour
  illustrations/             the 16 category drawings (SVG)
```

**The rule that runs the whole site: folders are menus.** Add a file in the right folder and it appears in the side menu, the home page, the breadcrumbs and the site search. Nothing is listed by hand.

**Never put documentation, notes or private files inside `content/` or `static/`.** Everything in those two folders can end up on the public website.

## 4. Draft, planned and published

There are three states for a page. Understanding this prevents most surprises.

- **Draft** (`draft: true`): not built on the live site at all. Visible only with `hugo server -D`. Used for sample products and the sample temple.
- **Planned** (`planned: true`): the page is built but shows "We are still writing this page. If you need this now, message us." It is `noindex` and kept out of the sitemap and site search. Planned pages appear greyed in the menus when `showPlanned = true` in `hugo.toml`, and are hidden from menus when it is `false`.
- **Published:** a real page. Remove the `planned`, `noindex` and `sitemap` lines and write the content.

**To publish a placeholder page:** open its file, delete the three lines `planned: true`, `noindex: true`, `sitemap: {"disable": true}`, and write the body. If the file had `draft: true` instead, delete that line.

**`showPlanned`:** `true` shows the full structure with grey "coming soon" pages (what you chose at launch). `false` shows only written pages in menus and tiles. Switch it to `false` if visitors start to be confused by unwritten pages.

**noindex:** group pages (audience and sub-group pages) carry `noindex: true` so Google does not index thin list pages. Remove the line from a group page once it lists enough real articles to be worth indexing.

## 5. Writing content: front matter reference

Front matter is the block between the two `---` lines at the top of each file. Field names are lowercase.

### Product (a design)

Folder: `content/products/<type>/<family>/<design>/index.md`. Put `photo.webp` (1200 x 1200, white background) in the same folder.

```
title: "Plain Brass Kodam"
code: "BK-014"
metal: "brass"                      # brass or copper
sister: "/products/pooja-items/kodams/ck-014"   # the brass/copper twin, optional
made: "by-product/how-a-kodam-is-made"          # link to How it's made, optional
price_guide: "/pricing/for-shops-and-dealers/kodams/brass-kodam-price-guide"  # optional link to a pricing guide
uses: [temple, home, gifting]
rituals: ["Kumbabishekam"]
also_known_as: []                    # add verified names for this product
video: ""                           # YouTube ID, optional
sizes:
  - {size: "1 litre", weight: "[ACTUAL WEIGHT]", price: ""}   # empty price shows "Ask today's price"
slabs:
  - {min: 10, note: "[PRICE]"}
faqs:
  - {q: "Question", a: "Answer"}
seo_title: ""                       # optional, replaces the page title in search results
description: ""                     # optional search-result description
```

The text below the front matter appears under the product name.

**Product names in Indian languages:** Add an `also_known_as` list to each product's front matter. Each row has a language code, language name, native-script name, Roman-letter spelling (how buyers type it in English), and optional genuine alternate names. Use codes `ta`, `te`, `ml`, `kn`, and `hi`. Add only names checked for that exact product; do not copy a generic translation across unrelated products. The product page automatically displays the supplied rows in an **Also known as** table. English is already the product's main title, so it is not repeated in this table.

**Create one quickly:** `hugo new products/pooja-items/kodams/bk-021/index.md --kind product`.

### Type and family (categories)

Files `_index.md` in the type and family folders.

```
title: "Kodams"
title_ta: "குடம்"        # Tamil name shown under the English one
weight: 1                # order in menus and the home grid
intro: "One honest line: what these are, who buys them, minimum order"
image: "/illustrations/kodams.svg"   # picture on the card
```

The home page grid shows every family. There are 16 now: eight under Pooja items and eight under Cookware.

### Guide, pricing, how-it's-made and glossary pages

```
title: "How many kodams do you need?"
weight: 2
quick: "Two plain sentences with the answer."     # shown in a highlighted box
products: ["pooja-items/kodams/bk-014"]            # shows "Items mentioned" cards
made: "by-product/how-a-kodam-is-made"             # shows "See how it is made"
title_ta: ""                                       # Tamil name, optional
intro: ""                                          # one line under the heading
```

### Pricing guides

Pricing guides live separately from product pages and general buying guides:

`content/pricing/<audience>/<product-family>/<product-price-guide>.md`

The primary audience is part of the folder path. Each pricing article must still state its primary audience in front matter. Use one audience per article; create a separate guide when another audience has materially different pricing questions.

Use `archetypes/price-guide.md` for new pricing pages. Record the date checked and whether a range is retail or wholesale. Any numeric range must state its location/market, product specification, quantity basis, and whether GST, packing and freight are included. Do not describe an indicative range as a live KMS quote.

The `/pricing/` section is linked as **Price guides** in the main menu and on the home page. Product pages and price guides should link to each other where useful.

### Group pages

`_index.md` inside a group folder. Audience pages (the five top groups under `guides`) also have `tagline`, which becomes the line on the home-page tile.

### Link pages

A page that only points elsewhere, used so a menu item can lead to another section. Example: "Temples that trusted us" inside the guides tree has `link: "/temples/"` and `build: {render: never, list: always}`. It appears in the tree but has no page of its own.

### Temple

Folder: `content/temples/<state>/<district>/<temple>/index.md`, with photos beside it.

```
title: "Temple name"
town: "Town"
date_text: "March 2026"
codes: [BK-014]                      # product codes; these power "Supplied to N temples" on product pages
items:
  - {code: "BK-014", size: "1 litre", qty: "108"}
```

The `codes` list must match product codes exactly. Get the temple committee's permission before publishing. Blur phone numbers and personal names on invitations before adding photos, because the published site is public.

### Know who you buy from (about)

Files in `content/about/`. Add `accent: "red"` for the red heading (the letter from you). The contact page uses `layout: "contact"` and pulls phone, WhatsApp, address and hours from `hugo.toml`.

## 6. Site settings (`hugo.toml`)

Edit the `[params]` block:

- `whatsapp`: digits only with country code, no plus sign, used in every WhatsApp link
- `phone`: with plus sign, used in the call button and footer
- `gst`, `address`, `hours`, `minorder`
- `tagline`: default search-result description and home-page title
- `showPlanned`: true or false

`baseURL` must be your real domain. If you move to a new domain, change it here first.

## 7. How the pages are built

**Menus and trees.** The side menu has: Home, Everything we sell (types and families), Know before you buy (audience-led guides), Price guides (audience-led price checks), How it's made, Quick order, Know who you buy from. Each tree is generated from folders, ordered by `weight`, and hides empty sections.

**Home page.** Search, the "Everything we sell" dropdown, the promise line, the wholesale note, the 16 category cards, then tiles for the guide audiences, Price guides and How it's made.

**Product page.** Photo, name and code, brass/copper twin link, sizes table with quantity boxes, "Get today's price on WhatsApp" (builds one message from the quantities), the wholesale note, video, "See how it is made", bulk price slabs, where it is used, temples supplied, delivery estimate by state, FAQs, and "More like this".

**Quick order.** An item search box, a browse tree (type, family, design, size), and rows of item plus quantity. Tapping a result or a size fills the first empty row. "Send my enquiry on WhatsApp" opens one message listing every row. Rows are built from the product files, so a new product appears here automatically.

**Site search.** The home page loads `/index.json`, a list of every published product, guide, glossary term and how-it's-made page, and filters it as you type.

**Tamil.** Add `title_ta` to any page and the Tamil name appears under or beside the English name everywhere it is used. A complete Tamil version of the site would be a later project.

## 8. Templates and scripts: what each file does

**Templates (`layouts/`)**

- `_default/baseof.html`: the frame of every page (head, header, side menu, footer)
- `index.html`, `index.json`: home page and the search list
- `products/list.html`, `products/single.html`: category pages with filters, and product pages with the Product schema
- `temples/single.html`: temple pages
- `_default/list.html`: group pages and trees; `_default/single.html`: guide, how-it's-made, glossary and about pages
- `_default/quick-order.html`, `_default/contact.html`: those two pages
- `404.html`, `robots.txt`

**Partials (`layouts/partials/`)**

- `header`, `drawer`, `footer`, `breadcrumb`
- `tree-node` (builds any tree from folders), `products-tree`, `card`, `label`, `href`
- `count` and `show-planned`: decide what appears when pages are planned

**Script (`static/js/main.js`)** controls the side menu, home search, product filters, the product enquiry button, the delivery estimate, and the quick order rows, search and tree. It relies on these element IDs, so do not rename them in the templates: `menu`, `drawer`, `scrim`, `q`, `results`, `search`, `filters`, `items`, `enquiry`, `sizes`, `enq`, `msg`, `state`, `eta`, `rows`, `rowtpl`, `add`, `send`, `qmsg`, `qs`, `qres`.

## 9. Look and feel

- **Colours:** red for buttons and links (`--m` in `main.css`, about #a8231a), a slightly deeper red bar at the top, cream page background (#fffdf8), warm cream boxes, soft yellow and orange only on the logo and notes.
- **Logo:** the KMS First Quality sticker is drawn in code (a yellow pill with red lettering), not a photo. It is in the header partial and the `.logo` styles.
- **Type:** the visitor's own system font, so nothing downloads and Tamil displays correctly.
- **Illustrations:** 16 drawn SVG category pictures in `static/illustrations/`, in one style (flat brass tones, highlight, shadow, outline), each labelled "Illustration". They are drawings on purpose, so nobody mistakes them for photos. To use a real photo for a category, add `photo.webp` inside that family's folder; it replaces the drawing.
- **Copper:** the Bells drawing has a copper version (`bell-copper.svg`). Copper versions of the others are a later task.

## 10. Photos

- Product photo: `photo.webp`, square, 1200 x 1200, pure white background, the piece filling about 85% of the frame, the same way for every item. Keep each file under about 150 KB.
- Never use AI-generated pictures of the product. Use AI only to clean the background of a real photo.
- Temple photos: any image files in the temple folder; use only with the committee's permission.

## 11. SEO plan

**What is automatic:** unique page titles, descriptions, canonical links, Product schema on product pages, a sitemap, robots.txt, fast static pages, noindex on thin group pages and planned pages.

**What only you can supply:** real content. Search engines reward pages that answer real questions better than the pages already ranking.

**The ladder of searches to cover**

1. *Learn:* how many kodams for a kumbabishekam, what a kalasam holds, the steps of a ceremony
2. *Choose:* brass versus copper, size and weight charts, which size for which use
3. *Buy:* wholesale pages for each category and each design

Every guide ends with "Items mentioned" cards linking to products. Every product links back to a guide where it helps. Links in both directions help readers and search engines.

**Cover the spelling variants** naturally in text: kodam, kudam, kodum, kalasam, kalash, kuthu vilakku. Add Tamil text where buyers search in Tamil.

**Content rhythm (do not automate it)**

- Weekly: one customer-question page and one temple page
- Monthly: four glossary terms
- Quarterly: update the stocking calendar and new arrivals
- Yearly: refresh each festival page before its season. Keep one permanent page per festival, put the current year's "New for Diwali 2027" block at the top, and keep older years as an archive.

**Content to prioritise:** shop guides first, the temple checklist, then festival pages four to six weeks before each festival, then rituals and special days (homam, yagna, Bhairava Ashtami, Skanda Sashti).

**Your strongest asset:** documentation of hundreds of kumbabishekams you have supplied. One page per temple, with permission, builds trust and ranks for searches like "[temple name] kumbabishekam".

**Measure:** set up Google Search Console (free), submit `https://kmsbrass.in/sitemap.xml`, and look every month at which searches bring people to which pages. Write more in directions that show progress. Rankings take months, and some pages will never move, so write fewer, better pages instead of many thin ones. Do not publish thousands of near-identical pages with names swapped; search engines tend to treat that as spam.

**Also useful:** a Google Business Profile with your address and photos linking to the site, and linking to the site from any marketplace listing you have.

## 12. Honesty checklist (read before publishing anything)

The site makes promises in your name. Make sure each one is true:

- "Real weights. Honest prices. Straight answers." requires measured weights on every product and prices you stand behind.
- "Actual weight" in the sizes table means weighed pieces, not approximate figures.
- "Ask today's price" is honest because brass rates move. If you later show prices, show the date.
- The delivery estimate must be a time you can keep, or you must tell the buyer when it changes.
- Minimum order must be the real minimum.
- Temples and names only with permission.
- Ritual details, dates and muhurtham times: check with a priest or a printed panchangam. Never fill them from memory.
- Health or safety statements about cooking in brass, and tin coating (kalai), only after checking with your craftsmen.
- History of brass and of places (Moradabad, Kumbakonam, Swamimalai, Nachiyar Koil, Aligarh, Jagadhri, Anupparpalayam): verify before writing.
- Tamil words: have a trusted person check them. Open points: whether customers write "kudam" or "kodam", "Nalvar guru poojai" spelling, and some glossary terms left without Tamil.

## 13. Common tasks, step by step

**Add a product**
1. Create the folder `content/products/<type>/<family>/<code-in-lowercase>/`.
2. Create `index.md` with the product fields (or run `hugo new ... --kind product`).
3. Add `photo.webp` in that folder.
4. Set `draft: false` (or delete the draft line). Commit and push.

**Publish a guide**
1. Open the planned file in `content/guides/...`.
2. Delete `planned`, `noindex` and `sitemap` lines.
3. Write the page. Add `quick` and `products` fields if useful.
4. Commit and push.

**Add a temple**
1. Create `content/temples/<state>/<district>/<temple>/index.md` from the sample. Add state and district folders with an `_index.md` if they are new.
2. List the codes and quantities, add photos, remove the draft line.

**Add a new category (family)**
1. Create the folder under the right type with an `_index.md` (`title`, `title_ta`, `weight`, `intro`).
2. Add its drawing to `static/illustrations/` and set `image:`.
3. It appears in the home grid, menus and quick order by itself.

**Add a festival "new arrivals" block**
Edit the permanent festival page and put a new heading with the year at the top, listing only what is truly in stock. Link to the product pages.

**Rename a menu label**
Change the `title` of that folder's `_index.md` (or the page's own title). The menu follows.

**Change phone, GST, address, hours, minimum order**
Edit `hugo.toml`. Every page updates.

**Change delivery days**
Edit `data/delivery.yaml`.

**Change colours or spacing**
Edit `static/css/main.css`. Colours are set near the top and in the last lines of the file.

## 14. When something goes wrong

- **A page is missing from the live site:** it is probably a draft. Remove `draft: true`.
- **A menu entry is missing:** the section may have no published pages, or the page is planned while `showPlanned` is false.
- **Cloudflare build fails:** open the build log on Cloudflare Pages, copy the first error, and check that `HUGO_VERSION` matches your local version. A front matter typo (a missing quote or a tab instead of spaces) is the most common cause. A permission error means Cloudflare needs access to the private repository again.
- **Photos do not show:** the file must be named `photo.webp` (or start with `photo`) and sit in the product's own folder.
- **"Supplied to N temples" does not appear:** the temple's `codes` list does not match the product code exactly.
- **WhatsApp opens with no number:** check `whatsapp` in `hugo.toml`.
- **The menu still shows old content:** do a hard refresh, and wait a minute for Cloudflare to finish.

## 15. Privacy

The repository is private, but the website it builds is public. Everything in `content/` and `static/` can be seen by anyone on kmsbrass.in.

- Do not add raw invitation photos showing phone numbers, addresses or personal names to the site. Blur or crop first.
- Do not put customer details, price agreements or private notes in `content/` or `static/`.
- Keep this documentation in `docs/`, never inside `content/` or `static/`.

## Page TODO and REVIEW tracking

Every page can carry its own private work list in its front matter. These fields are metadata only: the public page template does not display them.

```yaml
todo:
  - "Add the actual weights for each size"
  - "Add verified names in Tamil and Telugu"
review:
  - "Check the dimensions against the current stock"
  - "Verify the cleaning instructions"
```

- **TODO** means something still needs to be added or completed.
- **REVIEW** means existing information needs to be checked or corrected.
- Use an empty list (`todo: []` or `review: []`) when there is nothing pending.
- When an item is finished, remove it from that page's front matter. The page is the single source of truth.

**See all pending work:** from the repository root, run:

```sh
python3 tools/page-todos.py
```

This scans all language content folders and prints a grouped report with links to each page's source. To save a Markdown report inside the private repository:

```sh
python3 tools/page-todos.py --output docs/page-todos.md
```

The report is generated, not maintained by hand. Regenerate it whenever you want an updated overview. It stays in `docs/` and is not published by Hugo. Do not put private tasks in page body text.

## 16. Known gaps and ideas for later

- Copper versions of the 15 drawings (brass and copper from one drawing, colour changed).
- A size-guide drawing on product pages showing relative sizes.
- Real product photos replacing drawings, one family at a time.
- Customer reviews on product pages, shown with permission and name and town.
- A full Tamil version of the site.
- Glossary Tamil names for terms still without one.
- A real list of 20 temples to start the "Temples that trusted us" section.
- Shop-focused calendar pages (stocking calendar, order-by dates) once dates are checked with a trusted source.
- A short video of a kodam being weighed or packed.

## 17. Key decisions made, and why

- **Folders are menus**, so growth needs no menu editing.
- **Planned pages instead of drafts** for placeholders, so the full structure is visible while nothing thin can be indexed.
- **Drawings, not photos, for categories**, so they cannot be mistaken for real stock.
- **"Ask today's price" on products** until you decide to publish dated rates.
- **No CMS.** Edit files directly.
- **WhatsApp-first enquiry.** One message carries a whole list of sizes or items, which suits wholesale buyers.
- **Tamil as a field first.** Names in Tamil now, a full Tamil site later.
- **Content only where it helps a buyer reach a product.** Every guide should have a path to a product page.
- **Private repository, public website.** Documentation stays in `docs/`, outside the folders that become the website.
