/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed, ref, watch } from 'vue';
import { ChevronDown, Info } from 'lucide-vue-next';
import ErrorState from '@/components/ui/ErrorState.vue';
import FilterTabs from '@/components/ui/FilterTabs.vue';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import { useMatches } from '@/composables/useMatches';
import MatchCard from './MatchCard.vue';
const PAGE_SIZE = 8;
const { matches, upcoming, completed, competitions, season, loading, error, loaded, retry } = useMatches();
const filter = ref('upcoming');
const competition = ref('all');
const visible = ref(PAGE_SIZE);
const byCompetition = (list) => competition.value === 'all' ? list : list.filter((m) => m.competition.code === competition.value);
const filtered = computed(() => {
    if (filter.value === 'upcoming')
        return byCompetition(upcoming.value);
    if (filter.value === 'completed')
        return byCompetition(completed.value);
    return byCompetition(matches.value);
});
const shown = computed(() => filtered.value.slice(0, visible.value));
watch([filter, competition], () => (visible.value = PAGE_SIZE));
const tabs = computed(() => [
    { value: 'upcoming', label: 'Upcoming', count: byCompetition(upcoming.value).length },
    { value: 'completed', label: 'Completed', count: byCompetition(completed.value).length },
    { value: 'all', label: 'All Matches', count: byCompetition(matches.value).length },
]);
const competitionOptions = computed(() => [
    { value: 'all', label: 'All competitions' },
    ...competitions.value.map((c) => ({ value: c.code, label: c.name })),
]);
const emptyMessage = computed(() => {
    if (filter.value === 'upcoming')
        return 'No upcoming fixtures for this selection have been published yet.';
    if (filter.value === 'completed')
        return 'No completed matches for this selection yet.';
    return 'No matches found for this selection.';
});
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
const __VLS_dotValueBindings = () => ({
    season: {},
    competitionOptions: {},
    loading: {},
    matches: {},
    error: {},
    loaded: {},
    filtered: {},
    visible: {},
});
const __VLS_template = () => {
    const { season, competitionOptions, loading, matches, error, loaded, filtered, visible } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        id: "fixtures",
        ...{ class: "bg-card/60 border-y border-line" },
    });
    /** @type {__VLS_StyleScopedClasses['bg-card/60']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-y']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-line']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "container-page section-space" },
    });
    /** @type {__VLS_StyleScopedClasses['container-page']} */ ;
    /** @type {__VLS_StyleScopedClasses['section-space']} */ ;
    const __VLS_0 = SectionHeading;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        eyebrow: "Calendar",
        // @ts-ignore
        title: "Fixtures",
        // @ts-ignore
        description: (season.value ? `All Manchester United matches of the ${season.value} season available from the data provider.` : null),
    }));
    const __VLS_2 = __VLS_1({
        eyebrow: "Calendar",
        title: "Fixtures",
        description: (season.value ? `All Manchester United matches of the ${season.value} season available from the data provider.` : null),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between" },
    });
    const __VLS_5 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
    __VLS_5(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_5));
    /** @type {__VLS_StyleScopedClasses['mb-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['md:flex-row']} */ ;
    /** @type {__VLS_StyleScopedClasses['md:items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['md:justify-between']} */ ;
    const __VLS_6 = FilterTabs;
    // @ts-ignore
    const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new {}({
        // @ts-ignore
        modelValue: (__VLS_unwrap(filter, {})[0]),
        // @ts-ignore
        options: (__VLS_unwrap(tabs, {})[0]),
        // @ts-ignore
        label: "Match status",
    }));
    const __VLS_8 = __VLS_7({
        modelValue: (__VLS_unwrap(filter, {})[0]),
        options: (__VLS_unwrap(tabs, {})[0]),
        label: "Match status",
    }, ...__VLS_functionalComponentArgsRest(__VLS_7));
    if (competitionOptions.value.length > 2) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.label, __VLS_intrinsics.label)({
            ...{ class: "relative inline-flex w-full md:w-auto" },
        });
        /** @type {__VLS_StyleScopedClasses['relative']} */ ;
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['md:w-auto']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "sr-only" },
        });
        /** @type {__VLS_StyleScopedClasses['sr-only']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.select, __VLS_intrinsics.select)({
            value: (__VLS_unwrap(competition, {})[0]),
            ...{ class: "w-full cursor-pointer appearance-none rounded-full bg-card py-2.5 pr-10 pl-4 text-sm font-semibold ring-1 ring-line transition hover:ring-text/30 md:w-64" },
        });
        /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
        /** @type {__VLS_StyleScopedClasses['appearance-none']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-card']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-2.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['pr-10']} */ ;
        /** @type {__VLS_StyleScopedClasses['pl-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
        /** @type {__VLS_StyleScopedClasses['ring-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['ring-line']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition']} */ ;
        /** @type {__VLS_StyleScopedClasses['hover:ring-text/30']} */ ;
        /** @type {__VLS_StyleScopedClasses['md:w-64']} */ ;
        const __VLS_11 = __VLS_tryAsConstant((competitionOptions.value));
        for (const [opt] of __VLS_vFor(__VLS_nonNull(__VLS_11))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.option, __VLS_intrinsics.option)({
                key: (opt.value),
                value: (opt.value),
            });
            (opt.label);
            // @ts-ignore
            [season, season, vMotionFadeUp, filter, tabs, competitionOptions, competitionOptions, competition,];
        }
        let __VLS_12;
        /** @ts-ignore @type { | typeof ChevronDown} */
        ChevronDown;
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new {}({
            // @ts-ignore
            ...{ class: "pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_14 = __VLS_13({
            ...{ class: "pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_13));
        /** @type {__VLS_StyleScopedClasses['pointer-events-none']} */ ;
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['top-1/2']} */ ;
        /** @type {__VLS_StyleScopedClasses['right-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['-translate-y-1/2']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    }
    if (loading.value && !matches.value.length) {
        const __VLS_17 = LoadingSkeleton;
        // @ts-ignore
        const __VLS_18 = __VLS_asFunctionalComponent1(__VLS_17, new {}({
            // @ts-ignore
            count: (8),
            // @ts-ignore
            itemClass: "h-52",
        }));
        const __VLS_19 = __VLS_18({
            count: (8),
            itemClass: "h-52",
        }, ...__VLS_functionalComponentArgsRest(__VLS_18));
    }
    else if (error.value && !matches.value.length) {
        const __VLS_22 = ErrorState;
        // @ts-ignore
        const __VLS_23 = __VLS_asFunctionalComponent1(__VLS_22, new {}({
            // @ts-ignore
            ...{ 'onRetry': {} },
            // @ts-ignore
            message: (error.value),
            // @ts-ignore
            retrying: (loading.value),
        }));
        const __VLS_24 = __VLS_23({
            ...{ 'onRetry': {} },
            message: (error.value),
            retrying: (loading.value),
        }, ...__VLS_functionalComponentArgsRest(__VLS_23));
        let __VLS_27;
        const __VLS_28 = {
            /** @type {typeof __VLS_27.retry} */
            onRetry: (__VLS_unwrap(retry, {})[0]),
        };
        void __VLS_28;
        var __VLS_25;
        var __VLS_26;
    }
    else if (loaded.value) {
        let __VLS_29;
        /** @ts-ignore @type { | typeof __VLS_components.Transition | typeof __VLS_components.Transition} */
        Transition;
        // @ts-ignore
        const __VLS_30 = __VLS_asFunctionalComponent1(__VLS_29, new {}({
            // @ts-ignore
            mode: "out-in",
            // @ts-ignore
            enterActiveClass: "transition duration-300 ease-out-expo",
            // @ts-ignore
            enterFromClass: "translate-y-2 opacity-0",
            // @ts-ignore
            leaveActiveClass: "transition duration-150",
            // @ts-ignore
            leaveToClass: "opacity-0",
        }));
        const __VLS_31 = __VLS_30({
            mode: "out-in",
            enterActiveClass: "transition duration-300 ease-out-expo",
            enterFromClass: "translate-y-2 opacity-0",
            leaveActiveClass: "transition duration-150",
            leaveToClass: "opacity-0",
        }, ...__VLS_functionalComponentArgsRest(__VLS_30));
        var __VLS_32;
        const { default: __VLS_34 } = __VLS_nonNull(__VLS_32.slots);
        if (!filtered.value.length) {
            const __VLS_35 = ErrorState;
            // @ts-ignore
            const __VLS_36 = __VLS_asFunctionalComponent1(__VLS_35, new {}({
                // @ts-ignore
                key: (`empty-${__VLS_unwrap(filter, {})[0]}-${__VLS_unwrap(competition, {})[0]}`),
                // @ts-ignore
                kind: "empty",
                // @ts-ignore
                message: (__VLS_unwrap(emptyMessage, {})[0]),
            }));
            const __VLS_37 = __VLS_36({
                key: (`empty-${__VLS_unwrap(filter, {})[0]}-${__VLS_unwrap(competition, {})[0]}`),
                kind: "empty",
                message: (__VLS_unwrap(emptyMessage, {})[0]),
            }, ...__VLS_functionalComponentArgsRest(__VLS_36));
        }
        else {
            __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
                key: (`${__VLS_unwrap(filter, {})[0]}-${__VLS_unwrap(competition, {})[0]}`),
                ...{ class: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" },
            });
            /** @type {__VLS_StyleScopedClasses['grid']} */ ;
            /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:grid-cols-2']} */ ;
            /** @type {__VLS_StyleScopedClasses['lg:grid-cols-3']} */ ;
            /** @type {__VLS_StyleScopedClasses['xl:grid-cols-4']} */ ;
            const __VLS_40 = __VLS_tryAsConstant((__VLS_unwrap(shown, {})[0]));
            for (const [match] of __VLS_vFor(__VLS_nonNull(__VLS_40))) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                    key: (match.id),
                });
                const __VLS_41 = MatchCard;
                // @ts-ignore
                const __VLS_42 = __VLS_asFunctionalComponent1(__VLS_41, new {}({
                    // @ts-ignore
                    match: (match),
                }));
                const __VLS_43 = __VLS_42({
                    match: (match),
                }, ...__VLS_functionalComponentArgsRest(__VLS_42));
                // @ts-ignore
                [filter, filter, competition, competition, loading, loading, matches, matches, error, error, retry, loaded, filtered, emptyMessage, shown,];
            }
        }
        // @ts-ignore
        [];
        if (filtered.value.length > visible.value) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "mt-10 flex justify-center" },
            });
            /** @type {__VLS_StyleScopedClasses['mt-10']} */ ;
            /** @type {__VLS_StyleScopedClasses['flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
                ...{ onClick: (...[$event]) => {
                        void $event;
                        if (!!(loading.value && !matches.value.length))
                            throw 0;
                        if (!!(error.value && !matches.value.length))
                            throw 0;
                        if (!(loaded.value))
                            throw 0;
                        if (!(filtered.value.length > visible.value))
                            throw 0;
                        return (visible.value += __VLS_unwrap(PAGE_SIZE, {})[0]);
                        // @ts-ignore
                        [filtered, visible, visible, PAGE_SIZE,];
                    } },
                type: "button",
                ...{ class: "group inline-flex items-center gap-2 rounded-full border border-text px-7 py-3.5 text-sm font-bold uppercase tracking-wide transition hover:bg-text hover:text-white" },
            });
            /** @type {__VLS_StyleScopedClasses['group']} */ ;
            /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
            /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
            /** @type {__VLS_StyleScopedClasses['border']} */ ;
            /** @type {__VLS_StyleScopedClasses['border-text']} */ ;
            /** @type {__VLS_StyleScopedClasses['px-7']} */ ;
            /** @type {__VLS_StyleScopedClasses['py-3.5']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
            /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
            /** @type {__VLS_StyleScopedClasses['tracking-wide']} */ ;
            /** @type {__VLS_StyleScopedClasses['transition']} */ ;
            /** @type {__VLS_StyleScopedClasses['hover:bg-text']} */ ;
            /** @type {__VLS_StyleScopedClasses['hover:text-white']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "text-muted group-hover:text-white/60" },
            });
            /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
            /** @type {__VLS_StyleScopedClasses['group-hover:text-white/60']} */ ;
            (filtered.value.length - visible.value);
            let __VLS_46;
            /** @ts-ignore @type { | typeof ChevronDown} */
            ChevronDown;
            // @ts-ignore
            const __VLS_47 = __VLS_asFunctionalComponent1(__VLS_46, new {}({
                // @ts-ignore
                ...{ class: "size-4 transition-transform duration-300 group-hover:translate-y-0.5" },
                // @ts-ignore
                'aria-hidden': "true",
            }));
            const __VLS_48 = __VLS_47({
                ...{ class: "size-4 transition-transform duration-300 group-hover:translate-y-0.5" },
                'aria-hidden': "true",
            }, ...__VLS_functionalComponentArgsRest(__VLS_47));
            /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
            /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
            /** @type {__VLS_StyleScopedClasses['group-hover:translate-y-0.5']} */ ;
        }
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "mt-8 flex items-start gap-2 text-xs leading-relaxed text-muted" },
        });
        /** @type {__VLS_StyleScopedClasses['mt-8']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-start']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
        /** @type {__VLS_StyleScopedClasses['leading-relaxed']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
        let __VLS_51;
        /** @ts-ignore @type { | typeof Info} */
        Info;
        // @ts-ignore
        const __VLS_52 = __VLS_asFunctionalComponent1(__VLS_51, new {}({
            // @ts-ignore
            ...{ class: "mt-0.5 size-4 shrink-0" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_53 = __VLS_52({
            ...{ class: "mt-0.5 size-4 shrink-0" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_52));
        /** @type {__VLS_StyleScopedClasses['mt-0.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
    }
    // @ts-ignore
    [filtered, visible,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
