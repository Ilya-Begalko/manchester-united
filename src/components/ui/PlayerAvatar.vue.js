/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { ref, watch } from 'vue';
import { initials } from '@/utils/football';
const { defineProps, } = {};
const props = defineProps();
const failed = ref(false);
watch(() => props.photo?.url, () => (failed.value = false));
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
    if (__VLS_ctx.photo && !failed.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
            ...{ onError: (...[$event]) => {
                    void $event;
                    if (!(__VLS_ctx.photo && !failed.value))
                        throw 0;
                    return (failed.value = true);
                    // @ts-ignore
                    [photo, failed, failed,];
                } },
            src: (__VLS_ctx.photo.url),
            alt: (__VLS_ctx.name),
            width: "56",
            height: "56",
            loading: "lazy",
            decoding: "async",
            ...{ class: "size-12 rounded-full bg-gradient-to-br from-red-dark to-ink object-cover object-top ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110 sm:size-14" },
        });
        /** @type {__VLS_StyleScopedClasses['size-12']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-gradient-to-br']} */ ;
        /** @type {__VLS_StyleScopedClasses['from-red-dark']} */ ;
        /** @type {__VLS_StyleScopedClasses['to-ink']} */ ;
        /** @type {__VLS_StyleScopedClasses['object-cover']} */ ;
        /** @type {__VLS_StyleScopedClasses['object-top']} */ ;
        /** @type {__VLS_StyleScopedClasses['ring-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['ring-white/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
        /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
        /** @type {__VLS_StyleScopedClasses['group-hover:scale-110']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:size-14']} */ ;
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-red-dark to-ink text-sm font-extrabold text-white ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110 sm:size-14" },
            role: "img",
            'aria-label': (`No photo available for ${__VLS_ctx.name}`),
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['size-12']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-gradient-to-br']} */ ;
        /** @type {__VLS_StyleScopedClasses['from-red-dark']} */ ;
        /** @type {__VLS_StyleScopedClasses['to-ink']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
        /** @type {__VLS_StyleScopedClasses['ring-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['ring-white/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
        /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
        /** @type {__VLS_StyleScopedClasses['group-hover:scale-110']} */ ;
        /** @type {__VLS_StyleScopedClasses['sm:size-14']} */ ;
        (__VLS_unwrap(initials, {})[0](__VLS_ctx.name));
    }
    // @ts-ignore
    [photo, name, name, name, initials,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
});
export default {};
