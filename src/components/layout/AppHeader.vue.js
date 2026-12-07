/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="../../../../../../../private/var/folders/gz/l50b663j01d79lrm84_ctgxr0000gn/T/cursor-sandbox-cache/5668c414127fefa47df154b1ca8a3e16/npm/_npx/2db181330ea4b15b/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useEventListener, useWindowScroll } from '@vueuse/core';
import { Menu, X } from 'lucide-vue-next';
import TeamCrest from '@/components/ui/TeamCrest.vue';
import { useActiveSection } from '@/composables/useActiveSection';
import { useSquad } from '@/composables/useSquad';
import { MAN_UNITED_CREST } from '@/utils/football';
import { scrollToSection } from '@/utils/scroll';
import { NAV_ITEMS } from './navigation';
const { y } = useWindowScroll();
const scrolled = computed(() => y.value > 24);
const active = useActiveSection(NAV_ITEMS.map((item) => item.id));
const { club } = useSquad();
const menuOpen = ref(false);
const navRef = ref(null);
const linkRefs = ref({});
const indicator = ref({ left: 0, width: 0, visible: false });
function updateIndicator() {
    const el = linkRefs.value[active.value];
    if (!el || !navRef.value)
        return;
    indicator.value = { left: el.offsetLeft, width: el.offsetWidth, visible: true };
}
watch(active, () => nextTick(updateIndicator));
onMounted(() => {
    updateIndicator();
    document.fonts?.ready.then(updateIndicator);
});
useEventListener(window, 'resize', updateIndicator, { passive: true });
useEventListener(window, 'keydown', (e) => {
    if (e.key === 'Escape')
        menuOpen.value = false;
});
function go(id) {
    menuOpen.value = false;
    scrollToSection(id);
}
function setLinkRef(id, el) {
    if (el instanceof HTMLElement)
        linkRefs.value[id] = el;
}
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
void {};
const __VLS_dotValueBindings = () => ({
    scrolled: {},
    menuOpen: {},
    club: {},
    active: {},
    indicator: {},
});
const __VLS_template = () => {
    const { scrolled, menuOpen, club, active, indicator } = __VLS_dotValueBindings();
    __VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
        ...{ class: "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500" },
        ...{ class: (scrolled.value || menuOpen.value
                ? 'bg-ink/90 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl'
                : 'bg-gradient-to-b from-black/60 to-transparent') },
    });
    /** @type {__VLS_StyleScopedClasses['fixed']} */ ;
    /** @type {__VLS_StyleScopedClasses['inset-x-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['top-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['z-50']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-[background-color,box-shadow,backdrop-filter]']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "container-page flex items-center justify-between gap-6 transition-[height] duration-500 ease-out-expo" },
        ...{ class: (scrolled.value ? 'h-16' : 'h-20 lg:h-24') },
    });
    /** @type {__VLS_StyleScopedClasses['container-page']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-[height]']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
    /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        ...{ onClick: (...[$event]) => {
                void $event;
                return (go('home'));
                // @ts-ignore
                [scrolled, scrolled, menuOpen,];
            } },
        href: "#home",
        ...{ class: "group flex items-center gap-3" },
    });
    /** @type {__VLS_StyleScopedClasses['group']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "transition-transform duration-500 ease-out-expo group-hover:scale-110" },
        ...{ class: (scrolled.value ? 'scale-90' : 'scale-100') },
    });
    /** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
    /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:scale-110']} */ ;
    const __VLS_0 = TeamCrest;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        src: (club.value?.crest ?? __VLS_unwrap(MAN_UNITED_CREST, {})[0]),
        // @ts-ignore
        name: (club.value?.name ?? 'Manchester United'),
        // @ts-ignore
        size: (40),
        // @ts-ignore
        eager: true,
    }));
    const __VLS_2 = __VLS_1({
        src: (club.value?.crest ?? __VLS_unwrap(MAN_UNITED_CREST, {})[0]),
        name: (club.value?.name ?? 'Manchester United'),
        size: (40),
        eager: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "leading-none text-white" },
    });
    /** @type {__VLS_StyleScopedClasses['leading-none']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "block text-sm font-extrabold tracking-wide uppercase" },
    });
    /** @type {__VLS_StyleScopedClasses['block']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-wide']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "mt-1 block text-[11px] font-semibold tracking-[0.2em] text-white/50 uppercase" },
    });
    /** @type {__VLS_StyleScopedClasses['mt-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['block']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-[11px]']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-[0.2em]']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white/50']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.nav, __VLS_intrinsics.nav)({
        ref: "navRef",
        ...{ class: "relative hidden items-center lg:flex" },
        'aria-label': "Main navigation",
    });
    /** @type {__VLS_StyleScopedClasses['relative']} */ ;
    /** @type {__VLS_StyleScopedClasses['hidden']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:flex']} */ ;
    const __VLS_5 = __VLS_tryAsConstant((__VLS_unwrap(NAV_ITEMS, {})[0]));
    for (const [item] of __VLS_vFor(__VLS_nonNull(__VLS_5))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            ...{ onClick: (...[$event]) => {
                    void $event;
                    return (go(item.id));
                    // @ts-ignore
                    [scrolled, club, club, MAN_UNITED_CREST, NAV_ITEMS,];
                } },
            key: (item.id),
            ref: ((el) => setLinkRef(item.id, el)),
            href: (`#${item.id}`),
            ...{ class: "relative px-4 py-2 text-sm font-semibold transition-colors duration-300" },
            ...{ class: (active.value === item.id ? 'text-red' : 'text-white/75 hover:text-white') },
            'aria-current': (active.value === item.id ? 'true' : undefined),
        });
        /** @type {__VLS_StyleScopedClasses['relative']} */ ;
        /** @type {__VLS_StyleScopedClasses['px-4']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-2']} */ ;
        /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
        /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
        /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
        /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
        (item.label);
        // @ts-ignore
        [active, active,];
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.span)({
        ...{ class: "absolute -bottom-0.5 h-0.5 rounded-full bg-red transition-all duration-500 ease-out-expo" },
        ...{ class: (indicator.value.visible ? 'opacity-100' : 'opacity-0') },
        ...{ style: ({ left: `${indicator.value.left + 16}px`, width: `${Math.max(indicator.value.width - 32, 0)}px` }) },
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
    /** @type {__VLS_StyleScopedClasses['-bottom-0.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-0.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-all']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-500']} */ ;
    /** @type {__VLS_StyleScopedClasses['ease-out-expo']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex items-center gap-2 lg:hidden" },
    });
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:hidden']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                void $event;
                return (menuOpen.value = !menuOpen.value);
                // @ts-ignore
                [menuOpen, menuOpen, indicator, indicator, indicator,];
            } },
        type: "button",
        ...{ class: "inline-flex size-11 items-center justify-center rounded-full text-white transition hover:bg-white/10 lg:hidden" },
        'aria-expanded': (menuOpen.value),
        'aria-controls': "mobile-menu",
        'aria-label': (menuOpen.value ? 'Close menu' : 'Open menu'),
    });
    /** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['size-11']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-white/10']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:hidden']} */ ;
    let __VLS_6;
    /** @ts-ignore @type { | typeof __VLS_components.Transition | typeof __VLS_components.Transition} */
    Transition;
    // @ts-ignore
    const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new {}({
        // @ts-ignore
        mode: "out-in",
        // @ts-ignore
        enterActiveClass: "transition duration-200",
        // @ts-ignore
        enterFromClass: "rotate-90 opacity-0",
        // @ts-ignore
        leaveActiveClass: "transition duration-150",
        // @ts-ignore
        leaveToClass: "-rotate-90 opacity-0",
    }));
    const __VLS_8 = __VLS_7({
        mode: "out-in",
        enterActiveClass: "transition duration-200",
        enterFromClass: "rotate-90 opacity-0",
        leaveActiveClass: "transition duration-150",
        leaveToClass: "-rotate-90 opacity-0",
    }, ...__VLS_functionalComponentArgsRest(__VLS_7));
    var __VLS_9;
    const { default: __VLS_11 } = __VLS_nonNull(__VLS_9.slots);
    if (menuOpen.value) {
        let __VLS_12;
        /** @ts-ignore @type { | typeof X} */
        X;
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new {}({
            // @ts-ignore
            ...{ class: "size-6" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_14 = __VLS_13({
            ...{ class: "size-6" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_13));
        /** @type {__VLS_StyleScopedClasses['size-6']} */ ;
    }
    else {
        let __VLS_17;
        /** @ts-ignore @type { | typeof Menu} */
        Menu;
        // @ts-ignore
        const __VLS_18 = __VLS_asFunctionalComponent1(__VLS_17, new {}({
            // @ts-ignore
            ...{ class: "size-6" },
            // @ts-ignore
            'aria-hidden': "true",
        }));
        const __VLS_19 = __VLS_18({
            ...{ class: "size-6" },
            'aria-hidden': "true",
        }, ...__VLS_functionalComponentArgsRest(__VLS_18));
        /** @type {__VLS_StyleScopedClasses['size-6']} */ ;
    }
    // @ts-ignore
    [menuOpen, menuOpen, menuOpen,];
    let __VLS_22;
    /** @ts-ignore @type { | typeof __VLS_components.Transition | typeof __VLS_components.Transition} */
    Transition;
    // @ts-ignore
    const __VLS_23 = __VLS_asFunctionalComponent1(__VLS_22, new {}({
        // @ts-ignore
        enterActiveClass: "transition-[opacity,transform] duration-300 ease-out-expo",
        // @ts-ignore
        enterFromClass: "-translate-y-3 opacity-0",
        // @ts-ignore
        leaveActiveClass: "transition-[opacity,transform] duration-200",
        // @ts-ignore
        leaveToClass: "-translate-y-2 opacity-0",
    }));
    const __VLS_24 = __VLS_23({
        enterActiveClass: "transition-[opacity,transform] duration-300 ease-out-expo",
        enterFromClass: "-translate-y-3 opacity-0",
        leaveActiveClass: "transition-[opacity,transform] duration-200",
        leaveToClass: "-translate-y-2 opacity-0",
    }, ...__VLS_functionalComponentArgsRest(__VLS_23));
    var __VLS_25;
    const { default: __VLS_27 } = __VLS_nonNull(__VLS_25.slots);
    if (menuOpen.value) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.nav, __VLS_intrinsics.nav)({
            id: "mobile-menu",
            ...{ class: "border-t border-white/10 bg-ink/95 backdrop-blur-xl lg:hidden" },
            'aria-label': "Mobile navigation",
        });
        /** @type {__VLS_StyleScopedClasses['border-t']} */ ;
        /** @type {__VLS_StyleScopedClasses['border-white/10']} */ ;
        /** @type {__VLS_StyleScopedClasses['bg-ink/95']} */ ;
        /** @type {__VLS_StyleScopedClasses['backdrop-blur-xl']} */ ;
        /** @type {__VLS_StyleScopedClasses['lg:hidden']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
            ...{ class: "container-page flex flex-col py-4" },
        });
        /** @type {__VLS_StyleScopedClasses['container-page']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex']} */ ;
        /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
        /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
        const __VLS_28 = __VLS_tryAsConstant((__VLS_unwrap(NAV_ITEMS, {})[0]));
        for (const [item, i] of __VLS_vFor(__VLS_nonNull(__VLS_28))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                key: (item.id),
            });
            __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
                ...{ onClick: (...[$event]) => {
                        void $event;
                        if (!(menuOpen.value))
                            throw 0;
                        return (go(item.id));
                        // @ts-ignore
                        [menuOpen, NAV_ITEMS,];
                    } },
                href: (`#${item.id}`),
                ...{ class: "flex items-center justify-between border-b border-white/5 py-4 text-2xl font-extrabold tracking-tight transition-colors" },
                ...{ class: (active.value === item.id ? 'text-red' : 'text-white hover:text-red') },
                ...{ style: ({ transitionDelay: `${i * 30}ms` }) },
            });
            /** @type {__VLS_StyleScopedClasses['flex']} */ ;
            /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
            /** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
            /** @type {__VLS_StyleScopedClasses['border-b']} */ ;
            /** @type {__VLS_StyleScopedClasses['border-white/5']} */ ;
            /** @type {__VLS_StyleScopedClasses['py-4']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-2xl']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-extrabold']} */ ;
            /** @type {__VLS_StyleScopedClasses['tracking-tight']} */ ;
            /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
            (item.label);
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "text-xs font-semibold text-white/30" },
            });
            /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
            /** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
            /** @type {__VLS_StyleScopedClasses['text-white/30']} */ ;
            (i + 1);
            // @ts-ignore
            [active,];
        }
    }
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
