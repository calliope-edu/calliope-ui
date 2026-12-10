/** The three editor languages pxt can switch between. */
export type MakeCodeMode = 'blocks' | 'javascript' | 'python';

/** The Calliope mini revisions a MakeCode project can target (`v1`/`v2`/`v3` in pxt.json). */
export type CalliopeHardwareVersion = 1 | 2 | 3;

/** One dependency of a MakeCode project, as the toolbar lists it. */
export interface MakeCodeExtension {
	/** The key in pxt.json `dependencies`. */
	id: string;
	name?: string;
	/** The dependency spec, e.g. `github:calliope-edu/pxt-iot#af260ea…` or `*`. */
	version?: string;
}
