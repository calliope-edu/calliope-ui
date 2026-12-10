import { describe, expect, it } from 'vitest';
import { extensionGitHubUrl, extensionHeading, parseExtensionVersion } from './extensions.js';

describe('MakeCode extension specs', () => {
	it('splits a GitHub spec into maintainer, repo and short commit', () => {
		expect(parseExtensionVersion('github:calliope-edu/pxt-iot#af260ea5717ba64e50e1')).toEqual({
			type: 'github',
			maintainer: 'calliope-edu',
			repo: 'pxt-iot',
			commit: 'af260ea5717b'
		});
		expect(parseExtensionVersion('*')).toEqual({ type: 'simple', formatted: 'latest' });
		expect(parseExtensionVersion('file:../iot')).toEqual({
			type: 'simple',
			formatted: 'file:../iot'
		});
	});

	it('links GitHub specs to their repository', () => {
		expect(extensionGitHubUrl('github:calliope-edu/pxt-iot#v1')).toBe(
			'https://github.com/calliope-edu/pxt-iot'
		);
		expect(extensionGitHubUrl('*')).toBeNull();
	});

	it('names an extension with its version in one line', () => {
		expect(extensionHeading({ id: 'iot', version: 'github:calliope-edu/pxt-iot#abc' })).toBe(
			'iot · calliope-edu/pxt-iot #abc'
		);
		expect(extensionHeading({ id: 'radio', name: 'Funk', version: '*' })).toBe('Funk · latest');
		expect(extensionHeading({ id: 'core' })).toBe('core');
	});
});
