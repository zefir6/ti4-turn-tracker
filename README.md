# TI4 turn tracker

Tracks turns within one round of Twilight Imperium 4: who is up, each player's number in the turn order, played strategy cards and passes.

Open `index.html` in a browser, or serve it to everyone at the table with Docker:

```sh
docker compose up -d --build
```

Then open http://localhost:8080, or use this computer's IP address from other devices on the same network. To update, run `git pull` and the same command again. To use another port, put `PORT=9000` in a `.env` file.

- 2 to 8 players, with two strategy cards each at 4 players or fewer
- Sorted by lowest strategy card, with the Naalu 0 token first
- Imports players, factions, colours and the round from a [ti4score](https://ti4score.com) save (Load Game, then Export Selected Game). Those saves don't include strategy cards, so you pick them here.
- Fits half a screen: who is up, next, still playing or passed, and which strategy cards are played or still to come
- Space ends the turn, and Ctrl+Enter (or Cmd+Enter) activates the current player's next unplayed strategy card
- Press Activate on a strategy card to mark it played and see its summary for that turn, or open the full list at the bottom: the Prophecy of Kings set, with Construction and Warfare from Thunder's Edge
- The game is saved in your browser only

Check the turn order and import logic with `node test.mjs`.

Fan-made. Twilight Imperium is the property of Fantasy Flight Games. Not affiliated with ti4score.
