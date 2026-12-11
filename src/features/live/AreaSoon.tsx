// Live for a language whose village isn't built yet (12/10, one Africa world): you are in that language's area of the
// same world. The map shows every area; yours is marked, built ones glow green. Its money is named in that language.
import AFRICA from '../world/art/africa.json';
import { AREAS, areaOf, type SectionProgress } from './oneWorld';
import { getLanguageById } from '../../data/languages';
import './LiveRoom.css';

const V = (AFRICA as unknown as { villages: Record<string, { x: number; y: number }> }).villages;

export function AreaSoon({ lang, en, onExit }: { lang: string; en: boolean; onExit: () => void }) {
  const me = areaOf(lang);
  const L = getLanguageById(lang);
  const name = L?.name ?? lang;
  return (
    <div className="lr as">
      <header className="lr-top">
        <button type="button" className="lr-back" onClick={onExit} aria-label={en ? 'Back' : 'Retour'}>←</button>
        <div className="lr-title"><b>{en ? `The ${name} area` : `La zone ${name}`}</b><span>{en ? 'One world: all of Africa' : "Un seul monde : toute l'Afrique"}</span></div>
      </header>
      <div className="as-map">
        <img src="/world/africa/map.webp" alt={en ? 'Map of Africa' : "Carte de l'Afrique"} draggable={false} />
        {AREAS.filter(a => V[a.lang]).map(a => (
          <span key={a.lang} className={`as-pin${a.lang === lang ? ' is-me' : ''}${a.playable ? ' is-open' : ''}`}
            style={{ left: `${V[a.lang].x * 100}%`, top: `${V[a.lang].y * 100}%` }}>
            {a.lang === lang ? (en ? 'You' : 'Toi') : a.playable ? a.name : ''}
          </span>
        ))}
      </div>
      <div className="as-card">
        <p><b>{en ? `You're in the ${name} area.` : `Tu es dans la zone ${name}.`}</b>{' '}
          {en ? `Its village is being built. When it opens you'll walk, talk and work here in ${name}, in the same world as everyone else.`
            : `Son village est en construction. À l'ouverture, tu marcheras, parleras et travailleras ici en ${name}, dans le même monde que tous les autres.`}</p>
        <p>{en ? <>Money here: <b>{me.money}</b> ({name} for money).</> : <>Argent ici : <b>{me.money}</b> (« argent » en {name}).</>}</p>
        <p className="as-small">{en ? 'Your lessons still work: every lesson you finish counts in this area.' : 'Tes leçons marchent toujours : chaque leçon terminée compte dans cette zone.'}</p>
        <button type="button" className="lr-card-go" onClick={onExit}>{en ? 'Back to lessons' : 'Retour aux leçons'}</button>
      </div>
    </div>
  );
}

/** Live before the open world is unlocked (12/10): pass any one section of any language first. */
export function WorldLocked({ en, best, onExit }: { en: boolean; best: SectionProgress | null; onExit: () => void }) {
  const name = best ? getLanguageById(best.lang)?.name ?? best.lang : '';
  return (
    <div className="lr as">
      <header className="lr-top">
        <button type="button" className="lr-back" onClick={onExit} aria-label={en ? 'Back' : 'Retour'}>←</button>
        <div className="lr-title"><b>{en ? 'The open world' : 'Le monde ouvert'}</b><span>{en ? 'One world: all of Africa' : "Un seul monde : toute l'Afrique"}</span></div>
      </header>
      <div className="as-map"><img src="/world/africa/map.webp" alt={en ? 'Map of Africa' : "Carte de l'Afrique"} draggable={false} /></div>
      <div className="as-card">
        <p><b>{en ? 'Pass one section to open the world.' : 'Termine une section pour ouvrir le monde.'}</b>{' '}
          {en ? 'Finish every lesson of any one section, in any language, and you can walk the whole of Africa, meet people and teleport to country servers.'
            : "Termine toutes les leçons d'une section, dans n'importe quelle langue, et tu pourras parcourir toute l'Afrique, rencontrer des gens et te téléporter vers les serveurs des pays."}</p>
        {best && (
          <>
            <p>{en ? 'Closest:' : 'Le plus proche :'} <b>{name} · {best.title}</b> — {best.done}/{best.total}</p>
            <div className="jq-time as-bar" aria-hidden="true"><i style={{ width: `${(best.done / best.total) * 100}%` }} /></div>
          </>
        )}
        <button type="button" className="lr-card-go" onClick={onExit}>{en ? 'Back to lessons' : 'Retour aux leçons'}</button>
      </div>
    </div>
  );
}
