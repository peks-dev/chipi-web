import Link from "next/link";

const highlights = [
   {
      title: "Experiencias inmersivas",
      copy: "Narrativas guiadas con GSAP y scrollytelling para cada destino de la península.",
   },
   {
      title: "Rutas personalizadas",
      copy: "Combina costas, selva y ciudades coloniales sin salir del mapa interactivo.",
   },
   {
      title: "Reservas confiables",
      copy: "Integramos Supabase para guardar favoritos, itinerarios y notas del viajero.",
   },
];

const privateTourStories = [
   {
      title: "Private Tour · Cenotes",
      copy: "Recorridos amaneciendo en Yokdzonot, brunch slow food y taller de alfarería en Izamal.",
   },
   {
      title: "Private Tour · Mayan Cities",
      copy: "Chichén Itzá al amanecer, bike tour en Uxmal y cata de cacao ceremonial en Mérida.",
   },
   {
      title: "Private Tour · Caribbean",
      copy: "Nado con tortugas en Akumal, beach club en Tulum y fogata privada en Sian Ka'an.",
   },
];

const customizeFlow = [
   {
      title: "Moodboard vivo",
      copy: "Selecciona vibes y playlists para que la IA entienda tu ritmo de viaje.",
   },
   {
      title: "Capas modulares",
      copy: "Añade capas de gastronomía, wellness, arqueología o aventura según tus prioridades.",
   },
   {
      title: "Itinerario editable",
      copy: "Recibe un timeline GSAP que puedes ajustar en tiempo real con gestos.",
   },
];

const transportModes = [
   {
      title: "Traslados premium",
      copy: "SUVs y Sprinters con chofer bilingüe, snacks locales y wifi satelital.",
   },
   {
      title: "Movilidad híbrida",
      copy: "E-bikes en Valladolid, scooters en Campeche y ferrys coordinados desde la app.",
   },
   {
      title: "Rutas aéreas",
      copy: "Heli tours sobre la reserva de Celestún y vuelos privados a Holbox.",
   },
];

const peninsulaFocus = [
   { name: "Campeche", detail: "Murallas y gastronomía slow en el malecón." },
   {
      name: "Yucatán",
      detail: "Cenotes, haciendas creativas y comunidades mayas.",
   },
   {
      name: "Quintana Roo",
      detail: "Caribe azul eléctrico y reservas protegidas.",
   },
];

