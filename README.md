# Vietnam in Numbers

An offline dashboard for six World Development Indicators series covering Viet Nam from 2000 through 2024. It includes an overview, an interactive chart, a data table, CSV downloads, and source notes.

Open `app/index.html` in Chrome. Use **Indicators** to select a series and starting year. The on-screen values are rounded for display. CSV downloads retain the original numeric observations.

Run `node main.ts` with Node 22.18 or later to produce the Make.fun dossier. Set `MAKEFUN_OUTPUT_DIR` to override `/output`.

The code uses the [MIT license](LICENSE). The statistics are six selected Viet Nam series from [World Bank World Development Indicators](https://datacatalog.worldbank.org/infrastructure-data/search/dataset/0037712/world-development-indicators), retrieved on 28 November 2026 and reformatted for offline use. The data follow [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and the [World Bank dataset terms](https://www.worldbank.org/ext/en/legal/terms-conditions/datasets).
