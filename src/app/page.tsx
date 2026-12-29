import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main>
      <section
        className="mx-auto grid min-h-[580px] max-w-7xl scroll-mt-24 items-center gap-4 px-5 py-12 sm:px-8 lg:min-h-[540px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-4 lg:py-10"
        id="accueil"
      >
        <div className="flex flex-col justify-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
            Jeunes Développeurs Africains
          </p>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.45rem]">
            Apprendre, connecter, construire et{" "}
            <span className="text-emerald-600">innover ensemble.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            La plus grande communauté des jeunes développeurs africains.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              className="rounded-full bg-emerald-600 px-6 py-3 font-bold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              href="/inscription"
            >
              Rejoindre la communauté <span aria-hidden="true">→</span>
            </Link>
            <a
              className="rounded-full border border-slate-200 px-6 py-3 font-bold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              href="#talents"
            >
              Découvrir JDA
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-[1.4] w-full max-w-[620px]">
          <div className="absolute inset-[10%_1%_5%_4%] z-0 rotate-[-5deg] rounded-[46%_54%_45%_55%/45%_40%_60%_55%] bg-[linear-gradient(115deg,#6547ff_0%,#df72de_30%,#f8752c_60%,#39df9a_100%)] opacity-90" />
          <div className="absolute right-[1%] top-[1%] z-0 size-24 rotate-12 bg-amber-300 sm:size-32" />
          <div className="absolute bottom-[5%] left-[8%] z-0 size-6 rotate-45 bg-emerald-500 sm:size-8" />
          <div className="absolute bottom-[2%] left-[30%] z-0 h-10 w-16 -rotate-12 bg-blue-600 sm:h-14 sm:w-24" />
          <div className="absolute inset-[4%_4%_3%_4%] z-10">
            <Image
              alt="L’équipe JDA travaille ensemble autour d’un ordinateur portable"
              className="object-contain"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 92vw"
              src="/images/jda-team.png"
            />
          </div>
        </div>
      </section>

      <section
        aria-label="JDA en quelques chiffres"
        className="border-y border-slate-100 bg-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-5 py-7 sm:px-8 md:grid-cols-4 md:py-8">
          {[
            {
              value: "25K+",
              label: "Membres",
              mark: "✦",
              color: "text-emerald-600",
            },
            {
              value: "120+",
              label: "Événements",
              mark: "↗",
              color: "text-blue-600",
            },
            {
              value: "500+",
              label: "Projets",
              mark: "◈",
              color: "text-orange-500",
            },
            {
              value: "30+",
              label: "Pays",
              mark: "◎",
              color: "text-violet-600",
            },
          ].map((stat) => (
            <div
              className="flex items-center justify-center gap-3"
              key={stat.label}
            >
              <span
                aria-hidden="true"
                className={`grid size-10 place-items-center rounded-xl bg-slate-50 text-xl font-bold ${stat.color}`}
              >
                {stat.mark}
              </span>
              <span>
                <span className="block text-lg font-extrabold leading-5 text-slate-950">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {stat.label}
                </span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-16"
        id="evenements"
      >
        <div className="mb-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">
              À ne pas manquer
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Événements à venir
            </h2>
          </div>
        </div>
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-5 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5">
            <time
              className="flex size-16 shrink-0 flex-col items-center justify-center rounded-xl bg-emerald-50 text-emerald-800"
              dateTime="2027-01-02"
            >
              <span className="text-[10px] font-extrabold uppercase tracking-wider">
                Sam
              </span>
              <span className="text-2xl font-black leading-6">02</span>
              <span className="text-[10px] font-semibold">Jan 2027</span>
            </time>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-slate-950">
                Venez découvrir la JDA !
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Une rencontre pour découvrir la communauté, ses clubs et ses
                projets.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                  Rencontre découverte
                </span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  En ligne · Google Meet
                </span>
              </div>
            </div>
            <a
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              href="#details-evenement"
            >
              Voir les détails{" "}
              <span aria-hidden="true" className="ml-2">
                ↓
              </span>
            </a>
          </div>

          <details
            className="group border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6"
            id="details-evenement"
          >
            <summary className="cursor-pointer list-none font-semibold text-slate-800 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
              <span className="group-open:hidden">
                Lire la présentation et le programme
              </span>
              <span className="hidden group-open:inline">
                Masquer les détails
              </span>
            </summary>
            <div className="max-w-4xl space-y-6 pb-2 pt-6 text-sm leading-7 text-slate-600 sm:text-base">
              <div>
                <h4 className="font-bold text-slate-950">
                  C’est quoi, la JDA ?
                </h4>
                <p className="mt-2">
                  Une communauté africaine qui rassemble les développeurs,
                  designers, entrepreneurs, étudiants, chercheurs, innovateurs
                  et passionnés du numérique, ainsi que toutes celles et ceux
                  qui souhaitent contribuer à construire l’avenir de notre
                  continent.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-950">
                  Au programme de cette rencontre
                </h4>
                <ul className="mt-2 list-inside list-disc space-y-1">
                  <li>
                    Présentation de la communauté JDA et de sa vision pour
                    l’Afrique.
                  </li>
                  <li>
                    Découverte de nos différents clubs et de leurs domaines
                    d’intervention.
                  </li>
                  <li>
                    Présentation de nos ambitions et de nos futurs projets.
                  </li>
                  <li>
                    Échanges sur les opportunités de collaboration et de
                    participation.
                  </li>
                  <li>
                    Discussion autour de l’avenir de l’innovation et du
                    numérique africain.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-950">Notre ambition</h4>
                <p className="mt-2">
                  Construire une communauté africaine forte, collaborative et
                  ambitieuse, capable de concevoir, d’innover et d’inspirer.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-2 rounded-xl bg-white p-4 text-slate-700">
                <p>
                  <strong>Date :</strong> samedi 2 janvier 2027
                </p>
                <p>
                  <strong>Heure :</strong> 20 h 00
                </p>
                <p>
                  <strong>Lieu :</strong> en ligne sur Google Meet
                </p>
              </div>
              <p className="font-medium text-slate-800">
                Ne venez pas seulement découvrir une communauté : venez
                découvrir une vision, des ambitions et des opportunités !
                <span className="mt-1 block font-bold text-emerald-700">
                  JDA, votre maison, notre avenir commun !
                </span>
              </p>
              <p>
                Plus d’informations :{" "}
                <a
                  className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
                  href="mailto:jdafrican01@gmail.com"
                >
                  jdafrican01@gmail.com
                </a>
              </p>
            </div>
          </details>
        </article>
      </section>

      <section
        className="border-y border-slate-100 bg-slate-50/70"
        id="talents"
      >
        <div className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">
            Les talents
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Grandir avec une communauté qui vous ressemble.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Développeurs, designers et innovateurs se rencontrent pour partager
            leurs compétences et faire avancer leurs idées.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-2">
        <div className="scroll-mt-24" id="projets">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet-700">
            Les projets
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
            Des idées qui deviennent des réalisations.
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Trouvez des partenaires, partagez votre travail et contribuez à des
            projets qui ont un impact.
          </p>
        </div>
        <div className="scroll-mt-24" id="communaute">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">
            La communauté
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
            Apprendre et innover ensemble.
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Retrouvez les échanges, événements et opportunités qui font vivre
            l’écosystème JDA.
          </p>
        </div>
      </section>

      <section className="bg-slate-950 text-white" id="rejoindre">
        <div className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="scroll-mt-24" id="connexion">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-300">
                À vous de jouer
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Construisons la suite ensemble.
              </h2>
              <p className="mt-3 text-slate-300">
                Rejoignez les talents qui font avancer JDA.
              </p>
            </div>
            <Link
              className="inline-flex shrink-0 justify-center rounded-full bg-emerald-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              href="/inscription"
            >
              Créer mon compte JDA{" "}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
