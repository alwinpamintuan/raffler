# Raffler

**What if Rappler made a raffle app?** [Open Raffler](https://alwinpamintuan.github.io/raffler/) to try the live draw with sample names.

Raffler is an independent UI study inspired by [Rappler](https://www.rappler.com/). It has no affiliation with Rappler. The app runs entirely in the browser and needs no backend.

## Host a raffle

1. Open **Participants**. Paste one name per line and choose **Add names**, or select **Import file** to preview a text or CSV file. Both options append to the current list.
2. Review **Entry options** for duplicate names and **Edit tickets** for individual weights. In **Draw options**, choose whether a win removes the participant, uses one ticket, or leaves all tickets in play.
3. Select **Present** to hide setup and results history. **Find your name** searches everyone still eligible, including names outside the current animation. Browse large lists 100 names at a time.
4. Choose **Draw a winner**. Every eligible ticket has the same chance. The counts update after each reveal. Use **Undo last draw** to restore the previous pool before editing entries or clearing history.
5. Exit presentation to copy results or export a CSV. Clearing history leaves the current pool unchanged.

**Save manually before refreshing.** A refresh starts a new raffle. Choose **Save** to store the eligible pool, rules and winners in this browser. Use **Raffle → Saved sessions → Load** to resume. Undo history is temporary.

For offline events, open the app online first and let the service worker finish installing. Test reopening it offline on the event device. Browser storage restrictions can prevent caching or saving sessions.

## Import tickets

CSV files require a `name` header. The optional `tickets` column accepts positive whole numbers.

```csv
name,tickets
Ana Reyes,2
"Garcia, Paolo",1
```

Choose **Combine repeats into tickets** to use the ticket counts above. **One ticket per name** ignores counts and duplicate entries. Matching ignores case and surrounding spaces.

Each import accepts up to 10,000 rows and 1 MB. The raffle supports up to 1,000,000 tickets.

## Development

Use Node.js 24 to match CI. Install with `npm ci` and start the development server with `npm start`.

```sh
npm test -- --watchAll=false --runInBand
npm run build
npm run preview
```

The preview serves the production build at [localhost:4173/raffler/](http://localhost:4173/raffler/). Set `PORT` to change the port. The postbuild script versions the offline cache using the asset manifest.

[GitHub Actions](https://github.com/alwinpamintuan/raffler/actions/workflows/pages.yml) tests and builds pull requests. A successful run on `main` publishes the tested `build/` directory to GitHub Pages. The repository's Pages source must be **GitHub Actions**.

See [Design notes](DESIGN.md) for draw behavior, motion and accessibility checks.
