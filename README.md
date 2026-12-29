# Burton Cummings website

Static site for https://agreatopportunity.github.io/. Plain HTML, CSS and JavaScript, with no build step and no outside requests for fonts or scripts.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home, with the interactive 3D stack |
| `projects.html` | Forge suite, open-source AI, blockchain, web and tools |
| `about.html` | About, tools and hardware |
| `tutorials.html` | List of guides |
| `contact.html` | Email, GitHub and TRU network |
| `local-voice-assistant.html` | Write-up: building a local voice assistant |
| `tru-blockchain.html` | Write-up: inside TRU |
| `training-loop.html` | Training loop tutorial, with the 3D gradient descent demo |
| `linear-regression.html` | Linear regression tutorial |
| `agents-guide.html` | AI agents guide |
| `n8n-ai-automation.html` | n8n automation guide |
| `leadership.html` | The Excellence Mindset |
| `burtronimus-ai.html` | BuRtRoNiMuS A.i interface preview |
| `404.html` | Page not found |

## Where to change things

- Colors, type and spacing: the variables at the top of `assets/site.css`
- Project status: search for `Running` or `In development` in `index.html` and `projects.html`
- 3D scenes: `assets/stack.js` (home) and `assets/loss.js` (training loop). These are minified builds that include three.js.
- Licenses for three.js and the fonts: `assets/licenses.txt`

## Publish

1. Open the `agreatopportunity.github.io` repository on GitHub.
2. Choose **Add file**, then **Upload files**.
3. Drag in everything in this folder, including `assets`, and commit.
4. Wait a few minutes, then reload the site.

Safe to delete from the old version: `assets/site-chrome.css`, `assets/pages.css`, `assets/icon-16.png`, `assets/icon-32.png` and `assets/icon-48.png`.

The training loop tutorial keeps its original credit to Ryan X Charles.
