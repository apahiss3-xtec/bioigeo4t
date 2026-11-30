import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { t } from '../t.js'
import { getSA, getSession } from '../data/sas.js'
import { getCompetency } from '../data/competencies.js'
import { getCriteri, ceDeCriteri, ordenaCriteris } from '../data/criteris.js'
import { asset, tempsNivell } from '../utils.js'
import { phaseLabel } from '../phases.js'
import T from '../translate/T.jsx'
import BiomeImage from '../components/BiomeImage.jsx'
import AppFrame from '../components/AppFrame.jsx'
import TheoryCard from '../components/TheoryCard.jsx'
import ExitTicketForm from '../components/ExitTicketForm.jsx'
import Accordion from '../components/Accordion.jsx'
import FitxaGuide from '../components/FitxaGuide.jsx'
import Hint from '../components/Hint.jsx'
import ActivityCard from '../components/ActivityCard.jsx'
import NivellSelector from '../components/NivellSelector.jsx'
import { useNivell, pickLevel, hasLevel } from '../nivell/NivellContext.jsx'
import CasNoticia from '../components/CasNoticia.jsx'
import MiniHistoria from '../components/MiniHistoria.jsx'
import PlantillaAssaig from '../components/PlantillaAssaig.jsx'
import NotFoundPage from './NotFoundPage.jsx'

// Fitxes reals (HTML, nivells A/B) a public/fitxes/. fitxaUrl és { A, B }
// i es tria segons el nivell seleccionat (mateix mecanisme que pickLevel).

const SectionTitle = ({ children }) => (
  <h2 className="section-bar mb-6" style={{ background: 'var(--biome)' }}>
    {children}
  </h2>
)

// Les etiquetes de fase viuen a ../phases.js (compartides amb FitxaGuide).

// Capçalera d'apartat numerada (mateixa lògica que el full imprès: cercle + nº).
// Vincula cada bloc del web amb l'apartat 0/1/2/3 de la fitxa.
const ApartatHeader = ({ num, phase, title, time }) => (
  <div className="mb-6 flex items-start gap-4">
    <span
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-2xl font-bold text-white"
      style={{ background: 'var(--biome)' }}
    >
      {num}
    </span>
    <div className="min-w-0">
      <p className="kicker" style={{ color: 'var(--biome-accent)' }}>
        {t('session.apartat')} {num}
        {phaseLabel(phase) && <> · {phaseLabel(phase)}</>}
      </p>
      <h2 className="text-2xl md:text-3xl leading-tight">
        <T>{title}</T>
      </h2>
    </div>
  </div>
)

// Bastiment (B i C) o repte (A) d'un apartat, segons el nivell triat.
// A 4t hi ha 3 nivells: A (ampliació, repte), B (estàndard, bastida) i
// C (adaptació, bastida visual — afegit 04/09/2026).
// La bastida de B decreix al llarg del curs (vegeu scaffoldFade a cada sN.js).
// El nivell C reaprofita el mateix `scaffold`: és el mínim que ha de veure a la
// web qui treballa amb la fitxa C, i no cal duplicar-lo a cada sN.js.
const ApartatExtra = ({ extras, nivell }) => {
  if (!extras) return null
  if ((nivell === 'B' || nivell === 'C') && extras.scaffold) {
    return (
      <div
        className="mt-5 rounded-xl border-s-4 p-4"
        style={{ borderInlineStartColor: 'var(--teal, #3a9e8c)', background: 'var(--teal-tint, #e6f4f1)' }}
      >
        <p className="kicker mb-1" style={{ color: 'var(--teal, #3a9e8c)' }}>
          🪜 {t('nivell.scaffold')}
        </p>
        <p>
          <T>{extras.scaffold}</T>
        </p>
      </div>
    )
  }
  if (nivell === 'A' && extras.challenge) {
    return (
      <div
        className="mt-5 rounded-xl border-s-4 p-4"
        style={{ borderInlineStartColor: 'var(--orange)', background: 'var(--orange-tint, #fdf0e8)' }}
      >
        <p className="kicker mb-1" style={{ color: 'var(--orange)' }}>
          🚀 {t('nivell.challenge')}
        </p>
        <p>
          <T>{extras.challenge}</T>
        </p>
      </div>
    )
  }
  return null
}

