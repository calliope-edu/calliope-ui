<script lang="ts">
	/**
	 * Blocks / JavaScript / Python above an embedded MakeCode editor: a
	 * `SegmentedControl` with the MakeCode labels. `MakeCodeToolbar` puts it in
	 * the middle of its bar; a host with a bar of its own (Campus' EditorHeader)
	 * places it there itself.
	 */
	import SegmentedControl, {
		type SegmentedControlSize,
		type SegmentedControlVariant,
		type SegmentedOption
	} from '../components/SegmentedControl/SegmentedControl.svelte';
	import { mergeMakeCodeLabels, type MakeCodeLabels } from './labels.js';
	import type { MakeCodeMode } from './types.js';

	let {
		currentMode = 'blocks',
		variant = 'bar',
		size = 's',
		labels: labelOverrides,
		onModeChange
	}: {
		currentMode?: MakeCodeMode;
		/** `bar` (in the bar buttons' fill), `pill` (Campus' black view switch) or `frame`. */
		variant?: SegmentedControlVariant;
		size?: SegmentedControlSize;
		labels?: Partial<MakeCodeLabels>;
		onModeChange: (mode: MakeCodeMode) => void;
	} = $props();

	const l = $derived(mergeMakeCodeLabels(labelOverrides));
	const options = $derived<SegmentedOption[]>([
		{ value: 'blocks', label: l.modeBlocks },
		{ value: 'javascript', label: l.modeJavaScript },
		{ value: 'python', label: l.modePython }
	]);
</script>

<SegmentedControl
	label={l.programmingMode}
	{variant}
	{size}
	{options}
	value={currentMode}
	onValueChange={(v) => onModeChange(v as MakeCodeMode)}
/>