export default function Home() {
   return (
      <div className="overflow-scroll bg-linear-to-b from-[#f7f1eb] via-white to-white text-slate-900">
         <div className="mx-auto overflow-scroll w-full max-w-5xl px-6 py-16 space-y-24">
            <section className="grid gap-16 lg:grid-cols-[2fr_1fr] lg:items-start">
               <div>
                  <p className="font-mono text-sm uppercase tracking-[0.3em] text-emerald-700">
                     Península México Tours
                  </p>
                  <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
                     Explora cenotes, ciudades mayas y costas vírgenes con un
                     solo scroll.
                  </h1>
                  <p className="mt-6 text-lg text-slate-600">
                     Este proyecto Next.js 14 combina Tailwind CSS, GSAP, React
                     Leaflet y Supabase para diseñar rutas memorables por
                     Yucatán, Campeche y Quintana Roo. El mapa y las
                     microinteracciones contarán historias mientras eliges
                     experiencias.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                     <Link
                        href="/travel-designer"
                        className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-700/30 transition hover:-translate-y-0.5"
                     >
                        Abrir Travel Designer
                     </Link>
                     <a
                        href="#briefing"
                        className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700"
                     >
                        Ver briefing
                     </a>
                  </div>
               </div>
               <div>
                  <div className="rounded-3xl border border-white/60 bg-white/80 p-8 shadow-[0_20px_45px_-30px_rgba(15,23,42,0.8)] backdrop-blur">
                     <h2 className="text-base font-semibold text-slate-900">
                        Checklist de producto
                     </h2>
                     <ul className="mt-6 space-y-5">
                        {highlights.map((item) => (
                           <li
                              key={item.title}
                              className="border-l-2 border-emerald-300 pl-4"
                           >
                              <p className="text-sm font-semibold text-slate-900">
                                 {item.title}
                              </p>
                              <p className="text-sm text-slate-600">
                                 {item.copy}
                              </p>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>
            </section>

            <section id="briefing" className="space-y-10">
               <div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-700">
                     Private Tour
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold text-slate-950">
                     Experiencias diseñadas a mano con datos en tiempo real.
                  </h2>
                  <p className="mt-4 text-base text-slate-600">
                     Cada tour comienza con research meteorológico, agenda
                     cultural y disponibilidad hotelera conectada a Supabase. Tú
                     decides la vibra, nosotros orquestamos el resto.
                  </p>
               </div>
               <div className="grid gap-6 md:grid-cols-3">
                  {privateTourStories.map((story) => (
                     <article
                        key={story.title}
                        className="rounded-3xl border border-emerald-100 bg-white/70 p-6 shadow-[0_20px_35px_-32px_rgba(16,185,129,0.9)]"
                     >
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                           {story.title}
                        </p>
                        <p className="mt-4 text-sm text-slate-700">
                           {story.copy}
                        </p>
                     </article>
                  ))}
               </div>
            </section>

            <section className="grid gap-10 rounded-3xl bg-slate-950 px-10 py-14 text-white lg:grid-cols-2">
               <div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-300">
                     Customize
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold">
                     Capas creativas para moldear cada día de viaje.
                  </h2>
                  <p className="mt-4 text-base text-slate-200">
                     La IA propone, pero tú validas con sliders, toggles y
                     prompts con memoria contextual.
                  </p>
               </div>
               <ol className="space-y-5">
                  {customizeFlow.map((item, index) => (
                     <li key={item.title} className="flex gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-semibold text-emerald-200">
                           0{index + 1}
                        </div>
                        <div>
                           <p className="font-semibold">{item.title}</p>
                           <p className="text-sm text-slate-300">{item.copy}</p>
                        </div>
                     </li>
                  ))}
               </ol>
            </section>

            <section className="space-y-8">
               <div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-700">
                     Transport
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold text-slate-950">
                     Movilidad coreografiada según distancias y ritmo.
                  </h2>
               </div>
               <div className="grid gap-6 md:grid-cols-3">
                  {transportModes.map((mode) => (
                     <article
                        key={mode.title}
                        className="rounded-3xl border border-slate-200 bg-white p-6"
                     >
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
                           {mode.title}
                        </p>
                        <p className="mt-3 text-sm text-slate-700">
                           {mode.copy}
                        </p>
                     </article>
                  ))}
               </div>
            </section>

            <section className="rounded-3xl bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 px-10 py-14 text-white">
               <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                  <div>
                     <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-300">
                        Peninsula Map
                     </p>
                     <h2 className="mt-4 text-3xl font-semibold">
                        Cartografía viva de Campeche, Yucatán y Quintana Roo.
                     </h2>
                     <p className="mt-4 text-base text-slate-200">
                        React Leaflet + datos de conservación para mostrar
                        disponibilidad, clima y festivales. Todo se alinea con
                        el timeline del Travel Designer para que cada
                        recomendación sea accionable.
                     </p>
                     <ul className="mt-6 space-y-4 text-sm text-slate-200">
                        {peninsulaFocus.map((focus) => (
                           <li
                              key={focus.name}
                              className="flex items-start gap-3"
                           >
                              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                              <div>
                                 <p className="font-semibold text-white">
                                    {focus.name}
                                 </p>
                                 <p>{focus.detail}</p>
                              </div>
                           </li>
                        ))}
                     </ul>
                  </div>
                  <div className="rounded-3xl border border-white/20 bg-white/10 p-6 text-center">
                     <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">
                        Mapa interactivo
                     </p>
                     <div className="mt-4 h-64 rounded-2xl bg-linear-to-br from-emerald-500/30 to-cyan-400/20" />
                     <p className="mt-4 text-xs text-slate-200">
                        Placeholder visual — mapas reales se cargan en el
                        prototipo.
                     </p>
                  </div>
               </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-10">
               <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-700">
                  About Me
               </p>
               <h2 className="mt-4 text-3xl font-semibold text-slate-950">
                  Sofía “Chipi” Alvarado — Travel Designer & Creative
                  Technologist.
               </h2>
               <p className="mt-4 text-base text-slate-600">
                  Nací en Mérida y llevo 8 años diseñando experiencias en LATAM
                  para marcas de lujo, residencias artísticas y productoras
                  audiovisuales. chipi-chipi es mi estudio híbrido donde combino
                  IA generativa, UX inmersivo y hospitalidad local.
               </p>
               <div className="mt-8 grid gap-4 md:grid-cols-3">
                  <div>
                     <p className="text-sm font-semibold text-slate-950">
                        +120
                     </p>
                     <p className="text-sm text-slate-500">
                        itinerarios diseñados
                     </p>
                  </div>
                  <div>
                     <p className="text-sm font-semibold text-slate-950">
                        9 ciudades
                     </p>
                     <p className="text-sm text-slate-500">
                        cobertura operativa
                     </p>
                  </div>
                  <div>
                     <p className="text-sm font-semibold text-slate-950">
                        GSAP · Supabase · Leaflet
                     </p>
                     <p className="text-sm text-slate-500">stack creativo</p>
                  </div>
               </div>
            </section>
         </div>
      </div>
   );
}
