import {createProgressGuard} from "./progress.js";

/**
 * Router guard
 *
 * @param router - Router instance
 */
export function createRouterGuard(router) {
    createProgressGuard(router);
}
