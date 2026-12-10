/**
 * Per-iframe MakeCodeFrameDriver lifecycle for a controller=2 embedded editor.
 *
 * One handle per mounted iframe; state is per handle rather than a module
 * singleton, so several editors can coexist on one page.
 *
 * The library knows no Calliope mini connection: the host says what a compiled
 * hex does on Download (`onDownload`, usually the connection widget's
 * `flashCalliope`) and on "Download as file" (`onSave`, usually its
 * `downloadHexFile`).
 */
import {
	MakeCodeFrameDriver,
	type MakeCodeProject,
	type ProjectFilters,
	type ShareResult
} from '@microbit/makecode-embed/vanilla';

export interface MakeCodeDownload {
	name: string;
	hex: string;
}

export interface DriverHandle {
	driver: MakeCodeFrameDriver;
	/** Replace the project list MakeCode will receive on the next workspacesync. */
	setPendingProjects: (projects: MakeCodeProject[]) => void;
	dispose: () => void;
}

export interface CreateDriverOptions {
	iframe: HTMLIFrameElement;
	/**
	 * Identifies this host to pxt's controller handshake. One stable id per app
	 * (e.g. 'CalliopeCampus', 'CalliopeTeachable').
	 */
	controllerId: string;
	/**
	 * Projects to hand to MakeCode on the initial workspacesync. The first
	 * `workspacesync` from the iframe asks for the entire list of projects the
	 * workspace should know about, and MakeCode stores them indexed by
	 * `header.id` in its in-memory workspace — crucially without rewriting the id
	 * (unlike the `importproject` path, which calls `installAsync` and generates a
	 * fresh guid). Pass ALL programs you want MakeCode to know about here, then
	 * use `driver.openHeader(id)` to switch between them.
	 */
	initialProjects: MakeCodeProject[];
	/**
	 * Toolbox filters (hidden categories / blocks). MakeCode only takes them on
	 * `workspacesync`, i.e. at iframe boot; to change them, remount the iframe.
	 * Leave it unset for no filters: an empty object is not a no-op in pxt.
	 */
	filters?: ProjectFilters;
	/** Called whenever MakeCode saves the workspace. */
	onWorkspaceSave: (project: MakeCodeProject) => void;
	/** Called when the editor content is first ready. */
	onEditorReady?: () => void;
	/** Called when the controller=2 sync completes (workspaceLoaded). */
	onWorkspaceLoaded?: () => void;
	/**
	 * Called when the user finishes a tutorial with its last "Done" — pxt's
	 * `tutorialevent` "completed", carrying the header id of the project the
	 * tutorial ran in.
	 */
	onTutorialCompleted?: (projectHeaderId: string) => void;
	/** Fired before `onDownload`; return false to cancel the download. */
	beforeFlash?: (download: MakeCodeDownload) => boolean | void;
	/** MakeCode's Download button: hand the hex to the connected mini. */
	onDownload: (download: MakeCodeDownload) => void;
	/**
	 * "Download as file". In controller=2 pxt does NOT write the file itself —
	 * it posts a `{ save, name }` message and leaves it to the host, so without
	 * this handler the menu entry appears dead.
	 */
	onSave: (download: MakeCodeDownload) => void;
	/**
	 * Last word on the file name a compiled hex is downloaded under (both
	 * `onDownload` and `onSave`). pxt derives its name from the project's own
	 * header name, which a host may only sync into the iframe at workspacesync —
	 * so the host, which always knows the current program title, gets to correct
	 * it. Identity when unset.
	 */
	resolveDownloadName?: (pxtName: string) => string;
	/** Optional log tag prefix. */
	tag?: string;
}

export function createMakeCodeDriver(opts: CreateDriverOptions): DriverHandle {
	const tag = opts.tag ?? '[makecode]';
	let pending: MakeCodeProject[] = opts.initialProjects.slice();

	// Never let a broken name resolver break the download itself — fall back to
	// whatever pxt proposed.
	const resolveName = (pxtName: string): string => {
		try {
			return opts.resolveDownloadName?.(pxtName) || pxtName;
		} catch (err) {
			console.warn(tag, 'resolveDownloadName failed', err);
			return pxtName;
		}
	};

	const driver = new MakeCodeFrameDriver(
		{
			controllerId: opts.controllerId,
			filters: opts.filters,
			initialProjects: async () => {
				console.log(tag, 'initialProjects requested', { count: pending.length });
				return pending.slice();
			},
			onEditorContentLoaded: () => {
				console.log(tag, 'onEditorContentLoaded');
				opts.onEditorReady?.();
			},
			onWorkspaceLoaded: () => {
				console.log(tag, 'onWorkspaceLoaded — controller=2 sync complete');
				opts.onWorkspaceLoaded?.();
			},
			onWorkspaceSave: (ev) => {
				if (!ev.project) return;
				opts.onWorkspaceSave(ev.project);
			},
			onTutorialEvent: (ev) => {
				if (ev.tutorialEvent !== 'completed') return;
				console.log(tag, 'onTutorialEvent completed', { headerId: ev.projectHeaderId });
				opts.onTutorialCompleted?.(String(ev.projectHeaderId || '').trim());
			},
			onDownload: (d) => {
				const name = resolveName(d.name);
				console.log(tag, 'onDownload', { name, pxtName: d.name, hexLen: d.hex?.length });
				if (opts.beforeFlash?.({ ...d, name }) === false) return;
				opts.onDownload({ ...d, name });
			},
			onSave: (s) => {
				const name = resolveName(s.name);
				console.log(tag, 'onSave', { name, pxtName: s.name, hexLen: s.hex?.length });
				opts.onSave({ ...s, name });
			}
		},
		() => opts.iframe
	);

	driver.initialize();

	return {
		driver,
		setPendingProjects: (projects) => {
			pending = projects.slice();
		},
		dispose: () => {
			try {
				driver.dispose();
			} catch {
				/* ignore */
			}
		}
	};
}

export type { MakeCodeProject, ProjectFilters, ShareResult };
