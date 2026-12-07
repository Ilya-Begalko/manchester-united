import { MAN_UNITED_ID, toPositionGroup } from '@/utils/football';
import { footballGet } from './apiClient';
export async function fetchSquad(options) {
    const data = await footballGet(`teams/${MAN_UNITED_ID}`, {}, options);
    return {
        club: {
            id: data.id,
            name: data.name,
            shortName: data.shortName,
            crest: data.crest,
            venue: data.venue,
            founded: data.founded,
            website: data.website,
            coach: data.coach?.name ?? null,
        },
        players: (data.squad ?? []).map((p) => ({
            id: p.id,
            name: p.name,
            position: p.position,
            positionGroup: toPositionGroup(p.position),
            nationality: p.nationality,
            dateOfBirth: p.dateOfBirth,
            shirtNumber: p.shirtNumber ?? null,
        })),
    };
}
