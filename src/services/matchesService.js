import { MAN_UNITED_ID } from '@/utils/football';
import { footballGet } from './apiClient';
function mapTeam(team) {
    const name = team.name ?? 'To be decided';
    return {
        id: team.id ?? -1,
        name,
        shortName: team.shortName ?? name,
        tla: team.tla ?? 'TBD',
        crest: team.crest,
    };
}
function mapMatch(raw) {
    return {
        id: raw.id,
        utcDate: raw.utcDate,
        status: raw.status,
        matchday: raw.matchday,
        stage: raw.stage,
        group: raw.group,
        venue: raw.venue ?? null,
        competition: raw.competition,
        season: raw.season ?? null,
        homeTeam: mapTeam(raw.homeTeam),
        awayTeam: mapTeam(raw.awayTeam),
        score: {
            winner: raw.score.winner,
            duration: raw.score.duration,
            home: raw.score.fullTime.home,
            away: raw.score.fullTime.away,
        },
    };
}
/**
 * One request returns every Manchester United match of the current season
 * across all competitions covered by the API plan.
 */
export async function fetchTeamMatches(options) {
    const data = await footballGet(`teams/${MAN_UNITED_ID}/matches`, {}, options);
    return data.matches.map(mapMatch).sort((a, b) => a.utcDate.localeCompare(b.utcDate));
}
