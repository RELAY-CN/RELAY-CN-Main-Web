import { createAlova } from 'alova';
import GlobalFetch from 'alova/GlobalFetch';
import VueHook from 'alova/vue';

const alovaInstance = createAlova({
    // 假设我们需要与这个域名的服务器交互
    baseURL: 'https://api.alovajs.org',

    // VueHook 可以帮我们用 vue 的 ref 函数创建请求相关的，可以被 Alova 管理的状态
    statesHook: VueHook,

    // 请求适配器，我们推荐并提供了 fetch 请求适配器
    requestAdapter: GlobalFetch(),

    // 全局请求前钩子
    beforeRequest(method) {
        // ...
    },

    // 全局响应钩子
    responsed: {
        onSuccess(response, method) {
            // ...
        },
        onError(err) {
            // ...
        }
    }
});

// 创建一个 Get 实例，描述一次 Get 请求的信息
alovaInstance.Get("", {

})