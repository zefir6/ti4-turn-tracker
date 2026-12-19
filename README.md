# TI4 turn tracker

Tracks turns within one round of Twilight Imperium 4: who is up, each player's number in the turn order, played strategy cards and passes.

Open `index.html` in a browser. There is no build step and nothing to install.

- 2 to 8 players, with two strategy cards each at 4 players or fewer
- Sorted by lowest strategy card, with the Naalu 0 token first
- Imports players, factions, colours and the round from a [ti4score](https://ti4score.com) save (Load Game, then Export Selected Game). Those saves don't include strategy cards, so you pick them here.
- Shows a short summary of each strategy card: the Prophecy of Kings set, with Construction and Warfare from Thunder's Edge
- The game is saved in your browser only

Check the turn order and import logic with `node test.mjs`.

Fan-made. Twilight Imperium is the property of Fantasy Flight Games. Not affiliated with ti4score.
