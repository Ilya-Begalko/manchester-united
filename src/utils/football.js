/** football-data.org identifiers. */
export const MAN_UNITED_ID = 66;
export const PREMIER_LEAGUE_CODE = 'PL';
/** Same CDN the API returns in `team.crest`; used before the squad request resolves. */
export const MAN_UNITED_CREST = `https://crests.football-data.org/${MAN_UNITED_ID}.png`;
const LIVE_STATUSES = ['IN_PLAY', 'PAUSED', 'EXTRA_TIME', 'PENALTY_SHOOTOUT'];
const COMPLETED_STATUSES = ['FINISHED', 'AWARDED'];
const UPCOMING_STATUSES = ['SCHEDULED', 'TIMED'];
export const isLive = (match) => LIVE_STATUSES.includes(match.status);
export const isCompleted = (match) => COMPLETED_STATUSES.includes(match.status) && match.score.home !== null && match.score.away !== null;
/**
 * A match counts as upcoming only if it is still scheduled AND its kick-off is in the future.
 * A scheduled match whose kick-off has passed (status not yet updated) is not treated as upcoming.
 */
export const isUpcoming = (match, now = Date.now()) => UPCOMING_STATUSES.includes(match.status) && new Date(match.utcDate).getTime() > now;
/** TIMED means the kick-off time is confirmed; SCHEDULED may carry a placeholder time. */
export const hasConfirmedKickoff = (match) => match.status !== 'SCHEDULED';
export const isHome = (match) => match.homeTeam.id === MAN_UNITED_ID;
export const opponentOf = (match) => (isHome(match) ? match.awayTeam : match.homeTeam);
export function outcomeOf(match) {
    if (!isCompleted(match) || !match.score.winner)
        return null;
    if (match.score.winner === 'DRAW')
        return 'draw';
    const unitedWon = (match.score.winner === 'HOME_TEAM') === isHome(match);
    return unitedWon ? 'win' : 'loss';
}
export const outcomeLabel = { win: 'Win', draw: 'Draw', loss: 'Loss' };
const STATUS_LABELS = {
    SCHEDULED: 'Scheduled',
    TIMED: 'Scheduled',
    IN_PLAY: 'Live',
    PAUSED: 'Half-time',
    EXTRA_TIME: 'Extra time',
    PENALTY_SHOOTOUT: 'Penalties',
    FINISHED: 'Full time',
    SUSPENDED: 'Suspended',
    POSTPONED: 'Postponed',
    CANCELLED: 'Cancelled',
    AWARDED: 'Awarded',
};
export const statusLabel = (status) => STATUS_LABELS[status];
export function roundLabel(match) {
    if (match.matchday && (!match.stage || match.stage === 'REGULAR_SEASON'))
        return `Matchday ${match.matchday}`;
    if (!match.stage)
        return null;
    const stage = match.stage
        .toLowerCase()
        .split('_')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    return match.matchday ? `${stage} · Matchday ${match.matchday}` : stage;
}
export function seasonLabel(season) {
    if (!season)
        return null;
    const start = new Date(season.startDate).getUTCFullYear();
    const end = new Date(season.endDate).getUTCFullYear();
    if (Number.isNaN(start) || Number.isNaN(end))
        return null;
    return start === end ? String(start) : `${start}/${String(end).slice(-2)}`;
}
/** Maps any provider position label onto the four squad groups used by the UI. */
export function toPositionGroup(position) {
    if (!position)
        return null;
    const p = position.toLowerCase();
    if (p.includes('goal'))
        return 'goalkeepers';
    if (p.includes('back') || p.includes('defen'))
        return 'defenders';
    if (p.includes('midfield'))
        return 'midfielders';
    if (p.includes('offen') || p.includes('forward') || p.includes('wing') || p.includes('striker') || p.includes('attack'))
        return 'forwards';
    return null;
}
export const positionGroupLabel = {
    goalkeepers: 'Goalkeepers',
    defenders: 'Defenders',
    midfielders: 'Midfielders',
    forwards: 'Forwards',
};
export function ordinalSuffix(n) {
    const mod100 = n % 100;
    if (mod100 >= 11 && mod100 <= 13)
        return 'th';
    return ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th';
}
export function initials(name) {
    const parts = name.trim().split(/\s+/);
    return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}
