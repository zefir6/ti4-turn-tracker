# TI4 turn tracker

Tracks turns within one round of Twilight Imperium 4: who is up, each player's number in the turn order, played strategy cards and passes.

**Use it here: https://titurn.mj12.cloud/**

Or [try the demo](https://titurn.mj12.cloud/?demo) with sample players. It saves nothing and leaves your own game alone.

The site runs on GitHub Pages and updates on every push to `main`. The old address, https://zefir6.github.io/ti4-turn-tracker/, redirects to it. Games are stored separately for each address, so use Save and Load to move one.

It is a single page with nothing to install. You can also download `index.html` and open it, or host it yourself with Docker:

```sh
docker compose up -d --build
```

Then open http://localhost:8080, or use this computer's IP address from other devices on the same network. To update, run `git pull` and the same command again. To use another port, put `PORT=9000` in a `.env` file.

- 2 to 8 players, with two strategy cards each at 4 players or fewer
- Sorted by lowest strategy card, with the Naalu 0 token first
- Imports players, factions, colours and the round from a [ti4score](https://ti4score.com) save (Load Game, then Export Selected Game). Those saves don't include strategy cards, so you pick them here.
- Fits half a screen: who is up, next, still playing or passed (also listed by name below the players), and which strategy cards are played or still to come
- Clocks for each player, the current turn and the whole round, with a pause button. Time while the tracker is closed isn't counted
- Below the current player: the secondary effects of every strategy card not played yet this round
- Round stats: each player's time, the round time and the number of turns for every round, with totals for the game
- Space ends the turn, Enter activates the current player's next unplayed strategy card, Backspace passes, and P or Pause stops and restarts the clocks
- Press Activate on a strategy card to mark it played and see its summary for that turn, or open the full list at the bottom: the Prophecy of Kings set, with Construction and Warfare from Thunder's Edge
- The game saves itself in your browser, at the address you opened it from. Press Save to download it as a file, and Load to open that file at any other address or on another computer. Loaded games start paused

## Live scores from ti4score

Works on the online version or your own Docker one, but not from a downloaded file. Browsers don't let one site read another's storage, so a bookmark passes the game across.

1. In the tracker, press New game or Edit and open "Live scores from ti4score".
2. Drag the "TI4 turns" button to your bookmarks bar.
3. Open your game on https://ti4score.com/play and click the bookmark there.

The tracker opens with the players, round and scores, and the scores update while the ti4score tab stays open. After reloading the ti4score tab, click the bookmark again. A round in progress is kept.

Check the turn order and import logic with `node test.mjs`.

Fan-made. Twilight Imperium is the property of Fantasy Flight Games. Not affiliated with ti4score.
