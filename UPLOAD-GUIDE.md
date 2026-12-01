# Teams-In: simple upload guide (no folders)

This version has only 3 files, all at the same level:

- `index.html`   (the whole website: design, games list, ad settings)
- `snake.html`   (the sample snake game)
- `privacy.html` (privacy policy)

Your GitHub repository must be named **tiemsin.github.io**, and these 3 files must sit directly in it, not inside any folder.

## Upload

1. Go to https://github.com/tiemsin/tiemsin.github.io
2. Click **Add file → Upload files**.
3. Unzip this package on your computer. Open the unzipped folder, select the **3 files** and drag them into the browser window.
4. Scroll down and click **Commit changes**. If GitHub says the files already exist, that is fine: they will be replaced.
5. Wait about a minute, then open https://tiemsin.github.io and press **Cmd+Shift+R** (Mac) or **Ctrl+F5** (Windows).

The repo's file list should now show `index.html`, `snake.html` and `privacy.html` at the top level. The old `css`, `js` or `games` folders, if you uploaded them, can stay. They are not used anymore.

## Pages setting (only if the site shows 404)

Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main** and **/ (root)** → **Save**.

## Add or change games

Open `index.html` on GitHub (click the file, then the ✏️ pencil), press Ctrl+F / Cmd+F and search for `PART 2 of 3`. That is the game list. Copy one game block, change the values, then click **Commit changes**.

## Where to put your AdSense publisher ID

In `index.html`, search for `PART 1 of 3` (or search for `publisherId`). Put your ID between the quotes:

```js
publisherId: "",   // example: "ca-pub-1234567890123456"
```

Then paste each ad unit's slot number next to its name (`top`, `side`, `sideTall`, `bottom`, `modal`, `feed`). Click **Commit changes**.

Spots left empty stay as gray "Ad space" boxes.

Note: Google AdSense may not approve a free github.io address. Check Google's current requirements. Many people connect their own domain name to get approved.
