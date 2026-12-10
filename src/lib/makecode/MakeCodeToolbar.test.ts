import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import MakeCodeToolbar from './MakeCodeToolbar.svelte';
import type { MakeCodeExtension } from './types.js';

const extensions: MakeCodeExtension[] = [
	{
		id: 'iot',
		name: 'iot',
		version: 'github:calliope-edu/pxt-iot#af260ea5717ba64e50e1dc77f411fb4'
	},
	{ id: 'neopixel', version: '*' }
];

describe('MakeCodeToolbar', () => {
	it('switches the language', async () => {
		const onModeChange = vi.fn();
		render(MakeCodeToolbar, { onModeChange });
		expect(screen.getByRole('radiogroup', { name: 'Programmiermodus' })).toBeInTheDocument();
		await userEvent.click(screen.getByRole('radio', { name: 'Python' }));
		expect(onModeChange).toHaveBeenCalledWith('python');
	});

	it('takes the host texts', () => {
		render(MakeCodeToolbar, {
			onModeChange: () => {},
			onShare: () => {},
			extensions,
			labels: {
				programmingMode: 'Programming mode',
				modeBlocks: 'Blocks',
				shareProgram: 'Share program',
				extensionsCount: (n: number) => `${n} extensions`,
				calliopeMiniVersionLabel: (v: number) => `mini ${v}`
			}
		});
		expect(screen.getByRole('radiogroup', { name: 'Programming mode' })).toBeInTheDocument();
		expect(screen.getByRole('radio', { name: 'Blocks' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Share program' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: '2 extensions' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'mini 3' })).toBeInTheDocument();
	});

	it('shows Share only with a handler and calls it', async () => {
		const onShare = vi.fn();
		const { unmount } = render(MakeCodeToolbar, { onModeChange: () => {} });
		expect(screen.queryByRole('button', { name: 'Programm teilen' })).toBeNull();
		unmount();
		render(MakeCodeToolbar, { onModeChange: () => {}, onShare });
		await userEvent.click(screen.getByRole('button', { name: 'Programm teilen' }));
		expect(onShare).toHaveBeenCalledOnce();
	});

	it('picks the Calliope mini revision', async () => {
		const onVersionChange = vi.fn();
		render(MakeCodeToolbar, { onModeChange: () => {}, onVersionChange, currentVersion: 3 });
		await userEvent.click(screen.getByRole('button', { name: 'Calliope mini 3' }));
		await userEvent.click(await screen.findByRole('menuitemradio', { name: 'Calliope mini 2' }));
		expect(onVersionChange).toHaveBeenCalledWith(2);
	});

	it('lists the extensions in a popover and removes one', async () => {
		const onExtensionRemoved = vi.fn();
		render(MakeCodeToolbar, { onModeChange: () => {}, extensions, onExtensionRemoved });
		await userEvent.click(screen.getByRole('button', { name: '2 Erweiterungen' }));
		const panel = await screen.findByRole('dialog', { name: 'Erweiterungen' });
		expect(panel).toHaveTextContent('calliope-edu/pxt-iot#af260ea5717b');
		expect(panel).toHaveTextContent('latest');
		await userEvent.click(screen.getAllByRole('button', { name: 'Erweiterung entfernen' })[1]);
		expect(onExtensionRemoved).toHaveBeenCalledWith('neopixel');
	});

	it('lists the extensions in a menu, with "add" when the host offers it', async () => {
		const onExtensionRemoved = vi.fn();
		const onAddExtension = vi.fn();
		render(MakeCodeToolbar, {
			onModeChange: () => {},
			extensions,
			extensionsView: 'menu',
			onExtensionRemoved,
			onAddExtension
		});
		await userEvent.click(screen.getByRole('button', { name: '2 Erweiterungen' }));
		const menu = await screen.findByRole('menu');
		expect(menu).toHaveTextContent('iot · calliope-edu/pxt-iot #af260ea5717b');
		expect(screen.getAllByRole('menuitem', { name: 'Auf GitHub öffnen' })).toHaveLength(1);
		await userEvent.click(screen.getAllByRole('menuitem', { name: 'Erweiterung entfernen' })[0]);
		expect(onExtensionRemoved).toHaveBeenCalledWith('iot');
		await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());

		await userEvent.click(screen.getByRole('button', { name: '2 Erweiterungen' }));
		await userEvent.click(await screen.findByRole('menuitem', { name: 'Erweiterung hinzufügen' }));
		expect(onAddExtension).toHaveBeenCalledOnce();
	});

	it('says so when a project has no extensions', async () => {
		render(MakeCodeToolbar, { onModeChange: () => {}, extensionsView: 'menu' });
		await userEvent.click(screen.getByRole('button', { name: '0 Erweiterungen' }));
		expect(
			await screen.findByRole('menuitem', { name: 'Keine Erweiterungen hinzugefügt' })
		).toHaveAttribute('aria-disabled', 'true');
	});

	it('hides the extensions and the revision on request', () => {
		render(MakeCodeToolbar, {
			onModeChange: () => {},
			showExtensions: false,
			showVersionSelector: false
		});
		expect(screen.queryByRole('button', { name: /Erweiterungen/ })).toBeNull();
		expect(screen.queryByRole('button', { name: /Calliope mini/ })).toBeNull();
	});
});
