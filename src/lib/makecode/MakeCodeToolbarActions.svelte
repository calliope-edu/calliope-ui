<script lang="ts">
	/**
	 * The right-hand group of the MakeCode bar: Share, the project's extensions
	 * and the Calliope mini revision. Renders the controls only, without a
	 * container, so they fall into whatever row holds them: `MakeCodeToolbar`'s
	 * own bar or a host's (Campus' EditorHeader).
	 *
	 * The bar buttons take their fill from the surface they stand on: put them
	 * in a container with `data-surface` (and `data-theme` for a dark bar).
	 */
	import Button from '../components/Button/Button.svelte';
	import IconButton from '../components/IconButton/IconButton.svelte';
	import Menu from '../components/Menu/Menu.svelte';
	import MenuGroup from '../components/Menu/MenuGroup.svelte';
	import MenuItem from '../components/Menu/MenuItem.svelte';
	import MenuRadioGroup from '../components/Menu/MenuRadioGroup.svelte';
	import MenuRadioItem from '../components/Menu/MenuRadioItem.svelte';
	import MenuSeparator from '../components/Menu/MenuSeparator.svelte';
	import Popover from '../components/Popover/Popover.svelte';
	import { extensionGitHubUrl, extensionHeading, parseExtensionVersion } from './extensions.js';
	import { mergeMakeCodeLabels, type MakeCodeLabels } from './labels.js';
	import type { CalliopeHardwareVersion, MakeCodeExtension } from './types.js';

	const VERSIONS: CalliopeHardwareVersion[] = [1, 2, 3];

	let {
		currentVersion = 3,
		extensions = [],
		showExtensions = true,
		showVersionSelector = true,
		showShare = true,
		sharing = false,
		buttons = 'bar',
		extensionsView = 'popover',
		labels: labelOverrides,
		onVersionChange,
		onExtensionRemoved,
		onAddExtension,
		onShare
	}: {
		currentVersion?: number;
		extensions?: MakeCodeExtension[];
		showExtensions?: boolean;
		showVersionSelector?: boolean;
		/** Share shows only with an `onShare` handler. */
		showShare?: boolean;
		sharing?: boolean;
		/** `bar`: the editor-bar buttons; `outline`: calliope-ui's small secondary buttons. */
		buttons?: 'bar' | 'outline';
		/**
		 * How the extensions open: `popover`, a panel listing them with icon
		 * buttons, or `menu`, a menu with a group per extension (Campus).
		 */
		extensionsView?: 'popover' | 'menu';
		labels?: Partial<MakeCodeLabels>;
		onVersionChange?: (version: CalliopeHardwareVersion) => void;
		onExtensionRemoved?: (extensionId: string) => void;
		/**
		 * Set while MakeCode's toolbox has no Extensions button of its own: the
		 * extensions menu then offers to open MakeCode's extensions dialog.
		 * Only with `extensionsView: 'menu'`.
		 */
		onAddExtension?: () => void;
		onShare?: () => void;
	} = $props();

	const l = $derived(mergeMakeCodeLabels(labelOverrides));
	const extensionsCount = $derived(extensions?.length ?? 0);
	const buttonVariant = $derived(buttons === 'bar' ? 'bar' : 'secondary');
	const buttonSize = $derived(buttons === 'bar' ? 'm' : 's');

	function openGitHub(url: string) {
		window.open(url, '_blank', 'noopener');
	}
</script>

