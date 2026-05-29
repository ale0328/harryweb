import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Award, Trophy, Star, Music, Disc3, Mic2 } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harry Styles — Iconografía Sonora" },
      {
        name: "description",
        content:
          "Biografía, discografía y premios de Harry Styles. Una experiencia editorial inmersiva dedicada al artista británico.",
      },
      { property: "og:title", content: "Harry Styles — Iconografía Sonora" },
      {
        property: "og:description",
        content: "Explora la era moderna de Harry Styles: música, premios y una mirada cinematográfica al artista.",
      },
      {
        property: "og:image",
        content:
          "https://lasociedaddelcontenido.com/wp-content/uploads/2026/03/AAAAQZthg4AHoxjsAx8Omu-3ZV8AvQBD3IcAwxxUdB7mvrOihe7YSUByJCHYQVMHUdzNQ2vExdo4Ygp7wC1Xx2MdJNajBSIjDwMKJHeQl5uejOZ9S6FypGjQOon2Azu30wczGMVCEXYBvjJ0-gm3bzl.jpg",
      },
    ],
  }),
  component: Index,
});

const HERO_IMG =
  "https://lasociedaddelcontenido.com/wp-content/uploads/2026/03/AAAAQZthg4AHoxjsAx8Omu-3ZV8AvQBD3IcAwxxUdB7mvrOihe7YSUByJCHYQVMHUdzNQ2vExdo4Ygp7wC1Xx2MdJNajBSIjDwMKJHeQl5uejOZ9S6FypGjQOon2Azu30wczGMVCEXYBvjJ0-gm3bzl.jpg";
const BIO_IMG = "https://rollingstone.com.br/wp-content/uploads/one-direction-kevin-kane-getty-images.jpg";

const albums = [
  {
    title: "Harry Styles",
    year: "2017",
    img: "https://m.media-amazon.com/images/I/71KkhyFgrwL._UF1000,1000_QL80_.jpg",
    description:
      "Debut homónimo que rompió con su imagen de ídolo adolescente. Rock setentero, folk íntimo y una voz que sonaba a confesión.",
    meaning:
      "El significado de este álbum es la renuncia al personaje para encontrar la propia voz. Es Harry despojándose del uniforme de One Direction para abrazar la nostalgia y la vulnerabilidad.",
    hits: ["Sign of the Times", "Sweet Creature", "Kiwi"],
  },
  {
    title: "Fine Line",
    year: "2019",
    img: "https://i.scdn.co/image/ab67616d0000b27325180571abce9472f61bd722",
    description:
      "Un disco sobre el enamoramiento, la pérdida y la euforia. Psicodelia pop, funk y baladas que se sienten a medianoche.",
    meaning:
      "Fine Line explora la dualidad entre el amor y el desamor. Cada canción es una habitación emocional diferente, mostrando que la felicidad y la tristeza están separadas por una línea muy delgada.",
    hits: ["Watermelon Sugar", "Adore You", "Falling", "Golden"],
  },
  {
    title: "Harry's House",
    year: "2022",
    img: "https://i.scdn.co/image/ab67616d0000b27382ce362511fb3d9dda6578ee",
    description:
      "El álbum que lo coronó como leyenda. Pop sofisticado, sonidos ochenteros y una sensación de hogar que trasciende los muros.",
    meaning:
      "Harry's House simboliza el refugio emocional que construimos en la mente. No es un lugar físico, sino un estado de confort donde la nostalgia, la intimidad y la libertad coexisten.",
    hits: ["As It Was", "Late Night Talking", "Music for a Sushi Restaurant", "Matilda"],
  },
  {
    title: "Kiss All The Time, Disco Occasionally",
    year: "2024",
    img: "https://upload.wikimedia.org/wikipedia/en/9/90/Harry_Styles_%E2%80%93_Kiss_All_the_Time._Disco%2C_Occasionally_%28album_cover%29.png",
    description:
      "El capítulo más reciente. Disco ocasional, pop atemporal y una celebración del amor sin etiquetas ni fronteras.",
    meaning:
      "Este álbum representa la madurez de un artista que ya no necesita demostrar nada. Una declaración de que el amor y la pasión deben vivirse a plenitud, sin miedo al juicio.",
    hits: ["Aperture", "Dance no more", "Coming Up Roses", "American Girls"],
  },
];

