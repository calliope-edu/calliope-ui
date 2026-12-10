<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Button from '../components/Button/Button.svelte';
	import MakeCodeModeSwitch from './MakeCodeModeSwitch.svelte';
	import MakeCodeShareModal from './MakeCodeShareModal.svelte';
	import MakeCodeToolbar from './MakeCodeToolbar.svelte';
	import MakeCodeToolbarActions from './MakeCodeToolbarActions.svelte';
	import type { MakeCodeExtension, MakeCodeMode } from './types.js';

	/*
	 * `@calliope-edu/ui/makecode`: the bar above an embedded MakeCode editor and
	 * its share dialog, used by Campus and Teachable.
	 */
	const { Story } = defineMeta({
		title: 'MakeCode/MakeCodeToolbar',
		component: MakeCodeToolbar,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		args: {
			modeSwitch: 'bar',
			surface: 'subtle',
			buttons: 'bar',
			extensionsView: 'popover',
			theme: 'inherit'
		},
		argTypes: {
			modeSwitch: { control: 'inline-radio', options: ['bar', 'pill', 'frame'] },
			surface: { control: 'inline-radio', options: ['subtle', 'default'] },
			buttons: { control: 'inline-radio', options: ['bar', 'outline'] },
			extensionsView: { control: 'inline-radio', options: ['popover', 'menu'] },
			theme: { control: 'inline-radio', options: ['inherit', 'light', 'dark'] }
		}
	});

	const sampleExtensions: MakeCodeExtension[] = [
		{ id: 'iot', name: 'iot', version: 'github:calliope-edu/pxt-iot#af260ea5717ba64e50e1dc77' },
		{ id: 'neopixel', name: 'neopixel', version: '*' }
	];
</script>

<script lang="ts">
	let mode = $state<MakeCodeMode>('blocks');
	let version = $state(3);
	let extensions = $state(sampleExtensions);
	let sharing = $state(false);
	let shareOpen = $state(false);

	function share() {
		sharing = true;
		shareOpen = true;
		setTimeout(() => (sharing = false), 1200);
	}

	function remove(id: string) {
		extensions = extensions.filter((e) => e.id !== id);
	}
</script>

<Story name="Spielwiese">
	{#snippet template(args)}
		<MakeCodeToolbar
			{...args}
			currentMode={mode}
			currentVersion={version}
			{extensions}
			{sharing}
			onModeChange={(m) => (mode = m)}
			onVersionChange={(v) => (version = v)}
			onExtensionRemoved={remove}
			onAddExtension={() => {}}
			onShare={share}
		/>
		<MakeCodeShareModal
			open={shareOpen}
			loading={sharing}
			result={sharing ? null : { url: 'https://makecode.calliope.cc/_abc123' }}
			programName="Ampel"
			onClose={() => (shareOpen = false)}
		/>
	{/snippet}
</Story>

<Story name="In einer eigenen Leiste" asChild>
	<div class="page">
		<p class="note">
			Campus setzt die Teile in seinen EditorHeader: <code>MakeCodeModeSwitch</code> (Pille) in die
			Mitte, <code>MakeCodeToolbarActions</code> (Menü-Ansicht) nach rechts, in einem
			<code>data-theme="dark"</code>-Bereich, damit die Leisten-Buttons auf der dunklen Leiste
			stehen.
		</p>
		<header class="host-bar">
			<span class="title">Ampel</span>
			<MakeCodeModeSwitch
				currentMode={mode}
				variant="pill"
				size="l"
				onModeChange={(m) => (mode = m)}
			/>
			<div class="end" data-theme="dark" data-surface="subtle">
				<MakeCodeToolbarActions
					currentVersion={version}
					{extensions}
					extensionsView="menu"
					onVersionChange={(v) => (version = v)}
					onExtensionRemoved={remove}
					onShare={() => {}}
				/>
				<Button variant="bar">IoT-Projekt</Button>
			</div>
		</header>
	</div>
</Story>

<style>
	.page {
		padding: var(--cui-space-4);
	}

	.note {
		max-width: 60ch;
	}

	.host-bar {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto minmax(min-content, 1fr);
		align-items: center;
		gap: var(--cui-space-4);
		padding: var(--cui-space-2) var(--cui-space-4);
		background: hsl(210 3% 20%);
		color: white;
	}

	.end {
		display: flex;
		justify-content: flex-end;
		gap: var(--cui-space-2);
		background: transparent;
	}
</style>
