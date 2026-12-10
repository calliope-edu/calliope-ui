/**
 * MakeCode host parts shared by the Calliope apps (Campus, Teachable): the bar
 * above an embedded makecode.calliope.cc editor, its share dialog and the
 * controller=2 frame driver.
 *
 * Imported as `@calliope-edu/ui/makecode`, so the main entry stays free of the
 * optional `@microbit/makecode-embed` peer dependency: apps that embed no
 * MakeCode never pull it in. The app keeps its own program storage, the
 * connection to the mini (`onDownload` / `onSave`) and its texts (`labels`).
 */

export {
	createMakeCodeDriver,
	type CreateDriverOptions,
	type DriverHandle,
	type MakeCodeDownload,
	type MakeCodeProject,
	type ProjectFilters,
	type ShareResult
} from './driver.js';

export type { CalliopeHardwareVersion, MakeCodeExtension, MakeCodeMode } from './types.js';

export {
	extensionGitHubUrl,
	extensionHeading,
	parseExtensionVersion,
	type ParsedExtensionVersion
} from './extensions.js';

export { DEFAULT_MAKECODE_LABELS, mergeMakeCodeLabels, type MakeCodeLabels } from './labels.js';

export { default as MakeCodeToolbar } from './MakeCodeToolbar.svelte';
export { default as MakeCodeModeSwitch } from './MakeCodeModeSwitch.svelte';
export { default as MakeCodeToolbarActions } from './MakeCodeToolbarActions.svelte';
export { default as MakeCodeShareModal } from './MakeCodeShareModal.svelte';
