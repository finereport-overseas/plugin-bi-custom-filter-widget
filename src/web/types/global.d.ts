// eslint-disable-next-line spaced-comment
/// <reference path="../node_modules/@fui/core/dist/lib/shims-tsx.d.ts" />

interface Obj {
    [key: string]: any;
}
interface KeyMap<T> {
    [key: string]: T;
}

declare const BI: Obj & import('@fui/core').BI;
declare const Fix: Obj;
declare const Dec: Obj;
declare const DecCst: Obj;
declare const $: ((el: any) => any) & Obj;
declare const fineClub: {
    config: (options: {
        app?: string;
        getLoginUid?: (...args: any[]) => string | Symbol;
        dev?: boolean;
        debug?: boolean;
        container?: string;
        monitorUrl?: string;
        monitorIframe?: HTMLIFrameElement;
    }) => void;
    onLoginChange: (
        /** res 为空对象时表示当前浏览器有其它接入通行证的 app 登出 */
        callback: (res: { app?: string; uid?: string; username?: string; time?: number }) => void
    ) => Function;
    autoReloadOnLoginChange: Function;
};

declare interface Window {
    BI: typeof BI;
    Dec: typeof Dec;
    fineClub: typeof fineClub;
}

declare interface String {
    replaceAll(regx: string, callback: string | ((match: string, group: string) => string)): string;
}
