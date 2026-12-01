/* Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: BSD-3-Clause
 */

import type { GithubReleaseSortBy } from './githubReleaseRepos';
import { compareReleaseTags } from './releaseTagCompare';

export type ReleaseSortable = {
    tag: string;
    name: string;
    date: string;
};

/** Orders app releases newest-first using the configured criterion. */
export function sortAppReleases<T extends ReleaseSortable>(
    releases: T[],
    sortBy: GithubReleaseSortBy = 'date',
): T[] {
    return [...releases].sort((a, b) => {
        if (sortBy === 'version') {
            const versionOrder = compareReleaseTags(b.tag, a.tag);
            if (versionOrder !== null && versionOrder !== 0) {
                return versionOrder;
            }
        }

        const timeA = new Date(a.date).getTime();
        const timeB = new Date(b.date).getTime();
        if (timeA === timeB) {
            return a.name.localeCompare(b.name);
        }
        return timeA > timeB ? -1 : 1;
    });
}
