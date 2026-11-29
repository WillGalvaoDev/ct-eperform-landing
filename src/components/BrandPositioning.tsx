import { Check, X } from 'lucide-react';

const conventionalTraining = [
  'Rotina de treino com maior autonomia do aluno',
  'Possibilidade de espera por equipamentos nos horários de pico',
  'Rotinas de exercícios frequentemente padronizadas',
  'Orientação compartilhada entre vários praticantes',
  'Frequência de reavaliação variável',
  'Organização do treino a cargo do próprio aluno',
];

const coachedTraining = [
  'Vagas organizadas por horário de atendimento',
  'Avaliação física antes da definição do programa',
  'Exercícios selecionados conforme a necessidade do aluno',
  'Orientação presencial sobre técnica e execução',
  'Ajustes de acordo com a resposta ao treinamento',
];

export function BrandPositioning() {
  return (
    <section id="posicionamento" aria-labelledby="positioning-heading" className="redesign-section pb-8 lg:pb-10">
      <div className="redesign-container relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -inset-y-8 hidden overflow-hidden md:block">
          <div className="absolute -right-40 top-0 h-80 w-[38rem] -rotate-[23deg] rounded-[50%] border-t border-lime-400" />
          <div className="absolute bottom-3 -left-32 h-44 w-[33rem] rotate-6 rounded-[50%] border-b border-lime-400" />
        </div>

        <div className="relative mb-8 max-w-3xl md:mb-10">
          <h2 id="positioning-heading" className="redesign-heading text-brand-ink">
            Além da academia convencional. <span className="text-emerald-800">Um centro de treinamento.</span>
          </h2>
          <p className="redesign-intro mt-4 max-w-xl">
            Horários reservados e grupos reduzidos permitem que o treinador acompanhe de perto a execução dos exercícios e os ajustes necessários em cada sessão.
          </p>
        </div>

        <div className="relative isolate grid items-stretch gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-6">
          <article className="redesign-card border border-brand-border bg-white/95 px-5 py-6 sm:p-7 md:pr-9">
            <h3 className="border-b border-brand-border pb-3 font-display text-lg font-black italic md:text-xl">
              Academia convencional
            </h3>
            <ul className="mt-4 grid gap-3 text-base leading-snug text-brand-body">
              {conventionalTraining.map(item => (
                <li key={item} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-rose-50 text-rose-700">
                    <X aria-hidden="true" className="size-4" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <span aria-hidden="true" className="relative z-10 -my-7 grid size-12 place-items-center justify-self-center rounded-full border border-lime-300 bg-brand-forest font-display text-lg font-black italic text-white shadow-subtle md:absolute md:left-[41.5%] md:top-1/2 md:m-0 md:size-14 md:-translate-x-1/2 md:-translate-y-1/2 md:text-xl">
            VS
          </span>

          <article className="redesign-card relative isolate overflow-hidden border border-lime-400 bg-gradient-to-br from-white via-lime-50 to-lime-100 px-5 py-6 sm:p-7 md:pl-9">
            <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 -z-10 h-full w-1/3 bg-contain bg-right-bottom bg-no-repeat opacity-60 [mask-image:radial-gradient(ellipse_100%_64%_at_bottom_right,black_30%,transparent_85%)] lg:bg-[url('/images/redesign/kettlebell.webp')]" />
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-lime-500/30 pb-3">
              <h3 className="rounded-lg bg-brand-forest px-3 py-1 font-display text-lg font-black italic text-white md:text-xl">
                CT E Perform
              </h3>
              <p className="font-mono text-sm font-bold uppercase text-emerald-800">Treino orientado</p>
            </div>
            <ul className="mt-4 grid gap-3 text-base font-medium leading-snug lg:max-w-[85%]">
              {coachedTraining.map(item => (
                <li key={item} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-lime-200 text-green-900">
                    <Check aria-hidden="true" className="size-4" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
