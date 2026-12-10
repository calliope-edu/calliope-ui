import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{At as t,Dt as n,Nt as r,Pt as i,Vt as a,Xt as o,Zt as s,bt as c,cn as l,fn as u,jt as d,lt as f,mn as p,n as m,o as h,pt as g,rt as _,sn as v,st as y,zt as b}from"./iframe-B_2mmTx9.js";import{i as x,n as S,r as C,t as w}from"./create-runtime-stories-0qQ7b6rf.js";import{i as T,n as E,r as D,t as ee}from"./Guidelines-B3-k6wrY.js";import{n as te,t as O}from"./Row-DrNbNXtZ.js";import{n as k,t as A}from"./Menu-BDk9OnyM.js";import{n as j,t as M}from"./MenuItem-DNGBTS4j.js";import{n as N,t as P}from"./MenuGroup-Drx81Ruh.js";import{i as ne,n as re,r as F,t as I}from"./MenuRadioItem-CZGZ-VaP.js";import{n as ie,t as L}from"./MenuSeparator-2FB8CYwK.js";import{n as ae,t as oe}from"./IconButton-BTVIh-O3.js";import{n as se,t as R}from"./Button-BhWYRk0v.js";function z(e,f){s(f,!0);let p=a(`–`),m=a(`name`),x=a(`de`);var S=W(),C=d(S);V(C,{name:`Spielwiese`,template:(e,t=u)=>{A(e,{get side(){return t().side},get align(){return t().align},trigger:(e,t)=>{R(e,h(()=>t?.().props,{variant:`secondary`,iconEnd:`chevron-down`,children:(e,t)=>{v();var n=g(`Aktionen`);y(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{var n=H(),r=d(n);M(r,{icon:`edit`,children:(e,t)=>{v();var n=g(`Umbenennen`);y(e,n)},$$slots:{default:!0}});var a=i(r,2);M(a,{icon:`copy`,children:(e,t)=>{v();var n=g(`Duplizieren`);y(e,n)},$$slots:{default:!0}});var o=i(a,2);L(o,{});var s=i(o,2);M(s,{icon:`delete`,tone:`negative`,children:(e,t)=>{v();var n=g(`Löschen`);y(e,n)},$$slots:{default:!0}}),y(e,n)},$$slots:{trigger:!0,default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<Menu side={args.side} align={args.align}>
	{#snippet trigger({ props })}
		<Button {...props} variant="secondary" iconEnd="chevron-down">Aktionen</Button>
	{/snippet}
	<MenuItem icon="edit">Umbenennen</MenuItem>
	<MenuItem icon="copy">Duplizieren</MenuItem>
	<MenuSeparator />
	<MenuItem icon="delete" tone="negative">Löschen</MenuItem>
</Menu>`}}});var w=i(C,2);V(w,{name:`Übersicht`,asChild:!0,parameters:{layout:`fullscreen`,__svelteCsf:{rawCode:`<ComponentPage eyebrow="Overlays" title="Menu">
	{#snippet lead()}
		Ersetzt <code>Dropdown</code> für Aktionen und Auswahlen. Der Auslöser ist ein eigener Button. Pfeiltasten,
		Pos1/Ende und Tippen eines Anfangsbuchstabens bewegen die Auswahl, Escape schließt und gibt den
		Fokus zurück.
	{/snippet}

	<section>
		<h2>Aktionen</h2>
		<p class="section-intro">
			Einträge tragen ihren Text allein. Hat kein Eintrag ein Icon, stehen die Beschriftungen
			bündig; sobald einer eins hat, rücken alle in dieselbe Spalte.
		</p>
		<Row label="Ohne Icons">
			<Menu>
				{#snippet trigger({ props })}
					<Button {...props} variant="secondary" iconEnd="chevron-down">Programm</Button>
				{/snippet}
				<MenuItem onSelect={() => (lastAction = 'Umbenennen')}>Umbenennen</MenuItem>
				<MenuItem onSelect={() => (lastAction = 'Duplizieren')}>Duplizieren</MenuItem>
				<MenuItem onSelect={() => (lastAction = 'Teilen')}>Teilen</MenuItem>
				<MenuGroup label="Exportieren">
					<MenuItem onSelect={() => (lastAction = 'Als .hex')}>Als .hex</MenuItem>
					<MenuItem onSelect={() => (lastAction = 'Als .zip')}>Als .zip</MenuItem>
				</MenuGroup>
			</Menu>
			<span class="muted">zuletzt gewählt: {lastAction}</span>
		</Row>
		<Row label="Mit Icons">
			<Menu>
				{#snippet trigger({ props })}
					<Button {...props} variant="secondary" iconEnd="chevron-down">Aktionen</Button>
				{/snippet}
				<MenuItem icon="edit" onSelect={() => (lastAction = 'Umbenennen')}>Umbenennen</MenuItem>
				<MenuItem icon="copy" onSelect={() => (lastAction = 'Duplizieren')}>Duplizieren</MenuItem>
				<MenuItem icon="download" onSelect={() => (lastAction = 'Herunterladen')}>
					Herunterladen
				</MenuItem>
				<MenuItem icon="upload" disabled>Hochladen</MenuItem>
				<MenuSeparator />
				<MenuItem icon="delete" tone="negative" onSelect={() => (lastAction = 'Löschen')}>
					Löschen
				</MenuItem>
			</Menu>
		</Row>
		<Row label="Mit IconButton">
			<Menu align="end">
				{#snippet trigger({ props })}
					<IconButton {...props} icon="more-vertical" label="Weitere Aktionen" />
				{/snippet}
				<MenuItem icon="edit">Umbenennen</MenuItem>
				<MenuItem icon="settings">Einstellungen</MenuItem>
			</Menu>
		</Row>
	</section>

	<section>
		<h2>Auswahl</h2>
		<p class="section-intro">
			Gewählt ist, was einen Haken hat (<code>menuitemradio</code>). Nie sieht eine Auswahl aus
			wie ein deaktivierter Eintrag.
		</p>
		<Row label="Sortieren">
			<Menu>
				{#snippet trigger({ props })}
					<Button {...props} variant="ghost" iconEnd="chevron-down">Sortieren</Button>
				{/snippet}
				<MenuRadioGroup label="Sortieren nach" bind:value={sort}>
					<MenuRadioItem value="name">Name</MenuRadioItem>
					<MenuRadioItem value="changed">Zuletzt geändert</MenuRadioItem>
					<MenuRadioItem value="editor">Editor</MenuRadioItem>
				</MenuRadioGroup>
			</Menu>
			<span class="muted">sort = {sort}</span>
		</Row>
		<Row label="Gruppen">
			<Menu>
				{#snippet trigger({ props })}
					<Button {...props} variant="secondary" iconEnd="chevron-down">Konto</Button>
				{/snippet}
				<MenuGroup label="Konto">
					<MenuItem icon="edit">Name ändern</MenuItem>
				</MenuGroup>
				<MenuSeparator />
				<MenuRadioGroup label="Sprache" bind:value={locale}>
					<MenuRadioItem value="de">Deutsch</MenuRadioItem>
					<MenuRadioItem value="en">English</MenuRadioItem>
				</MenuRadioGroup>
			</Menu>
		</Row>
	</section>

	<section>
		<h2>Richtlinien</h2>
		<Guidelines
			dos={[
				'Einträge als Verben („Umbenennen“), höchstens etwa sieben.',
				'Einträge in der Regel ohne Icon; ein Icon nur, wo es die Bedeutung wirklich stützt.',
				'Endgültige Einträge ans Ende, hinter einen Trenner, mit tone="negative" und ihrem Icon (auch in Menüs ohne Icons; das Icon trägt das Rot).'
			]}
			donts={[
				'Kein Menü als Tooltip oder Hinweis missbrauchen.',
				'Keine Links, Formulare oder Schalter im Menü.',
				'Keine rote Schrift für Löschen; das Icon trägt das Rot.'
			]}
			notFor={[
				'Erklärender Text beim Zeigen: Tooltip.',
				'Formularauswahl mit Label: Select (Welle 2).'
			]}
		/>
	</section>
</ComponentPage>`}},children:(e,a)=>{D(e,{eyebrow:`Overlays`,title:`Menu`,lead:e=>{v();var t=U();v(2),y(e,t)},children:(e,a)=>{var o=J(),s=d(o),u=i(t(s),4);O(u,{label:`Ohne Icons`,children:(e,t)=>{var a=G(),o=d(a);A(o,{trigger:(e,t)=>{R(e,h(()=>t?.().props,{variant:`secondary`,iconEnd:`chevron-down`,children:(e,t)=>{v();var n=g(`Programm`);y(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{var n=H(),r=d(n);M(r,{onSelect:()=>b(p,`Umbenennen`),children:(e,t)=>{v();var n=g(`Umbenennen`);y(e,n)},$$slots:{default:!0}});var a=i(r,2);M(a,{onSelect:()=>b(p,`Duplizieren`),children:(e,t)=>{v();var n=g(`Duplizieren`);y(e,n)},$$slots:{default:!0}});var o=i(a,2);M(o,{onSelect:()=>b(p,`Teilen`),children:(e,t)=>{v();var n=g(`Teilen`);y(e,n)},$$slots:{default:!0}});var s=i(o,2);P(s,{label:`Exportieren`,children:(e,t)=>{var n=W(),r=d(n);M(r,{onSelect:()=>b(p,`Als .hex`),children:(e,t)=>{v();var n=g(`Als .hex`);y(e,n)},$$slots:{default:!0}});var a=i(r,2);M(a,{onSelect:()=>b(p,`Als .zip`),children:(e,t)=>{v();var n=g(`Als .zip`);y(e,n)},$$slots:{default:!0}}),y(e,n)},$$slots:{default:!0}}),y(e,n)},$$slots:{trigger:!0,default:!0}});var s=i(o,2),l=r(s);n(()=>_(l,`zuletzt gewählt: ${c(p)??``}`)),y(e,a)},$$slots:{default:!0}});var f=i(u,2);O(f,{label:`Mit Icons`,children:(e,t)=>{A(e,{trigger:(e,t)=>{R(e,h(()=>t?.().props,{variant:`secondary`,iconEnd:`chevron-down`,children:(e,t)=>{v();var n=g(`Aktionen`);y(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{var n=K(),r=d(n);M(r,{icon:`edit`,onSelect:()=>b(p,`Umbenennen`),children:(e,t)=>{v();var n=g(`Umbenennen`);y(e,n)},$$slots:{default:!0}});var a=i(r,2);M(a,{icon:`copy`,onSelect:()=>b(p,`Duplizieren`),children:(e,t)=>{v();var n=g(`Duplizieren`);y(e,n)},$$slots:{default:!0}});var o=i(a,2);M(o,{icon:`download`,onSelect:()=>b(p,`Herunterladen`),children:(e,t)=>{v();var n=g(`Herunterladen`);y(e,n)},$$slots:{default:!0}});var s=i(o,2);M(s,{icon:`upload`,disabled:!0,children:(e,t)=>{v();var n=g(`Hochladen`);y(e,n)},$$slots:{default:!0}});var c=i(s,2);L(c,{});var l=i(c,2);M(l,{icon:`delete`,tone:`negative`,onSelect:()=>b(p,`Löschen`),children:(e,t)=>{v();var n=g(`Löschen`);y(e,n)},$$slots:{default:!0}}),y(e,n)},$$slots:{trigger:!0,default:!0}})},$$slots:{default:!0}});var S=i(f,2);O(S,{label:`Mit IconButton`,children:(e,t)=>{A(e,{align:`end`,trigger:(e,t)=>{oe(e,h(()=>t?.().props,{icon:`more-vertical`,label:`Weitere Aktionen`}))},children:(e,t)=>{var n=W(),r=d(n);M(r,{icon:`edit`,children:(e,t)=>{v();var n=g(`Umbenennen`);y(e,n)},$$slots:{default:!0}});var a=i(r,2);M(a,{icon:`settings`,children:(e,t)=>{v();var n=g(`Einstellungen`);y(e,n)},$$slots:{default:!0}}),y(e,n)},$$slots:{trigger:!0,default:!0}})},$$slots:{default:!0}}),l(s);var C=i(s,2),w=i(t(C),4);O(w,{label:`Sortieren`,children:(e,t)=>{var a=G(),o=d(a);A(o,{trigger:(e,t)=>{R(e,h(()=>t?.().props,{variant:`ghost`,iconEnd:`chevron-down`,children:(e,t)=>{v();var n=g(`Sortieren`);y(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{F(e,{label:`Sortieren nach`,get value(){return c(m)},set value(e){b(m,e,!0)},children:(e,t)=>{var n=q(),r=d(n);I(r,{value:`name`,children:(e,t)=>{v();var n=g(`Name`);y(e,n)},$$slots:{default:!0}});var a=i(r,2);I(a,{value:`changed`,children:(e,t)=>{v();var n=g(`Zuletzt geändert`);y(e,n)},$$slots:{default:!0}});var o=i(a,2);I(o,{value:`editor`,children:(e,t)=>{v();var n=g(`Editor`);y(e,n)},$$slots:{default:!0}}),y(e,n)},$$slots:{default:!0}})},$$slots:{trigger:!0,default:!0}});var s=i(o,2),l=r(s);n(()=>_(l,`sort = ${c(m)??``}`)),y(e,a)},$$slots:{default:!0}});var T=i(w,2);O(T,{label:`Gruppen`,children:(e,t)=>{A(e,{trigger:(e,t)=>{R(e,h(()=>t?.().props,{variant:`secondary`,iconEnd:`chevron-down`,children:(e,t)=>{v();var n=g(`Konto`);y(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{var n=q(),r=d(n);P(r,{label:`Konto`,children:(e,t)=>{M(e,{icon:`edit`,children:(e,t)=>{v();var n=g(`Name ändern`);y(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}});var a=i(r,2);L(a,{});var o=i(a,2);F(o,{label:`Sprache`,get value(){return c(x)},set value(e){b(x,e,!0)},children:(e,t)=>{var n=W(),r=d(n);I(r,{value:`de`,children:(e,t)=>{v();var n=g(`Deutsch`);y(e,n)},$$slots:{default:!0}});var a=i(r,2);I(a,{value:`en`,children:(e,t)=>{v();var n=g(`English`);y(e,n)},$$slots:{default:!0}}),y(e,n)},$$slots:{default:!0}}),y(e,n)},$$slots:{trigger:!0,default:!0}})},$$slots:{default:!0}}),l(C);var E=i(C,2),D=i(t(E),2);ee(D,{dos:[`Einträge als Verben („Umbenennen“), höchstens etwa sieben.`,`Einträge in der Regel ohne Icon; ein Icon nur, wo es die Bedeutung wirklich stützt.`,`Endgültige Einträge ans Ende, hinter einen Trenner, mit tone="negative" und ihrem Icon (auch in Menüs ohne Icons; das Icon trägt das Rot).`],donts:[`Kein Menü als Tooltip oder Hinweis missbrauchen.`,`Keine Links, Formulare oder Schalter im Menü.`,`Keine rote Schrift für Löschen; das Icon trägt das Rot.`],notFor:[`Erklärender Text beim Zeigen: Tooltip.`,`Formularauswahl mit Label: Select (Welle 2).`]}),l(E),y(e,o)},$$slots:{lead:!0,default:!0}})},$$slots:{default:!0}}),y(e,S),o()}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{p(),x(),T(),E(),te(),se(),ae(),k(),N(),j(),ne(),re(),ie(),m(),S(),B={title:`Overlays/Menu`,component:A,tags:[`autodocs`],parameters:{layout:`padded`},args:{side:`bottom`,align:`start`},argTypes:{side:{control:`inline-radio`,options:[`top`,`right`,`bottom`,`left`]},align:{control:`inline-radio`,options:[`start`,`center`,`end`]}}},{Story:V}=C(B),H=f(`<!> <!> <!> <!>`,1),U=f(`Ersetzt <code>Dropdown</code> für Aktionen und Auswahlen. Der Auslöser ist ein eigener Button. Pfeiltasten,
			Pos1/Ende und Tippen eines Anfangsbuchstabens bewegen die Auswahl, Escape schließt und gibt den
			Fokus zurück.`,1),W=f(`<!> <!>`,1),G=f(`<!> <span class="muted"> </span>`,1),K=f(`<!> <!> <!> <!> <!> <!>`,1),q=f(`<!> <!> <!>`,1),J=f(`<section><h2>Aktionen</h2> <p class="section-intro">Einträge tragen ihren Text allein. Hat kein Eintrag ein Icon, stehen die Beschriftungen
				bündig; sobald einer eins hat, rücken alle in dieselbe Spalte.</p> <!> <!> <!></section> <section><h2>Auswahl</h2> <p class="section-intro">Gewählt ist, was einen Haken hat (<code>menuitemradio</code>). Nie sieht eine Auswahl aus
				wie ein deaktivierter Eintrag.</p> <!> <!></section> <section><h2>Richtlinien</h2> <!></section>`,1),z.__docgen={data:[],name:`Menu.stories.svelte`},Y=w(z,B),X=[`Spielwiese`,`Übersicht`],Z={...Y.Spielwiese,tags:[`svelte-csf-v5`]},Q={...Y.Übersicht,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Spielwiese,X as __namedExportsOrder,B as default,Q as Übersicht};