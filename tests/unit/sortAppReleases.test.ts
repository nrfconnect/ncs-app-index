/* Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: BSD-3-Clause
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { githubReleaseRepos } from '../../scripts/githubReleaseRepos';
import { sortAppReleases, type ReleaseSortable } from '../../scripts/sortAppReleases';

function entry(
    tag: string,
    date: string,
    name = tag,
): ReleaseSortable {
    return { tag, name, date };
}

describe('sortAppReleases by date', () => {
    it('orders newest publish date first', () => {
        const sorted = sortAppReleases(
            [
                entry('v1.0.0', '2026-01-01T00:00:00Z'),
                entry('v2.0.0', '2026-03-01T00:00:00Z'),
                entry('v1.4.1', '2026-02-15T00:00:00Z'),
            ],
            'date',
        );
        assert.deepEqual(
            sorted.map((r) => r.tag),
            ['v2.0.0', 'v1.4.1', 'v1.0.0'],
        );
    });

    it('breaks equal dates by release name', () => {
        const sorted = sortAppReleases(
            [
                entry('v1.0.0', '2026-01-01T00:00:00Z', 'Bravo'),
                entry('v1.0.1', '2026-01-01T00:00:00Z', 'Alpha'),
            ],
            'date',
        );
        assert.deepEqual(
            sorted.map((r) => r.name),
            ['Alpha', 'Bravo'],
        );
    });
});

describe('sortAppReleases by version', () => {
    it('places higher semver above a newer-dated lower line', () => {
        const sorted = sortAppReleases(
            [
                entry('v1.4.1', '2026-03-01T00:00:00Z'),
                entry('v2.0.0', '2026-01-01T00:00:00Z'),
            ],
            'version',
        );
        assert.deepEqual(sorted.map((r) => r.tag), ['v2.0.0', 'v1.4.1']);
    });

    it('uses publish date when semver ties', () => {
        const sorted = sortAppReleases(
            [
                entry('v1.0.0', '2026-01-01T00:00:00Z'),
                entry('v1.0.0', '2026-02-01T00:00:00Z'),
            ],
            'version',
        );
        assert.deepEqual(
            sorted.map((r) => r.date),
            ['2026-02-01T00:00:00Z', '2026-01-01T00:00:00Z'],
        );
    });

    it('falls back to date when tags are not semver-comparable', () => {
        const sorted = sortAppReleases(
            [
                entry('preview-a', '2026-01-01T00:00:00Z'),
                entry('preview-b', '2026-02-01T00:00:00Z'),
            ],
            'version',
        );
        assert.deepEqual(sorted.map((r) => r.tag), ['preview-b', 'preview-a']);
    });
});

describe('githubReleaseRepos releaseSortBy', () => {
    it('leaves releaseSortBy undefined where date ordering is intended', () => {
        for (const name of ['asset-tracker-template', 'ncs-serial-modem-host-applications', 'sdk-sidewalk']) {
            assert.equal(githubReleaseRepos[name]?.releaseSortBy, undefined, name);
        }
    });

    it('uses version ordering for configured smarthome add-ons', () => {
        for (const name of ['ncs-matter', 'ncs-zigbee', 'ncs-matter-zigbee']) {
            assert.equal(githubReleaseRepos[name]?.releaseSortBy, 'version', name);
        }
    });

    it('sorts by date when releaseSortBy is omitted from config', () => {
        const sorted = sortAppReleases(
            [
                entry('v1.4.1', '2026-03-01T00:00:00Z'),
                entry('v2.0.0', '2026-01-01T00:00:00Z'),
            ],
        );
        assert.deepEqual(sorted.map((r) => r.tag), ['v1.4.1', 'v2.0.0']);
    });
});
