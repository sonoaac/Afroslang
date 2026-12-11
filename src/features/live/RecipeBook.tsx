// Akwụkwọ nri, the recipe book of the live kitchen (user 12/09: "not only are they learning english theyre also
// learning actual native foods ... how to cook it too"). A list of dishes, then one dish: what it is and where it comes
// from, what to buy at the market (Igbo names), what is at home, the REAL method, what real cooks also add, and
// "Ka anyị sie ya!" to cook it with Nne. Facts and methods live in dishes.ts (sources: notes/igbo-dishes.md).
import { useState } from 'react';
import { DISHES, INGREDIENTS, iconOf, nairaIg, type Dish } from './dishes';

const HOME: Record<string, { ig: string; en: string; fr: string; icon: string }> = {
  wood: { ig: 'nkụ', en: 'firewood', fr: 'bois', icon: '' },
  salt: { ig: 'nnu', en: 'salt', fr: 'sel', icon: 'nnu' },
  pepper: { ig: 'ose', en: 'pepper', fr: 'piment', icon: 'ose' },
  yam: { ig: 'ji', en: 'yam', fr: 'igname', icon: 'ji' },
};

interface Props { en: boolean; lang: string; current: string; cooked: string[]; onCook: (d: Dish) => void; onClose: () => void }

export function RecipeBook({ en, current, cooked, onCook, onClose }: Props) {
  const [open, setOpen] = useState<Dish | null>(null);
  const t = (x: { en: string; fr: string }) => (en ? x.en : x.fr);
  const home = (d: Dish) => [...new Set(d.steps.map(s => s.goal.split(':')[1]).filter(k => k && HOME[k]))];

  return (
    <div className="rb" role="dialog" aria-label={en ? 'Recipe book' : 'Livre de recettes'}>
      <div className="rb-head">
        {open ? <button type="button" className="rb-back" onClick={() => setOpen(null)} aria-label={en ? 'All dishes' : 'Tous les plats'}>←</button> : <span />}
        <b>📖 Akwụkwọ nri</b>
        <button type="button" className="rb-x" onClick={onClose} aria-label={en ? 'Close' : 'Fermer'}>✕</button>
      </div>

      {!open && (
        <div className="rb-body">
          <p className="rb-intro">{en ? 'Real Igbo and Nigerian dishes. Pick one: Nne sends you to the market, then you cook it with her, in Igbo.'
            : 'De vrais plats igbo et nigérians. Choisis-en un : Nne t\'envoie au marché, puis tu le cuisines avec elle, en igbo.'}</p>
          <div className="rb-grid">
            {DISHES.map(d => (
              <button key={d.id} type="button" className={`rb-card${d.id === current ? ' is-now' : ''}`} onClick={() => setOpen(d)}>
                <img src={iconOf(d.icon)} alt="" />
                <b>{d.ig}</b>
                <span>{t(d)}</span>
                {cooked.includes(d.id) && <i className="rb-done" title={en ? 'Cooked' : 'Cuisiné'}>✓</i>}
              </button>
            ))}
          </div>
        </div>
      )}

      {open && (
        <div className="rb-body">
          <div className="rb-hero">
            <img src={iconOf(open.icon)} alt="" />
            <div><b>{open.ig}</b><span>{t(open)}</span><small>{t(open.from)}</small></div>
          </div>
          <p>{t(open.about)}</p>
          <p className="rb-served">🍽 {en ? 'Eaten ' : 'Se mange '}{t(open.served)}.</p>

          {open.buy.length > 0 && <>
            <h4>🛒 {en ? 'Buy at Ahịa Nkwọ' : 'À acheter à Ahịa Nkwọ'}</h4>
            <ul className="rb-ings">
              {open.buy.map(id => { const i = INGREDIENTS[id]; return (
                <li key={id}><img src={iconOf(id)} alt="" /><b>{i.ig}</b><span>{t(i)}</span><em title={nairaIg(i.price)}>₦{i.price}</em></li>
              ); })}
            </ul>
          </>}
          <h4>🏠 {en ? 'At home' : 'À la maison'}</h4>
          <ul className="rb-ings">
            {home(open).map(k => (
              <li key={k}>{HOME[k].icon ? <img src={iconOf(HOME[k].icon)} alt="" /> : <i className="rb-noimg">🪵</i>}<b>{HOME[k].ig}</b><span>{t(HOME[k])}</span></li>
            ))}
          </ul>

          <h4>👩🏾‍🍳 {en ? 'How to cook it (the real way)' : 'Comment le cuisiner (la vraie recette)'}</h4>
          <ol className="rb-method">{open.method.map((m, i) => <li key={i}>{t(m)}</li>)}</ol>
          <p className="rb-extra">{t(open.extra)}</p>

          <h4>🗣 {en ? 'What Nne will say' : 'Ce que Nne dira'}</h4>
          <ol className="rb-steps">{open.steps.map((s, i) => <li key={i}><b>{s.ig}</b><span>{t(s)}</span>{s.tip && <small>💡 {t(s.tip)}</small>}</li>)}</ol>

          <button type="button" className="rb-cook" onClick={() => onCook(open)}>
            Ka anyị sie ya! <span>{en ? "(let's cook it)" : '(cuisinons-le)'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
