/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { ref } from 'vue';
import { ArrowUpRight, Newspaper } from 'lucide-vue-next';
import { formatDate, formatRelative } from '@/utils/date';
const { defineProps, withDefaults, } = {};
const __VLS_props = withDefaults(defineProps(), { featured: false });
const imageFailed = ref(false);
const __VLS_defaults = { featured: false };
void __VLS_defaults;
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
const __VLS_dotValueBindings = () => ({
    imageFailed: {},
});
const __VLS_template = () => {
    const { imageFailed } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        href: (__VLS_ctx.item.url),
        target: "_blank",
        rel: "noopener noreferrer",
        ...{ class: "card group flex h-full overflow-hidden transition duration-500 ease-out-expo hover:-translate-y-1 hover:border-text/15 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.3)]" },
        ...{ class: (__VLS_ctx.featured ? 'flex-col' : 'flex-col sm:flex-row lg:flex-col xl:flex-row') },
    });
    /** @type {__VLS_StyleScopedClasses['card']} */ ;
    /** @type {__VLS_StyleScopedClasses['group']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
    /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:-translate-y-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:border-text/15']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.3)]']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "relative shrink-0 overflow-hidden bg-ink" },
        ...{ class: (__VLS_ctx.featured ? 'aspect-[16/9]' : 'aspect-[16/9] sm:aspect-auto sm:w-48 lg:aspect-[16/9] lg:w-auto xl:aspect-auto xl:w-44') },
    });
    /** @type {__VLS_StyleScopedClasses['relative']} */ ;
    /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-ink']} */ ;
    if (__VLS_ctx.item.image && !imageFailed.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
            ...{ onError: (...[$event]) => {
                    void $event;
                    if (!(__VLS_ctx.item.image && !imageFailed.value))
                        throw 0;
                    return (imageFailed.value = true);
                    // @ts-ignore
                    [item, item, featured, featured, imageFailed, imageFailed,];
                } },
            src: (__VLS_ctx.item.image),
            alt: "",
            width: (__VLS_ctx.featured ? 800 : 400),
            height: (__VLS_ctx.featured ? 450 : 225),
            loading: "lazy",
            decoding: "async",
            ...{ class: "h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" },
        });
        /** @type {__VLS_StyleScopedClasses['h-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['object-cover']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
        /** @type {__VLS_StyleScopedClasses['duration-700']} */ ;
        /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
        /** @type {__VLS_StyleScopedClasses['group-hover:scale-105']} */ ;
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex h-full min-h-32 w-full items-center justify-center bg-gradient-to-br from-ink to-red-dark" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['h-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['min-h-32']} */ ;
        /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-gradient-to-br']} */ ;
        /** @type {__VLS_StyleScopedClasses['from-ink']} */ ;
        /** @type {__VLS_StyleScopedClasses['to-red-dark']} */ ;
        let __VLS_0;
        /** @ts-ignore @type { | typeof Newspaper} */
        Newspaper;
        // @ts-ignore
        const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
            // @ts-ignore
            ...{ class: "size-10 text-white/30" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_2 = __VLS_1({
            ...{ class: "size-10 text-white/30" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_1));
        /** @type {__VLS_StyleScopedClasses['size-10']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/30']} */ ;
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex flex-1 flex-col p-5" },
        ...{ class: ({ 'sm:p-8': __VLS_ctx.featured }) },
    });
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['p-5']} */ ;
    /** @type {__VLS_StyleScopedClasses['sm:p-8']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "mb-3 flex items-center gap-2 text-xs font-semibold text-muted" },
    });
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "font-bold text-red" },
    });
    /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
    (__VLS_ctx.item.source);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        'aria-hidden': "true",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.time, __VLS_intrinsics.time)({
        datetime: (__VLS_ctx.item.publishedAt),
        title: (__VLS_unwrap(formatDate, {})[0](__VLS_ctx.item.publishedAt)),
    });
    (__VLS_unwrap(formatRelative, {})[0](__VLS_ctx.item.publishedAt));
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "font-extrabold tracking-tight text-text transition-colors group-hover:text-red" },
        ...{ class: (__VLS_ctx.featured ? 'text-2xl leading-tight sm:text-3xl' : 'line-clamp-3 text-base leading-snug') },
    });
    /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-tight']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-text']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:text-red']} */ ;
    (__VLS_ctx.item.title);
    if (__VLS_ctx.item.summary) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "mt-3 text-sm leading-relaxed text-muted" },
            ...{ class: (__VLS_ctx.featured ? 'line-clamp-3 sm:text-base' : 'line-clamp-2') },
        });
        /** @type {__VLS_StyleScopedClasses['mt-3']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['leading-relaxed']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
        (__VLS_ctx.item.summary);
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "mt-auto inline-flex items-center gap-1 pt-5 text-sm font-bold text-text" },
    });
    /** @type {__VLS_StyleScopedClasses['mt-auto']} */ ;
    /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['pt-5']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-text']} */ ;
    (__VLS_ctx.item.source);
    let __VLS_5;
    /** @ts-ignore @type { | typeof ArrowUpRight} */
    ArrowUpRight;
    // @ts-ignore
    const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new {}({
        // @ts-ignore
        ...{ class: "size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" },
        // @ts-ignore
        'aria-hidden': "true",
    }));
    const __VLS_7 = __VLS_6({
        ...{ class: "size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" },
        'aria-hidden': "true",
    }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:translate-x-0.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:-translate-y-0.5']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "sr-only" },
    });
    /** @type {__VLS_StyleScopedClasses['sr-only']} */ ;
    // @ts-ignore
    [item, item, item, item, item, item, item, item, item, featured, featured, featured, featured, featured, formatDate, formatRelative,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
    props: {},
});
export default {};
