/**
 * The texts of the MakeCode toolbar and share dialog. The German defaults below
 * are only a fallback: every host passes its own through the `labels` prop
 * (Campus its Paraglide messages, Teachable its wuchale catalog), any subset of
 * keys at a time.
 */
export interface MakeCodeLabels {
	// Mode switch
	programmingMode: string;
	modeBlocks: string;
	modeJavaScript: string;
	modePython: string;

	// Toolbar buttons
	share: string;
	shareProgram: string;
	sharingInProgress: string;
	extensions: string;
	/** e.g. `(n) => n === 1 ? '1 Erweiterung' : \`${n} Erweiterungen\`` */
	extensionsCount: (count: number) => string;
	/** Group heading of the extensions menu while it is empty (`extensionsView: 'menu'`). */
	extensionsInstalled: string;
	noExtensionsAdded: string;
	/** Menu item that opens MakeCode's own extensions dialog (`onAddExtension`). */
	addExtension: string;
	openOnGithub: string;
	removeExtension: string;
	calliopeMiniVersion: string;
	/** e.g. `(v) => \`Calliope mini ${v}\`` */
	calliopeMiniVersionLabel: (version: number) => string;

	// Share dialog
	shareModalTitle: string;
	shareCreatingLink: string;
	shareIntroBefore: string;
	shareIntroAfter: string;
	shareThisProgram: string;
	shareLinkAria: string;
	shareCopyLink: string;
	shareLinkCopied: string;
	shareCopyFailed: string;
	shareQrAlt: string;
	/** The footer button. */
	shareClose: string;
	/** The dialog's close icon; `shareClose` when unset. */
	shareCloseDialog?: string;
	shareOpen: string;
	shareEditorNotReady: string;
	shareNoProgram: string;
	shareFailed: string;
}

export const DEFAULT_MAKECODE_LABELS: MakeCodeLabels = {
	programmingMode: 'Programmiermodus',
	modeBlocks: 'Blöcke',
	modeJavaScript: 'JavaScript',
	modePython: 'Python',

	share: 'Teilen',
	shareProgram: 'Programm teilen',
	sharingInProgress: 'Wird geteilt…',
	extensions: 'Erweiterungen',
	extensionsCount: (count) => (count === 1 ? '1 Erweiterung' : `${count} Erweiterungen`),
	extensionsInstalled: 'Installierte Erweiterungen',
	noExtensionsAdded: 'Keine Erweiterungen hinzugefügt',
	addExtension: 'Erweiterung hinzufügen',
	openOnGithub: 'Auf GitHub öffnen',
	removeExtension: 'Erweiterung entfernen',
	calliopeMiniVersion: 'Calliope mini Version',
	calliopeMiniVersionLabel: (version) => `Calliope mini ${version}`,

	shareModalTitle: 'Programm teilen',
	shareCreatingLink: 'Link wird erstellt…',
	shareIntroBefore: 'Jeder mit diesem Link kann ',
	shareIntroAfter: ' öffnen und kopieren.',
	shareThisProgram: 'dieses Programm',
	shareLinkAria: 'Link zum Programm',
	shareCopyLink: 'Link kopieren',
	shareLinkCopied: 'Link kopiert',
	shareCopyFailed: 'Kopieren fehlgeschlagen',
	shareQrAlt: 'QR-Code zum Programm',
	shareClose: 'Schließen',
	shareOpen: 'Öffnen',
	shareEditorNotReady: 'Der Editor ist noch nicht bereit. Versuche es in einem Moment erneut.',
	shareNoProgram: 'Kein Programm zum Teilen gefunden.',
	shareFailed: 'Der Link konnte nicht erstellt werden. Versuche es später erneut.'
};

export function mergeMakeCodeLabels(overrides?: Partial<MakeCodeLabels>): MakeCodeLabels {
	if (!overrides) return DEFAULT_MAKECODE_LABELS;
	return { ...DEFAULT_MAKECODE_LABELS, ...overrides };
}
