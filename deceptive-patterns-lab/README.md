# Deceptive Patterns Lab

An interactive study of deceptive patterns (originally called "dark patterns"), made for the Design for Usability final project by Jasmine Chang, 2026.

Participants try three everyday tasks in **Fine Print**, a fictional font store app. Nine deceptive patterns are built into the tasks. In the end, a damage report shows what the app got *them* to do, and reveal cards connect each trap to Nielsen's heuristics and Norman's principles.

> Class prototype. No real accounts or payments. Nothing a participant does leaves their browser.

## Modes
- **Challenge mode:** all three tasks first, then the damage report and reveals.
- **Learn mode:** each task is followed immediately by its reveal.

## Put it online with GitHub Pages (free)
1. Sign in at [github.com](https://github.com) and create a new **public** repository, e.g. `deceptive-patterns-lab`.
2. On the repository page, click **Add file → Upload files**. Drag in everything from this folder (`index.html`, `styles.css`, `app.js`, `glyphs.js`, `README.md`). Click **Commit changes**.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick **main** and **/ (root)**, then **Save**.
4. After 1–2 minutes your site is live at `https://YOUR-USERNAME.github.io/deceptive-patterns-lab/`.
5. Make a QR code of that link for class.

To update the site later, upload the changed file again with the same name.

## Collecting results
At the end, participants can tap **Copy my results**. It copies a one-line summary, for example:

`mode: challenge | cookies: all | plan: annual + trial | add-on: kept | order total: $72.99 | cancelled: yes | cancel screens: 9 | tricks that worked: 7/9 | task times: T1 40s, T2 75s, T3 110s`

Ask participants to paste it into a Google Form or a shared doc. That gives you real data for your reflection.

## Files
| File | What it is |
|---|---|
| `index.html` | Page shell and fonts |
| `styles.css` | All visual styles |
| `app.js` | Screens, interactions, trap logic, damage report, reveals |
| `glyphs.js` | League Gothic letter shapes for the spinning title ring |

Sources: Brignull, *Deceptive Patterns* (deceptive.design) · Rosala (2023), "Deceptive Patterns in UX," Nielsen Norman Group · Nielsen, *10 Usability Heuristics* · Norman, *The Design of Everyday Things*.
