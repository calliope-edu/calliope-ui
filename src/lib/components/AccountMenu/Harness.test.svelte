<script lang="ts">
	import MenuItem from '../Menu/MenuItem.svelte';
	import AccountMenu from './AccountMenu.svelte';

	let {
		name,
		swatch,
		fill,
		onSignOut
	}: { name?: string; swatch?: string; fill?: boolean; onSignOut?: () => void } = $props();
</script>

<AccountMenu {name} {swatch} {fill} label="Konto">
	<MenuItem onSelect={onSignOut}>Abmelden</MenuItem>
</AccountMenu>