const awards = [
  {
    icon: Trophy,
    title: "Grammy Award",
    detail: "Álbum del Año — Harry's House (2023)",
    info: "Harry se convirtió en el primer artista solista británico en ganar Álbum del Año en los Grammy, consolidando a Harry's House como un hito generacional.",
    img: "https://wegotthiscovered.com/wp-content/uploads/2023/02/Harry-Styles-Grammy-Win-2023-Getty.jpg?w=1200",
  },
  {
    icon: Award,
    title: "Brit Awards",
    detail: "Artista del Año & Álbum Británico (2023)",
    info: "En su tierra natal, arrasó con cuatro premios en una sola noche, incluyendo Artista del Año, reafirmando su lugar como ícono pop británico.",
    img: "https://image.europafm.com/clipping/cmsimages01/2023/02/12/953045E5-8E0D-41AF-9850-EEAAB8A787A0/harry-styles-brits-awards-2023_104.jpg?crop=4753,4753,x999,y0&width=1200&height=1200&optimize=low&format=webply",
  },
  {
    icon: Star,
    title: "American Music Awards",
    detail: "Artista Favorito Pop (2022)",
    info: "El público estadounidense lo eligió como su artista pop favorito, un reconocimiento directo al vínculo emocional con sus fans.",
    img: "https://www.rollingstone.com/wp-content/uploads/2022/11/Harry-Styles-Concert-Cancelled.jpg?w=1581&h=1054&crop=1",
  },
  {
    icon: Music,
    title: "iHeartRadio Music Awards",
    detail: "Canción Pop del Año — As It Was",
    info: "As It Was dominó las radios del mundo entero y se llevó el premio a Canción Pop del Año, convirtiéndose en uno de los sencillos más escuchados de la década.",
    img: "https://media1.popsugar-assets.com/files/thumbor/TftSdMJ9VX9SBGLslFPS9_UFaGE=/0x0:3000x2000/fit-in/792x528/top/filters:format_auto():upscale()/2020/12/11/780/n/1922564/63b074c35fd3afbac81995.89064053_.jpg",
  },
  {
    icon: Disc3,
    title: "Billboard Music Awards",
    detail: "Top Rock Artist & Top Vinyl Album",
    info: "Reconocido en múltiples categorías por Billboard, demostrando su versatilidad entre el pop, el rock y el éxito en formato vinilo.",
    img: "https://www.billboard.com/wp-content/uploads/2021/03/harry-styles-2021-grammy-awards-billboard-1548-1615772022.jpg",
  },
  {
    icon: Mic2,
    title: "MTV VMAs",
    detail: "Álbum del Año & Mejor Dirección (2022)",
    info: "MTV coronó a Harry's House como Álbum del Año y premió la estética visual de sus videoclips, una propuesta cinematográfica única.",
    img: "https://nypost.com/wp-content/uploads/sites/2/2022/08/mtv-vma-awards-015-1.jpg",
  },
];

