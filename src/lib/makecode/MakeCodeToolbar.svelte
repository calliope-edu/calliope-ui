<script lang="ts">
	/**
	 * Top-attached bar above an embedded MakeCode editor: the language switch in
	 * the middle (`MakeCodeModeSwitch`), Share, extensions and the Calliope mini
	 * revision on the right (`MakeCodeToolbarActions`).
	 *
	 * A host with a bar of its own (Campus' EditorHeader, shared with its IoT
	 * view) places the two parts there instead of using this bar. Colours come
	 * from `--cui-*` tokens, so the bar follows the surrounding theme (`theme`
	 * pins it), and every string is overridable through `labels`.
	 */
	import type { Snippet } from 'svelte';
	import MakeCodeModeSwitch from './MakeCodeModeSwitch.svelte';
	import MakeCodeToolbarActions from './MakeCodeToolbarActions.svelte';
	import type { MakeCodeLabels } from './labels.js';
	import type { CalliopeHardwareVersion, MakeCodeExtension, MakeCodeMode } from './types.js';

	let {
		currentMode = 'blocks',
		currentVersion = 3,
		extensions = [],
		showExtensions = true,
		showVersionSelector = true,
		showShare = true,
		sharing = false,
		theme = 'inherit',
		modeSwitch = 'bar',
		surface = 'subtle',
		buttons = 'bar',
		extensionsView = 'popover',
		labels,
		onModeChange,
		onVersionChange,
		onExtensionRemoved,
		onAddExtension,
		onShare,
		barLeftExtra,
		barRightExtra
	}: {
		currentMode?: MakeCodeMode;
		currentVersion?: number;
		extensions?: MakeCodeExtension[];
		showExtensions?: boolean;
		showVersionSelector?: boolean;
		showShare?: boolean;
		sharing?: boolean;
		/** calliope-ui theme of the bar (`data-theme`); `inherit` follows the page. */
		theme?: 'light' | 'dark' | 'inherit';
		/** Look of the mode switch (calliope-ui SegmentedControl variant): `bar`
		 *  (the default; in the bar buttons' fill, so it stands off the bar like
		 *  them), `pill` (Campus' black view switch) or `frame`. */
		modeSwitch?: 'pill' | 'frame' | 'bar';
		/** The surface the bar paints (calliope-ui `data-surface`): `subtle` (grey
		 *  in the light theme, dark grey in the dark one; the default) or
		 *  `default` (white / black). The bar controls take the other neutral:
		 *  white on grey, grey on white, black on dark grey, dark grey on black. */
		surface?: 'subtle' | 'default';
		/** Look of Share, extensions and revision: `bar`, Campus' editor-bar
		 *  buttons (the default), or `outline`, calliope-ui's secondary buttons. */
		buttons?: 'bar' | 'outline';
		/** `popover` (the default) lists the extensions in a panel, `menu` in a menu. */
		extensionsView?: 'popover' | 'menu';
		labels?: Partial<MakeCodeLabels>;
		onModeChange: (mode: MakeCodeMode) => void;
		onVersionChange?: (version: CalliopeHardwareVersion) => void;
		onExtensionRemoved?: (extensionId: string) => void;
		/** See `MakeCodeToolbarActions`; needs `extensionsView: 'menu'`. */
		onAddExtension?: () => void;
		onShare?: () => void;
		/** Content of the (otherwise empty) left group. */
		barLeftExtra?: Snippet;
		/**
		 * Extra content appended to the right of the bar. Hosts use this to dock
		 * the connection widget into the toolbar.
		 */
		barRightExtra?: Snippet;
	} = $props();

	const dataTheme = $derived(theme === 'inherit' ? undefined : theme);
</script>

<!-- data-surface tells calliope-ui's bar controls which surface the bar
     paints, so they stand off it. -->
<div class="makecode-toolbar" data-theme={dataTheme} data-surface={surface}>
	<div class="bar-left">
		{@render barLeftExtra?.()}
	</div>

	<div class="bar-center">
		<MakeCodeModeSwitch {currentMode} variant={modeSwitch} size="s" {labels} {onModeChange} />
	</div>

	<div class="bar-right">
		<MakeCodeToolbarActions
			{currentVersion}
			{extensions}
			{showExtensions}
			{showVersionSelector}
			{showShare}
			{sharing}
			{buttons}
			{extensionsView}
			{labels}
			{onVersionChange}
			{onExtensionRemoved}
			{onAddExtension}
			{onShare}
		/>
		{@render barRightExtra?.()}
	</div>
</div>

<style>
	.makecode-toolbar {
		display: flex;
		flex-shrink: 0;
		align-items: center;
		gap: var(--cui-space-3);
		box-sizing: border-box;
		width: 100%;
		height: 3rem;
		padding: 0 var(--cui-space-3);
		border-bottom: var(--cui-border-width-hairline) solid var(--cui-border-subtle);
		background-color: var(--cui-surface-subtle);
		color: var(--cui-text-default);
		font-family: var(--cui-typography-body-font-family);
	}

	.makecode-toolbar[data-surface='default'] {
		background-color: var(--cui-surface-default);
	}

	.bar-left {
		display: flex;
		flex: 1 1 0;
		align-items: center;
		gap: var(--cui-space-2);
		min-width: 0;
	}

	.bar-center {
		display: flex;
		flex: 0 0 auto;
		justify-content: center;
	}

	.bar-right {
		display: flex;
		flex: 1 1 0;
		align-items: center;
		justify-content: flex-end;
		gap: var(--cui-space-2);
		min-width: 0;
	}

	/* On a single row the fixed-width centre switch plus the nowrap side buttons
	   overflow once space runs out, and the right group spills leftward over the
	   switch. Below this breakpoint the switch takes its own full-width row and
	   the buttons share the row below it. */
	@media (max-width: 768px) {
		.makecode-toolbar {
			flex-wrap: wrap;
			gap: var(--cui-space-2);
			height: auto;
			min-height: 3rem;
			padding: var(--cui-space-2);
		}

		.bar-center {
			flex: 1 1 100%;
			order: -1;
		}

		.bar-left {
			flex: 1 1 auto;
		}

		.bar-right {
			flex: 0 1 auto;
			flex-wrap: wrap;
		}
	}
</style>
