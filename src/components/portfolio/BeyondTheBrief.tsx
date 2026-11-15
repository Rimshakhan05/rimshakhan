import newspaper from "@/assets/japan_newspaper_feature.jpg.asset.json";
import { Reveal, SplitText } from "./Reveal";

export function BeyondTheBrief() {
  return (
    <section id="beyond" className="theme-light bg-background px-6 py-24 text-foreground md:px-10 md:py-36">
      <div className="mb-14 md:mb-20">
        <Reveal>
          <p className="eyebrow mb-6">03 — Beyond the brief</p>
        </Reveal>
        <SplitText as="h2" className="display-xl max-w-[12ch]" text="Beyond the Brief" />
      </div>

      <div className="grid gap-px bg-border md:grid-cols-12">
        {/* Newspaper feature */}
        <Reveal className="group relative overflow-hidden bg-background md:col-span-7 md:row-span-2">
          <figure data-cursor="card" data-cursor-color="red" data-cursor-label="READ THE STORY" className="h-full">
            <div className="relative aspect-[6/5] overflow-hidden md:aspect-auto md:h-full md:min-h-[640px]">
              <img
                src={newspaper.url}
                alt="Japanese newspaper article featuring Rimsha with her high school table tennis teammates"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 hidden bg-gradient-to-t from-background via-background/20 to-transparent md:block" />
              <span className="absolute left-5 top-5 rounded-full bg-pop-red px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-background">
                In the press · Japan
              </span>
            </div>
            <figcaption className="p-6 md:absolute md:inset-x-0 md:bottom-0 md:p-8">
              <p className="font-heavy text-2xl md:text-3xl">国際交流が良い刺激に</p>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                “International exchange, a great stimulus” — a newspaper feature on Rimsha
                training with the table tennis club at Fukuchiyama Seibi High School (second from left).
              </p>
            </figcaption>
          </figure>
        </Reveal>

        {/* Table tennis story */}
        <Reveal delay={100} className="flex flex-col justify-between gap-10 bg-background p-6 md:col-span-5 md:p-10">
          <div className="flex items-center justify-between">
            <span className="eyebrow">Sport</span>
            <span className="relative h-10 w-10 rounded-full bg-pop-pink">
              <span className="absolute -right-1 bottom-0 h-3 w-3 rounded-full bg-foreground" />
            </span>
          </div>
          <div>
            <h3 className="display-lg">Elite table tennis</h3>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              A lifelong competitive journey, representing school, city and country. Table
              tennis earned Rimsha a prestigious Japanese Government scholarship to live,
              train and compete in Japan for a full year.
            </p>
          </div>
        </Reveal>

        <Reveal delay={200} className="grid grid-cols-2 gap-px bg-border md:col-span-5">
          <div className="bg-background p-6 md:p-8">
            <p className="font-heavy text-5xl text-pop-red md:text-6xl">1 yr</p>
            <p className="mt-3 text-sm text-muted-foreground">Living, training &amp; competing in Japan</p>
          </div>
          <div className="bg-background p-6 md:p-8">
            <p className="font-heavy text-5xl text-pop-blue md:text-6xl">3</p>
            <p className="mt-3 text-sm text-muted-foreground">Levels represented: school, city, country</p>
          </div>
        </Reveal>

        {/* Record */}
        <Reveal className="group relative overflow-hidden bg-background p-6 md:col-span-12 md:p-12">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <span className="inline-flex items-center gap-3 rounded-full border border-border py-1.5 pl-1.5 pr-4">
                <span className="flex h-9 items-center rounded-full bg-foreground px-3 font-heavy text-lg text-background">
                  10<span className="text-pop-pink">h</span>
                </span>
                <span className="eyebrow">Non-stop</span>
              </span>
              <h3 className="mt-8 font-heavy text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]">
                India Book of Records <span className="text-pop-red">· 2012</span>
              </h3>
              <p className="mt-6 max-w-md text-lg text-foreground/80">
                Hula-hooping continuously for ten hours straight — a record-breaking lesson in
                endurance, rhythm and focus.
              </p>
            </div>
            <div className="relative mx-auto aspect-square w-56 md:col-span-5 md:w-80">
              <div className="animate-hoop absolute inset-0 rounded-full border-[10px] border-pop-yellow border-t-pop-pink border-r-pop-red transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-[22%] rounded-full border-[6px] border-dashed border-pop-blue" />
              <div className="absolute inset-[44%] rounded-full bg-foreground" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
