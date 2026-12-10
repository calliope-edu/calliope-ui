<script lang="ts">
	/**
	 * Result of MakeCode's `shareProject()`: the public URL with a copy button
	 * and MakeCode's QR code. The editor runs with `hidemenu=1` + `controller=2`,
	 * so pxt's own share UI is hidden and the host has to present the result
	 * itself.
	 *
	 * A host that shows links its own way everywhere (Campus: its QR, the URL
	 * and "Kopieren") passes `link` instead of the field and MakeCode's QR.
	 */
	import type { Snippet } from 'svelte';
	import Button from '../components/Button/Button.svelte';
	import Dialog from '../components/Dialog/Dialog.svelte';
	import IconButton from '../components/IconButton/IconButton.svelte';
	import Spinner from '../components/Spinner/Spinner.svelte';
	import TextField from '../components/TextField/TextField.svelte';
	import { mergeMakeCodeLabels, type MakeCodeLabels } from './labels.js';

	/** What the dialog reads of MakeCode's `ShareResult`. */
	interface ShareLink {
		url: string;
		qr?: string;
	}

	let {
		open = false,
		loading = false,
		error = null,
		result = null,
		programName = '',
		labels: labelOverrides,
		link,
		onClose,
		onCopied,
		onCopyFailed
	}: {
		open?: boolean;
		loading?: boolean;
		error?: string | null;
		result?: ShareLink | null;
		programName?: string;
		labels?: Partial<MakeCodeLabels>;
		/** Replaces the link field and the QR code; gets the shared URL. */
		link?: Snippet<[string]>;
		onClose: () => void;
		/** Hosts with a toast system surface the confirmation there. */
		onCopied?: (message: string) => void;
		onCopyFailed?: (message: string) => void;
	} = $props();

	const l = $derived(mergeMakeCodeLabels(labelOverrides));

	let copied = $state(false);
	let copyResetTimer: ReturnType<typeof setTimeout> | undefined;

	async function copyUrl(): Promise<void> {
		if (!result?.url) return;
		try {
			await navigator.clipboard.writeText(result.url);
			copied = true;
			onCopied?.(l.shareLinkCopied);
			clearTimeout(copyResetTimer);
			copyResetTimer = setTimeout(() => (copied = false), 2000);
		} catch (err) {
			console.warn('[makecode] clipboard copy failed', err);
			onCopyFailed?.(l.shareCopyFailed);
		}
	}

	function openLink(): void {
		if (result?.url) window.open(result.url, '_blank', 'noopener');
	}

	$effect(() => () => clearTimeout(copyResetTimer));
</script>

{#if open}
	<Dialog
		open
		size="s"
		title={l.shareModalTitle}
		closeLabel={l.shareCloseDialog ?? l.shareClose}
		onOpenChange={(o) => {
			if (!o) onClose();
		}}
	>
		{#if loading}
			<Spinner label={l.shareCreatingLink} />
		{:else if error}
			<p class="share-error">{error}</p>
		{:else if result}
			<p class="share-intro">
				{l.shareIntroBefore}<strong>{programName || l.shareThisProgram}</strong>{l.shareIntroAfter}
			</p>

			{#if link}
				{@render link(result.url)}
			{:else}
				<TextField
					label={l.shareLinkAria}
					value={result.url}
					readonly
					onclick={(e) => e.currentTarget.select()}
				>
					{#snippet end()}
						<IconButton
							icon={copied ? 'check' : 'copy'}
							label={l.shareCopyLink}
							size="s"
							onclick={copyUrl}
						/>
					{/snippet}
				</TextField>

				{#if result.qr}
					<div class="share-qr">
						<img src={result.qr} alt={l.shareQrAlt} />
					</div>
				{/if}
			{/if}
		{/if}

		{#snippet actions()}
			<Button variant="secondary" onclick={onClose}>{l.shareClose}</Button>
			{#if result?.url}
				<Button icon="external-link" onclick={openLink}>{l.shareOpen}</Button>
			{/if}
		{/snippet}
	</Dialog>
{/if}

<style>
	.share-intro,
	.share-error {
		margin: 0 0 var(--cui-space-3);
		line-height: var(--cui-typography-prose-line-height);
	}

	.share-error {
		padding-left: var(--cui-space-3);
		border-left: 4px solid var(--cui-status-error-fill);
		color: var(--cui-text-error);
	}

	.share-qr {
		display: flex;
		justify-content: center;
		margin-top: var(--cui-space-4);
	}

	/* The QR image is dark on white by itself; a white frame keeps it
	   scannable on the dark theme too. */
	.share-qr img {
		width: 10rem;
		height: 10rem;
		padding: var(--cui-space-2);
		border: var(--cui-border-width-hairline) solid var(--cui-border-subtle);
		border-radius: var(--cui-radius-lg);
		background-color: var(--cui-palette-white);
		image-rendering: pixelated;
	}
</style>
