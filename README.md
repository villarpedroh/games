# games.pvillar.com

Party games for playing with friends in the same room, on phones. Portuguese and English.

- `index.html`: the game menu. Each game is one `<article class="g">`.
- `rabisco/`: Rabisco, drawing and guessing. `rabisco/tv/` is the TV screen, and its music (an original bossa) is in `rabisco/som/`.
- `tracoeiro/`: Traçoeiro, everyone shares one drawing and one player is faking it. `tracoeiro/tv/` is the TV screen. It loads its connection code and word list from `rabisco/`. The TV's music and effects are in `tracoeiro/som/`: original tunes written in `music.py` and played with the free GeneralUser GS instruments.

It is a static site served by GitHub Pages, with no build step. Pushing to `main` publishes it.

To add a game, put it in its own folder and add an `<article>` for it in `index.html`.
