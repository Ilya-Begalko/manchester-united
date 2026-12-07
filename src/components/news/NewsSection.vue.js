/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { ArrowUpRight } from 'lucide-vue-next';
import ErrorState from '@/components/ui/ErrorState.vue';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import { useNews } from '@/composables/useNews';
import NewsCard from './NewsCard.vue';
const { featured, rest, source, loading, error, isEmpty, retry } = useNews();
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
const __VLS_dotValueBindings = () => ({
    source: {},
    loading: {},
    featured: {},
    error: {},
    isEmpty: {},
    rest: {},
});
const __VLS_template = () => {
    const { source, loading, featured, error, isEmpty, rest } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        id: "news",
        ...{ class: "container-page section-space" },
    });
    /** @type {__VLS_StyleScopedClasses['container-page']} */ ;
    /** @type {__VLS_StyleScopedClasses['section-space']} */ ;
    const __VLS_0 = SectionHeading || SectionHeading;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        eyebrow: "Headlines",
        // @ts-ignore
        title: "Latest News",
        // @ts-ignore
        description: "The latest Manchester United stories from around the web.",
    }));
    const __VLS_2 = __VLS_1({
        eyebrow: "Headlines",
        title: "Latest News",
        description: "The latest Manchester United stories from around the web.",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    var __VLS_3;
    const { default: __VLS_5 } = __VLS_nonNull(__VLS_3.slots);
    if (source.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            href: (source.value.url),
            target: "_blank",
            rel: "noopener noreferrer",
            ...{ class: "group inline-flex items-center gap-1.5 text-sm font-bold text-red transition hover:text-red-dark" },
        });
        /** @type {__VLS_StyleScopedClasses['group']} */ ;
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition']} */ ;
        /** @type {__VLS_StyleScopedClasses['hover:text-red-dark']} */ ;
        (source.value.name);
        let __VLS_6;
        /** @ts-ignore @type { | typeof ArrowUpRight} */
        ArrowUpRight;
        // @ts-ignore
        const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new {}({
            // @ts-ignore
            ...{ class: "size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_8 = __VLS_7({
            ...{ class: "size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_7));
        /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
        /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
        /** @type {__VLS_StyleScopedClasses['group-hover:translate-x-0.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['group-hover:-translate-y-0.5']} */ ;
    }
    // @ts-ignore
    [source, source, source,];
    if (loading.value && !featured.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "grid gap-4 lg:grid-cols-2" },
        });
        /** @type {__VLS_StyleScopedClasses['grid']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:grid-cols-2']} */ ;
        const __VLS_11 = LoadingSkeleton;
        // @ts-ignore
        const __VLS_12 = __VLS_asFunctionalComponent1(__VLS_11, new {}({
            // @ts-ignore
            variant: "block",
            // @ts-ignore
            itemClass: "h-[28rem]",
        }));
        const __VLS_13 = __VLS_12({
            variant: "block",
            itemClass: "h-[28rem]",
        }, ...__VLS_functionalComponentArgsRest(__VLS_12));
        const __VLS_16 = LoadingSkeleton;
        // @ts-ignore
        const __VLS_17 = __VLS_asFunctionalComponent1(__VLS_16, new {}({
            // @ts-ignore
            count: (3),
            // @ts-ignore
            grid: "grid-cols-1",
            // @ts-ignore
            itemClass: "h-36",
        }));
        const __VLS_18 = __VLS_17({
            count: (3),
            grid: "grid-cols-1",
            itemClass: "h-36",
        }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    }
    else if (error.value && !featured.value) {
        const __VLS_21 = ErrorState;
        // @ts-ignore
        const __VLS_22 = __VLS_asFunctionalComponent1(__VLS_21, new {}({
            // @ts-ignore
            ...{ 'onRetry': {} },
            // @ts-ignore
            title: "News currently unavailable",
            // @ts-ignore
            message: (error.value),
            // @ts-ignore
            retrying: (loading.value),
        }));
        const __VLS_23 = __VLS_22({
            ...{ 'onRetry': {} },
            title: "News currently unavailable",
            message: (error.value),
            retrying: (loading.value),
        }, ...__VLS_functionalComponentArgsRest(__VLS_22));
        let __VLS_26;
        const __VLS_27 = {
            /** @type {typeof __VLS_26.retry} */
            onRetry: (__VLS_unwrap(retry, {})[0]),
        };
        void __VLS_27;
        var __VLS_24;
        var __VLS_25;
    }
    else if (isEmpty.value || !featured.value) {
        const __VLS_28 = ErrorState;
        // @ts-ignore
        const __VLS_29 = __VLS_asFunctionalComponent1(__VLS_28, new {}({
            // @ts-ignore
            kind: "empty",
            // @ts-ignore
            title: "News currently unavailable",
        }));
        const __VLS_30 = __VLS_29({
            kind: "empty",
            title: "News currently unavailable",
        }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "grid gap-4 lg:grid-cols-2" },
        });
        /** @type {__VLS_StyleScopedClasses['grid']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:grid-cols-2']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        const __VLS_33 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
        __VLS_33(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_33));
        const __VLS_34 = NewsCard;
        // @ts-ignore
        const __VLS_35 = __VLS_asFunctionalComponent1(__VLS_34, new {}({
            // @ts-ignore
            item: (featured.value),
            // @ts-ignore
            featured: true,
        }));
        const __VLS_36 = __VLS_35({
            item: (featured.value),
            featured: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_35));
        __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
            ...{ class: "grid gap-4" },
        });
        /** @type {__VLS_StyleScopedClasses['grid']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
        const __VLS_39 = __VLS_tryAsConstant((rest.value.slice(0, 3)));
        for (const [item, i] of __VLS_vFor(__VLS_nonNull(__VLS_39))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                key: (item.id),
                delay: (100 + i * 80),
            });
            const __VLS_40 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
            __VLS_40(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_40));
            const __VLS_41 = NewsCard;
            // @ts-ignore
            const __VLS_42 = __VLS_asFunctionalComponent1(__VLS_41, new {}({
                // @ts-ignore
                item: (item),
            }));
            const __VLS_43 = __VLS_42({
                item: (item),
            }, ...__VLS_functionalComponentArgsRest(__VLS_42));
            // @ts-ignore
            [loading, loading, featured, featured, featured, featured, error, error, retry, isEmpty, vMotionFadeUp, vMotionFadeUp, rest,];
        }
        if (rest.value.length > 3) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
                ...{ class: "grid gap-4 sm:grid-cols-2 lg:col-span-2" },
            });
            /** @type {__VLS_StyleScopedClasses['grid']} */ ;
            /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:grid-cols-2']} */ ;
            /** @type {__VLS_StyleScopedClasses['lg:col-span-2']} */ ;
            const __VLS_46 = __VLS_tryAsConstant((rest.value.slice(3)));
            for (const [item, i] of __VLS_vFor(__VLS_nonNull(__VLS_46))) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                    key: (item.id),
                    delay: (i * 80),
                });
                const __VLS_47 = __VLS_asFunctionalDirective(__VLS_directives.vMotionFadeUp, {});
                __VLS_47(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_47));
                const __VLS_48 = NewsCard;
                // @ts-ignore
                const __VLS_49 = __VLS_asFunctionalComponent1(__VLS_48, new {}({
                    // @ts-ignore
                    item: (item),
                }));
                const __VLS_50 = __VLS_49({
                    item: (item),
                }, ...__VLS_functionalComponentArgsRest(__VLS_49));
                // @ts-ignore
                [vMotionFadeUp, rest, rest,];
            }
        }
    }
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
