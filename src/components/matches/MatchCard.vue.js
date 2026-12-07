/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed } from 'vue';
import TeamCrest from '@/components/ui/TeamCrest.vue';
import { formatShortDate, formatTime, formatWeekday } from '@/utils/date';
import { hasConfirmedKickoff, isCompleted, isHome, isLive, outcomeOf, roundLabel, statusLabel, } from '@/utils/football';
const { defineProps, } = {};
const props = defineProps();
const completed = computed(() => isCompleted(props.match));
const live = computed(() => isLive(props.match));
const outcome = computed(() => outcomeOf(props.match));
const disrupted = computed(() => ['POSTPONED', 'CANCELLED', 'SUSPENDED'].includes(props.match.status));
const round = computed(() => roundLabel(props.match));
const outcomeClasses = {
    win: 'bg-win text-white',
    draw: 'bg-black/10 text-text',
    loss: 'bg-red text-white',
};
const teams = computed(() => [
    { team: props.match.homeTeam, score: props.match.score.home },
    { team: props.match.awayTeam, score: props.match.score.away },
]);
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
void __VLS_ctx, __VLS_components, __VLS_intrinsics, __VLS_directives;
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
const __VLS_dotValueBindings = () => ({
    outcome: {},
    round: {},
    MAN_UNITED_ID: {},
    completed: {},
    live: {},
    disrupted: {},
    outcomeClasses: {},
    outcomeLabel: {},
});
const __VLS_template = () => {
    const { outcome, round, MAN_UNITED_ID, completed, live, disrupted, outcomeClasses, outcomeLabel } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "card group relative flex h-full flex-col overflow-hidden p-5 transition duration-300 ease-out-expo hover:-translate-y-1 hover:scale-[1.01] hover:border-text/15 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.25)]" },
    });
    /** @type {__VLS_StyleScopedClasses['card']} */ ;
    /** @type {__VLS_StyleScopedClasses['group']} */ ;
    /** @type {__VLS_StyleScopedClasses['relative']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
    /** @type {__VLS_StyleScopedClasses['p-5']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
    /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:-translate-y-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:scale-[1.01]']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:border-text/15']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.25)]']} */ ;
    if (outcome.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span)({
            ...{ class: "absolute inset-y-0 left-0 w-1" },
            ...{ class: ({ 'bg-win': outcome.value === 'win', 'bg-black/20': outcome.value === 'draw', 'bg-red': outcome.value === 'loss' }) },
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['inset-y-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['left-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['w-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-win']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-black/20']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-red']} */ ;
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
        ...{ class: "mb-5 flex items-start justify-between gap-3" },
    });
    /** @type {__VLS_StyleScopedClasses['mb-5']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-start']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex min-w-0 items-center gap-2" },
    });
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['min-w-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
    const __VLS_0 = TeamCrest;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        src: (__VLS_ctx.match.competition.emblem),
        // @ts-ignore
        name: (__VLS_ctx.match.competition.name),
        // @ts-ignore
        size: (20),
    }));
    const __VLS_2 = __VLS_1({
        src: (__VLS_ctx.match.competition.emblem),
        name: (__VLS_ctx.match.competition.name),
        size: (20),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "min-w-0" },
    });
    /** @type {__VLS_StyleScopedClasses['min-w-0']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "truncate text-xs font-bold tracking-wide text-text uppercase" },
    });
    /** @type {__VLS_StyleScopedClasses['truncate']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-wide']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-text']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    (__VLS_ctx.match.competition.name);
    if (round.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "truncate text-xs text-muted" },
        });
        /** @type {__VLS_StyleScopedClasses['truncate']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
        (round.value);
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ring-1" },
        ...{ class: (__VLS_unwrap(isHome, {})[0](__VLS_ctx.match) ? 'text-red ring-red/30' : 'text-muted ring-line') },
    });
    /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-0.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-wider']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    /** @type {__VLS_StyleScopedClasses['ring-1']} */ ;
    (__VLS_unwrap(isHome, {})[0](__VLS_ctx.match) ? 'Home' : 'Away');
    __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
        ...{ class: "flex-1 space-y-3" },
    });
    /** @type {__VLS_StyleScopedClasses['flex-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['space-y-3']} */ ;
    const __VLS_5 = __VLS_tryAsConstant((__VLS_unwrap(teams, {})[0]));
    for (const [row] of __VLS_vFor(__VLS_nonNull(__VLS_5))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
            key: (row.team.id),
            ...{ class: "flex items-center gap-3" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
        const __VLS_6 = TeamCrest;
        // @ts-ignore
        const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new {}({
            // @ts-ignore
            src: (row.team.crest),
            // @ts-ignore
            name: (row.team.name),
            // @ts-ignore
            size: (28),
        }));
        const __VLS_8 = __VLS_7({
            src: (row.team.crest),
            name: (row.team.name),
            size: (28),
        }, ...__VLS_functionalComponentArgsRest(__VLS_7));
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "min-w-0 flex-1 truncate text-[15px]" },
            ...{ class: (row.team.id === MAN_UNITED_ID.value ? 'font-extrabold text-text' : 'font-semibold text-text/80') },
        });
        /** @type {__VLS_StyleScopedClasses['min-w-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['truncate']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-[15px]']} */ ;
        (row.team.shortName);
        if (completed.value || live.value) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "text-xl font-extrabold tabular-nums" },
            });
            /** @type {__VLS_StyleScopedClasses['text-xl']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
            /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
            (row.score ?? '–');
        }
        // @ts-ignore
        [outcome, outcome, outcome, outcome, match, match, match, match, match, round, round, isHome, isHome, teams, MAN_UNITED_ID, completed, live,];
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.footer, __VLS_intrinsics.footer)({
        ...{ class: "mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-xs" },
    });
    /** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-t']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-line']} */ ;
    /** @type {__VLS_StyleScopedClasses['pt-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.time, __VLS_intrinsics.time)({
        datetime: (__VLS_ctx.match.utcDate),
        ...{ class: "font-semibold text-muted" },
    });
    /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text-text" },
    });
    /** @type {__VLS_StyleScopedClasses['text-text']} */ ;
    (__VLS_unwrap(formatWeekday, {})[0](__VLS_ctx.match.utcDate).slice(0, 3));
    (__VLS_unwrap(formatShortDate, {})[0](__VLS_ctx.match.utcDate));
    if (!completed.value && !disrupted.value) {
        (__VLS_unwrap(hasConfirmedKickoff, {})[0](__VLS_ctx.match) ? __VLS_unwrap(formatTime, {})[0](__VLS_ctx.match.utcDate) : 'Time TBC');
    }
    if (outcome.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase" },
            ...{ class: (outcomeClasses.value[outcome.value]) },
        });
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['px-2.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-[11px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-wide']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        (outcomeLabel.value[outcome.value]);
    }
    else if (live.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "inline-flex items-center gap-1.5 rounded-full bg-red/10 px-2.5 py-1 text-[11px] font-bold text-red uppercase" },
        });
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-red/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['px-2.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-[11px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span)({
            ...{ class: "size-1.5 animate-pulse rounded-full bg-red" },
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['size-1.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['animate-pulse']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-red']} */ ;
        (__VLS_unwrap(statusLabel, {})[0](__VLS_ctx.match.status));
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "rounded-full px-2.5 py-1 text-[11px] font-bold uppercase" },
            ...{ class: (disrupted.value ? 'bg-amber-100 text-amber-800' : 'bg-black/5 text-muted') },
        });
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['px-2.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-[11px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        (__VLS_unwrap(statusLabel, {})[0](__VLS_ctx.match.status));
    }
    // @ts-ignore
    [outcome, outcome, outcome, match, match, match, match, match, match, match, completed, live, formatWeekday, formatShortDate, disrupted, disrupted, hasConfirmedKickoff, formatTime, outcomeClasses, outcomeLabel, statusLabel, statusLabel,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
});
export default {};
