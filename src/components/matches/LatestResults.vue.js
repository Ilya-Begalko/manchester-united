/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed } from 'vue';
import { ArrowRight } from 'lucide-vue-next';
import ErrorState from '@/components/ui/ErrorState.vue';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import { useMatches } from '@/composables/useMatches';
import { outcomeOf } from '@/utils/football';
import { scrollToSection } from '@/utils/scroll';
import MatchCard from './MatchCard.vue';
const LIMIT = 4;
const { completed, loading, error, loaded, retry } = useMatches();
const latest = computed(() => completed.value.slice(0, LIMIT));
/** Last five outcomes, oldest first, for the form strip. */
const form = computed(() => completed.value
    .slice(0, 5)
    .map((m) => ({ id: m.id, outcome: outcomeOf(m) }))
    .filter((f) => f.outcome !== null)
    .reverse());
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
const __VLS_dotValueBindings = () => ({
    form: {},
    outcomeLabel: {},
    completed: {},
    loading: {},
    latest: {},
    error: {},
    loaded: {},
});
const __VLS_template = () => {
    const { form, outcomeLabel, completed, loading, latest, error, loaded } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        id: "results",
        ...{ class: "container-page section-space pt-0 sm:pt-0 lg:pt-0" },
    });
    /** @type {__VLS_StyleScopedClasses['container-page']} */ ;
    /** @type {__VLS_StyleScopedClasses['section-space']} */ ;
    /** @type {__VLS_StyleScopedClasses['pt-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['sm:pt-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:pt-0']} */ ;
    const __VLS_0 = SectionHeading || SectionHeading;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        eyebrow: "Results",
        // @ts-ignore
        title: "Latest Results",
    }));
    const __VLS_2 = __VLS_1({
        eyebrow: "Results",
        title: "Latest Results",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    var __VLS_3;
    const { default: __VLS_5 } = __VLS_nonNull(__VLS_3.slots);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex flex-wrap items-center gap-4" },
    });
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
    if (form.value.length) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex items-center gap-2" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "text-xs font-bold tracking-[0.18em] text-muted uppercase" },
        });
        /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-[0.18em]']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.ol, __VLS_intrinsics.ol)({
            ...{ class: "flex gap-1" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-1']} */ ;
        const __VLS_6 = __VLS_tryAsConstant((form.value));
        for (const [f] of __VLS_vFor(__VLS_nonNull(__VLS_6))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                key: (f.id),
                ...{ class: "flex size-7 items-center justify-center rounded-md text-xs font-extrabold" },
                ...{ class: ({
                        'bg-win text-white': f.outcome === 'win',
                        'bg-black/10 text-text': f.outcome === 'draw',
                        'bg-red text-white': f.outcome === 'loss',
                    }) },
                title: (outcomeLabel.value[f.outcome]),
            });
            /** @type {__VLS_StyleScopedClasses['flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['size-7']} */ ;
            /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['rounded-md']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
            /** @type {__VLS_StyleScopedClasses['bg-win']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
            /** @type {__VLS_StyleScopedClasses['bg-black/10']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-text']} */ ;
            /** @type {__VLS_StyleScopedClasses['bg-red']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
            (outcomeLabel.value[f.outcome][0]);
            // @ts-ignore
            [form, form, outcomeLabel, outcomeLabel,];
        }
    }
    if (completed.value.length > __VLS_unwrap(LIMIT, {})[0]) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
            ...{ onClick: (...[$event]) => {
                    void $event;
                    if (!(completed.value.length > __VLS_unwrap(LIMIT, {})[0]))
                        throw 0;
                    return (__VLS_unwrap(scrollToSection, {})[0]('fixtures'));
                    // @ts-ignore
                    [completed, LIMIT, scrollToSection,];
                } },
            type: "button",
            ...{ class: "group inline-flex items-center gap-2 text-sm font-bold text-red transition hover:text-red-dark" },
        });
        /** @type {__VLS_StyleScopedClasses['group']} */ ;
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition']} */ ;
        /** @type {__VLS_StyleScopedClasses['hover:text-red-dark']} */ ;
        let __VLS_7;
        /** @ts-ignore @type { | typeof ArrowRight} */
        ArrowRight;
        // @ts-ignore
        const __VLS_8 = __VLS_asFunctionalComponent1(__VLS_7, new {}({
            // @ts-ignore
            ...{ class: "size-4 transition-transform duration-300 group-hover:translate-x-1" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_9 = __VLS_8({
            ...{ class: "size-4 transition-transform duration-300 group-hover:translate-x-1" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_8));
        /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
        /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
        /** @type {__VLS_StyleScopedClasses['group-hover:translate-x-1']} */ ;
    }
    // @ts-ignore
    [];
    if (loading.value && !latest.value.length) {
        const __VLS_12 = LoadingSkeleton;
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new {}({
            // @ts-ignore
            count: (__VLS_unwrap(LIMIT, {})[0]),
            // @ts-ignore
            itemClass: "h-52",
        }));
        const __VLS_14 = __VLS_13({
            count: (__VLS_unwrap(LIMIT, {})[0]),
            itemClass: "h-52",
        }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    }
    else if (error.value && !latest.value.length) {
        const __VLS_17 = ErrorState;
        // @ts-ignore
        const __VLS_18 = __VLS_asFunctionalComponent1(__VLS_17, new {}({
            // @ts-ignore
            ...{ 'onRetry': {} },
            // @ts-ignore
            message: (error.value),
            // @ts-ignore
            retrying: (loading.value),
        }));
        const __VLS_19 = __VLS_18({
            ...{ 'onRetry': {} },
            message: (error.value),
            retrying: (loading.value),
        }, ...__VLS_functionalComponentArgsRest(__VLS_18));
        let __VLS_22;
        const __VLS_23 = {
            /** @type {typeof __VLS_22.retry} */
            onRetry: (__VLS_unwrap(retry, {})[0]),
        };
        void __VLS_23;
        var __VLS_20;
        var __VLS_21;
    }
    else if (loaded.value && !latest.value.length) {
        const __VLS_24 = ErrorState;
        // @ts-ignore
        const __VLS_25 = __VLS_asFunctionalComponent1(__VLS_24, new {}({
            // @ts-ignore
            kind: "empty",
            // @ts-ignore
            title: "No completed matches yet",
            // @ts-ignore
            message: "Results will appear here once Manchester United have played their first match of the season.",
        }));
        const __VLS_26 = __VLS_25({
            kind: "empty",
            title: "No completed matches yet",
            message: "Results will appear here once Manchester United have played their first match of the season.",
        }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
            ...{ class: "no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4" },
        });
        /** @type {__VLS_StyleScopedClasses['no-scrollbar']} */ ;
        /** @type {__VLS_StyleScopedClasses['-mx-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['snap-x']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['overflow-x-auto']} */ ;
        /** @type {__VLS_StyleScopedClasses['px-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['pb-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:mx-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:grid']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:grid-cols-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:overflow-visible']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:px-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:grid-cols-4']} */ ;
        const __VLS_29 = __VLS_tryAsConstant((latest.value));
        for (const [match, i] of __VLS_vFor(__VLS_nonNull(__VLS_29))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                key: (match.id),
                delay: (i * 80),
                ...{ class: "w-[82%] shrink-0 snap-start sm:w-auto" },
            });
            const __VLS_30 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
            __VLS_30(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_30));
            /** @type {__VLS_StyleScopedClasses['w-[82%]']} */ ;
            /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
            /** @type {__VLS_StyleScopedClasses['snap-start']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:w-auto']} */ ;
            const __VLS_31 = MatchCard;
            // @ts-ignore
            const __VLS_32 = __VLS_asFunctionalComponent1(__VLS_31, new {}({
                // @ts-ignore
                match: (match),
            }));
            const __VLS_33 = __VLS_32({
                match: (match),
            }, ...__VLS_functionalComponentArgsRest(__VLS_32));
            // @ts-ignore
            [LIMIT, loading, loading, latest, latest, latest, latest, error, error, retry, loaded, vMotionFadeUp,];
        }
    }
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
