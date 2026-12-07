/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { AlertTriangle, Inbox, RotateCw } from 'lucide-vue-next';
const { defineProps, defineEmits, withDefaults, } = {};
const __VLS_props = withDefaults(defineProps(), { kind: 'error', retrying: false, dark: false });
const __VLS_emit = defineEmits();
const __VLS_defaults = { kind: 'error', retrying: false, dark: false };
void __VLS_defaults;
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
const __VLS_template = () => {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-6 py-12 text-center" },
        ...{ class: (__VLS_ctx.dark ? 'border-white/15 text-white/70' : 'border-line bg-card/60 text-muted') },
        role: (__VLS_ctx.kind === 'error' ? 'alert' : 'status'),
    });
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-2xl']} */ ;
    /** @type {__VLS_StyleScopedClasses['border']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-dashed']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-6']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-12']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-center']} */ ;
    const __VLS_0 = (__VLS_ctx.kind === 'error' ? __VLS_unwrap(AlertTriangle, {})[0] : __VLS_unwrap(Inbox, {})[0]);
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        ...{ class: "size-8" },
        // @ts-ignore
        ...{ class: (__VLS_ctx.kind === 'error' ? 'text-red' : __VLS_ctx.dark ? 'text-white/40' : 'text-muted/70') },
        // @ts-ignore
        'aria-hidden': "true",
    }));
    const __VLS_2 = __VLS_1({
        ...{ class: "size-8" },
        ...{ class: (__VLS_ctx.kind === 'error' ? 'text-red' : __VLS_ctx.dark ? 'text-white/40' : 'text-muted/70') },
        'aria-hidden': "true",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    /** @type {__VLS_StyleScopedClasses['size-8']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "text-base font-bold" },
        ...{ class: (__VLS_ctx.dark ? 'text-white' : 'text-text') },
    });
    /** @type {__VLS_StyleScopedClasses['text-base']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
    (__VLS_ctx.title ?? (__VLS_ctx.kind === 'error' ? 'Data could not be loaded' : 'Nothing to show yet'));
    if (__VLS_ctx.message) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "max-w-md text-sm leading-relaxed" },
        });
        /** @type {__VLS_StyleScopedClasses['max-w-md']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['leading-relaxed']} */ ;
        (__VLS_ctx.message);
    }
    if (__VLS_ctx.kind === 'error') {
        __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
            ...{ onClick: (...[$event]) => {
                    void $event;
                    if (!(__VLS_ctx.kind === 'error'))
                        throw 0;
                    return (__VLS_ctx.$emit('retry'));
                    // @ts-ignore
                    [dark, dark, dark, kind, kind, kind, kind, kind, AlertTriangle, Inbox, title, message, message, $emit,];
                } },
            type: "button",
            ...{ class: "group mt-2 inline-flex items-center gap-2 rounded-full bg-red px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-dark disabled:opacity-60" },
            disabled: (__VLS_ctx.retrying),
        });
        /** @type {__VLS_StyleScopedClasses['group']} */ ;
        /** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-red']} */ ;
        /** @type {__VLS_StyleScopedClasses['px-5']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-2.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition']} */ ;
        /** @type {__VLS_StyleScopedClasses['hover:bg-red-dark']} */ ;
        /** @type {__VLS_StyleScopedClasses['disabled:opacity-60']} */ ;
        let __VLS_5;
        /** @ts-ignore @type { | typeof RotateCw} */
        RotateCw;
        // @ts-ignore
        const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new {}({
            // @ts-ignore
            ...{ class: "size-4 transition-transform duration-500 group-hover:rotate-180" },
            // @ts-ignore
            ...{ class: ({ 'animate-spin': __VLS_ctx.retrying }) },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_7 = __VLS_6({
            ...{ class: "size-4 transition-transform duration-500 group-hover:rotate-180" },
            ...{ class: ({ 'animate-spin': __VLS_ctx.retrying }) },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_6));
        /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
        /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
        /** @type {__VLS_StyleScopedClasses['group-hover:rotate-180']} */ ;
        /** @type {__VLS_StyleScopedClasses['animate-spin']} */ ;
    }
    // @ts-ignore
    [retrying, retrying,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
