/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed } from 'vue';
import ErrorState from '@/components/ui/ErrorState.vue';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import { useClubStatistics } from '@/composables/useStatistics';
import { ordinalSuffix } from '@/utils/football';
import StatCard from './StatCard.vue';
import TopPlayers from './TopPlayers.vue';
const { data, season, loading, error, isEmpty, retry } = useClubStatistics();
const description = computed(() => {
    if (!data.value)
        return 'Season figures from the official league table.';
    const scope = [data.value.competition.name, season.value].filter(Boolean).join(' ');
    return `${scope} record — currently ${data.value.position}${ordinalSuffix(data.value.position)} in the table.`;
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
const __VLS_dotValueBindings = () => ({
    loading: {},
    data: {},
    error: {},
    isEmpty: {},
});
const __VLS_template = () => {
    const { loading, data, error, isEmpty } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        id: "statistics",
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
        eyebrow: "By the numbers",
        // @ts-ignore
        title: "Statistics",
        // @ts-ignore
        description: (__VLS_unwrap(description, {})[0]),
        // @ts-ignore
        dark: true,
    }));
    const __VLS_2 = __VLS_1({
        eyebrow: "By the numbers",
        title: "Statistics",
        description: (__VLS_unwrap(description, {})[0]),
        dark: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    if (loading.value && !data.value) {
        const __VLS_5 = LoadingSkeleton;
        // @ts-ignore
        const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new {}({
            // @ts-ignore
            count: (8),
            // @ts-ignore
            itemClass: "h-40",
            // @ts-ignore
            grid: "grid-cols-2 md:grid-cols-4",
            // @ts-ignore
            dark: true,
        }));
        const __VLS_7 = __VLS_6({
            count: (8),
            itemClass: "h-40",
            grid: "grid-cols-2 md:grid-cols-4",
            dark: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    }
    else if (error.value && !data.value) {
        const __VLS_10 = ErrorState;
        // @ts-ignore
        const __VLS_11 = __VLS_asFunctionalComponent1(__VLS_10, new {}({
            // @ts-ignore
            ...{ 'onRetry': {} },
            // @ts-ignore
            title: "Club statistics unavailable",
            // @ts-ignore
            message: (error.value),
            // @ts-ignore
            retrying: (loading.value),
            // @ts-ignore
            dark: true,
        }));
        const __VLS_12 = __VLS_11({
            ...{ 'onRetry': {} },
            title: "Club statistics unavailable",
            message: (error.value),
            retrying: (loading.value),
            dark: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_11));
        let __VLS_15;
        const __VLS_16 = {
            /** @type {typeof __VLS_15.retry} */
            onRetry: (__VLS_unwrap(retry, {})[0]),
        };
        void __VLS_16;
        var __VLS_13;
        var __VLS_14;
    }
    else if (isEmpty.value || !data.value) {
        const __VLS_17 = ErrorState;
        // @ts-ignore
        const __VLS_18 = __VLS_asFunctionalComponent1(__VLS_17, new {}({
            // @ts-ignore
            kind: "empty",
            // @ts-ignore
            title: "Club statistics unavailable",
            // @ts-ignore
            message: "Manchester United could not be found in the current league table, so no season figures are shown.",
            // @ts-ignore
            dark: true,
        }));
        const __VLS_19 = __VLS_18({
            kind: "empty",
            title: "Club statistics unavailable",
            message: "Manchester United could not be found in the current league table, so no season figures are shown.",
            dark: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_18));
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
            ...{ class: "grid auto-rows-fr grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4" },
        });
        /** @type {__VLS_StyleScopedClasses['grid']} */ ;
        /** @type {__VLS_StyleScopedClasses['auto-rows-fr']} */ ;
        /** @type {__VLS_StyleScopedClasses['grid-cols-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:gap-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['md:grid-cols-4']} */ ;
        const __VLS_22 = __VLS_tryAsConstant((data.value.stats));
        for (const [stat, i] of __VLS_vFor(__VLS_nonNull(__VLS_22))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                key: (stat.key),
                delay: (i * 60),
            });
            const __VLS_23 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
            __VLS_23(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_23));
            const __VLS_24 = StatCard;
            // @ts-ignore
            const __VLS_25 = __VLS_asFunctionalComponent1(__VLS_24, new {}({
                // @ts-ignore
                stat: (stat),
            }));
            const __VLS_26 = __VLS_25({
                stat: (stat),
            }, ...__VLS_functionalComponentArgsRest(__VLS_25));
            // @ts-ignore
            [description, loading, loading, data, data, data, data, error, error, retry, isEmpty, vMotionFadeUp,];
        }
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "mt-20" },
    });
    /** @type {__VLS_StyleScopedClasses['mt-20']} */ ;
    const __VLS_29 = TopPlayers;
    // @ts-ignore
    const __VLS_30 = __VLS_asFunctionalComponent1(__VLS_29, new {}({}));
    const __VLS_31 = __VLS_30({}, ...__VLS_functionalComponentArgsRest(__VLS_30));
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
