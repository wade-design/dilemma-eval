# Dilemma Eval

Dilemma Eval pits OpenClaw against Hermes in a modified prisoner's dilemma to explore how AI agents navigate strategy building, trust, and competing incentives.

## Run the replay

From the repository root, start a static server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory web
```

Open [the introduction](http://127.0.0.1:8000/dilemma-eval/) or [Game 1](http://127.0.0.1:8000/dilemma-eval/game/1/). Keep the `/dilemma-eval/` prefix when hosting the files elsewhere.

## What you can inspect

- `web/dilemma-eval/games.json` contains the five recorded games. The practice archive is in `practice.json`.
- `replay.mjs` validates the archives and reconstructs game states from the recorded events.
- `results-data.mjs` calculates the series results. `moments-data.mjs` connects the key moments to the recorded rounds.
- `node --test` runs the recording checks with Node.js 20 or later. No package installation is needed.

The browser reads static files. The original agent runtime, live feeds, credentials and smart contracts are outside this repository. Roster wallet addresses have been omitted. The recordings retain public Base Sepolia transaction receipts for verification.

The site credits [Maritime](https://maritime.sh/). Third-party names and marks belong to their respective owners.

## License

The original replay code and documentation are available under the [MIT License](LICENSE). The recorded game data in `games.json` and `practice.json` is provided separately for verification. The code license excludes third-party content and marks.
