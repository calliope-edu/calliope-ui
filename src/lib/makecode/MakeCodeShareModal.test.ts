import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import MakeCodeShareModal from './MakeCodeShareModal.svelte';

const result = { url: 'https://makecode.calliope.cc/_abc123', qr: 'data:image/png;base64,AAAA' };

describe('MakeCodeShareModal', () => {
	it("shows the link, MakeCode's QR code and copies the link", async () => {
		const onCopied = vi.fn();
		const writeText = vi.fn().mockResolvedValue(undefined);
		Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
		render(MakeCodeShareModal, {
			open: true,
			result,
			programName: 'Ampel',
			onClose: () => {},
			onCopied
		});
		const dialog = screen.getByRole('dialog', { name: 'Programm teilen' });
		expect(dialog).toHaveTextContent('Jeder mit diesem Link kann Ampel öffnen und kopieren.');
		expect(screen.getByRole('textbox', { name: 'Link zum Programm' })).toHaveValue(result.url);
		expect(screen.getByRole('img', { name: 'QR-Code zum Programm' })).toHaveAttribute(
			'src',
			result.qr
		);
		await userEvent.click(screen.getByRole('button', { name: 'Link kopieren' }));
		expect(writeText).toHaveBeenCalledWith(result.url);
		expect(onCopied).toHaveBeenCalledWith('Link kopiert');
	});

	it('lets the host show the link its own way', () => {
		const link = createRawSnippet((url: () => string) => ({
			render: () => `<p data-testid="host-link">${url()}</p>`
		}));
		render(MakeCodeShareModal, { open: true, result, onClose: () => {}, link });
		expect(screen.getByTestId('host-link')).toHaveTextContent(result.url);
		expect(screen.queryByRole('textbox')).toBeNull();
		expect(screen.queryByRole('img')).toBeNull();
	});

	it('names the close icon apart from the footer button', () => {
		render(MakeCodeShareModal, {
			open: true,
			result,
			onClose: () => {},
			labels: { shareClose: 'Close', shareCloseDialog: 'Close dialog' }
		});
		expect(screen.getByRole('button', { name: 'Close dialog' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
	});

	it('shows progress and errors', () => {
		const { rerender } = render(MakeCodeShareModal, {
			open: true,
			loading: true,
			onClose: () => {}
		});
		expect(screen.getByRole('status')).toHaveTextContent('Link wird erstellt…');
		rerender({ open: true, loading: false, error: 'Der Editor ist noch nicht bereit.' });
		expect(screen.getByRole('dialog')).toHaveTextContent('Der Editor ist noch nicht bereit.');
		expect(screen.queryByRole('button', { name: 'Öffnen' })).toBeNull();
	});

	it('closes from the footer', async () => {
		const onClose = vi.fn();
		render(MakeCodeShareModal, { open: true, result, onClose });
		// The close icon and the footer button share the name without `shareCloseDialog`.
		const [, footer] = screen.getAllByRole('button', { name: 'Schließen' });
		await userEvent.click(footer);
		expect(onClose).toHaveBeenCalled();
	});
});
