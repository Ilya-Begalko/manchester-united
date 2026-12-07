/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed } from 'vue';
import ErrorState from '@/components/ui/ErrorState.vue';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.vue';
import PlayerAvatar from '@/components/ui/PlayerAvatar.vue';
import { useTopScorers } from '@/composables/useStatistics';
import { playerPhoto } from '@/utils/playerPhoto';
const { data, top, hasAssists, season, loading, error, loaded, retry } = useTopScorers();
const scope = computed(() => [data.value?.competition.name ?? 'Premier League', season.value].filter(Boolean).join(' · '));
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
const __VLS_dotValueBindings = () => ({
    loading: {},
    top: {},
    error: {},
    loaded: {},
    hasAssists: {},
});
const __VLS_template = () => {
    const { loading, top, error, loaded, hasAssists } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between" },
    });
    /** @type {__VLS_StyleScopedClasses['mb-6']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['sm:flex-row']} */ ;
    /** @type {__VLS_StyleScopedClasses['sm:items-end']} */ ;
    /** @type {__VLS_StyleScopedClasses['sm:justify-between']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "text-2xl font-extrabold tracking-tight sm:text-3xl" },
    });
    /** @type {__VLS_StyleScopedClasses['text-2xl']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-tight']} */ ;
    /** @type {__VLS_StyleScopedClasses['sm:text-3xl']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "text-sm text-white/50" },
    });
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white/50']} */ ;
    (__VLS_unwrap(scope, {})[0]);
    if (loading.value && !top.value.length) {
        const __VLS_0 = LoadingSkeleton;
        // @ts-ignore
        const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
            // @ts-ignore
            variant: "cards",
            // @ts-ignore
            count: (5),
            // @ts-ignore
            grid: "grid-cols-1",
            // @ts-ignore
            itemClass: "h-16",
            // @ts-ignore
            dark: true,
        }));
        const __VLS_2 = __VLS_1({
            variant: "cards",
            count: (5),
            grid: "grid-cols-1",
            itemClass: "h-16",
            dark: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    }
    else if (error.value && !top.value.length) {
        const __VLS_5 = ErrorState;
        // @ts-ignore
        const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new {}({
            // @ts-ignore
            ...{ 'onRetry': {} },
            // @ts-ignore
            title: "Player statistics unavailable",
            // @ts-ignore
            message: (error.value),
            // @ts-ignore
            retrying: (loading.value),
            // @ts-ignore
            dark: true,
        }));
        const __VLS_7 = __VLS_6({
            ...{ 'onRetry': {} },
            title: "Player statistics unavailable",
            message: (error.value),
            retrying: (loading.value),
            dark: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_6));
        let __VLS_10;
        const __VLS_11 = {
            /** @type {typeof __VLS_10.retry} */
            onRetry: (__VLS_unwrap(retry, {})[0]),
        };
        void __VLS_11;
        var __VLS_8;
        var __VLS_9;
    }
    else if (loaded.value && !top.value.length) {
        const __VLS_12 = ErrorState;
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new {}({
            // @ts-ignore
            kind: "empty",
            // @ts-ignore
            title: "No scorer data yet",
            // @ts-ignore
            message: "No Manchester United player appears in the league scorer list provided by the API yet.",
            // @ts-ignore
            dark: true,
        }));
        const __VLS_14 = __VLS_13({
            kind: "empty",
            title: "No scorer data yet",
            message: "No Manchester United player appears in the league scorer list provided by the API yet.",
            dark: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.ol, __VLS_intrinsics.ol)({
            ...{ class: "overflow-hidden rounded-2xl border border-white/10" },
        });
        /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-2xl']} */ ;
        /** @type {__VLS_StyleScopedClasses['border']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
        const __VLS_17 = __VLS_tryAsConstant((top.value));
        for (const [player, i] of __VLS_vFor(__VLS_nonNull(__VLS_17))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                key: (player.playerId),
                delay: (i * 70),
                ...{ class: "group grid grid-cols-[2rem_3rem_1fr_auto] items-center gap-3 border-b border-white/10 px-4 py-4 transition-colors last:border-0 hover:bg-white/[0.05] sm:grid-cols-[2.5rem_3.5rem_1fr_auto] sm:gap-4 sm:px-6" },
            });
            const __VLS_18 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
            __VLS_18(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_18));
            /** @type {__VLS_StyleScopedClasses['group']} */ ;
            /** @type {__VLS_StyleScopedClasses['grid']} */ ;
            /** @type {__VLS_StyleScopedClasses['grid-cols-[2rem_3rem_1fr_auto]']} */ ;
            /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
            /** @type {__VLS_StyleScopedClasses['border-b']} */ ;
            /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
            /** @type {__VLS_StyleScopedClasses['px-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
            /** @type {__VLS_StyleScopedClasses['last:border-0']} */ ;
            /** @type {__VLS_StyleScopedClasses['hover:bg-white/[0.05]']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:grid-cols-[2.5rem_3.5rem_1fr_auto]']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:gap-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:px-6']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "text-lg font-extrabold text-white/35 tabular-nums" },
                ...{ class: ({ 'text-red': i === 0 }) },
            });
            /** @type {__VLS_StyleScopedClasses['text-lg']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white/35']} */ ;
            /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
            (i + 1);
            const __VLS_19 = PlayerAvatar;
            // @ts-ignore
            const __VLS_20 = __VLS_asFunctionalComponent1(__VLS_19, new {}({
                // @ts-ignore
                name: (player.name),
                // @ts-ignore
                photo: (__VLS_unwrap(playerPhoto, {})[0](player.name)),
            }));
            const __VLS_21 = __VLS_20({
                name: (player.name),
                photo: (__VLS_unwrap(playerPhoto, {})[0](player.name)),
            }, ...__VLS_functionalComponentArgsRest(__VLS_20));
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "min-w-0" },
            });
            /** @type {__VLS_StyleScopedClasses['min-w-0']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                ...{ class: "truncate font-bold text-white" },
            });
            /** @type {__VLS_StyleScopedClasses['truncate']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
            (player.name);
            __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                ...{ class: "truncate text-xs text-white/50" },
            });
            /** @type {__VLS_StyleScopedClasses['truncate']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white/50']} */ ;
            ([player.position, player.playedMatches !== null ? `${player.playedMatches} apps` : null].filter(Boolean).join(' · '));
            __VLS_asFunctionalElement1(__VLS_intrinsics.dl, __VLS_intrinsics.dl)({
                ...{ class: "flex gap-5 text-right sm:gap-8" },
            });
            /** @type {__VLS_StyleScopedClasses['flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['gap-5']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-right']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:gap-8']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
            __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
                ...{ class: "text-[10px] font-bold tracking-widest text-white/40 uppercase" },
            });
            /** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
            /** @type {__VLS_StyleScopedClasses['tracking-widest']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white/40']} */ ;
            /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
                ...{ class: "text-2xl font-extrabold text-white tabular-nums" },
            });
            /** @type {__VLS_StyleScopedClasses['text-2xl']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
            /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
            (player.goals);
            if (hasAssists.value) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
                __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
                    ...{ class: "text-[10px] font-bold tracking-widest text-white/40 uppercase" },
                });
                /** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
                /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
                /** @type {__VLS_StyleScopedClasses['tracking-widest']} */ ;
                /** @type {__VLS_StyleScopedClasses['text-white/40']} */ ;
                /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
                __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
                    ...{ class: "text-2xl font-extrabold text-white/80 tabular-nums" },
                });
                /** @type {__VLS_StyleScopedClasses['text-2xl']} */ ;
                /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
                /** @type {__VLS_StyleScopedClasses['text-white/80']} */ ;
                /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
                (player.assists ?? '—');
            }
            // @ts-ignore
            [scope, loading, loading, top, top, top, top, error, error, retry, loaded, vMotionFadeUp, playerPhoto, hasAssists,];
        }
    }
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
