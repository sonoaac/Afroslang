// AAO before it is unlocked (12/11: one finished lesson, any language, opens it).
import './LiveRoom.css';

export function WorldLocked({ en, onExit }: { en: boolean; onExit: () => void }) {
  return (
    <div className="lr as">
      <header className="lr-top">
        <button type="button" className="lr-back" onClick={onExit} aria-label={en ? 'Back' : 'Retour'}>←</button>
        <div className="lr-title"><b>AAO</b><span>{en ? 'Africa as One' : "L'Afrique unie"}</span></div>
      </header>
      <div className="as-map"><img src="/world/africa/map.webp" alt={en ? 'Map of Africa' : "Carte de l'Afrique"} draggable={false} /></div>
      <div className="as-card">
        <p><b>{en ? 'Finish one lesson to open AAO.' : 'Termine une leçon pour ouvrir AAO.'}</b>{' '}
          {en ? 'Finish any one lesson, in any language, and you can walk the whole of Africa, meet people, work jobs and join servers.'
            : "Termine une leçon, dans n'importe quelle langue, et tu pourras parcourir toute l'Afrique, rencontrer des gens, travailler et rejoindre des serveurs."}</p>
        <button type="button" className="lr-card-go" onClick={onExit}>{en ? 'Back to lessons' : 'Retour aux leçons'}</button>
      </div>
    </div>
  );
}
