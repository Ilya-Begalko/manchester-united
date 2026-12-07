/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed } from 'vue';
import ErrorState from '@/components/ui/ErrorState.vue';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import TeamCrest from '@/components/ui/TeamCrest.vue';
import { useStandings } from '@/composables/useStandings';
import { ordinalSuffix } from '@/utils/football';
const { data, table, unitedRow, season, loading, error, isEmpty, retry } = useStandings();
const description = computed(() => {
    const parts = [data.value?.competition.name ?? 'Premier League', season.value ? `season ${season.value}` : null];
    const matchday = data.value?.season.currentMatchday;
    if (matchday)
        parts.push(`after matchday ${matchday}`);
    return parts.filter(Boolean).join(' · ');
});
const columns = [
    { key: 'playedGames', short: 'P', label: 'Played' },
    { key: 'won', short: 'W', label: 'Won' },
    { key: 'draw', short: 'D', label: 'Drawn' },
    { key: 'lost', short: 'L', label: 'Lost' },
    { key: 'goalsFor', short: 'GF', label: 'Goals for' },
    { key: 'goalsAgainst', short: 'GA', label: 'Goals against' },
    { key: 'goalDifference', short: 'GD', label: 'Goal difference' },
];
const signed = (n) => (n > 0 ? `+${n}` : String(n));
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
const __VLS_dotValueBindings = () => ({
    unitedRow: {},
    loading: {},
    table: {},
    error: {},
    isEmpty: {},
    MAN_UNITED_ID: {},
});
const __VLS_template = () => {
    const { unitedRow, loading, table, error, isEmpty, MAN_UNITED_ID } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        id: "standings",
        ...{ class: "container-page section-space" },
    });
    /** @type {__VLS_StyleScopedClasses['container-page']} */ ;
    /** @type {__VLS_StyleScopedClasses['section-space']} */ ;
    const __VLS_0 = SectionHeading || SectionHeading;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        eyebrow: "Premier League",
        // @ts-ignore
        title: "Standings",
        // @ts-ignore
        description: (__VLS_unwrap(description, {})[0]),
    }));
    const __VLS_2 = __VLS_1({
        eyebrow: "Premier League",
        title: "Standings",
        description: (__VLS_unwrap(description, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    var __VLS_3;
    const { default: __VLS_5 } = __VLS_nonNull(__VLS_3.slots);
    if (unitedRow.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex items-center gap-4 rounded-2xl border border-red/20 bg-red/5 px-5 py-3" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-2xl']} */ ;
        /** @type {__VLS_StyleScopedClasses['border']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-red/20']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-red/5']} */ ;
        /** @type {__VLS_StyleScopedClasses['px-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-3']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "text-4xl font-extrabold text-red tabular-nums" },
        });
        /** @type {__VLS_StyleScopedClasses['text-4xl']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
        (unitedRow.value.position);
        __VLS_asFunctionalElement1(__VLS_intrinsics.sup, __VLS_intrinsics.sup)({
            ...{ class: "text-base" },
        });
        /** @type {__VLS_StyleScopedClasses['text-base']} */ ;
        (__VLS_unwrap(ordinalSuffix, {})[0](unitedRow.value.position));
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "text-sm leading-tight" },
        });
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['leading-tight']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "block font-bold" },
        });
        /** @type {__VLS_StyleScopedClasses['block']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "text-muted" },
        });
        /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
        (unitedRow.value.points);
    }
    // @ts-ignore
    [description, unitedRow, unitedRow, unitedRow, unitedRow, ordinalSuffix,];
    if (loading.value && !table.value.length) {
        const __VLS_6 = LoadingSkeleton;
        // @ts-ignore
        const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new {}({
            // @ts-ignore
            variant: "rows",
            // @ts-ignore
            count: (10),
        }));
        const __VLS_8 = __VLS_7({
            variant: "rows",
            count: (10),
        }, ...__VLS_functionalComponentArgsRest(__VLS_7));
    }
    else if (error.value && !table.value.length) {
        const __VLS_11 = ErrorState;
        // @ts-ignore
        const __VLS_12 = __VLS_asFunctionalComponent1(__VLS_11, new {}({
            // @ts-ignore
            ...{ 'onRetry': {} },
            // @ts-ignore
            title: "Standings unavailable",
            // @ts-ignore
            message: (error.value),
            // @ts-ignore
            retrying: (loading.value),
        }));
        const __VLS_13 = __VLS_12({
            ...{ 'onRetry': {} },
            title: "Standings unavailable",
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
    else if (isEmpty.value) {
        const __VLS_18 = ErrorState;
        // @ts-ignore
        const __VLS_19 = __VLS_asFunctionalComponent1(__VLS_18, new {}({
            // @ts-ignore
            kind: "empty",
            // @ts-ignore
            title: "Standings unavailable",
            // @ts-ignore
            message: "The Premier League table for the current season has not been published by the data provider.",
        }));
        const __VLS_20 = __VLS_19({
            kind: "empty",
            title: "Standings unavailable",
            message: "The Premier League table for the current season has not been published by the data provider.",
        }, ...__VLS_functionalComponentArgsRest(__VLS_19));
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "card overflow-hidden" },
        });
        const __VLS_23 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
        __VLS_23(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_23));
        /** @type {__VLS_StyleScopedClasses['card']} */ ;
        /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "overflow-x-auto" },
        });
        /** @type {__VLS_StyleScopedClasses['overflow-x-auto']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.table, __VLS_intrinsics.table)({
            ...{ class: "w-full min-w-[640px] border-collapse text-sm" },
        });
        /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['min-w-[640px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-collapse']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.caption, __VLS_intrinsics.caption)({
            ...{ class: "sr-only" },
        });
        /** @type {__VLS_StyleScopedClasses['sr-only']} */ ;
        (__VLS_unwrap(description, {})[0]);
        __VLS_asFunctionalElement1(__VLS_intrinsics.thead, __VLS_intrinsics.thead)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({
            ...{ class: "border-b border-line text-[11px] font-bold tracking-wider text-muted uppercase" },
        });
        /** @type {__VLS_StyleScopedClasses['border-b']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-line']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-[11px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-wider']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({
            scope: "col",
            ...{ class: "w-14 py-4 pl-5 text-left" },
        });
        /** @type {__VLS_StyleScopedClasses['w-14']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['pl-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-left']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.abbr, __VLS_intrinsics.abbr)({
            title: "Position",
            ...{ class: "no-underline" },
        });
        /** @type {__VLS_StyleScopedClasses['no-underline']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({
            scope: "col",
            ...{ class: "sticky left-0 bg-card py-4 pr-4 text-left" },
        });
        /** @type {__VLS_StyleScopedClasses['sticky']} */ ;
        /** @type {__VLS_StyleScopedClasses['left-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-card']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['pr-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-left']} */ ;
        const __VLS_24 = __VLS_tryAsConstant((__VLS_unwrap(columns, {})[0]));
        for (const [col] of __VLS_vFor(__VLS_nonNull(__VLS_24))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({
                key: (col.key),
                scope: "col",
                ...{ class: "px-2 py-4 text-center" },
            });
            /** @type {__VLS_StyleScopedClasses['px-2']} */ ;
            /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-center']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.abbr, __VLS_intrinsics.abbr)({
                title: (col.label),
                ...{ class: "no-underline" },
            });
            /** @type {__VLS_StyleScopedClasses['no-underline']} */ ;
            (col.short);
            // @ts-ignore
            [description, loading, loading, table, table, error, error, retry, isEmpty, vMotionFadeUp, columns,];
        }
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({
            scope: "col",
            ...{ class: "py-4 pr-5 pl-2 text-center" },
        });
        /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['pr-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['pl-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-center']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.abbr, __VLS_intrinsics.abbr)({
            title: "Points",
            ...{ class: "no-underline" },
        });
        /** @type {__VLS_StyleScopedClasses['no-underline']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.tbody, __VLS_intrinsics.tbody)({});
        const __VLS_25 = __VLS_tryAsConstant((table.value));
        for (const [row] of __VLS_vFor(__VLS_nonNull(__VLS_25))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({
                key: (row.team.id),
                ...{ class: "group border-b border-line transition-colors duration-200 last:border-0" },
                ...{ class: (row.team.id === MAN_UNITED_ID.value ? 'bg-red/[0.06] hover:bg-red/10' : 'hover:bg-paper') },
                'aria-current': (row.team.id === MAN_UNITED_ID.value ? 'true' : undefined),
            });
            /** @type {__VLS_StyleScopedClasses['group']} */ ;
            /** @type {__VLS_StyleScopedClasses['border-b']} */ ;
            /** @type {__VLS_StyleScopedClasses['border-line']} */ ;
            /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
            /** @type {__VLS_StyleScopedClasses['duration-200']} */ ;
            /** @type {__VLS_StyleScopedClasses['last:border-0']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "relative py-3 pl-5 font-bold tabular-nums" },
            });
            /** @type {__VLS_StyleScopedClasses['relative']} */ ;
            /** @type {__VLS_StyleScopedClasses['py-3']} */ ;
            /** @type {__VLS_StyleScopedClasses['pl-5']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
            /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
            if (row.team.id === MAN_UNITED_ID.value) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.span)({
                    ...{ class: "absolute inset-y-0 left-0 w-1 bg-red" },
                    'aria-hidden': "true",
                });
                /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
                /** @type {__VLS_StyleScopedClasses['inset-y-0']} */ ;
                /** @type {__VLS_StyleScopedClasses['left-0']} */ ;
                /** @type {__VLS_StyleScopedClasses['w-1']} */ ;
                /** @type {__VLS_StyleScopedClasses['bg-red']} */ ;
            }
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: (row.team.id === MAN_UNITED_ID.value ? 'text-red' : 'text-text') },
            });
            (row.position);
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "sticky left-0 py-3 pr-4 transition-colors duration-200" },
                ...{ class: (row.team.id === MAN_UNITED_ID.value ? 'bg-[#fdf1f0] group-hover:bg-[#fbe6e4]' : 'bg-card group-hover:bg-paper') },
            });
            /** @type {__VLS_StyleScopedClasses['sticky']} */ ;
            /** @type {__VLS_StyleScopedClasses['left-0']} */ ;
            /** @type {__VLS_StyleScopedClasses['py-3']} */ ;
            /** @type {__VLS_StyleScopedClasses['pr-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
            /** @type {__VLS_StyleScopedClasses['duration-200']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "flex items-center gap-3" },
            });
            /** @type {__VLS_StyleScopedClasses['flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
            const __VLS_26 = TeamCrest;
            // @ts-ignore
            const __VLS_27 = __VLS_asFunctionalComponent1(__VLS_26, new {}({
                // @ts-ignore
                src: (row.team.crest),
                // @ts-ignore
                name: (row.team.name),
                // @ts-ignore
                size: (24),
            }));
            const __VLS_28 = __VLS_27({
                src: (row.team.crest),
                name: (row.team.name),
                size: (24),
            }, ...__VLS_functionalComponentArgsRest(__VLS_27));
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "whitespace-nowrap" },
                ...{ class: (row.team.id === MAN_UNITED_ID.value ? 'font-extrabold text-red' : 'font-semibold') },
            });
            /** @type {__VLS_StyleScopedClasses['whitespace-nowrap']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "hidden sm:inline" },
            });
            /** @type {__VLS_StyleScopedClasses['hidden']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:inline']} */ ;
            (row.team.shortName);
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "sm:hidden" },
            });
            /** @type {__VLS_StyleScopedClasses['sm:hidden']} */ ;
            (row.team.tla);
            const __VLS_31 = __VLS_tryAsConstant((__VLS_unwrap(columns, {})[0]));
            for (const [col] of __VLS_vFor(__VLS_nonNull(__VLS_31))) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                    key: (col.key),
                    ...{ class: "px-2 py-3 text-center tabular-nums" },
                    ...{ class: (col.key === 'goalDifference' ? 'font-semibold' : 'text-text/75') },
                });
                /** @type {__VLS_StyleScopedClasses['px-2']} */ ;
                /** @type {__VLS_StyleScopedClasses['py-3']} */ ;
                /** @type {__VLS_StyleScopedClasses['text-center']} */ ;
                /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
                (col.key === 'goalDifference' ? __VLS_unwrap(signed, {})[0](row[col.key]) : row[col.key]);
                // @ts-ignore
                [table, columns, MAN_UNITED_ID, MAN_UNITED_ID, MAN_UNITED_ID, MAN_UNITED_ID, MAN_UNITED_ID, MAN_UNITED_ID, signed,];
            }
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "py-3 pr-5 pl-2 text-center text-base font-extrabold tabular-nums" },
            });
            /** @type {__VLS_StyleScopedClasses['py-3']} */ ;
            /** @type {__VLS_StyleScopedClasses['pr-5']} */ ;
            /** @type {__VLS_StyleScopedClasses['pl-2']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-base']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
            /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
            (row.points);
            // @ts-ignore
            [];
        }
    }
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
