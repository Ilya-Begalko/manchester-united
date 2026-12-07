import { computed, shallowRef } from 'vue';
/**
 * Creates app-wide shared async state for one data source. The first consumer
 * triggers the request; later consumers reuse the same state, so sections
 * that need the same data never cause duplicate API calls.
 */
export function createResource(fetcher, isEmptyValue = (value) => value == null) {
    const data = shallowRef(null);
    const error = shallowRef(null);
    const loading = shallowRef(false);
    const loaded = shallowRef(false);
    let started = false;
    let requestId = 0;
    async function load(force) {
        const id = ++requestId;
        loading.value = true;
        error.value = null;
        try {
            const result = await fetcher({ force });
            if (id === requestId)
                data.value = result;
        }
        catch (err) {
            if (id === requestId)
                error.value = err instanceof Error ? err.message : 'Failed to load data.';
        }
        finally {
            if (id === requestId) {
                loading.value = false;
                loaded.value = true;
            }
        }
    }
    const resource = {
        data,
        error,
        loading,
        loaded,
        isEmpty: computed(() => loaded.value && !error.value && (data.value === null || isEmptyValue(data.value))),
        retry: () => load(true),
    };
    return () => {
        if (!started) {
            started = true;
            void load(false);
        }
        return resource;
    };
}
