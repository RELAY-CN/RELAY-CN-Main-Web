import { createAlova } from 'alova';
import adapterFetch from 'alova/fetch';
import VueHook from 'alova/vue';

export const httpUrl = ''
export const alovaInstance = createAlova({
    statesHook: VueHook,
    requestAdapter: adapterFetch(),
    responded: response => response.json()
});

export const alovaInstanceDef = createAlova({
    statesHook: VueHook,
    requestAdapter: adapterFetch(),
});