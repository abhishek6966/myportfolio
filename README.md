# Abhishek Mishra | Portfolio

GitHub Pages-ready export of the interactive portfolio. This ZIP contains the complete runnable public website: HTML, CSS, JavaScript, WebGL assets, project visuals, prerecorded narration, the Skills Train, demos, and a public copy of the resume. Nothing needs to be built or installed on GitHub.

## Publish

1. Use the `abhishek6966/myportfolio` repository.
2. Extract the ZIP. Commit and push **the extracted contents**, including the `.nojekyll` file, to your repository's `main` branch. The repository root should contain `index.html`, not another directory wrapping it.
3. On GitHub, open **Settings → Pages → Deploy from a branch**, select **main** and **/(root)**, and save.
4. Once GitHub reports the site deployed, open https://abhishek6966.github.io/myportfolio/ in a private/incognito tab and try the 3D tour, the project demos, and the resume link. Only then share the URL on LinkedIn.

On Windows, GitHub Desktop is a simple way to keep the folder layout and push everything. If you use GitHub's file uploader, upload the contents, not the ZIP itself, and ensure the repository has a blank file named `.nojekyll`.

## Edit or preview

Edit `index.html`, `workbench.css`, and the JavaScript alongside them. Content data is embedded in the `workbenchData` JSON block. Serve the extracted folder using `python -m http.server 8000` and open `http://localhost:8000/`. Do not open the HTML by double-clicking; the audio and 3D model use browser loading over HTTP.

This is a portable static frontend, not a copy of the private editor, backend, database, or hosting credentials. The public resume omits the phone number. The Hamroo exhibits use the landing page rather than the private-room screenshot. The Devlin Hair demo uses example values and includes no client datasets. Check that you have permission to publish the project screenshots and original simulation recording before pushing to a public repository.