{#if showShare && onShare}
	<IconButton
		icon="share"
		label={sharing ? l.sharingInProgress : l.shareProgram}
		variant={buttonVariant}
		size={buttonSize}
		loading={sharing}
		onclick={() => onShare?.()}
	/>
{/if}

{#if showExtensions && extensionsView === 'menu'}
	<Menu align="end">
		{#snippet trigger({ props })}
			<Button
				{...props}
				variant={buttonVariant}
				size={buttonSize}
				iconEnd="chevron-down"
				title={l.extensions}
			>
				{l.extensionsCount(extensionsCount)}
			</Button>
		{/snippet}

		{#if extensionsCount === 0}
			<MenuGroup label={l.extensionsInstalled}>
				<MenuItem disabled>{l.noExtensionsAdded}</MenuItem>
			</MenuGroup>
		{:else}
			{#each extensions as extension, index (extension.id)}
				{@const githubUrl = extensionGitHubUrl(extension.version ?? '')}
				{#if index > 0}
					<MenuSeparator />
				{/if}
				<MenuGroup label={extensionHeading(extension)}>
					{#if githubUrl}
						<MenuItem onSelect={() => openGitHub(githubUrl)}>{l.openOnGithub}</MenuItem>
					{/if}
					{#if onExtensionRemoved}
						<MenuItem tone="negative" onSelect={() => onExtensionRemoved?.(extension.id)}>
							{l.removeExtension}
						</MenuItem>
					{/if}
				</MenuGroup>
			{/each}
		{/if}
		{#if onAddExtension}
			<MenuSeparator />
			<MenuItem onSelect={() => onAddExtension?.()}>{l.addExtension}</MenuItem>
		{/if}
	</Menu>
{:else if showExtensions}
	<Popover title={l.extensions} side="bottom" align="end" size="l">
		{#snippet trigger({ props })}
			<Button
				{...props}
				variant={buttonVariant}
				size={buttonSize}
				iconEnd="chevron-down"
				title={l.extensions}
			>
				{l.extensionsCount(extensionsCount)}
			</Button>
		{/snippet}

		{#if extensionsCount === 0}
			<p class="no-extensions">{l.noExtensionsAdded}</p>
		{:else}
			<ul class="extension-list">
				{#each extensions as extension (extension.id)}
					{@const githubUrl = extensionGitHubUrl(extension.version ?? '')}
					<li class="extension-item">
						<div class="extension-info">
							<span class="extension-name">{extension.name || extension.id}</span>
							{#if extension.version}
								{@const versionInfo = parseExtensionVersion(extension.version)}
								{#if versionInfo.type === 'github'}
									<span class="extension-version">
										<span class="maintainer">{versionInfo.maintainer}</span
										>/{versionInfo.repo}{#if versionInfo.commit}#{versionInfo.commit}{/if}
									</span>
								{:else}
									<span class="extension-version">{versionInfo.formatted}</span>
								{/if}
							{/if}
						</div>
						{#if githubUrl}
							<IconButton
								icon="external-link"
								label={l.openOnGithub}
								size="s"
								onclick={() => openGitHub(githubUrl)}
							/>
						{/if}
						{#if onExtensionRemoved}
							<IconButton
								icon="delete"
								label={l.removeExtension}
								size="s"
								onclick={() => onExtensionRemoved?.(extension.id)}
							/>
						{/if}
					</li>
				{/each}
			</ul>
		{/if}
	</Popover>
{/if}

{#if showVersionSelector}
	<Menu align="end">
		{#snippet trigger({ props })}
			<Button
				{...props}
				variant={buttonVariant}
				size={buttonSize}
				iconEnd="chevron-down"
				title={l.calliopeMiniVersion}
			>
				{l.calliopeMiniVersionLabel(currentVersion)}
			</Button>
		{/snippet}
		<MenuRadioGroup
			label={l.calliopeMiniVersion}
			value={String(currentVersion)}
			onValueChange={(v) => onVersionChange?.(Number(v) as CalliopeHardwareVersion)}
		>
			{#each VERSIONS as version (version)}
				<MenuRadioItem value={String(version)}>{l.calliopeMiniVersionLabel(version)}</MenuRadioItem>
			{/each}
		</MenuRadioGroup>
	</Menu>
{/if}

<style>
	.no-extensions {
		margin: 0;
		color: var(--cui-text-muted);
		font-size: var(--cui-typography-label-font-size);
	}

	.extension-list {
		display: flex;
		flex-direction: column;
		gap: var(--cui-space-1);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.extension-item {
		display: flex;
		align-items: center;
		gap: var(--cui-space-1);
	}

	.extension-info {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: var(--cui-space-0-5);
		min-width: 0;
	}

	.extension-name {
		font-size: var(--cui-typography-label-font-size);
		font-weight: var(--cui-font-weight-medium);
	}

	.extension-version {
		overflow: hidden;
		color: var(--cui-text-muted);
		font-family: var(--cui-typography-code-font-family);
		font-size: var(--cui-typography-caption-font-size);
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.extension-version .maintainer {
		font-weight: var(--cui-font-weight-semibold);
	}
</style>
