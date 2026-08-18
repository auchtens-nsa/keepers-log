# Keeper's log

A single web page that lives on one kid's iPad home screen and tells her what's
between her and the rest of her afternoon. She taps through it, sends her dad a
one-tap summary, and she's done.

It is a tool she operates — not a monitor. Nothing is tracked, verified, or sent
anywhere unless she taps **Send to Dad**. Everything she types stays on her iPad.

---

## Publish it (once)

1. Push this folder to a GitHub repository.
2. On GitHub, open the repository and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Set the branch to **main** and the folder to **/ (root)**. Save.
5. Wait a minute or two, then refresh the Settings → Pages screen. It will show
   the live address, something like:

   `https://YOUR-USERNAME.github.io/keepers-log/`

That address is the page. It never needs anything else — no accounts, no server.

## Put it on her home screen

Do this part **in Safari** on the iPad. Chrome can open the page, but Add to
Home Screen only behaves properly in Safari.

1. Open the address above in **Safari**.
2. Tap the **Share** button (the square with the arrow coming out of it).
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add**.

It now opens like an app — full screen, no browser bars, and it works with no
signal.

## Set Dad's number

The first time she opens it, there's a small card near the bottom asking for
Dad's number. She types it in once and taps **Save it**.

To change it later: scroll to the bottom, tap **settings**, and edit the number
there.

The number is stored only on that iPad. It is deliberately **not** in this
repository — this is a public repo, so a real phone number should never be
committed here.

## Put the item names back to default

She can rename any of the four items — press and hold the name, or tap the small
pencil beside it.

To undo all renames: scroll to the bottom, tap **settings**, then
**Put the names back to default**.

---

## What the page does

**Four items every day.** Homework, the animals and plants, setting up
tomorrow-me, and moving her body. When the first three are done, the page says
the iPad and friends are open. It states the deal — it doesn't enforce anything.

**The week strip.** Homework is a weekly packet. Monday is the target and it's
drawn warm and lit; Wednesday is drawn as a wall. Doing homework on a **Monday**
is the only thing that gets a celebration, and it's the only thing tracked as a
streak: consecutive weeks where homework went in on Monday. Several weeks
running is worth a dinner out — that reward is for the pattern, not the task.

Once homework is done, it stays done for the rest of that week. The other three
reset every day at midnight; yesterday's checkmarks never carry over.

**The weekend card.** On Saturday and Sunday only, one extra card appears below
a divider: **Reset my room**. On Saturday it's a real job and it's part of the
gate. On Sunday it softens to a glance — "still good?" — and doesn't gate
anything. Monday through Friday it doesn't exist at all.

If she's at her mom's that weekend, she taps **not at Dad's this weekend** and
the card hides itself until the following weekend. Nobody has to remember to
turn it back on — it clears itself.

**Send to Dad.** Once the first three are clear (plus the reset, on a Saturday),
the send button lights up. It tries the iOS share sheet first, so Messages is
right there. Failing that it opens a text message with the summary already
written, and failing that it copies the summary to the clipboard.

---

## For whoever edits this later

No build step, no dependencies, no npm. Open `index.html` in any editor and
change it. Commit, push, and GitHub Pages picks it up within a minute or so.

```
index.html              the whole thing — markup, styles and script in one file
manifest.webmanifest    makes it install to the home screen as an app
sw.js                   offline cache, so it opens instantly with no signal
icons/                  home screen icons (180 / 192 / 512)
fonts/                  the three typefaces, self-hosted so nothing is fetched
                        from the internet at runtime
```

Everything she enters lives in `localStorage` on her device, under keys starting
`keeperslog:`. Each day is its own entry keyed by the local date, so a new day is
simply a new empty entry. The Monday streak and the weekend dismissal are
separate keys that carry a week stamp, so neither can double-count or get stuck.

`sw.js` caches the page for offline use, but deliberately checks the network
**first** for `index.html`. That means a wording change lands the next time the
iPad has signal — the cache can never trap her on an old copy. If you add or
rename a file in the shell list at the top of `sw.js`, bump `CACHE` to
`keeperslog-v2` so old copies get cleared out.

Fonts are Bricolage Grotesque, Public Sans and Space Mono, all under the SIL
Open Font License.
