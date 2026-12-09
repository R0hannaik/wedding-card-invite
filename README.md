# Wedding invitation website

A one-page Indian wedding invitation built with **Next.js 16**. Guests open a wax-sealed envelope, scratch a gold card to reveal the date, scroll through your story on postage stamps, browse the celebrations, itinerary and venue, and RSVP. **Every RSVP is saved as a row in your Google Sheet.**

The names, dates and places in it are samples — replace them with yours (step 1).

---

## 1. Make it yours

Open **`lib/wedding.ts`**. Everything on the site — names, families, dates, events, itinerary, story captions, bios, venues — comes from that one file. You don't need to touch anything else.

To try it on your computer (needs [Node.js 20+](https://nodejs.org)):

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000. RSVPs won't save until you finish step 2.

## 2. Connect your Google Sheet (about 5 minutes)

1. Create a new Google Sheet, e.g. "Wedding RSVPs".
2. In the sheet: **Extensions → Apps Script**.
3. Delete what's there and paste in everything from **`google-apps-script/Code.gs`**.
4. On the line `const SECRET = '...'`, replace the text with your own long random password, e.g. `rose-mango-7731-baraat-kesar`. Click **Save**.
5. Click **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy**, then **Authorize access** and allow it. (Google may warn that the app isn't verified — click **Advanced → Go to … (unsafe)**. It's your own script.)
7. Copy the **Web app URL** (ends in `/exec`).

Put both values in `.env.local` (for testing locally) and in Vercel (step 3):

```
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/…/exec
RSVP_SECRET=rose-mango-7731-baraat-kesar
```

> If you later edit `Code.gs`, go to **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. Otherwise Google keeps running the old code. The URL stays the same.

## 3. Put it online with Vercel (free)

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub and import the repository.
3. Before clicking Deploy, open **Environment Variables** and add `GOOGLE_SCRIPT_URL` and `RSVP_SECRET`.
4. Click **Deploy**. You'll get a link like `your-project.vercel.app`.
5. Optional: **Settings → Domains** to add your own domain, then add a `SITE_URL` environment variable with it (e.g. `https://aaravandishita.com`) and redeploy so link previews use it.

Every time you push a change to GitHub, Vercel updates the site automatically.

## What lands in the sheet

The script creates an **RSVPs** tab with these columns:

| Column | What it holds |
|---|---|
| Submitted at / Last updated | When they first replied, and their latest change |
| Name, Phone | Who replied |
| Attending | Yes / No |
| Guests | Party size, including them (0 if declining) |
| Sangeet Sandhya, Haldi & Mehendi, Shubh Vivah | Headcount for each event (0 = not attending that one) |
| Sangeet performance | Whether they want a slot on stage |
| Dietary needs, Blessing | Their notes |

**Headcounts:** the event columns already hold numbers of people, so `=SUM(G2:G)` under the Sangeet column gives the total for that night. Same for the other events.

**No duplicates:** if someone replies again from the same phone number, their row is updated rather than a new one added.

If you rename or add events in `lib/wedding.ts`, new columns appear automatically.

## Project layout

```
app/
  page.tsx               the page, section by section
  layout.tsx             fonts, page title, link-preview settings
  globals.css            all styling
  opengraph-image.tsx    the picture WhatsApp shows when you share the link
  api/rsvp/route.ts      receives RSVPs, checks them, sends them to the sheet
  fonts/                 font files (bundled, no Google Fonts request)
components/              envelope, scratch card, story stamps, cards, RSVP form…
lib/wedding.ts           ← all your content
lib/rsvp.ts              RSVP validation and sheet columns
google-apps-script/Code.gs   paste into your sheet's Apps Script
```

## Good to know

- The Apps Script URL and secret stay on the server; guests never see them.
- The RSVP form has a hidden spam trap, and checks every field on the server.
- Search engines are told not to index the site (`robots: noindex` in `layout.tsx`), so it's only found by people you send the link to.
- Animations switch off for guests who have "reduce motion" turned on in their phone settings.
