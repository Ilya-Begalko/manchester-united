/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed, ref, watch } from 'vue';
import { Flag, Goal } from 'lucide-vue-next';
import { formatDate } from '@/utils/date';
import { initials } from '@/utils/football';
const { defineProps, } = {};
const props = defineProps();
const photoFailed = ref(false);
watch(() => props.photo?.url, () => (photoFailed.value = false));
const showPhoto = computed(() => !!props.photo && !photoFailed.value);
const age = computed(() => {
    if (!props.player.dateOfBirth)
        return null;
    const dob = new Date(props.player.dateOfBirth);
    if (Number.isNaN(dob.getTime()))
        return null;
    const now = new Date();
    let years = now.getFullYear() - dob.getFullYear();
    const beforeBirthday = now.getMonth() < dob.getMonth() || (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate());
    if (beforeBirthday)
        years--;
    return years;
});
const nameParts = computed(() => {
    const [first, ...rest] = props.player.name.split(' ');
    return { first, last: rest.join(' ') };
});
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
void {};
void {};
void {};
void {};
void {};
void {};
const __VLS_dotValueBindings = () => ({
    showPhoto: {},
    photoFailed: {},
    nameParts: {},
    age: {},
});
const __VLS_template = () => {
    const { showPhoto, photoFailed, nameParts, age } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-red/50 hover:bg-white/[0.07]" },
    });
    /** @type {__VLS_StyleScopedClasses['group']} */ ;
    /** @type {__VLS_StyleScopedClasses['relative']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-2xl']} */ ;
    /** @type {__VLS_StyleScopedClasses['border']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-white/[0.04]']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
    /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:-translate-y-1.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:border-red/50']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-white/[0.07]']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-red-dark via-[#3a0a07] to-ink" },
    });
    /** @type {__VLS_StyleScopedClasses['relative']} */ ;
    /** @type {__VLS_StyleScopedClasses['aspect-[4/3]']} */ ;
    /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-gradient-to-br']} */ ;
    /** @type {__VLS_StyleScopedClasses['from-red-dark']} */ ;
    /** @type {__VLS_StyleScopedClasses['via-[#3a0a07]']} */ ;
    /** @type {__VLS_StyleScopedClasses['to-ink']} */ ;
    if (showPhoto.value && __VLS_ctx.photo) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
            ...{ onError: (...[$event]) => {
                    void $event;
                    if (!(showPhoto.value && __VLS_ctx.photo))
                        throw 0;
                    return (photoFailed.value = true);
                    // @ts-ignore
                    [showPhoto, photo, photoFailed,];
                } },
            src: (__VLS_ctx.photo.url),
            alt: (__VLS_ctx.player.name),
            width: "500",
            height: "500",
            loading: "lazy",
            decoding: "async",
            ...{ class: "absolute inset-0 h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-110" },
            ...{ class: (__VLS_ctx.photo.cutout ? 'origin-bottom object-contain object-bottom pt-4' : 'object-cover object-[center_20%]') },
        });
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['h-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
        /** @type {__VLS_StyleScopedClasses['duration-700']} */ ;
        /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
        /** @type {__VLS_StyleScopedClasses['group-hover:scale-110']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
            ...{ class: "pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30" },
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['pointer-events-none']} */ ;
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-gradient-to-b']} */ ;
        /** @type {__VLS_StyleScopedClasses['from-black/40']} */ ;
        /** @type {__VLS_StyleScopedClasses['via-transparent']} */ ;
        /** @type {__VLS_StyleScopedClasses['to-black/30']} */ ;
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out-expo group-hover:scale-110" },
            role: "img",
            'aria-label': (`No photo available for ${__VLS_ctx.player.name}`),
        });
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
        /** @type {__VLS_StyleScopedClasses['duration-700']} */ ;
        /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
        /** @type {__VLS_StyleScopedClasses['group-hover:scale-110']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
            viewBox: "0 0 120 120",
            ...{ class: "absolute bottom-0 h-[92%] text-black/35" },
            fill: "currentColor",
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['bottom-0']} */ ;
        /** @type {__VLS_StyleScopedClasses['h-[92%]']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-black/35']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.circle)({
            cx: "60",
            cy: "38",
            r: "22",
        });
        __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
            d: "M14 120c0-28 20.6-46 46-46s46 18 46 46z",
        });
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "relative text-5xl font-extrabold tracking-tight text-white/90" },
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['relative']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-5xl']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-tight']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/90']} */ ;
        (__VLS_unwrap(initials, {})[0](__VLS_ctx.player.name));
    }
    if (__VLS_ctx.player.shirtNumber !== null) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "absolute top-4 left-4 text-4xl font-extrabold text-white/90 tabular-nums" },
        });
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['top-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['left-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-4xl']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/90']} */ ;
        /** @type {__VLS_StyleScopedClasses['tabular-nums']} */ ;
        (__VLS_ctx.player.shirtNumber);
    }
    if (__VLS_ctx.player.position) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "absolute top-4 right-4 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white/80 uppercase backdrop-blur" },
        });
        /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
        /** @type {__VLS_StyleScopedClasses['top-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['right-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-black/40']} */ ;
        /** @type {__VLS_StyleScopedClasses['px-2.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-wider']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/80']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        /** @type {__VLS_StyleScopedClasses['backdrop-blur']} */ ;
        (__VLS_ctx.player.position);
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex flex-1 flex-col p-5" },
    });
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['p-5']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h4, __VLS_intrinsics.h4)({
        ...{ class: "leading-tight" },
    });
    /** @type {__VLS_StyleScopedClasses['leading-tight']} */ ;
    if (nameParts.value.last) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "block text-sm font-semibold text-white/60" },
        });
        /** @type {__VLS_StyleScopedClasses['block']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/60']} */ ;
        (nameParts.value.first);
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "block text-lg font-extrabold text-white" },
    });
    /** @type {__VLS_StyleScopedClasses['block']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-lg']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
    (nameParts.value.last || nameParts.value.first);
    if (__VLS_ctx.player.nationality) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "mt-3 inline-flex items-center gap-1.5 text-sm text-white/55" },
        });
        /** @type {__VLS_StyleScopedClasses['mt-3']} */ ;
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/55']} */ ;
        let __VLS_0;
        /** @ts-ignore @type { | typeof Flag} */
        Flag;
        // @ts-ignore
        const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
            // @ts-ignore
            ...{ class: "size-3.5" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_2 = __VLS_1({
            ...{ class: "size-3.5" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_1));
        /** @type {__VLS_StyleScopedClasses['size-3.5']} */ ;
        (__VLS_ctx.player.nationality);
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out-expo group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100 max-lg:grid-rows-[1fr] max-lg:opacity-100" },
    });
    /** @type {__VLS_StyleScopedClasses['grid']} */ ;
    /** @type {__VLS_StyleScopedClasses['grid-rows-[0fr]']} */ ;
    /** @type {__VLS_StyleScopedClasses['opacity-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-all']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
    /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:grid-rows-[1fr]']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:opacity-100']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-focus-within:grid-rows-[1fr]']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-focus-within:opacity-100']} */ ;
    /** @type {__VLS_StyleScopedClasses['max-lg:grid-rows-[1fr]']} */ ;
    /** @type {__VLS_StyleScopedClasses['max-lg:opacity-100']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.dl, __VLS_intrinsics.dl)({
        ...{ class: "overflow-hidden" },
    });
    /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs" },
    });
    /** @type {__VLS_StyleScopedClasses['mt-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['grid']} */ ;
    /** @type {__VLS_StyleScopedClasses['grid-cols-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-t']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
    /** @type {__VLS_StyleScopedClasses['pt-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
    if (age.value !== null) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
            ...{ class: "text-white/40" },
        });
        /** @type {__VLS_StyleScopedClasses['text-white/40']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
            ...{ class: "mt-0.5 font-bold text-white" },
        });
        /** @type {__VLS_StyleScopedClasses['mt-0.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
        (age.value);
    }
    if (__VLS_ctx.player.dateOfBirth) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
            ...{ class: "text-white/40" },
        });
        /** @type {__VLS_StyleScopedClasses['text-white/40']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
            ...{ class: "mt-0.5 font-bold text-white" },
        });
        /** @type {__VLS_StyleScopedClasses['mt-0.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
        (__VLS_unwrap(formatDate, {})[0](__VLS_ctx.player.dateOfBirth));
    }
    if (__VLS_ctx.scoring) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
            ...{ class: "inline-flex items-center gap-1 text-white/40" },
        });
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-1']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/40']} */ ;
        let __VLS_5;
        /** @ts-ignore @type { | typeof Goal} */
        Goal;
        // @ts-ignore
        const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new {}({
            // @ts-ignore
            ...{ class: "size-3" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_7 = __VLS_6({
            ...{ class: "size-3" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_6));
        /** @type {__VLS_StyleScopedClasses['size-3']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
            ...{ class: "mt-0.5 font-bold text-red" },
        });
        /** @type {__VLS_StyleScopedClasses['mt-0.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
        (__VLS_ctx.scoring.goals);
        if (__VLS_ctx.scoring.assists !== null) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
            __VLS_asFunctionalElement1(__VLS_intrinsics.dt, __VLS_intrinsics.dt)({
                ...{ class: "text-white/40" },
            });
            /** @type {__VLS_StyleScopedClasses['text-white/40']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.dd, __VLS_intrinsics.dd)({
                ...{ class: "mt-0.5 font-bold text-white" },
            });
            /** @type {__VLS_StyleScopedClasses['mt-0.5']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
            (__VLS_ctx.scoring.assists);
        }
    }
    // @ts-ignore
    [photo, photo, player, player, player, player, player, player, player, player, player, player, player, initials, nameParts, nameParts, nameParts, nameParts, age, age, formatDate, scoring, scoring, scoring, scoring,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
});
export default {};