function Index() {
  useReveal();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;

      const hero = document.getElementById("hero-img");
      if (hero) hero.style.transform = `translate3d(0, ${y * 0.3}px, 0) scale(1.08)`;
      const bio = document.getElementById("bio-img");
      if (bio) {
        const rect = bio.getBoundingClientRect();
        const offset = (rect.top - window.innerHeight / 2) * -0.08;
        bio.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    if (mq.matches) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteNav />

      {/* HERO */}
      <section id="inicio" className="relative h-[100svh] w-full overflow-hidden">
        <div
          id="hero-img"
          className="absolute inset-0 will-change-transform"
          style={{
            backgroundImage: `url(${HERO_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/20 via-foreground/30 to-foreground/85" />

        <div className="relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32 px-6 md:px-16 max-w-7xl mx-auto">
          <p className="text-background/80 uppercase tracking-[0.5em] text-[10px] md:text-xs mb-8 animate-fade-up">
            Iconografía Sonora · Vol. 01
          </p>
          <h1 className="font-display font-light text-background leading-[0.95] tracking-[-0.04em]">
            <span className="block overflow-hidden">
              <span className="block text-6xl sm:text-8xl md:text-[8rem] animate-hero-rise neon-midnight">Harry</span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block text-6xl sm:text-8xl md:text-[8rem] italic font-extralight animate-hero-rise neon-midnight"
                style={{ animationDelay: "0.15s" }}
              >
                Styles
              </span>
            </span>
          </h1>
          <div
            className="mt-8 h-px bg-background/60 animate-hero-line origin-left"
            style={{ animationDelay: "0.55s" }}
          />
          <p
            className="mt-6 max-w-md text-sm md:text-base text-background/85 animate-fade-up font-light tracking-wide"
            style={{ animationDelay: "0.75s" }}
          >
            Cantante, compositor y actor británico. Una voz que ha redefinido la cultura
            pop contemporánea con elegancia atemporal.
          </p>

          <div className="mt-10 flex gap-4 animate-fade-up" style={{ animationDelay: "0.95s" }}>
            <a
              href="#biografia"
              className="glow-hover px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm uppercase tracking-[0.18em] font-medium"
            >
              Explorar
            </a>
            <a
              href="#discografia"
              className="glow-hover px-6 py-3 rounded-full border border-background/40 text-background text-sm uppercase tracking-[0.18em]"
            >
              Discografía
            </a>
          </div>
        </div>
      </section>
      {/* BIOGRAFÍA — imagen completa arriba, texto debajo */}
      <section id="biografia" className="relative py-28 md:py-40 px-6 md:px-16 max-w-5xl mx-auto">
        <div className="reveal mb-12 md:mb-16">
          <div className="overflow-hidden rounded-lg bg-muted shadow-2xl">
            <img
              id="bio-img"
              src={BIO_IMG}
              alt="Harry Styles en sus inicios con One Direction"
              loading="lazy"
              className="w-full h-auto block will-change-transform"
            />
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Archivo · Getty Images · 2010
          </p>
        </div>

        <div className="reveal space-y-8 max-w-3xl">
          <h2 className="font-display font-bold text-4xl md:text-6xl leading-[1.02] text-sky-950">
            De Holmes Chapel <span className="text-primary">al estadio</span>.
          </h2>
          <div className="space-y-5 text-base md:text-lg leading-relaxed text-muted-foreground">
            <p>
              Harry Edward Styles nació el 1 de febrero de 1994 en Redditch, Inglaterra,
              y creció en el pequeño pueblo de Holmes Chapel. Antes de los reflectores,
              trabajó en la <span className="text-foreground font-medium">panadería W. Mandeville</span> de
              su pueblo — un empleo de fines de semana que aún recuerda con cariño en entrevistas.
            </p>
            <p>
              Su nombre se inscribió en la historia musical en 2010, cuando una audición
              en <em>The X Factor</em> lo llevó a formar parte de <span className="text-foreground">One Direction</span>,
              el fenómeno pop más vertiginoso de su generación.
            </p>
            <p>
              Tras la pausa del grupo, reinventó su identidad con un debut homónimo en 2017.
              <span className="text-foreground"> Fine Line</span> (2019) consolidó su voz como autor,
              y <span className="text-foreground">Harry's House</span> (2022) lo coronó con el Grammy
              al Álbum del Año.
            </p>
            <p>
              Su trabajo en el cine, su moda sin género y su discurso de aceptación trazan
              la figura de un artista que entiende la fama como un escenario para la elegancia.
            </p>
          </div>
        </div>
      </section>


      {/* DISCOGRAFÍA */}
      <section id="discografia" className="relative py-28 md:py-40 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="mb-16 reveal text-center md:text-left">
            <h2 className="font-display font-bold text-4xl md:text-7xl leading-[0.95] bg-transparent text-slate-900">
              Cuatro actos.
              <br />
              <span className="text-primary">Una voz en evolución.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 max-w-5xl mx-auto">
            {albums.map((a, i) => (
              <article
                key={a.title}
                className="reveal group cursor-pointer"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="relative aspect-square overflow-hidden rounded-md bg-muted glow-hover shadow-md">
                  <img
                    src={a.img}
                    alt={`Portada del álbum ${a.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-50 group-hover:opacity-30 transition-opacity" />
                  <div className="absolute inset-0 bg-background/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-3">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-primary mb-1">Significado</p>
                    <p className="text-xs leading-snug text-foreground/90">{a.meaning}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-display font-semibold text-sm md:text-base group-hover:text-primary transition-colors leading-tight">
                      {a.title}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground shrink-0">{a.year}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2.5 line-clamp-3">{a.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {a.hits.map((hit) => (
                      <span
                        key={hit}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20"
                      >
                        {hit}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* PREMIOS */}
      <section id="premios" className="relative py-28 md:py-40 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="reveal mb-16 text-center">
          <h2 className="font-display font-bold text-4xl md:text-7xl leading-[0.95] bg-transparent text-slate-900">
            Una <span className="italic text-primary">vitrina</span> con eco propio.
          </h2>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {awards.map((a, i) => {
            const Icon = a.icon;
            return (
              <div
                key={a.title}
                className="reveal group relative rounded-2xl border border-border bg-gradient-to-br from-card/80 to-card/30 backdrop-blur overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_color-mix(in_oklab,var(--primary)_50%,transparent)] flex flex-col"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={a.img}
                    alt={`${a.title} — Harry Styles`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                </div>
                <div className="relative p-6 flex-1 flex flex-col">
                  <h3 className="font-display font-semibold text-xl mb-1">{a.title}</h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-primary mb-3">{a.detail}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a.info}</p>
                </div>
              </div>
            );
          })}
        </div>

      </section>



      {/* FOOTER */}
      <footer className="border-t border-border py-12 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-display font-bold tracking-widest text-sm text-glow">H · STYLES</p>
          <a
            href="#"
            className="text-xs uppercase tracking-[0.3em] text-primary hover:text-primary/80 transition-colors font-medium"
          >
            Comprar boletos — Together Together Tour
          </a>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Tributo editorial · Sin afiliación oficial
          </p>
        </div>
      </footer>
    </div>
  );
}
