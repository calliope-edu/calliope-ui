import type { MakeCodeExtension } from './types.js';

export interface ParsedExtensionVersion {
	type: 'github' | 'simple';
	maintainer?: string;
	repo?: string;
	/** The first 12 characters of the commit or branch after `#`. */
	commit?: string;
	formatted?: string;
}

/**
 * Split a pxt.json dependency spec for display. GitHub specs look like
 * `github:calliope-edu/pxt-tcs34725fn#af260ea…` and read much better as
 * maintainer / repo / short commit than as one long string.
 */
export function parseExtensionVersion(version: string): ParsedExtensionVersion {
	if (version === '*' || version === 'latest') {
		return { type: 'simple', formatted: 'latest' };
	}
	if (version.startsWith('github:')) {
		const [repoPath, commitOrBranch] = version.replace('github:', '').split('#');
		const [maintainer, repo] = repoPath.split('/');
		if (maintainer && repo) {
			return {
				type: 'github',
				maintainer,
				repo,
				commit: commitOrBranch ? commitOrBranch.substring(0, 12) : undefined
			};
		}
	}
	return { type: 'simple', formatted: version };
}

/** The repository page of a `github:` dependency spec, else null. */
export function extensionGitHubUrl(version: string): string | null {
	if (!version.startsWith('github:')) return null;
	const [repoPath] = version.replace('github:', '').split('#');
	const [maintainer, repo] = repoPath.split('/');
	return maintainer && repo ? `https://github.com/${maintainer}/${repo}` : null;
}

/** One line naming an extension and its version: `iot · calliope-edu/pxt-iot #af260ea5717b`. */
export function extensionHeading(extension: MakeCodeExtension): string {
	const name = extension.name || extension.id;
	if (!extension.version) return name;
	const info = parseExtensionVersion(extension.version);
	const version =
		info.type === 'github'
			? `${info.maintainer}/${info.repo}${info.commit ? ` #${info.commit}` : ''}`
			: info.formatted;
	return `${name} · ${version}`;
}
