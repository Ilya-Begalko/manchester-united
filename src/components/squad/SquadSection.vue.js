/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed } from 'vue';
import { Search, X } from 'lucide-vue-next';
import ErrorState from '@/components/ui/ErrorState.vue';
import FilterTabs from '@/components/ui/FilterTabs.vue';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import { useSquad, useSquadFilters } from '@/composables/useSquad';
import { useTopScorers } from '@/composables/useStatistics';
import { positionGroupLabel } from '@/utils/football';
import { playerPhoto } from '@/utils/playerPhoto';
import PlayerCard from './PlayerCard.vue';
const { players, club, loading, error, loaded, retry } = useSquad();
const { byPlayerId } = useTopScorers();
const visiblePlayers = computed(() => players.value.filter((player) => playerPhoto(player.name)));
const { activeGroup, query, filtered, groups, counts } = useSquadFilters(visiblePlayers);
const tabs = computed(() => [
    { value: 'all', label: 'All', count: counts.value.all },
    ...Object.keys(positionGroupLabel).map((key) => ({
        value: key,
        label: positionGroupLabel[key],
        count: counts.value[key],
    })),
]);
const description = computed(() => {
    if (!club.value)
        return 'The current first-team squad.';
    return club.value.coach ? `The current first-team squad under ${club.value.coach}.` : 'The current first-team squad.';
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
    query: {},
    loading: {},
    players: {},
    error: {},
    loaded: {},
    filtered: {},
    byPlayerId: {},
});
const __VLS_template = () => {
    const { query, loading, players, error, loaded, filtered, byPlayerId } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        id: "squad",
        ...{ class: "bg-ink text-white" },
    });
    /** @type {__VLS_StyleScopedClasses['bg-ink']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "container-page section-space" },
    });
    /** @type {__VLS_StyleScopedClasses['container-page']} */ ;
    /** @type {__VLS_StyleScopedClasses['section-space']} */ ;
    const __VLS_0 = SectionHeading;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        eyebrow: "First Team",
        // @ts-ignore
        title: "Squad",
        // @ts-ignore
        description: (__VLS_unwrap(description, {})[0]),
        // @ts-ignore
        dark: true,
    }));
    const __VLS_2 = __VLS_1({
        eyebrow: "First Team",
        title: "Squad",
        description: (__VLS_unwrap(description, {})[0]),
        dark: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" },
    });
    const __VLS_5 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
    __VLS_5(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_5));
    /** @type {__VLS_StyleScopedClasses['mb-10']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:flex-row']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:justify-between']} */ ;
    const __VLS_6 = FilterTabs;
    // @ts-ignore
    const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new {}({
        // @ts-ignore
        modelValue: (__VLS_unwrap(activeGroup, {})[0]),
        // @ts-ignore
        options: (__VLS_unwrap(tabs, {})[0]),
        // @ts-ignore
        label: "Filter by position",
        // @ts-ignore
        dark: true,
    }));
    const __VLS_8 = __VLS_7({
        modelValue: (__VLS_unwrap(activeGroup, {})[0]),
        options: (__VLS_unwrap(tabs, {})[0]),
        label: "Filter by position",
        dark: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_7));
    __VLS_asFunctionalElement1(__VLS_intrinsics.label, __VLS_intrinsics.label)({
        ...{ class: "relative block w-full lg:w-80" },
    });
    /** @type {__VLS_StyleScopedClasses['relative']} */ ;
    /** @type {__VLS_StyleScopedClasses['block']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:w-80']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "sr-only" },
    });
    /** @type {__VLS_StyleScopedClasses['sr-only']} */ ;
    let __VLS_11;
    /** @ts-ignore @type { | typeof Search} */
    Search;
    // @ts-ignore
    const __VLS_12 = __VLS_asFunctionalComponent1(__VLS_11, new {}({
        // @ts-ignore
        ...{ class: "pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/40" },
        // @ts-ignore
        'aria-hidden': "true",
    }));
    const __VLS_13 = __VLS_12({
        ...{ class: "pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/40" },
        'aria-hidden': "true",
    }, ...__VLS_functionalComponentArgsRest(__VLS_12));
    /** @type {__VLS_StyleScopedClasses['pointer-events-none']} */ ;
    /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
    /** @type {__VLS_StyleScopedClasses['top-1/2']} */ ;
    /** @type {__VLS_StyleScopedClasses['left-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['-translate-y-1/2']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white/40']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.input)({
        type: "search",
        placeholder: "Search player…",
        autocomplete: "off",
        ...{ class: "w-full rounded-full border border-white/10 bg-white/5 py-3 pr-10 pl-11 text-sm text-white placeholder:text-white/35 transition focus:border-red focus:bg-white/10 focus:outline-none [&::-webkit-search-cancel-button]:hidden" },
    });
    (query.value);
    /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['border']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-white/5']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['pr-10']} */ ;
    /** @type {__VLS_StyleScopedClasses['pl-11']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['placeholder:text-white/35']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['focus:border-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['focus:bg-white/10']} */ ;
    /** @type {__VLS_StyleScopedClasses['focus:outline-none']} */ ;
    /** @type {__VLS_StyleScopedClasses['[&::-webkit-search-cancel-button]:hidden']} */ ;
    if (query.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
            ...{ onClick: (...[$event]) => {
                    void $event;
                    if (!(query.value))
                        throw 0;
                    return (query.value = '');
                    // @ts-ignore
                    [description, vMotionFadeUp, activeGroup, tabs, query, query, query,];
                } },
            type: "button",
            ...{ class: "absolute top-1/2 right-3 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white" },
            'aria-label': "Clear search",
        });
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['top-1/2']} */ ;
        /** @type {__VLS_StyleScopedClasses['right-3']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['size-6']} */ ;
        /** @type {__VLS_StyleScopedClasses['-translate-y-1/2']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/50']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition']} */ ;
        /** @type {__VLS_StyleScopedClasses['hover:bg-white/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['hover:text-white']} */ ;
        let __VLS_16;
        /** @ts-ignore @type { | typeof X} */
        X;
        // @ts-ignore
        const __VLS_17 = __VLS_asFunctionalComponent1(__VLS_16, new {}({
            // @ts-ignore
            ...{ class: "size-4" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_18 = __VLS_17({
            ...{ class: "size-4" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_17));
        /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
    }
    if (loading.value && !players.value.length) {
        const __VLS_21 = LoadingSkeleton;
        // @ts-ignore
        const __VLS_22 = __VLS_asFunctionalComponent1(__VLS_21, new {}({
            // @ts-ignore
            count: (8),
            // @ts-ignore
            itemClass: "h-80",
            // @ts-ignore
            grid: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
            // @ts-ignore
            dark: true,
        }));
        const __VLS_23 = __VLS_22({
            count: (8),
            itemClass: "h-80",
            grid: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
            dark: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_22));
    }
    else if (error.value && !players.value.length) {
        const __VLS_26 = ErrorState;
        // @ts-ignore
        const __VLS_27 = __VLS_asFunctionalComponent1(__VLS_26, new {}({
            // @ts-ignore
            ...{ 'onRetry': {} },
            // @ts-ignore
            message: (error.value),
            // @ts-ignore
            retrying: (loading.value),
            // @ts-ignore
            dark: true,
        }));
        const __VLS_28 = __VLS_27({
            ...{ 'onRetry': {} },
            message: (error.value),
            retrying: (loading.value),
            dark: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_27));
        let __VLS_31;
        const __VLS_32 = {
            /** @type {typeof __VLS_31.retry} */
            onRetry: (__VLS_unwrap(retry, {})[0]),
        };
        void __VLS_32;
        var __VLS_29;
        var __VLS_30;
    }
    else if (loaded.value && !players.value.length) {
        const __VLS_33 = ErrorState;
        // @ts-ignore
        const __VLS_34 = __VLS_asFunctionalComponent1(__VLS_33, new {}({
            // @ts-ignore
            kind: "empty",
            // @ts-ignore
            title: "Squad unavailable",
            // @ts-ignore
            message: "The data provider has not published the current squad list.",
            // @ts-ignore
            dark: true,
        }));
        const __VLS_35 = __VLS_34({
            kind: "empty",
            title: "Squad unavailable",
            message: "The data provider has not published the current squad list.",
            dark: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_34));
    }
    else if (loaded.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "sr-only" },
            'aria-live': "polite",
        });
        /** @type {__VLS_StyleScopedClasses['sr-only']} */ ;
        (filtered.value.length);
        if (!filtered.value.length) {
            const __VLS_38 = ErrorState;
            // @ts-ignore
            const __VLS_39 = __VLS_asFunctionalComponent1(__VLS_38, new {}({
                // @ts-ignore
                kind: "empty",
                // @ts-ignore
                title: "No players found",
                // @ts-ignore
                message: (query.value ? `Nobody in the squad matches “${query.value}”.` : 'No players in this position group.'),
                // @ts-ignore
                dark: true,
            }));
            const __VLS_40 = __VLS_39({
                kind: "empty",
                title: "No players found",
                message: (query.value ? `Nobody in the squad matches “${query.value}”.` : 'No players in this position group.'),
                dark: true,
            }, ...__VLS_functionalComponentArgsRest(__VLS_39));
        }
        else {
            let __VLS_43;
            /** @ts-ignore @type { | typeof __VLS_components.TransitionGroup | typeof __VLS_components.TransitionGroup} */
            TransitionGroup;
            // @ts-ignore
            const __VLS_44 = __VLS_asFunctionalComponent1(__VLS_43, new {}({
                // @ts-ignore
                tag: "div",
                // @ts-ignore
                ...{ class: "space-y-14" },
                // @ts-ignore
                enterActiveClass: "transition duration-500 ease-out-expo",
                // @ts-ignore
                enterFromClass: "opacity-0 translate-y-3",
                // @ts-ignore
                leaveActiveClass: "hidden",
            }));
            const __VLS_45 = __VLS_44({
                tag: "div",
                ...{ class: "space-y-14" },
                enterActiveClass: "transition duration-500 ease-out-expo",
                enterFromClass: "opacity-0 translate-y-3",
                leaveActiveClass: "hidden",
            }, ...__VLS_functionalComponentArgsRest(__VLS_44));
            /** @type {__VLS_StyleScopedClasses['space-y-14']} */ ;
            var __VLS_46;
            const { default: __VLS_48 } = __VLS_nonNull(__VLS_46.slots);
            const __VLS_49 = __VLS_tryAsConstant((__VLS_unwrap(groups, {})[0]));
            for (const [group] of __VLS_vFor(__VLS_nonNull(__VLS_49))) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                    key: (group.key),
                });
                __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
                    ...{ class: "mb-5 flex items-baseline gap-3 border-b border-white/10 pb-3" },
                });
                /** @type {__VLS_StyleScopedClasses['mb-5']} */ ;
                /** @type {__VLS_StyleScopedClasses['flex']} */ ;
                /** @type {__VLS_StyleScopedClasses['items-baseline']} */ ;
                /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
                /** @type {__VLS_StyleScopedClasses['border-b']} */ ;
                /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
                /** @type {__VLS_StyleScopedClasses['pb-3']} */ ;
                __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                    ...{ class: "text-2xl font-extrabold tracking-tight" },
                });
                /** @type {__VLS_StyleScopedClasses['text-2xl']} */ ;
                /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
                /** @type {__VLS_StyleScopedClasses['tracking-tight']} */ ;
                (group.label);
                __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                    ...{ class: "text-sm font-semibold text-white/40 tabular-nums" },
                });
                /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
                /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
                /** @type {__VLS_StyleScopedClasses['text-white/40']} */ ;
                /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
                (group.players.length);
                let __VLS_50;
                /** @ts-ignore @type { | typeof __VLS_components.TransitionGroup | typeof __VLS_components.TransitionGroup} */
                TransitionGroup;
                // @ts-ignore
                const __VLS_51 = __VLS_asFunctionalComponent1(__VLS_50, new {}({
                    // @ts-ignore
                    tag: "ul",
                    // @ts-ignore
                    ...{ class: "grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" },
                    // @ts-ignore
                    moveClass: "transition duration-500 ease-out-expo",
                    // @ts-ignore
                    enterActiveClass: "transition duration-500 ease-out-expo",
                    // @ts-ignore
                    enterFromClass: "opacity-0 scale-95",
                    // @ts-ignore
                    leaveActiveClass: "hidden",
                }));
                const __VLS_52 = __VLS_51({
                    tag: "ul",
                    ...{ class: "grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" },
                    moveClass: "transition duration-500 ease-out-expo",
                    enterActiveClass: "transition duration-500 ease-out-expo",
                    enterFromClass: "opacity-0 scale-95",
                    leaveActiveClass: "hidden",
                }, ...__VLS_functionalComponentArgsRest(__VLS_51));
                /** @type {__VLS_StyleScopedClasses['grid']} */ ;
                /** @type {__VLS_StyleScopedClasses['grid-cols-1']} */ ;
                /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
                /** @type {__VLS_StyleScopedClasses['min-[420px]:grid-cols-2']} */ ;
                /** @type {__VLS_StyleScopedClasses['md:grid-cols-3']} */ ;
                /** @type {__VLS_StyleScopedClasses['lg:grid-cols-4']} */ ;
                var __VLS_53;
                const { default: __VLS_55 } = __VLS_nonNull(__VLS_53.slots);
                const __VLS_56 = __VLS_tryAsConstant((group.players));
                for (const [player] of __VLS_vFor(__VLS_nonNull(__VLS_56))) {
                    __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                        key: (player.id),
                    });
                    const __VLS_57 = PlayerCard;
                    // @ts-ignore
                    const __VLS_58 = __VLS_asFunctionalComponent1(__VLS_57, new {}({
                        // @ts-ignore
                        player: (player),
                        // @ts-ignore
                        scoring: (byPlayerId.value.get(player.id) ?? null),
                        // @ts-ignore
                        photo: (__VLS_unwrap(playerPhoto, {})[0](player.name)),
                    }));
                    const __VLS_59 = __VLS_58({
                        player: (player),
                        scoring: (byPlayerId.value.get(player.id) ?? null),
                        photo: (__VLS_unwrap(playerPhoto, {})[0](player.name)),
                    }, ...__VLS_functionalComponentArgsRest(__VLS_58));
                    // @ts-ignore
                    [query, query, loading, loading, players, players, players, error, error, retry, loaded, loaded, filtered, filtered, groups, byPlayerId, playerPhoto,];
                }
                // @ts-ignore
                [];
                // @ts-ignore
                [];
            }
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
