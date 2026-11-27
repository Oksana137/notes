# Notes

A portfolio project that demonstrates the Model–View–Controller (MVC) pattern with vanilla JavaScript. Notes is a static web app for creating, organizing, and finding notes in the browser.

## Features

- Create, edit, and delete notes. Give each note one of five colors. Saving an existing note with both fields empty also deletes it.
- Browse notes by category. New notes use the selected category.
- Search across all categories by title or note text. Fuzzy matching can find results with small typos.
- Use the app on narrow and wide screens, with a mouse or keyboard.

## Run locally

From the project root, start a local server with Python 3.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in a modern browser. Use the HTTP URL so the browser can load the JavaScript modules. The repository includes the app's dependencies, so this setup works offline without a build step or an npm install.

## How MVC is organized

| Layer | Responsibility |
| --- | --- |
| Model and persistence | [Note](js/Note.js) normalizes and validates note data. [NotesMapper](js/NotesMapper.js) reads and writes the notes collection in `localStorage`. |
| View | [NotesView](js/NotesView.js) renders cards, categories, and search controls. [NoteEditView](js/NoteEditView.js) handles the note editor. |
| Controller | [NotesController](js/NotesController.js) coordinates filtering, search, and opening the editor. [NoteEditController](js/NoteEditController.js) handles saving and deleting notes. |

The [entry point](js/script.js) connects these components. [Fuse.js](https://www.fusejs.io/) provides fuzzy search and [Masonry](https://masonry.desandro.com/) arranges cards of different heights. See [vendor/](vendor/) for the pinned builds and their licenses.

## Browser storage

The app adds example notes the first time you open it. Changes survive reloads in the same browser profile and at the same origin. A different host or port, including GitHub Pages, has its own storage. Clearing site data removes your notes. Updates in another tab appear in the list. If tabs save simultaneously, a later write can overwrite an earlier change.

## Check changes

Run the storage regression tests with Node.js 20.10 or newer.

```bash
node --experimental-default-type=module --test tests/notes-mapper.test.mjs
```

In the browser, create a note under **Important**, change its color, and reload the page. Confirm that the note still appears under **Important** with the chosen color. Search for it, edit it, then delete it and reload to confirm the deletion persisted. Press **Escape** in the editor to close it without saving.

## GitHub Pages

After pushing the repository to GitHub, open **Settings → Pages**, choose **Deploy from a branch**, then select **main** and **/(root)**. GitHub will show the published URL in the Pages settings. See the [GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Screenshots

| Notes list | Note editor |
| --- | --- |
| ![Notes list with a search box, categories, and colored cards](images/1.png) | ![Note editor with a color palette and save and delete controls](images/2.png) |
