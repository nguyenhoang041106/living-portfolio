# Publish the site

Nothing is public until you do these steps. Steps 1 to 3 can wait as long as you like.

## 1. Fill in your own lines

Open `index.html`. The yellow bar lists what is left. The important ones:

- **Your role and your use of AI tools** (`content/profile.js`, `role`). Word it yourself. Useful points: what you decided, what you tested, and what you can explain without help.
- **What you study and what you look for** (`study`).
- **E-mail** for people who want to reach you. It will be public, so an address you use only for applications is a good choice.
- **CV.** Make a folder named `files`, put the PDF in it, and set the link to `files/your-file.pdf`. Take your home address and phone number out of that PDF first.
- **Your part in the line-following AGV**, which was a group project.

## 2. Decide about the AGV group project

The site does not link to the code of the line-following AGV, because it belongs to a group. Once that is settled, set `repo` and `repoPublic` in `content/projects/agv-line-follower.js`. To leave it without a link, change nothing: visitors see no gap.

## 3. Check what visitors can open

On January 1, 2027 every other linked repository was public. If you made one private since then, set `repoPublic: false` in its file, and the site stops linking to it. Turning a project on that is off now needs the same check.

An easy test: open the site in a private browser window and click each "Code on GitHub" link.

## 4. Make this repository public

GitHub Pages is free for public repositories. When you make this one public, everything in it can be read, including the projects that are off, these guides and all earlier versions of your texts. So write nothing in these files that you would not show.

1. Open the repository on GitHub and go to **Settings**.
2. On the **General** page, scroll down to **Danger Zone**.
3. Choose **Change visibility**, then **Change to public**, and follow the questions.

## 5. Turn on GitHub Pages

1. In **Settings**, open **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose the branch **main** and the folder **/ (root)**, then **Save**.
4. After a few minutes the page shows the address. It will be `https://nguyenhoang041106.github.io/living-portfolio/`.

Open it on your phone and on a computer. The yellow bar and the yellow places must be gone. If a line of yours is missing, it still starts with `TODO`.

## Change it later

Edit a file on GitHub (open it, then the pencil button, then **Commit changes**) or upload the changed files with **Add file**, **Upload files**. The site follows a few minutes later.

To take it offline, go back to **Settings**, **Pages** and unpublish it, or make the repository private again.

GitHub sometimes renames its buttons. If one is not where this guide says, search for "Pages" in GitHub's own help.
