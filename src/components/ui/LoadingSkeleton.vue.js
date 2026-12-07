/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
const { defineProps, withDefaults, } = {};
const __VLS_props = withDefaults(defineProps(), { variant: 'cards', count: 4, grid: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4', itemClass: 'h-40', dark: false });
const __VLS_defaults = { variant: 'cards', count: 4, grid: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4', itemClass: 'h-40', dark: false };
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
const __VLS_template = () => {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        role: "status",
        'aria-live': "polite",
        ...{ class: ({ '[&_.skeleton]:bg-white/10': __VLS_ctx.dark }) },
    });
    /** @type {__VLS_StyleScopedClasses['[&_.skeleton]:bg-white/10']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "sr-only" },
    });
    /** @type {__VLS_StyleScopedClasses['sr-only']} */ ;
    if (__VLS_ctx.variant === 'cards') {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "grid gap-4" },
            ...{ class: (__VLS_ctx.grid) },
        });
        /** @type {__VLS_StyleScopedClasses['grid']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
        const __VLS_0 = __VLS_tryAsConstant((__VLS_ctx.count));
        for (const [i] of __VLS_vFor(__VLS_nonNull(__VLS_0))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
                key: (i),
                ...{ class: "skeleton rounded-2xl" },
                ...{ class: (__VLS_ctx.itemClass) },
            });
            /** @type {__VLS_StyleScopedClasses['skeleton']} */ ;
            /** @type {__VLS_StyleScopedClasses['rounded-2xl']} */ ;
            // @ts-ignore
            [dark, variant, grid, count, itemClass,];
        }
    }
    else if (__VLS_ctx.variant === 'rows') {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "card divide-y divide-line overflow-hidden" },
        });
        /** @type {__VLS_StyleScopedClasses['card']} */ ;
        /** @type {__VLS_StyleScopedClasses['divide-y']} */ ;
        /** @type {__VLS_StyleScopedClasses['divide-line']} */ ;
        /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
        const __VLS_1 = __VLS_tryAsConstant((__VLS_ctx.count));
        for (const [i] of __VLS_vFor(__VLS_nonNull(__VLS_1))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                key: (i),
                ...{ class: "flex items-center gap-4 px-5 py-4" },
            });
            /** @type {__VLS_StyleScopedClasses['flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['px-5']} */ ;
            /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
                ...{ class: "skeleton h-4 w-6" },
            });
            /** @type {__VLS_StyleScopedClasses['skeleton']} */ ;
            /** @type {__VLS_StyleScopedClasses['h-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['w-6']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
                ...{ class: "skeleton size-7 rounded-full" },
            });
            /** @type {__VLS_StyleScopedClasses['skeleton']} */ ;
            /** @type {__VLS_StyleScopedClasses['size-7']} */ ;
            /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
                ...{ class: "skeleton h-4 flex-1" },
            });
            /** @type {__VLS_StyleScopedClasses['skeleton']} */ ;
            /** @type {__VLS_StyleScopedClasses['h-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['flex-1']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
                ...{ class: "skeleton hidden h-4 w-48 sm:block" },
            });
            /** @type {__VLS_StyleScopedClasses['skeleton']} */ ;
            /** @type {__VLS_StyleScopedClasses['hidden']} */ ;
            /** @type {__VLS_StyleScopedClasses['h-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['w-48']} */ ;
            /** @type {__VLS_StyleScopedClasses['sm:block']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
                ...{ class: "skeleton h-4 w-10" },
            });
            /** @type {__VLS_StyleScopedClasses['skeleton']} */ ;
            /** @type {__VLS_StyleScopedClasses['h-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['w-10']} */ ;
            // @ts-ignore
            [variant, count,];
        }
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
            ...{ class: "skeleton rounded-3xl" },
            ...{ class: (__VLS_ctx.itemClass) },
        });
        /** @type {__VLS_StyleScopedClasses['skeleton']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-3xl']} */ ;
    }
    // @ts-ignore
    [itemClass,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
    props: {},
});
export default {};
