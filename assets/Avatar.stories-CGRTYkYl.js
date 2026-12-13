import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{At as t,Pt as n,Xt as r,Zt as i,cn as a,jt as o,lt as s,mn as c,n as l,sn as u,st as d}from"./iframe-BpAvHqFB.js";import{i as f,n as p,r as m,t as h}from"./create-runtime-stories-uufukVkh.js";import{i as g,n as _,r as v,t as ee}from"./Guidelines-BF0YpsYN.js";import{n as y,t as b}from"./Row-R82K2zXN.js";import{n as x,t as S}from"./Avatar-C148f-4z.js";import{n as C,t as w}from"./StatusDot-RCaX0mFh.js";function T(e,s){i(s,!0);var c=A(),l=o(c);O(l,{name:`Spielwiese`,parameters:{__svelteCsf:{rawCode:`<Avatar {...args} />`}}});var f=n(l,2);O(f,{name:`Übersicht`,asChild:!0,parameters:{layout:`fullscreen`,__svelteCsf:{rawCode:`<ComponentPage eyebrow="Primitives" title="Avatar">
	{#snippet lead()}
		Bild oder Initialen einer Person. Die Fläche ist im Normalfall für alle gleich neutral: Farbe
		trägt in Calliope Status und Identität. Wo Personen sich an ihrer Farbe erkennen (Campus:
		Nutzerliste, Chat), füllt <code>fill</code> den Avatar mit ihrer Farbe. Ersetzt
		<code>UserAvatar</code>.
	{/snippet}

	<section>
		<h2>Größen</h2>
		<Row label="s · 24px">
			<Avatar name="Mia Schneider" size="s" />
			<Avatar name="Ada" size="s" />
		</Row>
		<Row label="m · 32px">
			<Avatar name="Mia Schneider" size="m" />
			<Avatar name="Ada" size="m" />
		</Row>
		<Row label="l · 40px">
			<Avatar name="Mia Schneider" size="l" />
			<Avatar name="Ada" size="l" />
		</Row>
		<Row label="xl · 64px">
			<Avatar name="Mia Schneider" size="xl" />
			<Avatar name="Ada" size="xl" />
		</Row>
	</section>

	<section>
		<h2>Inhalt</h2>
		<Row label="Initialen">
			<Avatar name="Mia Schneider" />
			<Avatar name="Özlem Çelik" />
			<Avatar name="Lena Marie von Berg" />
		</Row>
		<Row label="Bild">
			<Avatar name="Mia Schneider" src={picture} />
			<Avatar name="Mia Schneider" src={picture} size="xl" />
		</Row>
		<Row label="Bild lädt nicht">
			<Avatar name="Mia Schneider" src="/gibt-es-nicht.png" />
		</Row>
		<Row label="Ohne Namen">
			<Avatar />
			<Avatar size="xl" />
		</Row>
	</section>

	<section>
		<h2>Eigene Farbe als Ring</h2>
		<p class="section-intro">
			Wo eine Person schon eine Farbe hat (Cursor im gemeinsamen Editor), zeigt <code>swatch</code
			> sie als 2px-Ring. Die Fläche bleibt neutral, der Name steht daneben.
		</p>
		<div class="people">
			<span class="person"
				><Avatar name="Mia Schneider" swatch="#42C8C8" decorative />Mia Schneider</span
			>
			<span class="person"
				><Avatar name="Ada Lovelace" swatch="#E4007E" decorative />Ada Lovelace</span
			>
			<span class="person"
				><Avatar name="Max Planck" swatch="#F8C526" decorative />Max Planck</span
			>
		</div>
	</section>

	<section>
		<h2>Eigene Farbe als Fläche</h2>
		<p class="section-intro">
			Wo Personen sich an ihrer Farbe unterscheiden (Nutzerliste, Chat, Live-Wand), füllt <code
				>fill</code
			>
			den Avatar mit <code>swatch</code>. Die Initialen werden schwarz oder weiß, je nachdem, was
			auf der Farbe besser lesbar ist. Ohne <code>swatch</code> bleibt die Fläche neutral.
		</p>
		<Row label="Hell und dunkel">
			<Avatar name="Mia Schneider" swatch="#42C8C8" fill />
			<Avatar name="Ada Lovelace" swatch="#A5289B" fill />
			<Avatar name="Max Planck" swatch="#F8C526" fill />
			<Avatar name="Lena Berg" swatch="#1D8286" fill />
			<Avatar name="Özlem Çelik" swatch="#E53F4B" fill />
			<Avatar name="Tim Ott" swatch="#98F404" fill />
		</Row>
		<Row label="Größen">
			<Avatar name="Mia Schneider" swatch="#6476FD" fill size="s" />
			<Avatar name="Mia Schneider" swatch="#6476FD" fill size="m" />
			<Avatar name="Mia Schneider" swatch="#6476FD" fill size="l" />
			<Avatar name="Mia Schneider" swatch="#6476FD" fill size="xl" />
		</Row>
		<Row label="Ohne Namen, mit Bild">
			<Avatar swatch="#A5289B" fill />
			<Avatar swatch="#F8C526" fill />
			<Avatar name="Mia Schneider" src={picture} swatch="#A5289B" fill />
		</Row>
	</section>

	<section>
		<h2>In einer Teilnehmerliste</h2>
		<p class="section-intro">
			Name steht daneben, also <code>decorative</code>. Der Status kommt als StatusDot mit Wort,
			nie als Farbe oder Transparenz des Avatars.
		</p>
		<ul class="list">
			<li>
				<Avatar name="Mia Schneider" decorative /><span class="name">Mia Schneider</span>
				<StatusDot status="success" label="Online" />
			</li>
			<li>
				<Avatar name="Ada Lovelace" decorative /><span class="name">Ada Lovelace</span>
				<StatusDot status="warning" label="Wartet" />
			</li>
			<li>
				<Avatar name="Max Planck" decorative /><span class="name">Max Planck</span>
				<StatusDot status="neutral" label="Offline" />
			</li>
		</ul>
	</section>

	<section data-theme="dark" class="dark-band">
		<h2>Auf dunklen Bereichen</h2>
		<div class="people">
			<Avatar name="Mia Schneider" />
			<Avatar name="Ada" swatch="#42C8C8" />
			<Avatar name="Max Planck" swatch="#A5289B" fill />
			<Avatar />
			<Avatar name="Mia Schneider" src={picture} />
		</div>
	</section>

	<section>
		<h2>Richtlinien</h2>
		<Guidelines
			dos={[
				'name immer setzen, wenn es eine Person gibt: daraus kommen Initialen und Name für Screenreader.',
				'decorative, wenn der Name direkt daneben steht.',
				'Status und Rolle als Wort daneben (StatusDot, Badge).'
			]}
			donts={[
				'fill nur, wo die Farbe die Person ausmacht (überall dieselbe Farbe für dieselbe Person), nicht als Schmuck.',
				'Keinen Status über Transparenz oder Graustufen des Avatars zeigen.'
			]}
			notFor={['Konto-Menü im Kopf: AccountMenu (Avatar als Auslöser).']}
		/>
	</section>
</ComponentPage>`}},children:(e,r)=>{v(e,{eyebrow:`Primitives`,title:`Avatar`,lead:e=>{u();var t=k();u(4),d(e,t)},children:(e,r)=>{var i=P(),s=o(i),c=n(t(s),2);b(c,{label:`s · 24px`,children:(e,t)=>{var r=A(),i=o(r);S(i,{name:`Mia Schneider`,size:`s`});var a=n(i,2);S(a,{name:`Ada`,size:`s`}),d(e,r)},$$slots:{default:!0}});var l=n(c,2);b(l,{label:`m · 32px`,children:(e,t)=>{var r=A(),i=o(r);S(i,{name:`Mia Schneider`,size:`m`});var a=n(i,2);S(a,{name:`Ada`,size:`m`}),d(e,r)},$$slots:{default:!0}});var f=n(l,2);b(f,{label:`l · 40px`,children:(e,t)=>{var r=A(),i=o(r);S(i,{name:`Mia Schneider`,size:`l`});var a=n(i,2);S(a,{name:`Ada`,size:`l`}),d(e,r)},$$slots:{default:!0}});var p=n(f,2);b(p,{label:`xl · 64px`,children:(e,t)=>{var r=A(),i=o(r);S(i,{name:`Mia Schneider`,size:`xl`});var a=n(i,2);S(a,{name:`Ada`,size:`xl`}),d(e,r)},$$slots:{default:!0}}),a(s);var m=n(s,2),h=n(t(m),2);b(h,{label:`Initialen`,children:(e,t)=>{var r=j(),i=o(r);S(i,{name:`Mia Schneider`});var a=n(i,2);S(a,{name:`Özlem Çelik`});var s=n(a,2);S(s,{name:`Lena Marie von Berg`}),d(e,r)},$$slots:{default:!0}});var g=n(h,2);b(g,{label:`Bild`,children:(e,t)=>{var r=A(),i=o(r);S(i,{name:`Mia Schneider`,get src(){return E}});var a=n(i,2);S(a,{name:`Mia Schneider`,get src(){return E},size:`xl`}),d(e,r)},$$slots:{default:!0}});var _=n(g,2);b(_,{label:`Bild lädt nicht`,children:(e,t)=>{S(e,{name:`Mia Schneider`,src:`/gibt-es-nicht.png`})},$$slots:{default:!0}});var v=n(_,2);b(v,{label:`Ohne Namen`,children:(e,t)=>{var r=A(),i=o(r);S(i,{});var a=n(i,2);S(a,{size:`xl`}),d(e,r)},$$slots:{default:!0}}),a(m);var y=n(m,2),x=n(t(y),4),C=t(x),T=t(C);S(T,{name:`Mia Schneider`,swatch:`#42C8C8`,decorative:!0}),u(),a(C);var D=n(C,2),O=t(D);S(O,{name:`Ada Lovelace`,swatch:`#E4007E`,decorative:!0}),u(),a(D);var k=n(D,2),F=t(k);S(F,{name:`Max Planck`,swatch:`#F8C526`,decorative:!0}),u(),a(k),a(x),a(y);var I=n(y,2),L=n(t(I),4);b(L,{label:`Hell und dunkel`,children:(e,t)=>{var r=M(),i=o(r);S(i,{name:`Mia Schneider`,swatch:`#42C8C8`,fill:!0});var a=n(i,2);S(a,{name:`Ada Lovelace`,swatch:`#A5289B`,fill:!0});var s=n(a,2);S(s,{name:`Max Planck`,swatch:`#F8C526`,fill:!0});var c=n(s,2);S(c,{name:`Lena Berg`,swatch:`#1D8286`,fill:!0});var l=n(c,2);S(l,{name:`Özlem Çelik`,swatch:`#E53F4B`,fill:!0});var u=n(l,2);S(u,{name:`Tim Ott`,swatch:`#98F404`,fill:!0}),d(e,r)},$$slots:{default:!0}});var R=n(L,2);b(R,{label:`Größen`,children:(e,t)=>{var r=N(),i=o(r);S(i,{name:`Mia Schneider`,swatch:`#6476FD`,fill:!0,size:`s`});var a=n(i,2);S(a,{name:`Mia Schneider`,swatch:`#6476FD`,fill:!0,size:`m`});var s=n(a,2);S(s,{name:`Mia Schneider`,swatch:`#6476FD`,fill:!0,size:`l`});var c=n(s,2);S(c,{name:`Mia Schneider`,swatch:`#6476FD`,fill:!0,size:`xl`}),d(e,r)},$$slots:{default:!0}});var z=n(R,2);b(z,{label:`Ohne Namen, mit Bild`,children:(e,t)=>{var r=j(),i=o(r);S(i,{swatch:`#A5289B`,fill:!0});var a=n(i,2);S(a,{swatch:`#F8C526`,fill:!0});var s=n(a,2);S(s,{name:`Mia Schneider`,get src(){return E},swatch:`#A5289B`,fill:!0}),d(e,r)},$$slots:{default:!0}}),a(I);var B=n(I,2),V=n(t(B),4),H=t(V),U=t(H);S(U,{name:`Mia Schneider`,decorative:!0});var te=n(U,3);w(te,{status:`success`,label:`Online`}),a(H);var W=n(H,2),G=t(W);S(G,{name:`Ada Lovelace`,decorative:!0});var ne=n(G,3);w(ne,{status:`warning`,label:`Wartet`}),a(W);var K=n(W,2),q=t(K);S(q,{name:`Max Planck`,decorative:!0});var re=n(q,3);w(re,{status:`neutral`,label:`Offline`}),a(K),a(V),a(B);var J=n(B,2),Y=n(t(J),2),X=t(Y);S(X,{name:`Mia Schneider`});var Z=n(X,2);S(Z,{name:`Ada`,swatch:`#42C8C8`});var Q=n(Z,2);S(Q,{name:`Max Planck`,swatch:`#A5289B`,fill:!0});var $=n(Q,2);S($,{});var ie=n($,2);S(ie,{name:`Mia Schneider`,get src(){return E}}),a(Y),a(J);var ae=n(J,2),oe=n(t(ae),2);ee(oe,{dos:[`name immer setzen, wenn es eine Person gibt: daraus kommen Initialen und Name für Screenreader.`,`decorative, wenn der Name direkt daneben steht.`,`Status und Rolle als Wort daneben (StatusDot, Badge).`],donts:[`fill nur, wo die Farbe die Person ausmacht (überall dieselbe Farbe für dieselbe Person), nicht als Schmuck.`,`Keinen Status über Transparenz oder Graustufen des Avatars zeigen.`],notFor:[`Konto-Menü im Kopf: AccountMenu (Avatar als Auslöser).`]}),a(ae),d(e,i)},$$slots:{lead:!0,default:!0}})},$$slots:{default:!0}}),d(e,c),r()}var E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{c(),f(),g(),_(),y(),C(),x(),l(),p(),E=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%2342C8C8%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2226%22%20r%3D%2212%22%20fill%3D%22%231B1C1D%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2242%22%20width%3D%2240%22%20height%3D%2230%22%20rx%3D%2215%22%20fill%3D%22%231B1C1D%22%2F%3E%3C%2Fsvg%3E`,D={title:`Primitives/Avatar`,component:S,tags:[`autodocs`],parameters:{layout:`padded`},args:{name:`Mia Schneider`,size:`l`,fill:!1,decorative:!1},argTypes:{size:{control:`inline-radio`,options:[`s`,`m`,`l`,`xl`]},swatch:{control:`color`},fill:{control:`boolean`}}},{Story:O}=m(D),k=s(`Bild oder Initialen einer Person. Die Fläche ist im Normalfall für alle gleich neutral: Farbe
			trägt in Calliope Status und Identität. Wo Personen sich an ihrer Farbe erkennen (Campus:
			Nutzerliste, Chat), füllt <code>fill</code> den Avatar mit ihrer Farbe. Ersetzt <code>UserAvatar</code>.`,1),A=s(`<!> <!>`,1),j=s(`<!> <!> <!>`,1),M=s(`<!> <!> <!> <!> <!> <!>`,1),N=s(`<!> <!> <!> <!>`,1),P=s(`<section><h2>Größen</h2> <!> <!> <!> <!></section> <section><h2>Inhalt</h2> <!> <!> <!> <!></section> <section><h2>Eigene Farbe als Ring</h2> <p class="section-intro">Wo eine Person schon eine Farbe hat (Cursor im gemeinsamen Editor), zeigt <code>swatch</code> sie als 2px-Ring. Die Fläche bleibt neutral, der Name steht daneben.</p> <div class="people svelte-fb6o5c"><span class="person svelte-fb6o5c"><!>Mia Schneider</span> <span class="person svelte-fb6o5c"><!>Ada Lovelace</span> <span class="person svelte-fb6o5c"><!>Max Planck</span></div></section> <section><h2>Eigene Farbe als Fläche</h2> <p class="section-intro">Wo Personen sich an ihrer Farbe unterscheiden (Nutzerliste, Chat, Live-Wand), füllt <code>fill</code> den Avatar mit <code>swatch</code>. Die Initialen werden schwarz oder weiß, je nachdem, was
				auf der Farbe besser lesbar ist. Ohne <code>swatch</code> bleibt die Fläche neutral.</p> <!> <!> <!></section> <section><h2>In einer Teilnehmerliste</h2> <p class="section-intro">Name steht daneben, also <code>decorative</code>. Der Status kommt als StatusDot mit Wort,
				nie als Farbe oder Transparenz des Avatars.</p> <ul class="list svelte-fb6o5c"><li class="svelte-fb6o5c"><!><span class="name svelte-fb6o5c">Mia Schneider</span> <!></li> <li class="svelte-fb6o5c"><!><span class="name svelte-fb6o5c">Ada Lovelace</span> <!></li> <li class="svelte-fb6o5c"><!><span class="name svelte-fb6o5c">Max Planck</span> <!></li></ul></section> <section data-theme="dark" class="dark-band svelte-fb6o5c"><h2>Auf dunklen Bereichen</h2> <div class="people svelte-fb6o5c"><!> <!> <!> <!> <!></div></section> <section><h2>Richtlinien</h2> <!></section>`,1),T.__docgen={data:[],name:`Avatar.stories.svelte`},F=h(T,D),I=[`Spielwiese`,`Übersicht`],L={...F.Spielwiese,tags:[`svelte-csf-v5`]},R={...F.Übersicht,tags:[`svelte-csf-v5`]}})))()}z();export{L as Spielwiese,I as __namedExportsOrder,D as default,R as Übersicht};