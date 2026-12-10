import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Options } from '@microbit/makecode-embed/vanilla';

const frames: { options: Options; initialize: ReturnType<typeof vi.fn> }[] = [];

vi.mock('@microbit/makecode-embed/vanilla', () => ({
	MakeCodeFrameDriver: class {
		options: Options;
		initialize = vi.fn();
		dispose = vi.fn();
		constructor(options: Options) {
			this.options = options;
			frames.push(this);
		}
	}
}));

const { createMakeCodeDriver } = await import('./driver.js');

const iframe = {} as HTMLIFrameElement;
const project = { header: { id: 'h1' }, text: { 'main.ts': '' } } as never;

function setup(extra: Partial<Parameters<typeof createMakeCodeDriver>[0]> = {}) {
	const onDownload = vi.fn();
	const onSave = vi.fn();
	const handle = createMakeCodeDriver({
		iframe,
		controllerId: 'CalliopeTest',
		initialProjects: [project],
		onWorkspaceSave: () => {},
		onDownload,
		onSave,
		...extra
	});
	return { handle, onDownload, onSave, options: frames[frames.length - 1].options };
}

describe('createMakeCodeDriver', () => {
	beforeEach(() => {
		frames.length = 0;
		vi.spyOn(console, 'log').mockImplementation(() => {});
	});

	it('initializes the frame driver with the host id and filters', () => {
		const filters = { namespaces: { radio: 0 } } as never;
		const { options } = setup({ filters });
		expect(frames[0].initialize).toHaveBeenCalledOnce();
		expect(options.controllerId).toBe('CalliopeTest');
		expect(options.filters).toBe(filters);
	});

	it('hands out the pending projects on workspacesync', async () => {
		const { handle, options } = setup();
		expect(await options.initialProjects()).toEqual([project]);
		handle.setPendingProjects([]);
		expect(await options.initialProjects()).toEqual([]);
	});

	it('routes Download and "Download as file" to the host under the resolved name', () => {
		const { onDownload, onSave, options } = setup({ resolveDownloadName: () => 'Ampel' });
		options.onDownload?.({ name: 'pxt', hex: ':00' } as never);
		options.onSave?.({ name: 'pxt', hex: ':01' } as never);
		expect(onDownload).toHaveBeenCalledWith({ name: 'Ampel', hex: ':00' });
		expect(onSave).toHaveBeenCalledWith({ name: 'Ampel', hex: ':01' });
	});

	it("keeps pxt's name when the resolver throws", () => {
		vi.spyOn(console, 'warn').mockImplementation(() => {});
		const { onDownload, options } = setup({
			resolveDownloadName: () => {
				throw new Error('boom');
			}
		});
		options.onDownload?.({ name: 'pxt', hex: ':00' } as never);
		expect(onDownload).toHaveBeenCalledWith({ name: 'pxt', hex: ':00' });
	});

	it('lets beforeFlash cancel the download', () => {
		const { onDownload, options } = setup({ beforeFlash: () => false });
		options.onDownload?.({ name: 'pxt', hex: ':00' } as never);
		expect(onDownload).not.toHaveBeenCalled();
	});

	it('reports a finished tutorial with its header id', () => {
		const onTutorialCompleted = vi.fn();
		const { options } = setup({ onTutorialCompleted });
		options.onTutorialEvent?.({ tutorialEvent: 'progress', projectHeaderId: 'h1' } as never);
		options.onTutorialEvent?.({ tutorialEvent: 'completed', projectHeaderId: ' h1 ' } as never);
		expect(onTutorialCompleted).toHaveBeenCalledExactlyOnceWith('h1');
	});
});