export default function SessionPage() {
  const { saId, sessionId } = useParams()
  const { nivell } = useNivell()
  const sa = getSA(saId)
  const session = getSession(saId, sessionId)

  if (!sa || !session) return <NotFoundPage />

  const idx = sa.sessionsData.findIndex((s) => s.id === session.id)
  const prev = sa.sessionsData[idx - 1]
  const next = sa.sessionsData[idx + 1]

  // Fitxa del nivell actiu (A = ampliació, B = estàndard, C = adaptació).
  // `hasLevel` distingeix la fitxa pròpia del nivell de la que arriba pel
  // fallback: mentre no totes les SA tinguin C, el botó ho ha de dir.
  const fitxaUrl = pickLevel(session.fitxaUrl, nivell)
  // appSrc pot ser una cadena o {A,B,C} (SA1·S3: la C té una app pròpia)
  const appSrcAny = pickLevel(session.appSrc, nivell)
  // appApartat: l'app viu en un altre apartat que no és l'EXPLORA (SA1·S2: lab de la prova justa, ap. 3)
  const appApartat = session.appApartat && session.appApartat !== '1' ? session.appApartat : null
  const appSrc = appApartat ? null : appSrcAny
  const fitxaEsDelNivell = hasLevel(session.fitxaUrl, nivell)

  // ── Apartats numerats com al full ───────────────────────────
  // Títol/temps de cada apartat surten de la guia del full (font única).
  const apartatMeta = {}
  session.fitxaGuide?.steps?.forEach((s) => {
    apartatMeta[s.apartat] = s
  })
  // Una sessió segueix l'estructura per apartats si la teoria hi està vinculada.
  const hasApartats = session.theoryPoints?.some((p) => p.apartat)
  const theoryByApartat = (n) => session.theoryPoints?.filter((p) => p.apartat === n) || []
  const graphicsByApartat = (n) => session.graphicResources?.filter((g) => g.apartat === n) || []
  // Gràfiques que han d'anar ABANS de la teoria de l'apartat (ordre lògic:
  // p. ex. mostrar els nivells d'organització abans de justificar res).
  const graphicsBefore = (n) => graphicsByApartat(n).filter((g) => g.before)
  // g.despresApp (mode guia): just a sota de l'aplicatiu, no al final de l'apartat.
  const graphicsDespresApp = (n) => graphicsByApartat(n).filter((g) => g.despresApp)
  const graphicsAfter = (n) =>
    graphicsByApartat(n).filter((g) => !g.before && !(session.guiaPerApartats && g.despresApp))
  // Apartats de teoria (2, 3, …): exclou l'1 (va dins d'Explora) i ordena.
  const theoryApartatNums = hasApartats
    ? [...new Set(session.theoryPoints.filter((p) => p.apartat && p.apartat !== '1').map((p) => p.apartat))].sort()
    : []
  const exploreEpistemic = hasApartats ? theoryByApartat('1') : []
  const looseGraphics = hasApartats
    ? session.graphicResources?.filter((g) => !g.apartat) || []
    : session.graphicResources || []

  // g.embed: la «figura» és una pàgina HTML autònoma (animació) i va en un iframe
  const GraphicFigure = ({ g }) => (
    <figure className="card overflow-hidden">
      {g.embed ? (
        <iframe
          src={asset(g.src)}
          title={g.title}
          className="block w-full border-0 bg-white"
          style={{ aspectRatio: g.aspect || '16 / 10', minHeight: g.minHeight }}
          loading="lazy"
          allowFullScreen
        />
      ) : g.zoom ? (
        // g.zoom: imatge densa (infografia) → clic per obrir-la a mida real
        <a href={asset(g.src)} target="_blank" rel="noopener" title="Obre la imatge a mida gran">
          <img src={asset(g.src)} alt={g.title} className="w-full bg-white cursor-zoom-in" loading="lazy" />
        </a>
      ) : (
        <img
          src={asset(g.src)}
          alt={g.title}
          className={`w-full bg-white${session.guiaPerApartats ? ' max-h-[75vh] object-contain' : ''}`}
          loading="lazy"
        />
      )}
      {/* `caption` és el peu per a l'alumnat; `note` (nota de producció) només
          es publica si la figura encara no té `caption`. */}
      <figcaption className="px-5 py-3 text-sm text-[var(--muted)]">
        <strong className="text-[var(--text)]">
          {g.id} · {g.title}
        </strong>{' '}
        — <T>{g.caption || g.note}</T>
        {g.zoom && (
          <a
            href={asset(g.src)}
            target="_blank"
            rel="noopener"
            className="mt-2 block font-semibold"
            style={{ color: 'var(--biome-accent)' }}
          >
            🔍 Obre-la a mida gran
          </a>
        )}
      </figcaption>
    </figure>
  )

  // ── MODE GUIA (`session.guiaPerApartats`, portat de 3r el 10/11/2026) ──
  // Un sol recorregut que segueix `fitxaGuide.steps` en ordre: cada apartat de
  // la fitxa porta dins seu què s'hi fa, les figures, la teoria i les pistes.
  // Els passos sense número (apartat "—": revisió de deures, punts pendents de
  // la sessió anterior, posada en comú…) s'hi intercalen; per això la sessió
  // comença sempre pel que va quedar pendent. Figures o teoria sense pas
  // conegut surten al final, mai es perden.
  const guiaSteps = session.fitxaGuide?.steps || []
  const guiaNums = guiaSteps.map((s) => s.apartat)
  const apartat0 = session.repas || session.ideesPrevies
  // L'activitat d'exploració va al pas marcat `explora: true`; si cap pas ho
  // diu, a l'apartat 1 (com al mode clàssic).
  const pasExplora = guiaSteps.some((s) => s.explora) ? null : '1'
  const orfes = session.guiaPerApartats
    ? {
        graphics: (session.graphicResources || []).filter((g) => !guiaNums.includes(g.apartat)),
        theory: (session.theoryPoints || []).filter((p) => !guiaNums.includes(p.apartat)),
      }
    : null
  const goToStep = (i) =>
    document.getElementById(`pas-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const renderGuiaMapa = () => (
    <section className="pb-12">
      <SectionTitle>{t('session.guiaTitle')}</SectionTitle>
      <div className="card p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 text-[var(--muted)]">{t('session.guiaIntro')}</p>
          {fitxaUrl && (
            <a
              href={asset(fitxaUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[var(--purple-ink)] px-4 py-2 font-display font-semibold text-white hover:bg-[var(--purple-deep)] transition-colors"
            >
              📄 {t('session.downloadFitxa')} (Nivell {fitxaEsDelNivell ? nivell : 'B'})
            </a>
          )}
        </div>
        <ol className="grid gap-1">
          {guiaSteps.map((step, i) => (
            <li key={i}>
              <button
                onClick={() => goToStep(i)}
                className="tap flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-start hover:bg-[var(--bg-soft)]"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display font-bold text-white"
                  style={{ background: step.apartat === '—' ? 'var(--muted)' : 'var(--biome)' }}
                >
                  {step.apartat === '—' ? step.icon || '•' : step.apartat}
                </span>
                <span className="min-w-0 flex-1">
                  <T>{step.title}</T>
                </span>
                {step.time && (
                  <span className="shrink-0 text-sm text-[var(--muted)]">{tempsNivell(step.time, nivell)}</span>
                )}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )

  const renderGuiaPas = (step, index) => {
    const num = step.apartat
    const numerat = num !== '—'
    const exploraAqui = step.explora || (numerat && pasExplora === num)
    const appAqui = appSrcAny && numerat && (session.appApartat ? session.appApartat === num : num === '1')
    return (
      <section key={index} id={`pas-${index}`} className="scroll-mt-20 pb-12">
        <div className="mb-5 flex items-start gap-4">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-2xl font-bold text-white"
            style={{ background: numerat ? 'var(--biome)' : 'var(--muted)' }}
          >
            {numerat ? num : step.icon || '•'}
          </span>
          <div className="min-w-0">
            <p className="kicker" style={{ color: 'var(--biome-accent)' }}>
              {numerat ? <>{t('session.apartat')} {num}</> : t('session.pasSenseApartat')}
              {phaseLabel(step.phase) && <> · {phaseLabel(step.phase)}</>}
              {step.time && <> · ⏱️ {tempsNivell(step.time, nivell)}</>}
            </p>
            <h2 className="text-2xl md:text-3xl leading-tight">
              <T>{step.title}</T>
            </h2>
          </div>
        </div>

        <div
          className="mb-6 rounded-xl border-s-4 p-4"
          style={{ borderInlineStartColor: 'var(--biome)', background: 'var(--bg-soft)' }}
        >
          <p className="kicker mb-1">📝 {t(numerat ? 'session.aLaFitxa' : 'session.queFas')}</p>
          <p>
            <T>{step.instruction}</T>
          </p>
          {/* Punts pendents (deures, material que calia portar…): llista de comprovació */}
          {step.items?.length > 0 && (
            <ul className="mt-3 space-y-2">
              {step.items.map((it, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden="true">☑️</span>
                  <p className="min-w-0 flex-1">
                    <T>{it}</T>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {num === '0' && apartat0 && (
          <div className="card mb-6 p-6">
            {apartat0.startPoint && (
              <p className="mb-5">
                <T>{apartat0.startPoint}</T>
              </p>
            )}
            <ol className="space-y-5">
              {apartat0.prompts.map((p, i) => (
                <li key={i} className="flex gap-4">
                  <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                    {i + 1}
                  </span>
                  <p className="min-w-0 flex-1 pt-1">
                    <T>{p.text}</T>
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm italic text-[var(--muted)]">
              {apartat0.note ? <T>{apartat0.note}</T> : t('session.ideesPreviesNote')}
            </p>
          </div>
        )}

        {exploraAqui && session.exploreActivity && (
          <div className="mb-6">
            <ActivityCard activity={session.exploreActivity} />
          </div>
        )}

        {numerat && graphicsBefore(num).length > 0 && (
          <div className="mb-6 grid gap-6">
            {graphicsBefore(num).map((g) => (
              <GraphicFigure key={g.id} g={g} />
            ))}
          </div>
        )}

        {numerat && session.casNoticia?.apartat === num && (
          <div className="mb-6">
            <CasNoticia cas={session.casNoticia} />
          </div>
        )}

        {appAqui && (
          <div className="mb-6">
            <AppFrame appSrc={appSrcAny} title={session.title} />
          </div>
        )}

        {numerat && graphicsDespresApp(num).length > 0 && (
          <div className="mb-6 grid gap-6">
            {graphicsDespresApp(num).map((g) => (
              <GraphicFigure key={g.id} g={g} />
            ))}
          </div>
        )}

        {exploraAqui && session.exploreInstructions && (
          <div className="card mb-6 p-6">
            <ol className="space-y-4">
              {session.exploreInstructions.map((text, i) => (
                <li key={i} className="flex gap-4">
                  <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                    {i + 1}
                  </span>
                  <p className="pt-1">
                    <T>{text}</T>
                  </p>
                </li>
              ))}
            </ol>
            {session.exploreMaterials && (
              <div className="mt-6 rule pt-4">
                <p className="kicker mb-2">{t('session.materials')}</p>
                <ul className="flex flex-wrap gap-2">
                  {session.exploreMaterials.map((m, i) => (
                    <li
                      key={i}
                      className="rounded-full bg-[var(--bg-soft)] border border-[var(--rule)] px-3 py-1 text-sm"
                    >
                      <T>{m}</T>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {session.exploreNote && (
              <p className="mt-5 text-sm italic text-[var(--muted)]">
                <T>{session.exploreNote}</T>
              </p>
            )}
          </div>
        )}

        {numerat && theoryByApartat(num).length > 0 && (
          <div className="mb-6 space-y-5">
            {theoryByApartat(num).map((p, i) => (
              <TheoryCard key={p.id} point={p} index={i} />
            ))}
          </div>
        )}
        {numerat && graphicsAfter(num).length > 0 && (
          <div className="mb-6 grid gap-6">
            {graphicsAfter(num).map((g) => (
              <GraphicFigure key={g.id} g={g} />
            ))}
          </div>
        )}
        {numerat && session.miniHistoria?.apartat === num && (
          <div className="mb-6">
            <MiniHistoria historia={session.miniHistoria} />
          </div>
        )}

        {step.hints?.length > 0 && <Hint hints={step.hints} />}
        {numerat && <ApartatExtra extras={session.apartatExtras?.[num]} nivell={nivell} />}
      </section>
    )
  }

  const renderGuia = () => (
    <>
      {renderGuiaMapa()}
      {guiaSteps.map(renderGuiaPas)}
      {(orfes.graphics.length > 0 || orfes.theory.length > 0) && (
        <section className="pb-12">
          <p className="kicker mb-4">📈 {t('session.graphicResources')}</p>
          <div className="grid gap-6">
            {orfes.theory.map((p, i) => (
              <TheoryCard key={p.id} point={p} index={i} />
            ))}
            {orfes.graphics.map((g) => (
              <GraphicFigure key={g.id} g={g} />
            ))}
          </div>
        </section>
      )}
    </>
  )

  return (
    <div className={`biome-${sa.biome}`}>
      {/* ── SECCIÓ 1 · ENGANXA ─────────────────────────────── */}
      <section className="relative">
        <BiomeImage
          src={session.engageImage}
          title={session.title}
          biome={sa.biome}
          className="h-72 md:h-[26rem] w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, var(--bg) 8%, transparent 75%)' }}
          aria-hidden="true"
        />
        <div className="absolute bottom-0 inset-x-0">
          <div className="mx-auto max-w-4xl px-4 pb-6">
            <p className="kicker" style={{ color: 'var(--biome-accent)' }}>
              {sa.id.toUpperCase()} · {t('sa.session')} {session.sessionNumber}
              {session.isFinalSession && <> · 🏁 {t('sa.finalSession')}</>}
              {session.isKeySession && <> · ★ {t('sa.keySession')}</>}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4">
        {/* Bandeau aula invertida */}
        {session.flippedReading && (
          <p className="mt-6 rounded-xl border border-[var(--rule-strong)] bg-[var(--surface)] px-5 py-3 text-sm">
            📚 <strong>{t('session.flippedReading')}:</strong> {session.flippedReading}
          </p>
        )}

        {/* L'ENGANXADA: la pregunta provocadora al principi de la sessió */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="py-10"
        >
          <p className="kicker mb-3" style={{ color: 'var(--biome-accent)' }}>👋 {t('session.comencem')}</p>
          {/* El títol és el mateix que el de la fitxa (curt). La pregunta
              provocadora, que és llarga, viu en una targeta acotada. */}
          <h1 className="text-4xl md:text-5xl leading-tight mb-5">
            <T>{session.title}</T>
          </h1>
          {session.engageQuestion && (
            <div className="mb-5 max-w-2xl rounded-2xl border border-[var(--rule-strong)] bg-[var(--surface)] p-5">
              <p className="kicker mb-1" style={{ color: 'var(--biome-accent)' }}>❓ {t('session.preguntaDia')}</p>
              <p className="text-xl leading-snug">
                <T>{session.engageQuestion}</T>
              </p>
            </div>
          )}
          {session.engageContext && (
            <p className="italic text-[var(--muted)] max-w-2xl">
              <T>{session.engageContext}</T>
            </p>
          )}
          {/* Repte inicial: el text informatiu dens que abans anava al títol de
              la sessió. El títol ha de ser un ganxo curt; el que cal explicar
              viu aquí, en una targeta pròpia, i mai al títol. */}
          {session.repteInicial && (
            <div className="mt-6 rounded-2xl border border-[var(--rule-strong)] bg-[var(--surface)] p-5">
              <p className="kicker mb-1" style={{ color: 'var(--biome-accent)' }}>🎯 {t('session.repteInicial')}</p>
              <p className="text-lg">
                <T>{session.repteInicial}</T>
              </p>
            </div>
          )}
          {session.engageChallenge && (
            <div
              className="mt-6 rounded-2xl border-s-4 p-5"
              style={{ borderInlineStartColor: 'var(--biome)', background: 'var(--bg-soft)' }}
            >
              <p className="kicker mb-1" style={{ color: 'var(--biome-accent)' }}>⚡ Provem-ho</p>
              <p className="text-lg">
                <T>{session.engageChallenge}</T>
              </p>
            </div>
          )}
          {session.engageVideo && (
            <div className="mt-6 rounded-2xl overflow-hidden border border-[var(--rule)]">
              <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
                {session.engageVideo.type === 'youtube' ? (
                  <iframe
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                    src={`https://www.youtube.com/embed/${session.engageVideo.youtubeId}?rel=0${
                      session.engageVideo.start ? `&start=${session.engageVideo.start}` : ''
                    }${session.engageVideo.end ? `&end=${session.engageVideo.end}` : ''}`}
                    title={session.engageVideo.title || t('session.comencem')}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    src={asset(session.engageVideo.src)}
                    controls
                    playsInline
                  />
                )}
              </div>
              {session.engageVideo.note && (
                <p className="px-4 py-2 text-xs text-[var(--muted)]" style={{ background: 'var(--bg-soft)' }}>
                  🎬 <T>{session.engageVideo.note}</T>
                </p>
              )}
            </div>
          )}
        </motion.section>

        {/* ── OBJECTIUS PER NIVELL + selector A/B/C ───────────── */}
        {session.levelObjectives && (
          <section className="pb-12">
            <div className="card p-6">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="kicker mb-1" style={{ color: 'var(--biome-accent)' }}>
                    🎯 {t('nivell.objectives')}
                  </p>
                  <p className="text-sm text-[var(--muted)]">{t('nivell.objectivesHint')}</p>
                </div>
                <NivellSelector />
              </div>
              <ul className="space-y-2">
                {(pickLevel(session.levelObjectives, nivell) || []).map((o, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1 text-[var(--biome-accent)]" aria-hidden="true">
                      ○
                    </span>
                    <p>
                      <T>{o}</T>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {session.guiaPerApartats ? renderGuia() : (<>
        {/* ── APARTAT 0 · IDEES PRÈVIES (abans de tocar teoria) ── */}
        {session.ideesPrevies && (
          <section className="pb-12">
            <ApartatHeader
              num="0"
              phase={apartatMeta['0']?.phase || 'engage'}
              title={apartatMeta['0']?.title || t('session.ideesPrevies')}
              time={tempsNivell(apartatMeta['0']?.time, nivell)}
            />
            <div className="card p-6">
              {session.ideesPrevies.startPoint && (
                <div
                  className="mb-6 rounded-xl border-s-4 p-4"
                  style={{ borderInlineStartColor: 'var(--biome)', background: 'var(--bg-soft)' }}
                >
                  <p className="kicker mb-1">🔗 {t('session.startPoint')}</p>
                  <p>
                    <T>{session.ideesPrevies.startPoint}</T>
                  </p>
                </div>
              )}
              <ol className="space-y-5">
                {session.ideesPrevies.prompts.map((p, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                      {i + 1}
                    </span>
                    <p className="min-w-0 flex-1 pt-1">
                      <T>{p.text}</T>
                    </p>
                    {false && (
                        <div className="mt-3 flex min-h-[7rem] items-center justify-center rounded-xl border-2 border-dashed border-[var(--rule-strong)] text-sm text-[var(--muted)]">
                          {t('session.apartatFullRef', { n: '0' })}
                        </div>
                      )}
                    {false && (
                        // Inici de frase: només a NIVELL C (suport). B/A escriuen lliure.
                        <p className="mt-2 border-b border-[var(--rule-strong)] pb-1 text-[var(--muted)]">
                          {nivell === 'C' && p.starter ? p.starter : ' '}
                        </p>
                      )}
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm italic text-[var(--muted)]">
                {t('session.ideesPreviesNote')}
              </p>
            </div>
          </section>
        )}

        {/* ── APARTAT 1 · EXPLORA (l'app interactiva i les hipòtesis) ── */}
        {(session.exploreInstructions || appSrc) && (
          <section className="pb-12">
            {apartatMeta['1'] ? (
              <ApartatHeader
                num="1"
                phase={apartatMeta['1'].phase || 'explore'}
                title={apartatMeta['1'].title}
                time={tempsNivell(apartatMeta['1'].time || session.exploreDuration, nivell)}
              />
            ) : (
              <SectionTitle>{t('session.explore')}</SectionTitle>
            )}

            {/* Instruccions senzilles per projectar: Què / Qui / Temps + temporitzador */}
            {session.exploreActivity && (
              <div className="mb-8">
                <ActivityCard activity={session.exploreActivity} />
              </div>
            )}

            {/* Figures de l'apartat 1 (abans, les de l'1 no es pintaven enlloc) */}
            {hasApartats && graphicsBefore('1').length > 0 && (
              <div className="mb-8 grid gap-6">
                {graphicsBefore('1').map((g) => (
                  <GraphicFigure key={g.id} g={g} />
                ))}
              </div>
            )}

            {appSrc && (
              <div className="mb-8">
                <AppFrame appSrc={appSrc} title={session.title} />
              </div>
            )}

            {session.exploreInstructions && (
              <div className="card p-6">
                <ol className="space-y-4">
                  {session.exploreInstructions.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                        {i + 1}
                      </span>
                      <p className="pt-1">
                        <T>{step}</T>
                      </p>
                    </li>
                  ))}
                </ol>
                {session.exploreMaterials && (
                  <div className="mt-6 rule pt-4">
                    <p className="kicker mb-2">{t('session.materials')}</p>
                    <ul className="flex flex-wrap gap-2">
                      {session.exploreMaterials.map((m, i) => (
                        <li
                          key={i}
                          className="rounded-full bg-[var(--bg-soft)] border border-[var(--rule)] px-3 py-1 text-sm"
                        >
                          <T>{m}</T>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {session.exploreNote && (
                  <p className="mt-5 text-sm italic text-[var(--muted)]">{session.exploreNote}</p>
                )}
              </div>
            )}

            {hasApartats && graphicsAfter('1').length > 0 && (
              <div className="mt-8 grid gap-6">
                {graphicsAfter('1').map((g) => (
                  <GraphicFigure key={g.id} g={g} />
                ))}
              </div>
            )}

            {/* Moment epistèmic durant l'exploració (apartat 1 de la teoria) */}
            {exploreEpistemic.length > 0 && (
              <div className="mt-6 space-y-5">
                {exploreEpistemic.map((p, i) => (
                  <TheoryCard key={p.id} point={p} index={i} />
                ))}
              </div>
            )}
            {session.casNoticia?.apartat === '1' && (
              <div className="mt-6">
                <CasNoticia cas={session.casNoticia} />
              </div>
            )}
            {session.miniHistoria?.apartat === '1' && (
              <div className="mt-6">
                <MiniHistoria historia={session.miniHistoria} />
              </div>
            )}
            <ApartatExtra extras={session.apartatExtras?.['1']} nivell={nivell} />
          </section>
        )}

        {/* ── APARTATS 2…N · LA TEORIA (vinculada als apartats del full) ── */}
        {hasApartats ? (
          theoryApartatNums.map((num) => (
            <section key={num} className="pb-12">
              <ApartatHeader
                num={num}
                phase={apartatMeta[num]?.phase || 'explica'}
                title={apartatMeta[num]?.title || t('session.explica')}
                time={tempsNivell(apartatMeta[num]?.time, nivell)}
              />
              {graphicsBefore(num).length > 0 && (
                <div className="mb-8 grid gap-6">
                  {graphicsBefore(num).map((g) => (
                    <GraphicFigure key={g.id} g={g} />
                  ))}
                </div>
              )}
              {appApartat === num && appSrcAny && (
                <div className="mb-8">
                  <AppFrame appSrc={appSrcAny} title={session.title} />
                </div>
              )}
              <div className="space-y-5">
                {theoryByApartat(num).map((p, i) => (
                  <TheoryCard key={p.id} point={p} index={i} />
                ))}
              </div>
              {graphicsAfter(num).length > 0 && (
                <div className="mt-8 grid gap-6">
                  {graphicsAfter(num).map((g) => (
                    <GraphicFigure key={g.id} g={g} />
                  ))}
                </div>
              )}
              {session.casNoticia?.apartat === num && (
                <div className="mt-8">
                  <CasNoticia cas={session.casNoticia} />
                </div>
              )}
              {session.miniHistoria?.apartat === num && (
                <div className="mt-8">
                  <MiniHistoria historia={session.miniHistoria} />
                </div>
              )}
              <ApartatExtra extras={session.apartatExtras?.[num]} nivell={nivell} />
            </section>
          ))
        ) : (
          <section className="pb-12">
            <SectionTitle>{t('session.explica')}</SectionTitle>
            <div className="space-y-5">
              {session.theoryPoints.map((p, i) => (
                <TheoryCard key={p.id} point={p} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Gràfiques no vinculades a cap apartat */}
        {looseGraphics.length > 0 && (
          <section className="pb-12">
            <p className="kicker mb-4">📈 {t('session.graphicResources')}</p>
            <div className="grid gap-6">
              {looseGraphics.map((g) => (
                <GraphicFigure key={g.id} g={g} />
              ))}
            </div>
          </section>
        )}

        {/* ── PISTES PER A LA FITXA (després de la teoria) ────── */}
        {session.fitxaGuide && (
          <section className="pb-12">
            <SectionTitle>{t('session.pistesTitle')}</SectionTitle>
            <p className="mb-6 text-[var(--muted)]">{t('session.pistesIntro')}</p>
            <FitxaGuide guide={session.fitxaGuide} />
          </section>
        )}

        </>)}

        {/* ── SECCIÓ 4 · ELABORA (materials i descàrregues) ───── */}
        <section className="pb-12">
          <SectionTitle>{t('session.elabora')}</SectionTitle>

          <div className="card p-6">
            <div className="flex flex-wrap gap-3">
              {fitxaUrl ? (
                <a
                  href={asset(fitxaUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[var(--purple-ink)] px-5 py-2.5 font-display font-semibold text-white hover:bg-[var(--purple-deep)] transition-colors"
                >
                  📄 {t('session.downloadFitxa')} (Nivell {fitxaEsDelNivell ? nivell : 'B'})
                </a>
              ) : (
                <span className="rounded-xl border border-[var(--rule-strong)] px-5 py-2.5 text-[var(--muted)]">
                  📄 {t('session.fitxaAtClass')}
                </span>
              )}
              {fitxaUrl && nivell === 'C' && !fitxaEsDelNivell && (
                <p className="w-full text-sm italic text-[var(--muted)]">{t('nivell.senseFitxa')}</p>
              )}
              {session.retallablesUrl && (
                <a
                  href={asset(session.retallablesUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[var(--rule-strong)] px-5 py-2.5 font-display font-semibold hover:bg-[var(--paper-2)] transition-colors"
                >
                  ✂️ Retallables
                </a>
              )}
              {/* Material de sessió per a l'alumnat (dossiers, casos de reserva…).
                  El que és només docent (claus) viu a l'Espai docent. */}
              {session.sessionMaterials?.filter((m) => m.who !== 'docent').map((m) => (
                <a
                  key={m.id}
                  href={asset(m.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[var(--rule-strong)] px-5 py-2.5 font-display font-semibold hover:bg-[var(--paper-2)] transition-colors"
                >
                  📎 <T>{m.title}</T>
                </a>
              ))}
              {session.rubricUrl && (
                <a
                  href={asset(session.rubricUrl)}
                  className="rounded-xl bg-[var(--purple-ink)] px-5 py-2.5 font-display font-semibold text-white hover:bg-[var(--purple-deep)] transition-colors"
                  download
                >
                  ⬇ {t('session.downloadRubrica')}
                </a>
              )}
              {session.teoriaPdfUrl ? (
                <a
                  href={asset(session.teoriaPdfUrl)}
                  className="rounded-xl bg-[var(--purple-ink)] px-5 py-2.5 font-display font-semibold text-white hover:bg-[var(--purple-deep)] transition-colors"
                  download
                >
                  ⬇ {t('session.downloadTeoria')}
                </a>
              ) : (
                <span className="rounded-xl border border-dashed border-[var(--rule-strong)] px-5 py-2.5 text-[var(--muted)]">
                  ⏳ {t('session.teoriaSoon')}
                </span>
              )}
            </div>
            {session.elaborateNote && (
              <p className="mt-5 italic text-[var(--muted)]">
                <T>{session.elaborateNote}</T>
              </p>
            )}
          </div>
        </section>

        {/* ── SECCIÓ 5 · EXIT TIQUET ───────────────────────── */}
        {/* Una sessió sense tiquet (p. ex. SA2-S4, que acaba amb la prova) no el declara. */}
        {(session.exitTicketUrl || session.exitTicketQuestions?.length > 0) && (
        <section className="pb-12">
          <SectionTitle>
            {t('session.exitTicket')}
            {/* On es fa i quants minuts ocupa. Els de paper són un apartat ★ del
                full amb el seu temps; sense això la guia web declarava menys
                minuts que el full i no es veia on s'havia d'escriure. */}
            {session.exitTicketWhere ? (
              // Sessions on l'exit tiquet no és ni un full a part ni un formulari:
              // les preguntes ja viuen dins d'un apartat de la fitxa.
              <> · {session.exitTicketWhere}</>
            ) : (
              // A classe sempre en paper; l'online viu a la seccio «Has faltat a classe?».
              <> · {t(session.exitTicketDuration ? 'session.exitOnPaperStar' : 'session.exitOnPaper')}</>
            )}
          </SectionTitle>
          {session.exitTicketNote && (
            <p className="mb-4 italic text-[var(--muted)]">{session.exitTicketNote}</p>
          )}
          {/* Criteri curricular que avalua el tiquet (el mateix que surt imprès al full). */}
          {session.exitTicketCriteri && getCriteri(session.exitTicketCriteri) && (
            <p className="mb-4 text-sm text-[var(--muted)]">
              📐 {t('session.criteriNum')} <strong>{session.exitTicketCriteri}</strong> ·{' '}
              <T>{getCriteri(session.exitTicketCriteri).resum}</T>
            </p>
          )}
          {/* Full imprimible del tiquet de sortida: mig A4, dos tiquets per full
              (es retalla per la línia de punts). Generat per
              scripts/_exit-tickets/build_tickets.py. */}
          {/* exitTicketUrl pot ser per nivells ({A,B,C}): la C té full propi. */}
          {session.exitTicketUrl && (
            <a
              href={asset(pickLevel(session.exitTicketUrl, nivell))}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-4 inline-block rounded-xl border border-[var(--rule-strong)] px-5 py-2.5 font-display font-semibold hover:bg-[var(--paper-2)] transition-colors"
            >
              🎟️ {t('session.exitTicketSheet')}
            </a>
          )}
          {/* A classe l'exit tiquet es fa SEMPRE en paper (B/C). El formulari online
              viu nomes a la seccio 7 «Has faltat a classe?». */}
          <p className="card px-5 py-4">✏️ {t('session.exitPaperNote')}</p>
        </section>
        )}

        {/* Estructura informe (SA2 S7) */}
        {session.reportStructure && (
          <section className="pb-12">
            <SectionTitle>{session.reportStructure.title}</SectionTitle>
            <div className="card p-6">
              <div className="grid gap-4 md:grid-cols-2 mb-6">
                <div className="rounded-xl bg-[var(--bg-soft)] p-4">
                  <p className="kicker mb-1">{t('session.roleA')}</p>
                  <p className="text-sm">{session.reportStructure.roles.A}</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-soft)] p-4">
                  <p className="kicker mb-1">{t('session.roleB')}</p>
                  <p className="text-sm">{session.reportStructure.roles.B}</p>
                </div>
              </div>
              <ol className="space-y-2">
                {session.reportStructure.sections.map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-[var(--biome-accent)] font-display font-bold">•</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ── SECCIÓ 6 · FEINA A CASA ──────────────────────── */}
        <section className="pb-12">
          <SectionTitle>{t('session.homework')}</SectionTitle>
          <div className="card p-6 space-y-4">
            {session.deliverables && (
              <div className="rounded-xl border border-[var(--rule-strong)] bg-[var(--surface-2)] p-4">
                <p className="kicker mb-2">📦 {t('session.deliverables')}</p>
                <ul className="space-y-1">
                  {session.deliverables.map((d, i) => (
                    <li key={i}>
                      <strong><T>{d.name}</T></strong>
                      {d.note && (
                        <span className="text-[var(--muted)]">
                          {' '}— <T>{d.note}</T>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {session.homework?.description && session.homework.description !== 'Cap.' ? (
              <>
                <p className="text-lg">
                  <T>{session.homework.description}</T>
                </p>
                {session.homework.secondTask && (
                  <p>
                    <strong>{t('homework.also')}:</strong> <T>{session.homework.secondTask}</T>
                  </p>
                )}
                {session.homework.note && (
                  <p className="italic text-[var(--orange)]">
                    ⚠️ <T>{session.homework.note}</T>
                  </p>
                )}
                {/* Plantilla d'assaig per nivells: la C la porta a la fitxa,
                    la B la té aquí (postura → raó → prova). */}
                {hasLevel(session.plantillaAssaig, nivell) && (
                  <PlantillaAssaig plantilla={pickLevel(session.plantillaAssaig, nivell)} />
                )}
              </>
            ) : (
              <p className="text-[var(--muted)]">
                {session.homework?.description === 'Cap.'
                  ? session.homework.description + ' ' + (session.homework.note || '')
                  : t('homework.none')}
              </p>
            )}
          </div>
        </section>

        {/* ── SECCIÓ 7 · HAS FALTAT? ───────────────────────── */}
        <section className="pb-12">
          <Accordion title={`🏠 ${t('session.recovery')}`} defaultOpen={false}>
            <p className="kicker mb-4">{t('session.recoverySteps')}</p>
            <ol className="space-y-4">
              {session.recoveryInstructions.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                    {i + 1}
                  </span>
                  <p className="pt-1">
                    <T>{step}</T>
                  </p>
                </li>
              ))}
            </ol>
            {session.exitTicketQuestions?.length > 0 && (
              <div className="mt-6">
                <Accordion title={t('session.exitOnlineAccordion')}>
                  <ExitTicketForm session={session} />
                </Accordion>
              </div>
            )}
          </Accordion>
        </section>

        {/* ── QUÈ S'AVALUA · criteris oficials (text literal del currículum) ── */}
        {session.criterisAvaluacio?.length > 0 && (
          <section className="pb-6">
            <Accordion title="📋 Què s'avalua d'aquesta sessió" defaultOpen={false}>
              <p className="mb-5">
                <T>
                  {"Això és allò de què t'avaluaran en aquesta sessió. La feina que has de fer avui són els objectius del teu nivell, de més amunt: aquesta llista només diu com es mirarà. No cal que te l'aprenguis."}
                </T>
              </p>
              <ul className="space-y-5">
                {ordenaCriteris(session.criterisAvaluacio).map((codi) => {
                  const c = getCriteri(codi)
                  if (!c) return null
                  const ce = getCompetency(ceDeCriteri(codi))
                  return (
                    <li key={codi}>
                      <p className="kicker mb-1" style={{ color: 'var(--biome-accent)' }}>
                        {ce.emoji} {ceDeCriteri(codi)} <T>{ce.name}</T> · {t('session.criteriNum')}{' '}
                        {codi}
                      </p>
                      <p className="mb-1">
                        <T>{c.resum}</T>
                      </p>
                      <details className="text-xs text-[var(--muted)]">
                        <summary className="cursor-pointer">
                          {t('session.criteriOfficial')}
                        </summary>
                        <p className="mt-1 leading-relaxed" lang="ca">
                          {c.oficial}
                        </p>
                      </details>
                    </li>
                  )
                })}
              </ul>
            </Accordion>
          </section>
        )}

        {/* Competències i OA de la sessió */}
        <section className="pb-10 flex flex-wrap gap-2">
          {session.oaLinks.map((oa) => (
            <span
              key={oa}
              className="rounded-full px-3 py-1 text-xs font-semibold text-white"
              style={{ background: 'var(--biome)' }}
            >
              {oa}
            </span>
          ))}
          {session.competencies.map((ce) => {
            const c = getCompetency(ce)
            return (
              <span
                key={ce}
                className="rounded-full border border-[var(--rule-strong)] px-3 py-1 text-xs text-[var(--muted)]"
                title={c.name}
              >
                {c.emoji} {ce}
              </span>
            )
          })}
        </section>

        {/* Navegació prev / següent */}
        <nav className="rule flex items-center justify-between gap-4 py-6 pb-10">
          <Link to={`/sa/${sa.id}`} className="text-[var(--purple)] hover:underline text-sm">
            ← {t('session.backToSA')}
          </Link>
          <div className="flex gap-3">
            {prev && (
              <Link
                to={`/sa/${sa.id}/${prev.id}`}
                className="rounded-xl border border-[var(--rule-strong)] px-4 py-2 text-sm hover:border-[var(--biome-accent)] transition-colors"
              >
                ← {t('session.prevSession')}
              </Link>
            )}
            {next && (
              <Link
                to={`/sa/${sa.id}/${next.id}`}
                className="rounded-xl border border-[var(--rule-strong)] px-4 py-2 text-sm hover:border-[var(--biome-accent)] transition-colors"
              >
                {t('session.nextSession')} →
              </Link>
            )}
          </div>
        </nav>
      </div>
    </div>
  )
}
