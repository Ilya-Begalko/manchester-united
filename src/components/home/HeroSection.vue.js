/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed } from 'vue';
import { useWindowScroll, useWindowSize } from '@vueuse/core';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-vue-next';
import heroLarge from '@/assets/images/old-trafford-1920.jpg';
import heroSmall from '@/assets/images/old-trafford-1280.jpg';
import TeamCrest from '@/components/ui/TeamCrest.vue';
import { useMatches } from '@/composables/useMatches';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { formatLongDate, formatTime } from '@/utils/date';
import { hasConfirmedKickoff, isHome, opponentOf } from '@/utils/football';
import { scrollToSection } from '@/utils/scroll';
const { nextMatch, season, loading, error, loaded } = useMatches();
const { y } = useWindowScroll();
const { height } = useWindowSize();
const reducedMotion = useReducedMotion();
const parallax = computed(() => {
    if (reducedMotion.value || y.value > height.value)
        return undefined;
    return { transform: `translate3d(0, ${y.value * 0.3}px, 0) scale(1.08)` };
});
const opponent = computed(() => (nextMatch.value ? opponentOf(nextMatch.value) : null));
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
void {};
void {};
const __VLS_dotValueBindings = () => ({
    season: {},
    loading: {},
    nextMatch: {},
    opponent: {},
    error: {},
    loaded: {},
});
const __VLS_template = () => {
    const { season, loading, nextMatch, opponent, error, loaded } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        id: "home",
        ...{ class: "relative isolate flex min-h-[100svh] overflow-hidden bg-ink text-white" },
    });
    /** @type {__VLS_StyleScopedClasses['relative']} */ ;
    /** @type {__VLS_StyleScopedClasses['isolate']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['min-h-[100svh]']} */ ;
    /** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-ink']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "absolute inset-0 -z-10" },
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
    /** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['-z-10']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
        src: (__VLS_unwrap(heroLarge, {})[0]),
        srcset: (`${__VLS_unwrap(heroSmall, {})[0]} 1280w, ${__VLS_unwrap(heroLarge, {})[0]} 1920w`),
        sizes: "100vw",
        width: "1920",
        height: "823",
        alt: "",
        fetchpriority: "high",
        ...{ class: "h-full w-full scale-[1.08] object-cover object-center opacity-55 will-change-transform" },
        ...{ style: (__VLS_unwrap(parallax, {})[0]) },
    });
    /** @type {__VLS_StyleScopedClasses['h-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['scale-[1.08]']} */ ;
    /** @type {__VLS_StyleScopedClasses['object-cover']} */ ;
    /** @type {__VLS_StyleScopedClasses['object-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['opacity-55']} */ ;
    /** @type {__VLS_StyleScopedClasses['will-change-transform']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
        ...{ class: "absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" },
    });
    /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
    /** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-gradient-to-t']} */ ;
    /** @type {__VLS_StyleScopedClasses['from-ink']} */ ;
    /** @type {__VLS_StyleScopedClasses['via-ink/70']} */ ;
    /** @type {__VLS_StyleScopedClasses['to-ink/30']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
        ...{ class: "absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/30 to-transparent" },
    });
    /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
    /** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-gradient-to-r']} */ ;
    /** @type {__VLS_StyleScopedClasses['from-ink/90']} */ ;
    /** @type {__VLS_StyleScopedClasses['via-ink/30']} */ ;
    /** @type {__VLS_StyleScopedClasses['to-transparent']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
        ...{ class: "absolute -bottom-40 -left-40 size-[36rem] rounded-full bg-red/25 blur-[120px]" },
    });
    /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
    /** @type {__VLS_StyleScopedClasses['-bottom-40']} */ ;
    /** @type {__VLS_StyleScopedClasses['-left-40']} */ ;
    /** @type {__VLS_StyleScopedClasses['size-[36rem]']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-red/25']} */ ;
    /** @type {__VLS_StyleScopedClasses['blur-[120px]']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "container-page flex flex-col justify-end pt-32 pb-12 sm:pb-16 lg:pb-20" },
    });
    /** @type {__VLS_StyleScopedClasses['container-page']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-end']} */ ;
    /** @type {__VLS_StyleScopedClasses['pt-32']} */ ;
    /** @type {__VLS_StyleScopedClasses['pb-12']} */ ;
    /** @type {__VLS_StyleScopedClasses['sm:pb-16']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:pb-20']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "max-w-5xl" },
    });
    /** @type {__VLS_StyleScopedClasses['max-w-5xl']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        delay: (100),
        ...{ class: "mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur" },
    });
    const __VLS_0 = __VLS_asFunctionalDirective(__VLS_directives.vMotionHeroIn, {});
    __VLS_0(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_0));
    /** @type {__VLS_StyleScopedClasses['mb-6']} */ ;
    /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['border']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-white/15']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-white/5']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-1.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-[0.2em]']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    /** @type {__VLS_StyleScopedClasses['backdrop-blur']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span)({
        ...{ class: "size-1.5 rounded-full bg-red" },
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['size-1.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-red']} */ ;
    if (season.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        (season.value);
    }
    else if (loading.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span)({
            ...{ class: "skeleton inline-block h-3 w-20 bg-white/15" },
        });
        /** @type {__VLS_StyleScopedClasses['skeleton']} */ ;
        /** @type {__VLS_StyleScopedClasses['inline-block']} */ ;
        /** @type {__VLS_StyleScopedClasses['h-3']} */ ;
        /** @type {__VLS_StyleScopedClasses['w-20']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-white/15']} */ ;
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
        delay: (200),
        ...{ class: "text-[clamp(3.25rem,11vw,10rem)] leading-[0.85] font-extrabold tracking-[-0.04em] uppercase" },
    });
    const __VLS_1 = __VLS_asFunctionalDirective(__VLS_directives.vMotionHeroIn, {});
    __VLS_1(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_1));
    /** @type {__VLS_StyleScopedClasses['text-[clamp(3.25rem,11vw,10rem)]']} */ ;
    /** @type {__VLS_StyleScopedClasses['leading-[0.85]']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-[-0.04em]']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.br)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text-red" },
    });
    /** @type {__VLS_StyleScopedClasses['text-red']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        delay: (350),
        ...{ class: "mt-6 text-xl font-semibold text-white/80 sm:text-2xl" },
    });
    const __VLS_2 = __VLS_asFunctionalDirective(__VLS_directives.vMotionHeroIn, {});
    __VLS_2(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_2));
    /** @type {__VLS_StyleScopedClasses['mt-6']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xl']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white/80']} */ ;
    /** @type {__VLS_StyleScopedClasses['sm:text-2xl']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        delay: (450),
        ...{ class: "mt-3 max-w-xl text-base leading-relaxed text-white/55" },
    });
    const __VLS_3 = __VLS_asFunctionalDirective(__VLS_directives.vMotionHeroIn, {});
    __VLS_3(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_3));
    /** @type {__VLS_StyleScopedClasses['mt-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['max-w-xl']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-base']} */ ;
    /** @type {__VLS_StyleScopedClasses['leading-relaxed']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white/55']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        delay: (550),
        ...{ class: "mt-10 flex flex-wrap items-center gap-3" },
    });
    const __VLS_4 = __VLS_asFunctionalDirective(__VLS_directives.vMotionHeroIn, {});
    __VLS_4(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_4));
    /** @type {__VLS_StyleScopedClasses['mt-10']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                void $event;
                return (__VLS_unwrap(scrollToSection, {})[0]('fixtures'));
                // @ts-ignore
                [heroLarge, heroLarge, heroSmall, parallax, vMotionHeroIn, vMotionHeroIn, vMotionHeroIn, vMotionHeroIn, vMotionHeroIn, season, season, loading, scrollToSection,];
            } },
        type: "button",
        ...{ class: "group inline-flex items-center gap-2 rounded-full bg-red px-7 py-4 text-sm font-bold tracking-wide text-white uppercase transition hover:bg-white hover:text-red" },
    });
    /** @type {__VLS_StyleScopedClasses['group']} */ ;
    /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-7']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-wide']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:text-red']} */ ;
    let __VLS_5;
    /** @ts-ignore @type { | typeof ArrowRight} */
    ArrowRight;
    // @ts-ignore
    const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new {}({
        // @ts-ignore
        ...{ class: "size-4 transition-transform duration-300 group-hover:translate-x-1" },
        // @ts-ignore
        'aria-hidden': "true",
    }));
    const __VLS_7 = __VLS_6({
        ...{ class: "size-4 transition-transform duration-300 group-hover:translate-x-1" },
        'aria-hidden': "true",
    }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:translate-x-1']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                void $event;
                return (__VLS_unwrap(scrollToSection, {})[0]('squad'));
                // @ts-ignore
                [scrollToSection,];
            } },
        type: "button",
        ...{ class: "inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-bold tracking-wide text-white uppercase transition hover:border-white hover:bg-white/10" },
    });
    /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['border']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-white/20']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-7']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-wide']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:border-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-white/10']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        delay: (700),
        ...{ class: "mt-14 grid gap-4 border-t border-white/10 pt-8 lg:grid-cols-[1fr_auto] lg:items-end" },
    });
    const __VLS_10 = __VLS_asFunctionalDirective(__VLS_directives.vMotionHeroIn, {});
    __VLS_10(__VLS_nonNull(null), { ...__VLS_directiveBindingRestFields, }, ...__VLS_directiveHookArgsRest(__VLS_10));
    /** @type {__VLS_StyleScopedClasses['mt-14']} */ ;
    /** @type {__VLS_StyleScopedClasses['grid']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-t']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
    /** @type {__VLS_StyleScopedClasses['pt-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:grid-cols-[1fr_auto]']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:items-end']} */ ;
    if (nextMatch.value && opponent.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex flex-wrap items-center gap-x-6 gap-y-3" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-x-6']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-y-3']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "text-xs font-bold tracking-[0.2em] text-white/45 uppercase" },
        });
        /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
        /** @type {__VLS_StyleScopedClasses['tracking-[0.2em]']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/45']} */ ;
        /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "flex items-center gap-3" },
        });
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
        const __VLS_11 = TeamCrest;
        // @ts-ignore
        const __VLS_12 = __VLS_asFunctionalComponent1(__VLS_11, new {}({
            // @ts-ignore
            src: (opponent.value.crest),
            // @ts-ignore
            name: (opponent.value.name),
            // @ts-ignore
            size: (32),
            // @ts-ignore
            eager: true,
        }));
        const __VLS_13 = __VLS_12({
            src: (opponent.value.crest),
            name: (opponent.value.name),
            size: (32),
            eager: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_12));
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "text-lg font-extrabold" },
        });
        /** @type {__VLS_StyleScopedClasses['text-lg']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
        (__VLS_unwrap(isHome, {})[0](nextMatch.value) ? 'vs' : '@');
        (opponent.value.shortName);
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "text-sm text-white/70" },
        });
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/70']} */ ;
        (__VLS_unwrap(formatLongDate, {})[0](nextMatch.value.utcDate));
        if (__VLS_unwrap(hasConfirmedKickoff, {})[0](nextMatch.value)) {
            (__VLS_unwrap(formatTime, {})[0](nextMatch.value.utcDate));
        }
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "inline-flex items-center gap-1.5 text-sm text-white/50" },
        });
        /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
        /** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/50']} */ ;
        let __VLS_16;
        /** @ts-ignore @type { | typeof MapPin} */
        MapPin;
        // @ts-ignore
        const __VLS_17 = __VLS_asFunctionalComponent1(__VLS_16, new {}({
            // @ts-ignore
            ...{ class: "size-4" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_18 = __VLS_17({
            ...{ class: "size-4" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_17));
        /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
        (nextMatch.value.competition.name);
        (__VLS_unwrap(isHome, {})[0](nextMatch.value) ? 'Home' : 'Away');
    }
    else if (loading.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div)({
            ...{ class: "skeleton h-8 w-full max-w-xl bg-white/10" },
        });
        /** @type {__VLS_StyleScopedClasses['skeleton']} */ ;
        /** @type {__VLS_StyleScopedClasses['h-8']} */ ;
        /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
        /** @type {__VLS_StyleScopedClasses['max-w-xl']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-white/10']} */ ;
    }
    else if (error.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "text-sm text-white/50" },
        });
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/50']} */ ;
    }
    else if (loaded.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "text-sm text-white/50" },
        });
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-white/50']} */ ;
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                void $event;
                return (__VLS_unwrap(scrollToSection, {})[0]('next-match'));
                // @ts-ignore
                [vMotionHeroIn, loading, scrollToSection, nextMatch, nextMatch, nextMatch, nextMatch, nextMatch, nextMatch, nextMatch, opponent, opponent, opponent, opponent, isHome, isHome, formatLongDate, hasConfirmedKickoff, formatTime, error, loaded,];
            } },
        type: "button",
        ...{ class: "group hidden items-center gap-2 text-xs font-bold tracking-[0.2em] text-white/50 uppercase transition hover:text-white lg:inline-flex" },
    });
    /** @type {__VLS_StyleScopedClasses['group']} */ ;
    /** @type {__VLS_StyleScopedClasses['hidden']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-[0.2em]']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white/50']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:text-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:inline-flex']} */ ;
    let __VLS_21;
    /** @ts-ignore @type { | typeof ArrowDown} */
    ArrowDown;
    // @ts-ignore
    const __VLS_22 = __VLS_asFunctionalComponent1(__VLS_21, new {}({
        // @ts-ignore
        ...{ class: "size-4 transition-transform duration-300 group-hover:translate-y-1" },
        // @ts-ignore
        'aria-hidden': "true",
    }));
    const __VLS_23 = __VLS_22({
        ...{ class: "size-4 transition-transform duration-300 group-hover:translate-y-1" },
        'aria-hidden': "true",
    }, ...__VLS_functionalComponentArgsRest(__VLS_22));
    /** @type {__VLS_StyleScopedClasses['size-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:translate-y-1']} */ ;
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
