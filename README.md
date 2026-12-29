# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/steam.svg"><img width="40" height="40" alt="" align="absmiddle" src="docs/steam-on-light.svg"></picture> Steam Game Recommendation

Choose the qualities you like in a fictional game and see which other titles share them. Every recommendation displays the overlap behind its score.

[![Game finder running in a browser](docs/preview.jpg)](docs/preview.jpg)

## Run the demo

Download and extract the project. Open [index.html](index.html) in a modern browser. The default demo works offline without a build or sign-in. **Reset demo** restores the fictional data and clears edits in this tab.

1. Start with Ember Ridge on PC. Lunar Drift matches all three traits and Moss Valley shares two.
2. Remove Exploration, add Strategy or switch to Linux. Review the new order, then use a result as the next starting point.
3. Use **Comparison** to inspect feedback counts alongside average playtime. The platform filter carries over from Preferences.

## How it works

Game tags and selected preferences form binary vectors. Similarity equals shared tags divided by the square root of the two tag counts multiplied together. The ranker excludes the starting title, unsupported platforms and zero-overlap results. Alphabetical order breaks ties. Review counts and playtime are independent of ranking. All names, cover illustrations and figures belong to this fictional sample.

The [Python ranking](analysis/recommend.py) reads [the sample catalogue](analysis/catalogue.json) into a sparse multi-label matrix and runs scikit-learn cosine similarity. Its checks reproduce the first two browser results.

```sh
python -m pip install -r analysis/requirements.txt
python analysis/recommend.py
```

A content-based system favours known interests. No external Steam account, player history or live catalogue is required.

## Source and tests

[engine.js](engine.js) contains the domain logic and fixtures. [app.js](app.js) handles the workflow. [view.js](view.js) contains the interface helpers, and [styles.css](styles.css) controls the responsive layout.

Run `node --test` from this directory using Node.js 18 or newer. The [tests](test/workflow.test.cjs) use the built-in runner and need no package install.

## Portfolio gallery

The preview above is captured from this implementation. The three original design examples below are described in the [full portfolio project overview](docs/project-overview.md).

| Player profile | Similar games | Engagement |
| --- | --- | --- |
| [![Player profile](docs/steam.jpg)](docs/steam.jpg) | [![Similar games](docs/steam-similar-games.jpg)](docs/steam-similar-games.jpg) | [![Engagement](docs/steam-engagement.jpg)](docs/steam-engagement.jpg) |
