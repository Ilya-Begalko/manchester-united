/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { ref, watch } from 'vue';
import { Shield } from 'lucide-vue-next';
const { defineProps, withDefaults, } = {};
const props = withDefaults(defineProps(), { size: 32, eager: false });
const failed = ref(false);
watch(() => props.src, () => (failed.value = false));
const __VLS_defaults = { size: 32, eager: false };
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
    failed: {},
});
const __VLS_template = () => {
    const { failed } = __VLS_dotValueBindings();
    if (__VLS_ctx.src && !failed.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
            ...{ onError: (...[$event]) => {
                    void $event;
                    if (!(__VLS_ctx.src && !failed.value))
                        throw 0;
                    return (failed.value = true);
                    // @ts-ignore
                    [src, failed, failed,];
                } },
            src: (__VLS_ctx.src),
            alt: (`${__VLS_ctx.name} crest`),
            width: (__VLS_ctx.size),
            height: (__VLS_ctx.size),
            loading: (__VLS_ctx.eager ? 'eager' : 'lazy'),
            decoding: "async",
            ...{ class: "shrink-0 object-contain" },
            ...{ style: ({ width: `${__VLS_ctx.size}px`, height: `${__VLS_ctx.size}px` }) },
        });
        /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['object-contain']} */ ;
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "inline-flex shrink-0 items-center justify-center rounded-full bg-black/5 text-muted" },
            ...{ style: ({ width: `${__VLS_ctx.size}px`, height: `${__VLS_ctx.size}px` }) },
            role: "img",
            'aria-label': (`${__VLS_ctx.name} crest unavailable`),
        });
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['shrink-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-black/5']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
        let __VLS_0;
        /** @ts-ignore @type { | typeof Shield} */
        Shield;
        // @ts-ignore
        const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
            // @ts-ignore
            ...{ style: ({ width: `${__VLS_ctx.size * 0.55}px`, height: `${__VLS_ctx.size * 0.55}px` }) },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_2 = __VLS_1({
            ...{ style: ({ width: `${__VLS_ctx.size * 0.55}px`, height: `${__VLS_ctx.size * 0.55}px` }) },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    }
    // @ts-ignore
    [src, name, name, size, size, size, size, size, size, size, size, eager,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
    props: {},
});
export default {};
