import './portfolio.css'

type Chart = {
  file: string
  preview?: string
  title: string
  summary: string
  id?: string
  sourceArchive?: string
  sources?: { label: string; url: string }[]
}

const charts: Chart[] = [
  {
    id: 'darnold-rams',
    file: 'darnold/index.html',
    preview: 'darnold/cover.jpg',
    title: 'Film room · Sam Darnold’s four picks',
    summary: 'Rams 21, Seahawks 19 · November 16, 2025. Watch all four interceptions from the All-22 angle. Follow Kamren Kinchens on both first-down picks and see how the rush changes two third-down throws. 1 min 36 sec.',
    sources: [
      { label: 'All-22 clips via Field Gulls', url: 'https://www.fieldgulls.com/seattle-seahawks-game-analysis/24480958/seahawks-all-22-review-good-and-bad-from-seattle-loss-vs-rams' },
      { label: 'NFL gamebook', url: 'https://static.www.nfl.com/image/upload/v1763368604/gamecenter/f7f5e479-311e-11f0-b670-ae1250fadad1.pdf' },
    ],
  },
  {
    id: 'steelers-panthers-five-interceptions',
    file: 'film/index.html',
    preview: 'film/cover.jpg',
    title: 'Film room · All five Steelers interceptions',
    summary: 'Carolina 16, Pittsburgh 6 · December 27, 2026. Watch all five plays at half speed with annotated freeze-frames. Jump to the tipped ball, Metcalf’s slip or either of Mike Jackson’s picks. 1 min 40 sec.',
    sources: [
      { label: 'NFL gamebook', url: 'https://static.www.nfl.com/image/upload/v1798406351/gamecenter/ac9e330f-4feb-11f1-abca-2c54536568a9.pdf' },
      { label: 'Panthers interviews', url: 'https://www.panthers.com/news/five-interception-day-fuels-a-dominant-defensive-performance-against-the-steelers' },
    ],
  },
  {
    id: 'nfl-qb-late-game-records',
    file: 'nfl-qb-late-game-records.png',
    title: 'Down in the final eight',
    summary: 'Career and 2026 records for established NFL starters when their team trailed in the final eight minutes of regulation. Bo Nix leads at 8–11 (42.1%) through Week 10 of 2026.',
    sourceArchive: 'nfl-qb-late-game-records-source.zip',
    sources: [
      { label: 'nflverse play-by-play', url: 'https://github.com/nflverse/nflverse-data/releases/tag/pbp' },
      { label: 'Week 11 depth charts', url: 'https://lineupfield.com/starting-quarterbacks/' },
    ],
  },
  {
    file: 'thank-goodness-for-tennessee.png',
    title: 'Thank Goodness for Tennessee',
    summary: 'From 2022 through September 13, 2026, Pittsburgh had three 300-yard passing games by a quarterback. Only Tennessee had fewer, with two.',
    sources: [
      { label: 'nflverse player stats', url: 'https://nflreadr.nflverse.com/reference/load_player_stats.html' },
      { label: 'NFL Week 1 statistics', url: 'https://media.patriots.1rmg.com/wp-content/uploads/2026/03/15061502/NFL-Entire-Statistics-Week-1.pdf' },
    ],
  },
  {
    file: 'saints_historical_rushing.png',
    title: 'How low is 187 yards?',
    summary: 'From 1999 to 2025, only three NFL team-seasons had a leading rusher below 187 yards through nine games.',
    sources: [
      { label: 'nflverse', url: 'https://nflreadr.nflverse.com/reference/load_player_stats.html' },
      { label: 'Saints stats', url: 'https://www.neworleanssaints.com/team/stats/2026/REG' },
    ],
  },
  {
    file: 'nfl_leading_rushers_2026.png',
    title: 'Every NFL team’s leading rusher',
    summary: 'All 32 NFL teams ranked by their leading rusher’s yards through November 15, 2026.',
    sources: [
      { label: 'NFL Week 10 statistics', url: 'https://static.clubs.nfl.com/image/upload/saints/tgee1alkvkqkpq1q3y7p.pdf' },
    ],
  },
  {
    file: 'nfl_qb_experience.png',
    title: 'NFL quarterback experience',
    summary: 'Years of NFL experience for the 32 quarterbacks in the Week 5 QB Index, including the 2026 season.',
    sources: [
      { label: 'NFL Week 5 QB Index', url: 'https://www.nfl.com/news/nfl-qb-rankings-week-5-2026-nfl-season' },
    ],
  },
  {
    file: 'steelers-defense-depth-chart.webp',
    title: 'Steelers Defense 2026 Depth Chart',
    summary: 'An unofficial lineup concept showing a base 3–4 defense and a nickel package. An illustration, with roster details unverified.',
  },
  {
    file: 'steelers-defense-harder-together.webp',
    title: 'Steelers Defense: Harder Together',
    summary: 'An unofficial poster imagining Pittsburgh’s 2026 defensive starters and reserves. An illustration, with roster and stat details unverified.',
  },
]

export default function App() {
  return (
    <main className="chart-gallery">
      <header className="gallery-heading">
        <p>Tarun Bandi</p>
        <h1>Sports Charts</h1>
      </header>

      <div className="gallery-grid">
        {charts.map((chart) => {
          const url = `${import.meta.env.BASE_URL}charts/${chart.file}`

          return (
            <article className="gallery-card" id={chart.id} key={chart.file}>
              <a className="gallery-preview" href={url} aria-label={`View: ${chart.title}`}>
                <img src={chart.preview ? `${import.meta.env.BASE_URL}charts/${chart.preview}` : url} alt="" />
              </a>
              <div className="gallery-copy">
                <h2><a href={url}>{chart.title} <span aria-hidden="true">↗</span></a></h2>
                <p>{chart.summary}</p>
                {chart.sourceArchive && (
                  <ul className="gallery-sources gallery-downloads" aria-label="Downloads">
                    <li><a href={url} download>Download PNG</a></li>
                    <li><a href={`${import.meta.env.BASE_URL}charts/${chart.sourceArchive}`} download>Download code and data</a></li>
                  </ul>
                )}
                {chart.sources && (
                  <ul className="gallery-sources" aria-label="Sources">
                    {chart.sources.map((source) => (
                      <li key={source.url}><a href={source.url}>{source.label} ↗</a></li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}
