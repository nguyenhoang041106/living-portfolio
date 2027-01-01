# Living portfolio

A website that shows selected automation, robotics, control and software projects, with pictures, demos that run in the browser, checked results and known limits.

**To look at it, open `index.html`.** It needs no installation and no internet connection. The links to GitHub do need one.

## Where things are

| Folder or file | What it holds |
| --- | --- |
| `content/list.js` | Which projects are shown, in which order and how large |
| `content/profile.js` | Name, introduction, role and contact |
| `content/projects/` | One file for each project |
| `images/`, `demos/` | Pictures, and demos as single HTML files |
| `assets/` | The layout and the script that draws the pages |
| `guide/ADD-A-PROJECT.md` | Adding, changing, hiding and ordering projects |
| `guide/PUBLISH.md` | What to fill in, and how to put the site online |
| `sources.html`, `licenses/` | Material by others and its licences |

Opened from a computer, the site shows a yellow bar with what is left to do before publishing. Visitors of a published site do not see it.

## How it works

The pages are plain HTML, CSS and JavaScript without a build step or a framework. Each project file adds itself with `site.add({...})`, so a typing mistake in one file leaves out that project and nothing else.

Version 1.0.0
