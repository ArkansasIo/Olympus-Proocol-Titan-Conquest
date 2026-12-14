# GitHub Pages setup
Play URL (after enabling): https://arkansio.github.io/Olympus-Proocol-Titan-Conquest/
Root index.html is the playable Build 6 game. .nojekyll disables Jekyll.
One-time enable: repo Settings -> Pages -> Build and deployment ->
Source: Deploy from a branch -> Branch: main -> Folder: / (root) -> Save.
Every push to main then updates the site automatically.
Note: the Muse GitHub App cannot push .github/workflows files (403), so branch deploy is used.
