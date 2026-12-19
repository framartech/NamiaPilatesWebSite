import { NgTemplateOutlet } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Lezione { nome: string; tag: string; testo: string; foto: string; alt: string; }
interface Foto { src: string; alt: string; didascalia: string; }

const TEL = '334 152 4136';
const WA = 'https://wa.me/393341524136';

/** Fronde della palma (come nel logo): linee sottili che partono dalla chioma e ricadono morbide. */
function fronde(): string[] {
  const cx = 60, cy = 52;
  const out: string[] = [];
  const angoli = [-172, -158, -144, -128, -112, -98, -84, -70, -54, -38, -24, -10, 182, -4];
  for (const a of angoli) {
    const r = 44 + (Math.abs(a + 90) < 40 ? 8 : 0);
    const rad = (a * Math.PI) / 180;
    const ex = cx + Math.cos(rad) * r;
    const ey = cy + Math.sin(rad) * r + Math.abs(Math.cos(rad)) * 22;
    const qx = cx + Math.cos(rad) * r * 0.55;
    const qy = cy + Math.sin(rad) * r * 0.75 - 6;
    out.push(`M${cx} ${cy} Q${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
  }
  return out;
}

@Component({
  selector: 'app-root',
  template: `
<ng-template #palma let-cls="cls">
  <svg [attr.class]="'palma ' + cls" viewBox="0 0 120 200" aria-hidden="true">
    @for (d of fronde; track $index) { <path class="fr" [attr.d]="d"/> }
    <path class="tr" d="M60 52 C58 90 64 130 61 196"/>
  </svg>
</ng-template>

<div class="avviso">Anteprima di proposta, non è il sito ufficiale di NAMIA Pilates Club. I dati segnati <em>da verificare</em> vanno confermati.</div>

<header class="nav">
  <a class="marchio" href="#top" aria-label="NAMIA Pilates Social Club, inizio pagina">
    <ng-container *ngTemplateOutlet="palma; context: { cls: 'mini' }"></ng-container>
    <span class="wm">NAMIA<small>Pilates Social Club</small></span>
  </a>
  <nav aria-label="Sezioni">
    <a href="#lezioni">Lezioni</a>
    <a href="#studio">Studio</a>
    <a href="#club">Social club</a>
    <a href="#dove">Dove siamo</a>
  </nav>
  <a class="btn piccolo magnete" [href]="wa" target="_blank" rel="noopener">Prenota</a>
</header>

<main id="top">
  <!-- HERO -->
  <section class="hero">
    <div class="aura a1" aria-hidden="true"></div>
    <div class="aura a2" aria-hidden="true"></div>
    <div class="hero-testo">
      <p class="occhiello"><span class="pt"></span> Sala di pilates · Sant'Anastasia (NA)</p>
      <h1 class="titolo">
        @for (w of titolo1; track $index) {<span class="riga"><span class="w">{{ w }}</span></span> }
        <br>
        @for (w of titolo2; track $index) {<span class="riga"><span class="w cor">{{ w }}</span></span> }
      </h1>
      <p class="sotto">Reformer, Mat e un approccio allo Yoga, sempre a <strong>piccoli gruppi</strong>. Uno studio luminoso dove allenarsi è anche ritrovarsi.</p>
      <div class="azioni">
        <a class="btn magnete" [href]="wa" target="_blank" rel="noopener">Prenota su WhatsApp</a>
        <a class="btn chiaro magnete" href="#lezioni">Scopri le lezioni</a>
      </div>
      <ul class="numeri" aria-label="NAMIA in numeri">
        <li><b class="conta" data-to="2146">2146</b><span>persone ci seguono su Instagram</span></li>
        <li><b>Small</b><span>groups only, sempre</span></li>
        <li><b class="conta" data-to="280" data-suf="K">280K</b><span>visualizzazioni sul reel più visto</span></li>
      </ul>
    </div>
    <div class="hero-arco">
      <div class="arco grande">
        <img src="specchio.jpg" alt="Allieve davanti allo specchio ad arco con luce viola, nello studio NAMIA" width="406" height="632">
      </div>
      <ng-container *ngTemplateOutlet="palma; context: { cls: 'disegno' }"></ng-container>
      <div class="arco piccolo-arco">
        <img src="reformer.jpg" alt="Dettaglio di un reformer beige" width="406" height="390">
      </div>
      <p class="bolla">Life is <em>literally</em><br>all about balance.</p>
    </div>
  </section>

  <div class="nastro" aria-hidden="true">
    <div class="scorre">
      @for (r of [0, 1]; track r) {
        @for (p of parole; track $index) { <span>{{ p }}</span><i>✦</i> }
      }
    </div>
  </div>

  <!-- LEZIONI -->
  <section id="lezioni" class="sezione">
    <header class="testa rivela">
      <p class="occhiello">Le lezioni</p>
      <h2>Trova il tuo <em>flow</em>,<br>senti la tua forza.</h2>
    </header>
    <div class="lezioni">
      @for (l of lezioni; track l.nome; let i = $index) {
        <article class="lezione rivela" [style.--i]="i">
          <div class="arco"><img [src]="l.foto" [alt]="l.alt" loading="lazy"></div>
          <p class="tag">{{ l.tag }}</p>
          <h3>{{ l.nome }}</h3>
          <p>{{ l.testo }}</p>
        </article>
      }
    </div>
    <p class="nota rivela">Durata, livelli e listino delle lezioni: <span class="dv">da verificare</span>. Per informazioni e prenotazioni si scrive su WhatsApp.</p>
  </section>

  <!-- CITAZIONE -->
  <section class="citazione" aria-label="Il nostro motto">
    <ng-container *ngTemplateOutlet="palma; context: { cls: 'sfondo' }"></ng-container>
    <p class="frase">
      @for (w of frase; track $index) {<span class="fw">{{ w }}</span> }
    </p>
    <p class="firma">— NAMIA Pilates Social Club</p>
  </section>

  <!-- STUDIO -->
  <section id="studio" class="studio">
    <div class="studio-testa rivela">
      <p class="occhiello">Lo studio</p>
      <h2>Luce naturale, reformer,<br><em>palme e specchi ad arco.</em></h2>
      <p>Tende bianche, legno chiaro, divanetti color cioccolato e la nostra palma sulle pareti. Un posto pensato per stare bene, prima e dopo la lezione.</p>
    </div>
    <div class="binario">
      @for (f of foto; track f.src) {
        <figure class="scatto">
          <div class="arco"><img [src]="f.src" [alt]="f.alt" loading="lazy"></div>
          <figcaption>{{ f.didascalia }}</figcaption>
        </figure>
      }
    </div>
  </section>

  <!-- SOCIAL CLUB -->
  <section id="club" class="sezione club">
    <div class="club-foto rivela">
      <div class="arco"><img src="lounge.jpg" alt="Allieve sedute sui divanetti marroni dello studio durante un brunch" loading="lazy"></div>
      <span class="adesivo">Social<br>club</span>
    </div>
    <div class="club-testo rivela">
      <p class="occhiello">Non solo pilates</p>
      <h2>Miami vibes,<br><em>Neapolitan heart.</em></h2>
      <p>Da NAMIA ci si allena e poi si resta: brunch, chiacchiere sui divanetti, mattinate speciali da condividere. È un club, e si vede.</p>
      <div class="evento">
        <p class="data"><b>19</b><span>dic</span></p>
        <div>
          <h3>Socks &amp; Stretch</h3>
          <p>Una mattinata speciale: pilates, calzini da personalizzare e brunch insieme.</p>
          <p class="piccolo-dv">Orario e posti disponibili: <span class="dv">da verificare</span></p>
        </div>
      </div>
      <a class="btn magnete" [href]="wa" target="_blank" rel="noopener">Chiedi info sugli eventi</a>
    </div>
  </section>

  <!-- COME FUNZIONA -->
  <section class="sezione regole">
    <header class="testa rivela">
      <p class="occhiello">Come funziona</p>
      <h2>Tre passi per iniziare.</h2>
    </header>
    <ol class="passi">
      <li class="rivela"><span>01</span><h3>Scrivici</h3><p>Su WhatsApp al {{ tel }}: ti diciamo giorni, orari e posti liberi.</p></li>
      <li class="rivela"><span>02</span><h3>Scegli la lezione</h3><p>Reformer, Mat o approccio allo Yoga. Se è la prima volta, ti consigliamo da dove partire.</p></li>
      <li class="rivela"><span>03</span><h3>Vieni in studio</h3><p>Piccolo gruppo, attenzione a ciascuna. Porta i calzini antiscivolo (regole complete: <span class="dv">da verificare</span>).</p></li>
    </ol>
  </section>

  <!-- DOVE SIAMO -->
  <section id="dove" class="dove">
    <div class="dove-card rivela">
      <ng-container *ngTemplateOutlet="palma; context: { cls: 'mini chiara' }"></ng-container>
      <p class="occhiello">Dove siamo</p>
      <h2>Via Giovanni Amendola 28<br><em>Sant'Anastasia (NA)</em></h2>
      <dl>
        <div><dt>WhatsApp e telefono</dt><dd><a [href]="'tel:+39' + telPulito">{{ tel }}</a></dd></div>
        <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/namiapilatesclub/" target="_blank" rel="noopener">&#64;namiapilatesclub</a></dd></div>
        <div><dt>Orari di apertura</dt><dd><span class="dv">da verificare</span></dd></div>
      </dl>
      <div class="azioni">
        <a class="btn chiaro magnete" [href]="wa" target="_blank" rel="noopener">Prenota la tua lezione</a>
        <a class="btn linea magnete" href="https://www.google.com/maps/search/?api=1&query=Via+Giovanni+Amendola+28+Sant%27Anastasia" target="_blank" rel="noopener">Apri in Maps</a>
      </div>
    </div>
    <div class="dove-foto rivela"><div class="arco"><img src="insegna.jpg" alt="L'insegna NAMIA Pilates Social Club con la palma viola" loading="lazy"></div></div>
  </section>
</main>

<footer class="piede">
  <p class="wm grande-wm">NAMIA</p>
  <p>Pilates Social Club · Via Giovanni Amendola 28, Sant'Anastasia (NA)</p>
  <p class="cred">Anteprima realizzata da <strong>Framartech Cloud Solutions</strong> (&#64;framartech). Foto tratte dal profilo Instagram pubblico, solo a scopo dimostrativo.</p>
</footer>

<a class="wa-fisso" [href]="wa" target="_blank" rel="noopener" aria-label="Prenota su WhatsApp">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg>
</a>
`,
  imports: [NgTemplateOutlet],
})
export class App implements AfterViewInit, OnDestroy {
  private host = inject(ElementRef<HTMLElement>);
  private ctx?: gsap.Context;
  private mm?: gsap.MatchMedia;

  readonly tel = TEL;
  readonly telPulito = TEL.replace(/\s/g, '');
  readonly wa = WA;
  readonly fronde = fronde();
  readonly titolo1 = ['Miami', 'vibes,'];
  readonly titolo2 = ['Neapolitan', 'heart.'];
  readonly frase = 'Life is literally all about balance.'.split(' ');
  readonly parole = ['Reformer', 'Mat', 'Approccio allo Yoga', 'Small groups only', 'Social club', 'Balance', 'Sant\'Anastasia'];

  readonly lezioni: Lezione[] = [
    { nome: 'Reformer', tag: 'Pilates su macchina', foto: 'lezione.jpg',
      alt: 'Istruttrice che corregge la postura di un\'allieva sul reformer',
      testo: 'Lavoro guidato sui reformer dello studio: forza, controllo e postura, con l\'istruttrice sempre vicina.' },
    { nome: 'Mat', tag: 'Pilates a corpo libero', foto: 'matvsreformer.jpg',
      alt: 'Due allieve in piedi nella sala con i reformer, pronte per la lezione',
      testo: 'Il metodo sul tappetino: respiro, core e mobilità. Perfetto per chi inizia e per chi vuole consolidare le basi.' },
    { nome: 'Approccio allo Yoga', tag: 'Prima lezione', foto: 'yoga.jpg',
      alt: 'Lezione di gruppo sui tappetini nello studio luminoso',
      testo: 'Un primo incontro con lo Yoga, in piccolo gruppo e senza fretta, per allungare, rilassarsi e ascoltarsi.' },
  ];

  readonly foto: Foto[] = [
    { src: 'sala.jpg', alt: 'La sala con i reformer e due allieve', didascalia: 'La sala reformer' },
    { src: 'sorriso.jpg', alt: 'Allieva sorridente con la treccia', didascalia: 'Sorrisi a fine lezione' },
    { src: 'stretch.jpg', alt: 'Allieva in allungamento laterale davanti alle tende bianche', didascalia: 'Find your flow' },
    { src: 'coppia.jpg', alt: 'Allieva inginocchiata sul reformer accanto all\'istruttrice', didascalia: 'Piccoli gruppi, attenzione vera' },
    { src: 'reformer.jpg', alt: 'Dettaglio del reformer beige', didascalia: 'I nostri reformer' },
    { src: 'specchio.jpg', alt: 'Specchio ad arco con luce viola', didascalia: 'Lo specchio ad arco' },
  ];

  ngAfterViewInit(): void {
    const root = this.host.nativeElement as HTMLElement;
    this.ctx = gsap.context(() => {
      this.mm = gsap.matchMedia();
      this.mm.add(
        { anima: '(prefers-reduced-motion: no-preference)', largo: '(min-width: 900px)' },
        (c) => {
          const { anima, largo } = c.conditions as { anima: boolean; largo: boolean };
          if (!anima) {
            gsap.set('.palma path', { strokeDashoffset: 0 });
            return;
          }
          // Palma che si disegna
          root.querySelectorAll<SVGPathElement>('.palma path').forEach((p) => {
            const l = p.getTotalLength();
            gsap.set(p, { strokeDasharray: l, strokeDashoffset: l });
          });
          gsap.to('.palma.mini path', { strokeDashoffset: 0, duration: 1.4, stagger: 0.04, ease: 'power2.out' });
          gsap.to('.palma.disegno .tr', { strokeDashoffset: 0, duration: 1.6, delay: 0.5, ease: 'power2.inOut' });
          gsap.to('.palma.disegno .fr', { strokeDashoffset: 0, duration: 1.2, delay: 1.2, stagger: 0.06, ease: 'power2.out' });
          gsap.to('.palma.disegno', { rotate: 2.5, transformOrigin: '50% 100%', duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2.4 });

          // Titolo a parole
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          tl.from('.titolo .w', { yPercent: 110, rotate: 4, duration: 1.3, stagger: 0.09 })
            .from('.hero .occhiello, .hero .sotto, .hero .azioni, .numeri li', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, '-=0.9')
            .from('.arco.grande', { clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
            .from('.arco.grande img', { scale: 1.35, duration: 2, ease: 'expo.out' }, 0.3)
            .from('.piccolo-arco', { y: 60, opacity: 0, duration: 1.2 }, 0.8)
            .from('.bolla', { scale: 0.6, opacity: 0, duration: 1, ease: 'back.out(1.8)' }, 1.3);

          // Contatori
          root.querySelectorAll<HTMLElement>('.conta').forEach((el) => {
            const to = Number(el.dataset['to']);
            const suf = el.dataset['suf'] ?? '';
            const o = { v: 0 };
            gsap.to(o, { v: to, duration: 2.2, delay: 0.8, ease: 'power3.out',
              onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('it-IT') + suf) });
          });

          // Parallasse hero e aure
          gsap.to('.piccolo-arco', { yPercent: -35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
          gsap.to('.arco.grande img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
          gsap.to('.a1', { x: 80, y: 60, duration: 9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
          gsap.to('.a2', { x: -70, y: -40, duration: 11, yoyo: true, repeat: -1, ease: 'sine.inOut' });

          // Reveal allo scroll
          gsap.utils.toArray<HTMLElement>('.rivela').forEach((el) => {
            gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'power3.out',
              delay: (Number(getComputedStyle(el).getPropertyValue('--i')) || 0) * 0.12,
              scrollTrigger: { trigger: el, start: 'top 86%' } });
            const img = el.querySelector('.arco img');
            if (img) gsap.from(img, { scale: 1.25, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
          });

          // Frase che si illumina parola per parola
          gsap.fromTo('.fw', { opacity: 0.12, y: 14 }, { opacity: 1, y: 0, stagger: 0.15, ease: 'none',
            scrollTrigger: { trigger: '.citazione', start: 'top 70%', end: 'center 45%', scrub: true } });
          gsap.fromTo('.palma.sfondo', { rotate: -8, scale: 0.85 }, { rotate: 6, scale: 1.05, ease: 'none',
            scrollTrigger: { trigger: '.citazione', start: 'top bottom', end: 'bottom top', scrub: true } });
          gsap.to('.palma.sfondo path', { strokeDashoffset: 0, stagger: 0.05, ease: 'none',
            scrollTrigger: { trigger: '.citazione', start: 'top 80%', end: 'center 50%', scrub: true } });
          gsap.to('.palma.chiara path', { strokeDashoffset: 0, duration: 1.4, stagger: 0.04,
            scrollTrigger: { trigger: '.dove', start: 'top 75%' } });

          // Galleria orizzontale fissata (solo schermi larghi)
          if (largo) {
            const binario = root.querySelector<HTMLElement>('.binario')!;
            const dist = () => binario.scrollWidth - window.innerWidth + 64;
            gsap.to(binario, { x: () => -dist(), ease: 'none',
              scrollTrigger: { trigger: '.studio', start: 'top top', end: () => '+=' + dist(), scrub: 0.8, pin: true, invalidateOnRefresh: true } });
          } else {
            gsap.utils.toArray<HTMLElement>('.scatto').forEach((el) =>
              gsap.from(el, { y: 40, opacity: 0, duration: 1, scrollTrigger: { trigger: el, start: 'top 90%' } }));
          }

          // Pulsanti magnetici (solo puntatore fine)
          const offs: (() => void)[] = [];
          if (matchMedia('(pointer: fine)').matches) {
            root.querySelectorAll<HTMLElement>('.magnete').forEach((b) => {
              const mv = (e: PointerEvent) => {
                const r = b.getBoundingClientRect();
                gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
              };
              const lv = () => gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
              b.addEventListener('pointermove', mv);
              b.addEventListener('pointerleave', lv);
              offs.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); });
            });
          }
          return () => offs.forEach((f) => f());
        },
      );
    }, root);
    // ricalcola dopo il caricamento delle immagini
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }

  ngOnDestroy(): void {
    this.mm?.revert();
    this.ctx?.revert();
  }
}

