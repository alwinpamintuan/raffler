# Raffler design notes

The orange header, condensed navigation and navy stage carry the Rappler reference. The ticket mark identifies Raffler in the header, footer and browser tab. The draw takes priority over setup, especially when the host shares a screen.

## Draw integrity

- `src/lib/raffle.js` selects a ticket from the full eligible pool using Web Crypto and rejection sampling. `src/context/AppContext.js` locks the draw and schedules the reveal.
- `NameField` rotates through shuffled groups of names. These groups have no effect on selection. `Roster` searches all eligible participants before pagination, independently of the editor's filter.
- `DrawReel` keeps the winning name mounted from the final reel position through the celebration. The name that comes to rest must match the announced winner and history entry.
- The reveal applies the removal rule and updates the eligible counts. Undo restores the prior pool. Loading a saved session must never replay a win.

## Layout and motion checks

1. On desktop, check the stage alongside the participant editor. Below 768 px, switch between Draw and Participants and verify that long winners wrap.
2. In presentation mode, open **Find your name**, search for a participant beyond the first page, and press Escape. Focus should return to the search trigger with presentation still active.
3. Run consecutive draws. Check that the primary button stays centered, the winner is announced once, and the counts match the next draw.
4. Pause ambient motion. Separately test reduced motion and instant reveal, which skip the 2.3-second draw animation and confetti.
