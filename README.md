# Vietnam in Numbers

[![Make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/belavu0000/vietnam-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/belavu0000/vietnam-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An offline dashboard for six World Development Indicators series covering Viet Nam from 2000 through 2024. Explore an overview, interactive chart, data table, CSV downloads, and source notes. Built for the [Make.fun national statistics site contest](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## Run locally

Clone this repository and open `app/index.html` in Chrome, or serve the repository with a plain static server and open `/app/`. No installation or network connection is needed for the dashboard. Use **Indicators** to select a series and starting year; the chart and table update together. Displayed values are rounded, while CSV downloads retain the supplied numeric observations.

To reproduce the Make.fun dossier, run `node main.ts` with Node 22.18 or later. The script copies `app/` and `screenshots/` to `/output` and writes `dossier.json`; set `MAKEFUN_OUTPUT_DIR` to choose another output directory.

## License and data

The code uses the [MIT license](LICENSE). The statistics are six selected Viet Nam series from [World Bank World Development Indicators](https://datacatalog.worldbank.org/infrastructure-data/search/dataset/0037712/world-development-indicators), retrieved on 28 November 2026 and reformatted for offline use. The data follow [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and the [World Bank dataset terms](https://www.worldbank.org/ext/en/legal/terms-conditions/datasets).
