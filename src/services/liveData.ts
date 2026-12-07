import { MAN_UNITED_ID } from '@/utils/football'
import type { MatchStatus } from '@/types/match'

/**
 * Public, CORS-open feeds used on GitHub Pages so scores refresh without a
 * rebuild (and without the football-data.org key in the browser).
 */
const SPORTSCORE_TEAM =
  'https://sportscore.com/api/widget/team/?sport=football&slug=manchester-united&limit=30'
const STANDINGS_URL = 'https://worldcup26.ir/get/soccer/eng.1/standings'
const CLUB_URL = 'https://worldcup26.ir/get/soccer/eng.1/clubs/360'
const BBC_RSS = 'https://feeds.bbci.co.uk/sport/football/teams/manchester-united/rss.xml'
const NEWS_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(BBC_RSS)}`
const UNITED_SLUGS = new Set(['manchester-united', 'eng.man_utd', 'man_utd'])

const COMPETITIONS: Record<string, { id: number; code: string; name: string; emblem: string | null }> = {
  'english-premier-league': { id: 2021, code: 'PL', name: 'Premier League', emblem: null },
  'uefa-champions-league': { id: 2001, code: 'CL', name: 'UEFA Champions League', emblem: null },
  'english-football-league-cup': { id: 2139, code: 'ELC', name: 'League Cup', emblem: null },
  'english-fa-cup': { id: 2138, code: 'FAC', name: 'FA Cup', emblem: null },
}

const PL = COMPETITIONS['english-premier-league']

type Json = Record<string, unknown>

const inflight = new Map<string, Promise<unknown>>()

function asRecord(value: unknown): Json {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Json) : {}
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : []
}

function str(value: unknown): string {
  return typeof value === 'string' ? value : value == null ? '' : String(value)
}

function num(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value)
    return Number.isFinite(n) ? n : null
  }
  return null
}

async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15_000) })
  if (!response.ok) throw new Error('Could not reach the data service.')
  return response.json()
}

function cached<T>(key: string, force: boolean, load: () => Promise<T>): Promise<T> {
  if (!force && inflight.has(key)) return inflight.get(key) as Promise<T>
  const request = load().catch((error: unknown) => {
    inflight.delete(key)
    throw error
  })
  inflight.set(key, request)
  return request
}

function isUnited(slug: string, name: string, id?: string | number | null) {
  if (id === 360 || id === '360' || id === MAN_UNITED_ID) return true
  if (UNITED_SLUGS.has(slug)) return true
  return name.toLowerCase() === 'manchester united'
}

function teamId(slug: string, name: string, rawId?: string | number | null) {
  if (isUnited(slug, name, rawId)) return MAN_UNITED_ID
  const parsed = num(rawId)
  if (parsed != null && parsed !== MAN_UNITED_ID) return parsed
  let hash = 0
  const seed = slug || name
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) | 0
  const id = Math.abs(hash) || 1
  return id === MAN_UNITED_ID ? id + 1 : id
}

function competitionFrom(slug: string, name: string, emblem: string | null) {
  const known = COMPETITIONS[slug]
  if (known) return { ...known, emblem: emblem ?? known.emblem }
  const code = slug.replace(/[^a-z0-9]+/gi, '_').slice(0, 8).toUpperCase() || 'OTH'
  return { id: teamId(slug, name), code, name: name || slug, emblem }
}

function mapStatus(status: string, liveMinute: unknown): MatchStatus {
  if (liveMinute != null && liveMinute !== '') return 'IN_PLAY'
  const s = status.toLowerCase()
  if (s.includes('postpon')) return 'POSTPONED'
  if (s.includes('cancel') || s.includes('abandon')) return 'CANCELLED'
  if (s.includes('live') || s.includes('play') || s.includes('half') || s === '1h' || s === '2h' || s === 'ht')
    return s.includes('half') || s === 'ht' ? 'PAUSED' : 'IN_PLAY'
  if (s.includes('finish') || s === 'ft' || s === 'ended' || s === 'complete') return 'FINISHED'
  return 'TIMED'
}

function winnerOf(home: number | null, away: number | null, status: MatchStatus) {
  if (status !== 'FINISHED' || home == null || away == null) return null
  if (home > away) return 'HOME_TEAM' as const
  if (away > home) return 'AWAY_TEAM' as const
  return 'DRAW' as const
}

function mapSportscoreTeam(name: string, slug: string, logo: string) {
  const display = name || 'To be decided'
  return {
    id: teamId(slug, display),
    name: display,
    shortName: display,
    tla: (slug || display).replace(/[^a-z]/gi, '').slice(0, 3).toUpperCase() || 'TBD',
    crest: logo || null,
  }
}

interface SportscoreMatch {
  home: string
  away: string
  home_logo: string
  away_logo: string
  home_score: string | number | null
  away_score: string | number | null
  status: string
  status_text: string
  live_minute: unknown
  time: string
  competition: string
  competition_logo: string
  competition_slug: string
  home_slug: string
  away_slug: string
  url: string
}

function mapMatch(raw: SportscoreMatch, season: { startDate: string; endDate: string } | null) {
  const status = mapStatus(str(raw.status_text || raw.status), raw.live_minute)
  const home = num(raw.home_score)
  const away = num(raw.away_score)
  const competition = competitionFrom(str(raw.competition_slug), str(raw.competition), raw.competition_logo || null)
  return {
    id: teamId(str(raw.url), `${raw.time}-${raw.home}-${raw.away}`),
    utcDate: raw.time,
    status,
    matchday: null as number | null,
    stage: competition.code === 'PL' ? 'REGULAR_SEASON' : null,
    group: null as string | null,
    venue: null as string | null,
    competition,
    season,
    homeTeam: mapSportscoreTeam(raw.home, raw.home_slug, raw.home_logo),
    awayTeam: mapSportscoreTeam(raw.away, raw.away_slug, raw.away_logo),
    score: {
      winner: winnerOf(home, away, status),
      duration: 'REGULAR' as const,
      fullTime: { home, away },
    },
  }
}

function seasonFromStandings(data: Json) {
  const year = num(data.season) ?? new Date().getUTCFullYear()
  const child = asRecord(asArray(data.children)[0])
  const label = str(child.abbreviation || child.name)
  const match = label.match(/(\d{4})\s*[-/]\s*(\d{2,4})/)
  const startYear = match ? Number(match[1]) : year
  const endYear = match ? (match[2].length === 2 ? 2000 + Number(match[2]) : Number(match[2])) : startYear + 1
  return {
    startDate: `${startYear}-08-01`,
    endDate: `${endYear}-05-31`,
    currentMatchday: null as number | null,
  }
}

function statValue(stats: unknown[], name: string) {
  const row = stats.find((item) => asRecord(item).name === name)
  return num(asRecord(row).value ?? asRecord(row).displayValue) ?? 0
}

function loadMatchesPayload(force: boolean) {
  return cached('matches', force, async () => {
    const [team, table] = await Promise.all([fetchJson(SPORTSCORE_TEAM).then(asRecord), loadStandingsPayload(force)])
    const matches = asArray(team.matches).map((item) => mapMatch(item as SportscoreMatch, table.season))
    return { matches }
  })
}

function loadStandingsPayload(force: boolean) {
  return cached('standings', force, async () => {
    const data = asRecord(await fetchJson(STANDINGS_URL))
    const season = seasonFromStandings(data)
    const child = asRecord(asArray(data.children)[0])
    const standings = asRecord(child.standings)
    const table = asArray(standings.entries).map((item) => {
      const entry = asRecord(item)
      const team = asRecord(entry.team)
      const stats = asArray(entry.stats)
      const name = str(team.displayName || team.name)
      const played = statValue(stats, 'gamesPlayed')
      const won = statValue(stats, 'wins')
      const draw = statValue(stats, 'ties')
      const lost = statValue(stats, 'losses')
      const goalsFor = statValue(stats, 'pointsFor')
      const goalsAgainst = statValue(stats, 'pointsAgainst')
      return {
        position: num(entry.rank) ?? 0,
        team: {
          id: teamId(str(team.slug), name, str(team.id) || null),
          name,
          shortName: str(team.shortDisplayName || name),
          tla: str(team.abbreviation || 'TBD'),
          crest: str(team.logo) || null,
        },
        playedGames: played,
        won,
        draw,
        lost,
        points: statValue(stats, 'points'),
        goalsFor,
        goalsAgainst,
        goalDifference: statValue(stats, 'pointDifferential') || goalsFor - goalsAgainst,
        form: null as string | null,
      }
    })
    return {
      competition: { ...PL, emblem: null },
      season,
      standings: [{ stage: 'REGULAR_SEASON', type: 'TOTAL' as const, group: null, table }],
    }
  })
}

function playerStat(player: Json, name: string) {
  const splits = asRecord(asRecord(player.statistics).splits)
  for (const category of asArray(splits.categories)) {
    for (const stat of asArray(asRecord(category).stats)) {
      const row = asRecord(stat)
      if (row.name === name) return num(row.value)
    }
  }
  return null
}

function loadClubPayload(force: boolean) {
  return cached('club', force, async () => {
    const data = asRecord(await fetchJson(CLUB_URL))
    const club = asRecord(data.club)
    const name = str(club.displayName || club.name || 'Manchester United')
    const players = asArray(data.roster).map((item) => {
      const player = asRecord(item)
      const position = str(asRecord(player.position).displayName || asRecord(player.position).name) || null
      return {
        id: num(player.id) ?? teamId(str(player.slug), str(player.displayName)),
        name: str(player.displayName || player.fullName),
        position,
        dateOfBirth: str(player.dateOfBirth).slice(0, 10) || null,
        nationality: str(player.citizenship) || null,
        shirtNumber: num(player.jersey),
        goals: playerStat(player, 'totalGoals'),
        assists: playerStat(player, 'goalAssists'),
        playedMatches: playerStat(player, 'appearances'),
      }
    })
    return {
      id: MAN_UNITED_ID,
      name,
      shortName: str(club.shortDisplayName || name),
      crest: str(club.logo) || null,
      venue: 'Old Trafford',
      founded: null as number | null,
      website: 'https://www.manutd.com',
      coach: { name: null as string | null },
      squad: players,
    }
  })
}

export async function loadLiveFootball(path: string, force: boolean): Promise<unknown> {
  if (path === `teams/${MAN_UNITED_ID}/matches`) return loadMatchesPayload(force)
  if (path === `teams/${MAN_UNITED_ID}`) return loadClubPayload(force)
  if (path === 'competitions/PL/standings') return loadStandingsPayload(force)
  if (path === 'competitions/PL/scorers') {
    const [club, table] = await Promise.all([loadClubPayload(force), loadStandingsPayload(force)])
    const scorers = club.squad
      .filter((player) => (player.goals ?? 0) > 0)
      .sort((a, b) => (b.goals ?? 0) - (a.goals ?? 0))
      .map((player) => ({
        player: {
          id: player.id,
          name: player.name,
          position: player.position,
          nationality: player.nationality,
        },
        team: { id: MAN_UNITED_ID },
        playedMatches: player.playedMatches,
        goals: player.goals,
        assists: player.assists,
        penalties: null as number | null,
      }))
    return { competition: table.competition, season: table.season, scorers }
  }
  throw new Error('Requested resource is not allowed.')
}

export async function loadLiveNews(force: boolean): Promise<unknown> {
  return cached('news', force, async () => {
    const data = asRecord(await fetchJson(NEWS_URL))
    if (str(data.status) !== 'ok') throw new Error('News feed is unavailable.')
    const items = asArray(data.items)
      .map((item) => {
        const row = asRecord(item)
        const title = str(row.title).trim()
        const url = str(row.link || row.url).trim()
        const published = str(row.pubDate || row.publishedAt)
        const date = published ? new Date(published) : null
        if (!title || !url || !date || Number.isNaN(date.getTime())) return null
        const thumb = str(asRecord(row.enclosure).link || row.thumbnail)
        return {
          id: str(row.guid) || url,
          title,
          summary: str(row.description) || null,
          url,
          publishedAt: date.toISOString(),
          image: thumb.replace(/\/standard\/\d+\//, '/standard/800/') || null,
          source: 'BBC Sport',
        }
      })
      .filter((item) => item !== null)
      .slice(0, 6)
    return {
      source: { name: 'BBC Sport', url: 'https://www.bbc.co.uk/sport/football/teams/manchester-united' },
      items,
    }
  })
}
