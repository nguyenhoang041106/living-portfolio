# Add or change a project

You need a text editor (Notepad works) and a browser. Nothing has to be installed or built: change a file, save it, and reload `index.html`.

## Add a project

1. In `content/projects`, copy `_template.js` and rename the copy, for example to `my-project.js`. Use small letters, numbers and hyphens only.
2. Open it and fill in the fields. The `id` must be the file name without `.js`.
3. Put its pictures in `images`. Pictures about 1400 pixels wide and under 300 KB load quickly. JPG, PNG, WebP and GIF all work.
4. Open `content/list.js` and add a line where the project should appear:

   ```js
   ["my-project", "large"],
   ```

5. Open `index.html`. The yellow bar at the top lists anything that is missing or mistyped, and names the file.

## Switch projects on and off, or change their order

Everything is in `content/list.js`. The order of the lines is the order on the site.

| Word | What it does |
| --- | --- |
| `"large"` | A full row with a big picture |
| `"small"` | A card under "More projects" |
| `"off"` | Not shown; its file stays for later |

These seven are ready but off: `kicad-companion`, `ai-racers`, `ray-tracer`, `planet-generator`, `pocket-emulators`, `renpy-gallery-unlocker` and `vn-gallery-unlocker`. The last three have no picture yet.

A few strong projects say more than many. When a new one comes on, think about which one can go off.

## Add a demo

A demo has to be one HTML file with everything inside it. Put it in `demos` and write this in the project's file:

```js
demo: { file: "my-project.html", note: "" },
```

Test it by double-clicking the file in `demos`. If it works there, it works on the site.

If you change a project that already has a demo here, copy its new HTML file over the old one in `demos`. The site keeps its own copy.

## Change your own details

They are in `content/profile.js`. A text that starts with `TODO` is yellow on your computer and hidden on a published site. Write `""` to leave something out.

## Let a Claude chat do it

Give the chat the project's README and `content/projects/_template.js`, and ask for the filled-in file. Then check every line of `facts` against the project yourself: each one names the file it comes from.

## When something does not show

- **A whole project is missing:** a comma or quotation mark is missing in its file. The yellow bar names the file.
- **The whole site is missing:** the same, in `content/list.js` or `content/profile.js`.
- **A picture is missing:** the name in the file and the name in `images` must match exactly, small and capital letters included. Windows forgives a difference; GitHub does not.
