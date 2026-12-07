import { PREMIER_LEAGUE_CODE } from '@/utils/football';
import { footballGet } from './apiClient';
export async function fetchPremierLeagueStandings(options) {
    const data = await footballGet(`competitions/${PREMIER_LEAGUE_CODE}/standings`, {}, options);
    const total = data.standings.find((s) => s.type === 'TOTAL');
    if (!total || total.table.length === 0)
        return null;
    return {
        competition: data.competition,
        season: data.season,
        table: total.table.map((row) => ({ ...row, form: row.form ?? null })),
    };
}
