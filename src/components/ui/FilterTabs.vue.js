/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
const { defineProps, defineModel, } = {};
const __VLS_export = ((__VLS_props, __VLS_ctx, __VLS_exposed, __VLS_setup = (async () => {
    const __VLS_props = defineProps();
    const model = defineModel({ required: true });
    let __VLS_modelEmit;
    const __VLS_ctx = {
        ...{},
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
    void {};
    void {};
    const __VLS_dotValueBindings = () => ({
        model: {},
    });
    const __VLS_template = () => {
        const { model } = __VLS_dotValueBindings();
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "no-scrollbar -mx-1 flex gap-1 overflow-x-auto p-1" },
            role: "tablist",
            'aria-label': (__VLS_ctx.label),
        });
        /** @type {__VLS_StyleScopedClasses['no-scrollbar']} */ ;
        /** @type {__VLS_StyleScopedClasses['-mx-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['overflow-x-auto']} */ ;
        /** @type {__VLS_StyleScopedClasses['p-1']} */ ;
        const __VLS_0 = __VLS_tryAsConstant((__VLS_ctx.options));
        for (const [option] of __VLS_vFor(__VLS_nonNull(__VLS_0))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
                ...{ onClick: (...[$event]) => {
                        void $event;
                        return (model.value = option.value);
                        // @ts-ignore
                        [label, options, model,];
                    } },
                key: (option.value),
                type: "button",
                role: "tab",
                'aria-selected': (model.value === option.value),
                ...{ class: "relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-300" },
                ...{ class: (model.value === option.value
                        ? 'bg-red text-white'
                        : __VLS_ctx.dark
                            ? 'text-white/70 hover:bg-white/10 hover:text-white'
                            : 'bg-card text-text ring-1 ring-line hover:ring-text/30') },
            });
            /** @type {__VLS_StyleScopedClasses['relative']} */ ;
            /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
            /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
            /** @type {__VLS_StyleScopedClasses['px-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['py-2']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
            /** @type {__VLS_StyleScopedClasses['whitespace-nowrap']} */ ;
            /** @type {__VLS_StyleScopedClasses['transition-all']} */ ;
            /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
            (option.label);
            if (option.count !== undefined) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                    ...{ class: "ml-1 text-xs tabular-nums" },
                    ...{ class: (model.value === option.value ? 'text-white/75' : 'text-muted') },
                });
                /** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
                /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
                /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
                (option.count);
            }
            // @ts-ignore
            [model, model, model, dark,];
        }
        // @ts-ignore
        [];
        return {};
    };
    void [__VLS_template];
    return {};
})()) => ({}));
export default {};
