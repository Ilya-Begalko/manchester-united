/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed } from 'vue';
import { CalendarDays, Clock, MapPin, Trophy } from 'lucide-vue-next';
import ErrorState from '@/components/ui/ErrorState.vue';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import TeamCrest from '@/components/ui/TeamCrest.vue';
import { useMatches } from '@/composables/useMatches';
import { useNow } from '@/composables/useNow';
import { useSquad } from '@/composables/useSquad';
import { countdownTo, formatLongDate, formatRelative, formatTime, timeZoneName } from '@/utils/date';
import { hasConfirmedKickoff, isHome, roundLabel } from '@/utils/football';
const { nextMatch, live, loading, error, isEmpty, retry } = useMatches();
const { club } = useSquad();
const now = useNow();
const match = computed(() => nextMatch.value);
const confirmed = computed(() => (match.value ? hasConfirmedKickoff(match.value) : false));
const countdown = computed(() => (match.value && confirmed.value ? countdownTo(match.value.utcDate, now.value) : null));
const round = computed(() => (match.value ? roundLabel(match.value) : null));
/** Venue is only meaningful when the API provides it, or when United play at home and the club venue is known. */
const venue = computed(() => {
    if (!match.value)
        return null;
    if (match.value.venue)
        return match.value.venue;
    return isHome(match.value) ? (club.value?.venue ?? null) : null;
});
const sides = computed(() => (match.value ? [match.value.homeTeam, match.value.awayTeam] : []));
const __VLS_ctx = {};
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
    live: {},
    loading: {},
    match: {},
    error: {},
    isEmpty: {},
    MAN_UNITED_ID: {},
    countdown: {},
    round: {},
    confirmed: {},
    venue: {},
});
const __VLS_template = () => {
    const { live, loading, match, error, isEmpty, MAN_UNITED_ID, countdown, round, confirmed, venue } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        id: "next-match",
        ...{ class: "container-page section-space" },
    });
    /** @type {__VLS_StyleScopedClasses['container-page']} */ ;
    /** @type {__VLS_StyleScopedClasses['section-space']} */ ;
    const __VLS_0 = SectionHeading || SectionHeading;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        eyebrow: "Matchday",
        // @ts-ignore
        title: "Next Match",
    }));
    const __VLS_2 = __VLS_1({
        eyebrow: "Matchday",
        title: "Next Match",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    var __VLS_3;
    const { default: __VLS_5 } = __VLS_nonNull(__VLS_3.slots);
    if (live.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "inline-flex items-center gap-2 rounded-full bg-red/10 px-4 py-2 text-sm font-bold text-red" },
        });
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-red/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['px-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span)({
            ...{ class: "size-2 animate-pulse rounded-full bg-red" },
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['size-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['animate-pulse']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-red']} */ ;
        (live.value.homeTeam.shortName);
        (live.value.score.home ?? 0);
        (live.value.score.away ?? 0);
        (live.value.awayTeam.shortName);
    }
    // @ts-ignore
    [live, live, live, live, live,];
    if (loading.value && !match.value) {
        const __VLS_6 = LoadingSkeleton;
        // @ts-ignore
        const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new {}({
            // @ts-ignore
            variant: "block",
            // @ts-ignore
            itemClass: "h-[26rem]",
        }));
        const __VLS_8 = __VLS_7({
            variant: "block",
            itemClass: "h-[26rem]",
        }, ...__VLS_functionalComponentArgsRest(__VLS_7));
    }
    else if (error.value && !match.value) {
        const __VLS_11 = ErrorState;
        // @ts-ignore
        const __VLS_12 = __VLS_asFunctionalComponent1(__VLS_11, new {}({
            // @ts-ignore
            ...{ 'onRetry': {} },
            // @ts-ignore
            message: (error.value),
            // @ts-ignore
            retrying: (loading.value),
        }));
        const __VLS_13 = __VLS_12({
            ...{ 'onRetry': {} },
            message: (error.value),
            retrying: (loading.value),
        }, ...__VLS_functionalComponentArgsRest(__VLS_12));
        let __VLS_16;
        const __VLS_17 = {
            /** @type {typeof __VLS_16.retry} */
            onRetry: (__VLS_unwrap(retry, {})[0]),
        };
        void __VLS_17;
        var __VLS_14;
        var __VLS_15;
    }
    else if (isEmpty.value || !match.value) {
        const __VLS_18 = ErrorState;
        // @ts-ignore
        const __VLS_19 = __VLS_asFunctionalComponent1(__VLS_18, new {}({
            // @ts-ignore
            kind: "empty",
            // @ts-ignore
            title: "No upcoming matches",
            // @ts-ignore
            message: "The data provider has not published any further Manchester United fixtures for this season yet.",
        }));
        const __VLS_20 = __VLS_19({
            kind: "empty",
            title: "No upcoming matches",
            message: "The data provider has not published any further Manchester United fixtures for this season yet.",
        }, ...__VLS_functionalComponentArgsRest(__VLS_19));
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
            ...{ class: "relative overflow-hidden rounded-3xl bg-ink text-white" },
        });
        const __VLS_23 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
        __VLS_23(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_23));
        /** @type {__VLS_StyleScopedClasses['relative']} */ ;
        /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-3xl']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-ink']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
            ...{ class: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(218,41,28,0.45),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(139,0,0,0.5),transparent_50%)]" },
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['pointer-events-none']} */ ;
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-[radial-gradient(circle_at_20%_0%,rgba(218,41,28,0.45),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(139,0,0,0.5),transparent_50%)]']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
            ...{ class: "pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]" },
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['pointer-events-none']} */ ;
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['opacity-[0.07]']} */ ;
        /** @type {__VLS_StyleScopedClasses['[background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)]']} */ ;
        /** @type {__VLS_StyleScopedClasses['[background-size:48px_48px]']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 lg:p-14" },
        });
        /** @type {__VLS_StyleScopedClasses['relative']} */ ;
        /** @type {__VLS_StyleScopedClasses['grid']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-10']} */ ;
        /** @type {__VLS_StyleScopedClasses['p-6']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:p-10']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:grid-cols-[1fr_auto_1fr]']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:gap-6']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:p-14']} */ ;
        const __VLS_24 = __VLS_tryAsConstant((__VLS_unwrap(sides, {})[0]));
        for (const [team, index] of __VLS_vFor(__VLS_nonNull(__VLS_24))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.template)({
                key: (team.id),
            });
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "flex flex-col items-center gap-4 text-center" },
                ...{ class: (index === 0 ? 'lg:order-1' : 'lg:order-3') },
            });
            /** @type {__VLS_StyleScopedClasses['flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
            /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-center']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "flex size-28 items-center justify-center rounded-full bg-white/95 p-4 shadow-2xl transition-transform duration-500 ease-out-expo hover:scale-105 sm:size-36" },
                ...{ class: (team.id === MAN_UNITED_ID.value ? 'ring-4 ring-red/60' : '') },
            });
            /** @type {__VLS_StyleScopedClasses['flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['size-28']} */ ;
            /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
            /** @type {__VLS_StyleScopedClasses['bg-white/95']} */ ;
            /** @type {__VLS_StyleScopedClasses['p-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['shadow-2xl']} */ ;
            /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
            /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
            /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
            /** @type {__VLS_StyleScopedClasses['hover:scale-105']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:size-36']} */ ;
            const __VLS_25 = TeamCrest;
            // @ts-ignore
            const __VLS_26 = __VLS_asFunctionalComponent1(__VLS_25, new {}({
                // @ts-ignore
                src: (team.crest),
                // @ts-ignore
                name: (team.name),
                // @ts-ignore
                size: (96),
            }));
            const __VLS_27 = __VLS_26({
                src: (team.crest),
                name: (team.name),
                size: (96),
            }, ...__VLS_functionalComponentArgsRest(__VLS_26));
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
            __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                ...{ class: "text-xl font-extrabold sm:text-2xl" },
            });
            /** @type {__VLS_StyleScopedClasses['text-xl']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:text-2xl']} */ ;
            (team.shortName);
            __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                ...{ class: "mt-1 text-xs font-bold tracking-[0.2em] text-white/45 uppercase" },
            });
            /** @type {__VLS_StyleScopedClasses['mt-1']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
            /** @type {__VLS_StyleScopedClasses['tracking-[0.2em]']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white/45']} */ ;
            /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
            (index === 0 ? 'Home' : 'Away');
            // @ts-ignore
            [loading, loading, match, match, match, error, error, retry, isEmpty, vMotionFadeUp, sides, MAN_UNITED_ID,];
        }
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex flex-col items-center gap-5 lg:order-2 lg:px-6" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:order-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:px-6']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "text-6xl font-extrabold tracking-tighter text-white/90 sm:text-7xl" },
        });
        /** @type {__VLS_StyleScopedClasses['text-6xl']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-tighter']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/90']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:text-7xl']} */ ;
        if (countdown.value) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "flex gap-2" },
                'aria-label': "Time until kick-off",
            });
            /** @type {__VLS_StyleScopedClasses['flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
            const __VLS_30 = __VLS_tryAsConstant(([
                { label: 'Days', value: countdown.value.days },
                { label: 'Hrs', value: countdown.value.hours },
                { label: 'Min', value: countdown.value.minutes },
            ]));
            for (const [unit] of __VLS_vFor(__VLS_nonNull(__VLS_30))) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                    key: (unit.label),
                    ...{ class: "w-16 rounded-xl border border-white/10 bg-white/5 py-2 text-center backdrop-blur" },
                });
                /** @type {__VLS_StyleScopedClasses['w-16']} */ ;
                /** @type {__VLS_StyleScopedClasses['rounded-xl']} */ ;
                /** @type {__VLS_StyleScopedClasses['border']} */ ;
                /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
                /** @type {__VLS_StyleScopedClasses['bg-white/5']} */ ;
                /** @type {__VLS_StyleScopedClasses['py-2']} */ ;
                /** @type {__VLS_StyleScopedClasses['text-center']} */ ;
                /** @type {__VLS_StyleScopedClasses['backdrop-blur']} */ ;
                __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                    ...{ class: "text-2xl font-extrabold tabular-nums" },
                });
                /** @type {__VLS_StyleScopedClasses['text-2xl']} */ ;
                /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
                /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
                (String(unit.value).padStart(2, '0'));
                __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                    ...{ class: "text-[10px] font-bold tracking-widest text-white/45 uppercase" },
                });
                /** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
                /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
                /** @type {__VLS_StyleScopedClasses['tracking-widest']} */ ;
                /** @type {__VLS_StyleScopedClasses['text-white/45']} */ ;
                /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
                (unit.label);
                // @ts-ignore
                [countdown, countdown, countdown, countdown,];
            }
        }
        else {
            __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                ...{ class: "rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold text-white/60" },
            });
            /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
            /** @type {__VLS_StyleScopedClasses['border']} */ ;
            /** @type {__VLS_StyleScopedClasses['border-white/15']} */ ;
            /** @type {__VLS_StyleScopedClasses['px-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['py-1.5']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white/60']} */ ;
        }
        __VLS_asFunctionalElement1(__VLS_intrinsics.dl, __VLS_intrinsics.dl)({
            ...{ class: "relative grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4" },
        });
        /** @type {__VLS_StyleScopedClasses['relative']} */ ;
        /** @type {__VLS_StyleScopedClasses['grid']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-t']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:grid-cols-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:grid-cols-4']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex items-start gap-3 border-b border-white/10 p-6 sm:border-r lg:border-b-0" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-start']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-b']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['p-6']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:border-r']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:border-b-0']} */ ;
        let __VLS_31;
        /** @ts-ignore @type { | typeof Trophy} */
        Trophy;
        // @ts-ignore
        const __VLS_32 = __VLS_asFunctionalComponent1(__VLS_31, new {}({
            // @ts-ignore
            ...{ class: "mt-0.5 size-5 shrink-0 text-red" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_33 = __VLS_32({
            ...{ class: "mt-0.5 size-5 shrink-0 text-red" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_32));
        /** @type {__VLS_StyleScopedClasses['mt-0.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['size-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
            ...{ class: "text-[11px] font-bold tracking-[0.18em] text-white/45 uppercase" },
        });
        /** @type {__VLS_StyleScopedClasses['text-[11px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-[0.18em]']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/45']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
            ...{ class: "mt-1 font-bold" },
        });
        /** @type {__VLS_StyleScopedClasses['mt-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        (match.value.competition.name);
        if (round.value) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
                ...{ class: "text-sm text-white/55" },
            });
            /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white/55']} */ ;
            (round.value);
        }
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex items-start gap-3 border-b border-white/10 p-6 lg:border-r lg:border-b-0" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-start']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-b']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['p-6']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:border-r']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:border-b-0']} */ ;
        let __VLS_36;
        /** @ts-ignore @type { | typeof CalendarDays} */
        CalendarDays;
        // @ts-ignore
        const __VLS_37 = __VLS_asFunctionalComponent1(__VLS_36, new {}({
            // @ts-ignore
            ...{ class: "mt-0.5 size-5 shrink-0 text-red" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_38 = __VLS_37({
            ...{ class: "mt-0.5 size-5 shrink-0 text-red" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_37));
        /** @type {__VLS_StyleScopedClasses['mt-0.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['size-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
            ...{ class: "text-[11px] font-bold tracking-[0.18em] text-white/45 uppercase" },
        });
        /** @type {__VLS_StyleScopedClasses['text-[11px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-[0.18em]']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/45']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
            ...{ class: "mt-1 font-bold" },
        });
        /** @type {__VLS_StyleScopedClasses['mt-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        (__VLS_unwrap(formatLongDate, {})[0](match.value.utcDate));
        __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
            ...{ class: "text-sm text-white/55" },
        });
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/55']} */ ;
        (__VLS_unwrap(formatRelative, {})[0](match.value.utcDate, __VLS_unwrap(now, {})[0]));
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex items-start gap-3 border-b border-white/10 p-6 sm:border-r sm:border-b-0" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-start']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-b']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['p-6']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:border-r']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:border-b-0']} */ ;
        let __VLS_41;
        /** @ts-ignore @type { | typeof Clock} */
        Clock;
        // @ts-ignore
        const __VLS_42 = __VLS_asFunctionalComponent1(__VLS_41, new {}({
            // @ts-ignore
            ...{ class: "mt-0.5 size-5 shrink-0 text-red" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_43 = __VLS_42({
            ...{ class: "mt-0.5 size-5 shrink-0 text-red" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_42));
        /** @type {__VLS_StyleScopedClasses['mt-0.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['size-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
            ...{ class: "text-[11px] font-bold tracking-[0.18em] text-white/45 uppercase" },
        });
        /** @type {__VLS_StyleScopedClasses['text-[11px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-[0.18em]']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/45']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
            ...{ class: "mt-1 font-bold" },
        });
        /** @type {__VLS_StyleScopedClasses['mt-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        (confirmed.value ? __VLS_unwrap(formatTime, {})[0](match.value.utcDate) : 'To be confirmed');
        if (confirmed.value) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
                ...{ class: "text-sm text-white/55" },
            });
            /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white/55']} */ ;
            (__VLS_unwrap(timeZoneName, {})[0]());
        }
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex items-start gap-3 p-6" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-start']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
        /** @type {__VLS_StyleScopedClasses['p-6']} */ ;
        let __VLS_46;
        /** @ts-ignore @type { | typeof MapPin} */
        MapPin;
        // @ts-ignore
        const __VLS_47 = __VLS_asFunctionalComponent1(__VLS_46, new {}({
            // @ts-ignore
            ...{ class: "mt-0.5 size-5 shrink-0 text-red" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_48 = __VLS_47({
            ...{ class: "mt-0.5 size-5 shrink-0 text-red" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_47));
        /** @type {__VLS_StyleScopedClasses['mt-0.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['size-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
            ...{ class: "text-[11px] font-bold tracking-[0.18em] text-white/45 uppercase" },
        });
        /** @type {__VLS_StyleScopedClasses['text-[11px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-[0.18em]']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/45']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
            ...{ class: "mt-1 font-bold" },
        });
        /** @type {__VLS_StyleScopedClasses['mt-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        (venue.value ?? (__VLS_unwrap(isHome, {})[0](match.value) ? 'Home' : `Away at ${match.value.homeTeam.shortName}`));
        __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
            ...{ class: "text-sm text-white/55" },
        });
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/55']} */ ;
        (__VLS_unwrap(isHome, {})[0](match.value) ? 'Home fixture' : 'Away fixture');
    }
    // @ts-ignore
    [match, match, match, match, match, match, match, round, round, formatLongDate, formatRelative, now, confirmed, confirmed, formatTime, timeZoneName, venue, isHome, isHome,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
