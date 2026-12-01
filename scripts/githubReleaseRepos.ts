/* Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: BSD-3-Clause
 */

/** How releases are ordered in the app index (newest / highest first). */
export type GithubReleaseSortBy = 'date' | 'version';

export type GithubReleaseRepoConfig = {
    owner: string;
    repo: string;
    label: string;
    /**
     * Oldest release tag to load from GitHub. Older tags are neither fetched nor resolved,
     * and releases of that age already listed in the org index file are kept unchanged.
     */
    minReleaseTag?: string;
    /** When set, only GitHub releases whose tag matches are loaded; other tags are ignored. */
    tagPattern?: RegExp;
    /**
     * Criterion for ordering releases in the index (newest first). Defaults to `date`.
     * Use `version` to order by version tag so e.g. `v2.0.0`
     * stays above a newer-dated bugfix release such as `v1.4.1`.
     */
    releaseSortBy?: GithubReleaseSortBy;
};

/** nrfconnect add-ons whose GitHub releases are auto-populated by generate-index-json. */
export const githubReleaseRepos: Record<string, GithubReleaseRepoConfig> = {
    'asset-tracker-template': {
        owner: 'nrfconnect',
        repo: 'Asset-Tracker-Template',
        label: 'Asset Tracker Template',
        minReleaseTag: 'v1.5.2',
    },
    'ncs-serial-modem-host-applications': {
        owner: 'nrfconnect',
        repo: 'ncs-serial-modem-host-applications',
        label: 'Serial Modem Host Applications',
        minReleaseTag: 'v0.14.1',
    },
    'quickstart-bluetooth': {
        owner: 'nrfconnect',
        repo: 'quickstart-bluetooth',
        label: 'nRF Cloud Bluetooth Quick Start',
        minReleaseTag: 'v1.1.0',
    },
    'ncs-matter': {
        owner: 'nrfconnect',
        repo: 'ncs-matter',
        label: 'Matter',
        releaseSortBy: 'version',
    },
    'ncs-knx-iot': {
        owner: 'nrfconnect',
        repo: 'ncs-knx-iot',
        label: 'KNX IoT',
        releaseSortBy: 'version',
    },
    'ncs-zigbee': {
        owner: 'nrfconnect',
        repo: 'ncs-zigbee',
        label: 'Zigbee R23',
        releaseSortBy: 'version',
    },
    'ncs-matter-edge-ai': {
        owner: 'nrfconnect',
        repo: 'ncs-matter-edge-ai',
        label: 'Matter Edge AI',
        releaseSortBy: 'version',
    },
    'sdk-sidewalk': {
        owner: 'nrfconnect',
        repo: 'sdk-sidewalk',
        label: 'Amazon Sidewalk',
        minReleaseTag: 'v1.0.0',
        tagPattern: /^v\d+\.\d+\.\d+-add-on$/,
    },
    'ncs-matter-zigbee': {
        owner: 'nrfconnect',
        repo: 'ncs-matter-zigbee',
        label: 'Matter and Zigbee',
        releaseSortBy: 'version',
    },
    'ncs-door-lock-and-access-control': {
        owner: 'nrfconnect',
        repo: 'ncs-door-lock-and-access-control',
        label: 'Door Lock and Access Control',
        minReleaseTag: 'v1.0.0',
        releaseSortBy: 'version',
    },
};

export function githubReleaseRepoForAppName(appName: string): GithubReleaseRepoConfig | undefined {
    return githubReleaseRepos[appName];
}
