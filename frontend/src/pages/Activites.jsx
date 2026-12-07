import { useState } from 'react';
import { activitesTypes, activitesData } from '../data/content';
import { Link, useParams, useNavigate } from 'react-router-dom';

/* ─── Couleurs par catégorie ──────────────────────────────────────────────── */
const CAT = {
  'Publication':  { color: '#3d6b4f', bg: '#eaf3ec', icon: '📄' },
  'Formation':    { color: '#5a8f6e', bg: '#e4f0e8', icon: '📚' },
  'Plaidoyer':    { color: '#c8933a', bg: '#fdf3e3', icon: '📢' },
  'Recherche':    { color: '#5c3d1e', bg: '#f5ede3', icon: '🔬' },
  'Terrain':      { color: '#a0722a', bg: '#fdf3e3', icon: '🌾' },
  'Mobilisation': { color: '#7a5c2e', bg: '#f0ebe0', icon: '🤝' },
  'Campagne':     { color: '#3d6b4f', bg: '#eaf3ec', icon: '📣' },
};
const defaultCat = { color: '#6b7280', bg: '#f3f4f6', icon: '📌' };
const getC = cat => CAT[cat] || defaultCat;

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
function formatDate(d) {
  return new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}
function formatMonth(d) {
  return new Date(d).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
}

/* ══════════════════════════════════════════════════════════════════════════
   PAGE LISTE
══════════════════════════════════════════════════════════════════════════ */
export default function Activites() {
  const allActivites = [...activitesData].sort((a, b) => new Date(b.date) - new Date(a.date));
  const categories = ['Toutes', ...Array.from(new Set(allActivites.map(a => a.categorie)))];
  const [activeFilter, setActiveFilter] = useState('Toutes');
  const [hoveredId, setHoveredId] = useState(null);

  const filtered = activeFilter === 'Toutes'
    ? allActivites
    : allActivites.filter(a => a.categorie === activeFilter);

  return (
    <div style={{ paddingTop: '80px', background: '#faf8f3' }}>

      {/* ── Hero ── */}
      <section style={{
        background: 'linear-gradient(140deg, #1a3328 0%, #2d5a3d 55%, #c8933a22 100%)',
        padding: '5rem 0 7rem',
        position: 'relative',
        overflow: 'hidden',
        color: 'white',
      }}>
        {/* Cercles déco */}
        <div style={{ position:'absolute', top:-80, right:-80, width:360, height:360, borderRadius:'50%', background:'rgba(200,147,58,0.10)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:-60, left:-60, width:260, height:260, borderRadius:'50%', background:'rgba(255,255,255,0.04)', pointerEvents:'none' }} />

        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(200,147,58,0.2)', border:'1px solid rgba(200,147,58,0.4)', color:'#f0c97a', padding:'5px 16px', borderRadius:30, fontSize:'0.75rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'1.5rem' }}>
            🌿 Sur le terrain
          </div>
          <h1 style={{ fontFamily:'Playfair Display', fontSize:'clamp(2rem,5vw,3.4rem)', lineHeight:1.15, marginBottom:'1.25rem', maxWidth:700 }}>
            Activités de l'Alliance
          </h1>
          <p style={{ opacity:0.78, maxWidth:580, lineHeight:1.9, fontSize:'1rem', marginBottom:'2.5rem' }}>
            Publications, plaidoyers, études de cas, mobilisations et interventions internationales
            de l'Alliance pour la Souveraineté Alimentaire MENA.
          </p>

          {/* Compteurs */}
          <div style={{ display:'flex', gap:'2.5rem', flexWrap:'wrap' }}>
            {[
              [allActivites.length, 'activités'],
              [Array.from(new Set(allActivites.map(a=>a.categorie))).length, 'catégories'],
              [allActivites.filter(a=>a.pdfUrl).length, 'documents PDF'],
            ].map(([v,l]) => (
              <div key={l} style={{ textAlign:'center' }}>
                <div style={{ fontFamily:'Playfair Display', fontSize:'2rem', fontWeight:700, color:'#f0c97a', lineHeight:1 }}>{v}</div>
                <div style={{ fontSize:'0.72rem', opacity:0.65, marginTop:3, letterSpacing:'0.05em' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Wave */}
        <div style={{ position:'absolute', bottom:-1, left:0, right:0 }}>
          <svg viewBox="0 0 1440 70" fill="none">
            <path d="M0,30 C480,70 960,0 1440,30 L1440,70 L0,70 Z" fill="#faf8f3" />
          </svg>
        </div>
      </section>

      {/* ── Types d'activités — Bento masonry (EN PREMIER) ── */}
      <section style={{ padding:'4rem 0 3.5rem', background:'#f0ede8' }}>
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:'2.5rem' }}>
            <h2 style={{ fontFamily:'Playfair Display', fontSize:'1.8rem', color:'#5c3d1e', marginBottom:'0.6rem' }}>Nos types d'activités</h2>
            <div style={{ width:50, height:3, background:'#c8933a', margin:'0 auto' }} />
          </div>
          <BentoTypes />
        </div>
      </section>

      {/* ── Filtres ── */}
      <section style={{ padding:'3rem 0 0', background:'#faf8f3' }}>
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:'1.5rem' }}>
            <h2 style={{ fontFamily:'Playfair Display', fontSize:'1.7rem', color:'#5c3d1e', marginBottom:'0.4rem' }}>Activités récentes</h2>
            <div style={{ width:50, height:3, background:'#c8933a', margin:'0 auto 1.5rem' }} />
          </div>
          <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap', justifyContent:'center' }}>
            {categories.map(cat => {
              const c = getC(cat);
              const active = activeFilter === cat;
              return (
                <button key={cat} onClick={() => setActiveFilter(cat)} style={{
                  display:'inline-flex', alignItems:'center', gap:6,
                  padding:'0.5rem 1.25rem', borderRadius:30,
                  border: active ? 'none' : `2px solid ${cat==='Toutes'?'#d1d5db':c.color+'55'}`,
                  background: active ? (cat==='Toutes'?'#1a3328':c.color) : 'white',
                  color: active ? 'white' : (cat==='Toutes'?'#374151':c.color),
                  fontWeight:700, fontSize:'0.82rem', cursor:'pointer',
                  transition:'all 0.18s',
                  boxShadow: active ? `0 4px 14px ${cat==='Toutes'?'rgba(26,51,40,0.3)':c.color+'50'}` : 'none',
                }}>
                  {cat !== 'Toutes' && <span>{c.icon}</span>}
                  {cat}
                  {cat !== 'Toutes' && (
                    <span style={{ fontSize:'0.68rem', background: active?'rgba(255,255,255,0.25)':'rgba(0,0,0,0.07)', padding:'1px 7px', borderRadius:10 }}>
                      {allActivites.filter(a=>a.categorie===cat).length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Grille 2 colonnes ── */}
      <section style={{ padding:'2.5rem 0 6rem', background:'#faf8f3' }}>
        <div className="container">
          <p style={{ textAlign:'center', color:'#9ca3af', fontSize:'0.82rem', marginBottom:'2rem' }}>
            {filtered.length} activité{filtered.length>1?'s':''} affichée{filtered.length>1?'s':''}
          </p>
          <div className="activites-grid" style={{
            display:'grid',
            gridTemplateColumns:'repeat(2, 1fr)',
            gap:'1.5rem',
          }}>
            {filtered.map(a => {
              const c = getC(a.categorie);
              const hov = hoveredId === a.id;
              return <ActivityCard key={a.id} a={a} c={c} hov={hov} onHover={setHoveredId} />;
            })}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          .activites-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

/* ─── Carte activité — design amélioré ───────────────────────────────────── */
function ActivityCard({ a, c, hov, onHover }) {
  return (
    <Link to={`/activites/${a.id}`} style={{ textDecoration:'none', display:'block', height:'100%' }}>
      <div
        onMouseEnter={() => onHover(a.id)}
        onMouseLeave={() => onHover(null)}
        style={{
          background:'white',
          borderRadius:20,
          overflow:'hidden',
          height:'100%',
          display:'flex',
          flexDirection:'column',
          boxShadow: hov ? '0 20px 56px rgba(0,0,0,0.13)' : '0 3px 18px rgba(0,0,0,0.07)',
          border:`1.5px solid ${hov ? c.color+'66' : '#ede9e1'}`,
          transform: hov ? 'translateY(-6px)' : 'translateY(0)',
          transition:'all 0.3s cubic-bezier(0.34,1.4,0.64,1)',
        }}
      >
        {/* Bande top dégradée */}
        <div style={{ height:6, background:`linear-gradient(90deg, ${c.color}, ${c.color}66)`, flexShrink:0 }} />

        {/* Image si présente */}
        {a.image && (
          <div style={{ height:200, overflow:'hidden', position:'relative', flexShrink:0 }}>
            <img src={a.image} alt={a.titre}
              style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'top',
                transform: hov?'scale(1.06)':'scale(1)', transition:'transform 0.5s ease' }} />
            <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.25))' }} />
          </div>
        )}

        <div style={{ padding:'1.75rem 2rem 2rem', flexGrow:1, display:'flex', flexDirection:'column', gap:'0.9rem' }}>

          {/* Date pill + catégorie */}
          <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap', alignItems:'center' }}>
            <span style={{
              fontSize:'0.7rem', fontWeight:800, padding:'4px 13px', borderRadius:30,
              background:c.bg, color:c.color, border:`1.5px solid ${c.color}33`,
              letterSpacing:'0.06em', textTransform:'uppercase',
            }}>{c.icon} {a.categorie}</span>
            <span style={{
              fontSize:'0.7rem', fontWeight:600, color:'white',
              background: c.color + 'cc', padding:'4px 11px', borderRadius:30,
            }}>
              📅 {new Date(a.date).toLocaleDateString('fr-FR', { month:'short', year:'numeric' })}
            </span>
          </div>

          {/* Titre */}
          <h3 style={{
            fontFamily:'Playfair Display', fontSize:'1.08rem', lineHeight:1.4,
            color: hov ? c.color : '#1a1a1a',
            margin:0, transition:'color 0.2s',
            flexGrow:0,
          }}>
            {a.titre}
          </h3>

          {/* Lieu */}
          {a.lieu && (
            <div style={{ fontSize:'0.75rem', color:'#9ca3af', display:'flex', alignItems:'center', gap:4 }}>
              <span>📍</span> {a.lieu}
            </div>
          )}

          {/* Description — 4 lignes max */}
          <p style={{
            fontSize:'0.86rem', color:'#6b7280', lineHeight:1.8, margin:0, flexGrow:1,
            display:'-webkit-box', WebkitLineClamp:4, WebkitBoxOrient:'vertical', overflow:'hidden',
          }}>
            {a.description}
          </p>

          {/* Footer */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'0.5rem', paddingTop:'0.9rem', borderTop:`1px solid ${c.color}18`, marginTop:'auto' }}>
            <div style={{ display:'flex', gap:'0.4rem', flexWrap:'wrap' }}>
              {a.pdfs && a.pdfs.map(p => (
                <span key={p.code} style={{ fontSize:'0.68rem', background:c.bg, color:c.color, padding:'3px 10px', borderRadius:12, fontWeight:700, border:`1px solid ${c.color}22` }}>
                  {p.flag} {p.langue}
                </span>
              ))}
              {!a.pdfs && a.pdfUrl && (
                <span style={{ fontSize:'0.7rem', color:c.color, fontWeight:700, background:c.bg, padding:'3px 10px', borderRadius:12, border:`1px solid ${c.color}22` }}>
                  📄 PDF disponible
                </span>
              )}
            </div>
            <span style={{
              fontSize:'0.78rem', fontWeight:700, color:'white',
              background: hov ? c.color : c.color+'cc',
              padding:'5px 16px', borderRadius:30,
              transition:'all 0.2s',
              boxShadow: hov ? `0 4px 12px ${c.color}50` : 'none',
            }}>
              Lire →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}


/* ══════════════════════════════════════════════════════════════════════════
   BENTO TYPES
══════════════════════════════════════════════════════════════════════════ */

// Couleur de barre unique par carte (reprend la palette du site)
const BENTO_COLORS = [
  '#c8933a', // ocre
  '#3d6b4f', // vert
  '#5c3d1e', // brun
  '#c8933a', // ocre
  '#5a8f6e', // vert clair
  '#1a3328', // vert foncé
];

function BentoTypes() {
  const [hov, setHov] = useState(null);

  return (
    <>
      <div className="bento-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridAutoRows: 'auto',
        gap: '1.1rem',
      }}>
        {activitesTypes.map((a, i) => {
          const color = BENTO_COLORS[i % BENTO_COLORS.length];
          const isHov = hov === i;
          // Carte du milieu-bas est plus haute visuellement (span 2 lignes)
          const isTall = i === 3 || i === 4;
          return (
            <div
              key={a.titre}
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
              style={{
                background: 'white',
                borderRadius: 18,
                overflow: 'hidden',
                boxShadow: isHov
                  ? '0 20px 50px rgba(0,0,0,0.13)'
                  : '0 2px 12px rgba(0,0,0,0.06)',
                transform: isHov ? 'translateY(-5px)' : 'translateY(0)',
                transition: 'all 0.3s cubic-bezier(0.34,1.4,0.64,1)',
                display: 'flex',
                flexDirection: 'column',
                gridRow: isTall ? 'span 1' : 'span 1',
              }}
            >
              {/* Barre couleur top */}
              <div style={{
                height: 5,
                background: color,
                flexShrink: 0,
              }} />

              <div style={{ padding: '1.75rem 1.75rem 2rem', flexGrow: 1 }}>
                {/* Icône dans un cercle léger */}
                <div style={{
                  width: 52, height: 52,
                  borderRadius: 14,
                  background: color + '14',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.65rem',
                  marginBottom: '1.1rem',
                  transition: 'background 0.2s',
                  ...(isHov ? { background: color + '28' } : {}),
                }}>
                  {a.icon}
                </div>

                {/* Titre */}
                <h3 style={{
                  fontFamily: 'Playfair Display',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: isHov ? color : '#1a1a1a',
                  marginBottom: '0.65rem',
                  lineHeight: 1.3,
                  transition: 'color 0.2s',
                }}>
                  {a.titre}
                </h3>

                {/* Description */}
                <p style={{
                  fontSize: '0.84rem',
                  color: '#6b7280',
                  lineHeight: 1.8,
                  margin: 0,
                }}>
                  {a.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 860px) {
          .bento-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .bento-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}


/* ══════════════════════════════════════════════════════════════════════════
   PAGE DÉTAIL (inchangée)
══════════════════════════════════════════════════════════════════════════ */
const CATEGORIE_COULEUR = {
  'Publication':  { bg: '#eaf3ec', color: '#3d6b4f' },
  'Formation':    { bg: '#eaf3ec', color: '#5a8f6e' },
  'Plaidoyer':    { bg: '#fdf3e3', color: '#c8933a' },
  'Recherche':    { bg: '#f5ede3', color: '#5c3d1e' },
  'Terrain':      { bg: '#fdf3e3', color: '#a0722a' },
  'Mobilisation': { bg: '#f0ebe0', color: '#7a5c2e' },
  'Campagne':     { bg: '#eaf3ec', color: '#3d6b4f' },
};
const defaultCouleur = { bg: '#f3f4f6', color: '#6b7280' };

export function ActiviteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const activite = activitesData.find(a => String(a.id) === String(id));
  const c = CATEGORIE_COULEUR[activite?.categorie] || defaultCouleur;

  if (!activite) return (
    <div style={{ paddingTop: '120px', textAlign: 'center', minHeight: '60vh' }}>
      <p style={{ color: 'var(--texte-clair)', fontSize: '1.1rem' }}>Activité introuvable.</p>
      <button onClick={() => navigate('/activites')} style={{ marginTop: '1rem', padding: '0.6rem 1.5rem', background: 'var(--vert)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>← Retour</button>
    </div>
  );

  function renderContenu(text) {
    if (!text) return null;
    return text.split('\n\n').map((bloc, i) => {
      if (bloc.trim() === '---') {
        return <hr key={i} style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '1.5rem 0' }} />;
      }
      if (bloc.startsWith('**') && bloc.endsWith('**') && !bloc.slice(2, -2).includes('\n')) {
        return <h3 key={i} style={{ fontFamily: 'Playfair Display', fontSize: '1.15rem', color: 'var(--brun)', margin: '1.75rem 0 0.5rem' }}>{bloc.replace(/\*\*/g, '')}</h3>;
      }
      if (bloc.startsWith('*') && bloc.endsWith('*') && !bloc.slice(1, -1).includes('**')) {
        return <p key={i} style={{ fontSize: '0.92rem', lineHeight: 1.85, color: '#6b7280', fontStyle: 'italic', marginBottom: '0.25rem' }}>{bloc.slice(1, -1)}</p>;
      }
      const parts = bloc.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={i} style={{ fontSize: '1rem', lineHeight: 1.95, color: 'var(--texte)', marginBottom: '0.25rem' }}>
          {parts.map((p, j) => {
            if (p.startsWith('**') && p.endsWith('**')) return <strong key={j}>{p.slice(2, -2)}</strong>;
            return p;
          })}
        </p>
      );
    });
  }

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      <section style={{ background: `linear-gradient(135deg, ${c.color}ee, ${c.color}99)`, padding: '3.5rem 0', color: 'white' }}>
        <div className="container">
          <div style={{ marginBottom: '1rem', fontSize: '0.85rem', opacity: 0.85 }}>
            <Link to="/activites" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Activités</Link>
            <span style={{ margin: '0 0.5rem' }}>›</span>
            <span style={{ opacity: 0.7 }}>{activite.titre}</span>
          </div>
          <span style={{ display: 'inline-block', fontSize: '0.72rem', fontWeight: 700, padding: '3px 12px', borderRadius: '20px', background: 'rgba(255,255,255,0.25)', color: 'white', border: '1px solid rgba(255,255,255,0.5)', marginBottom: '0.75rem' }}>
            {activite.categorie}
          </span>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(1.5rem,3.5vw,2.4rem)', lineHeight: 1.25, marginTop: '0.5rem' }}>
            {activite.titre}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginTop: '1.25rem', fontSize: '0.85rem', opacity: 0.92 }}>
            <span>📅 {new Date(activite.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span>📍 {activite.lieu}</span>
            {activite.groupesImpliques && <span>👥 {activite.groupesImpliques}</span>}
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 0', background: 'var(--creme)' }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div style={{ background: 'white', borderRadius: '12px', padding: '2rem 2.5rem', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', marginBottom: '1.75rem' }}>
            <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', color: 'var(--brun)', marginBottom: '0.75rem' }}>Description</h2>
            <p style={{ fontSize: '0.97rem', lineHeight: 1.85, color: 'var(--texte)' }}>{activite.description}</p>
          </div>

          {activite.auteure && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: `${c.color}10`, border: `1px solid ${c.color}30`, borderRadius: '10px', padding: '0.9rem 1.5rem', marginBottom: '1.75rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.4rem' }}>✍️</span>
              <div style={{ flexGrow: 1 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: c.color, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Auteure</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--brun)' }}>{activite.auteure}</div>
              </div>
              {activite.articleUrl && (
                <a href={activite.articleUrl} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0.5rem 1.1rem', borderRadius: '8px', background: c.color, color: 'white', fontSize: '0.82rem', fontWeight: 700, textDecoration: 'none' }}>
                  🌐 Article original (WFFP)
                </a>
              )}
            </div>
          )}

          {activite.images?.length > 0 && !activite.pdfUrl && (
            <ArticleGalerie images={activite.images} titre={activite.titre} couleur={c.color} />
          )}

          {activite.image && !activite.pdfUrl && !activite.images && (
            <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', marginBottom: '1.75rem', borderTop: `3px solid ${c.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
                <img src={activite.image} alt={activite.titre} style={{ maxWidth: '100%', maxHeight: '85vh', objectFit: 'contain', borderRadius: '8px', boxShadow: '0 4px 24px rgba(0,0,0,0.12)' }} />
              </div>
            </div>
          )}

          {activite.pdfUrl && (
            activite.pdfs ? (
              <MultiPdfViewer pdfs={activite.pdfs} couleur={c.color} titre={activite.titre} />
            ) : (
              <div style={{ background: 'white', borderRadius: '12px', padding: '2rem 2.5rem', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', marginBottom: '1.75rem', borderTop: `3px solid ${c.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', color: 'var(--brun)', margin: 0 }}>📄 Document PDF</h2>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <a href={activite.pdfUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0.5rem 1rem', borderRadius: '8px', background: `${c.color}18`, color: c.color, border: `1px solid ${c.color}44`, fontSize: '0.83rem', fontWeight: 600, textDecoration: 'none' }}>
                      🔍 Voir en plein écran
                    </a>
                    <a href={activite.pdfUrl} download style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0.5rem 1rem', borderRadius: '8px', background: c.color, color: 'white', fontSize: '0.83rem', fontWeight: 600, textDecoration: 'none' }}>
                      ⬇ Télécharger
                    </a>
                  </div>
                </div>
                <div style={{ width: '100%', borderRadius: '8px', overflow: 'hidden', border: '1px solid #e0e0e0' }}>
                  <iframe src={activite.pdfUrl} title={activite.titre} width="100%" height="600px" className="pdf-iframe" style={{ display: 'block', border: 'none' }} />
                </div>
                <p style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: 'var(--texte-clair)', textAlign: 'center' }}>
                  Si le document ne s'affiche pas,{' '}
                  <a href={activite.pdfUrl} target="_blank" rel="noopener noreferrer" style={{ color: c.color, fontWeight: 600 }}>cliquez ici pour l'ouvrir</a>.
                </p>
              </div>
            )
          )}

          {activite.contenuComplet && (
            <div style={{ background: 'white', borderRadius: '12px', padding: '2rem 2.5rem', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', marginBottom: '1.75rem', borderTop: `3px solid ${c.color}` }}>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', color: 'var(--brun)', marginBottom: '1.5rem' }}>📖 Contenu de l'article</h2>
              <div style={{ borderLeft: `3px solid ${c.color}44`, paddingLeft: '1.25rem' }}>
                {renderContenu(activite.contenuComplet)}
              </div>
            </div>
          )}

          {activite.thematiques && (
            <div style={{ background: 'white', borderRadius: '12px', padding: '1.5rem 2rem', marginBottom: '1.75rem', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.1rem', color: 'var(--brun)', marginBottom: '0.75rem' }}>🏷️ Thématiques</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {activite.thematiques.split(',').map((t, i) => (
                  <span key={i} style={{ fontSize: '0.83rem', fontWeight: 600, padding: '4px 14px', borderRadius: '20px', background: `${c.color}18`, color: c.color, border: `1px solid ${c.color}33` }}>
                    {t.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          <Link to="/activites" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.65rem 1.5rem', background: c.color, color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>
            ← Retour aux activités
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ─── Galerie article ──────────────────────────────────────────────────────── */
function ArticleGalerie({ images, titre, couleur }) {
  const [lightbox, setLightbox] = useState(null);
  return (
    <>
      <div style={{ background: 'white', borderRadius: '12px', padding: '2rem 2.5rem', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', marginBottom: '1.75rem', borderTop: `3px solid ${couleur}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.25rem' }}>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', color: 'var(--brun)', margin: 0 }}>📸 Galerie photos</h2>
          <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#9ca3af', fontStyle: 'italic' }}>Cliquez pour agrandir</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {images.map((img, i) => (
            <ArticleGalerieItem key={i} img={img} titre={titre} i={i} total={images.length} couleur={couleur} onClick={() => setLightbox(i)} />
          ))}
        </div>
      </div>
      {lightbox !== null && (
        <div onClick={() => setLightbox(null)} style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.93)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
          <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(255,255,255,0.12)', color: 'white', border: 'none', borderRadius: '50%', width: 44, height: 44, fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
          {lightbox > 0 && <button onClick={e => { e.stopPropagation(); setLightbox(lightbox - 1); }} style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.12)', color: 'white', border: 'none', borderRadius: '50%', width: 52, height: 52, fontSize: '1.6rem', cursor: 'pointer' }}>‹</button>}
          <img src={images[lightbox]} alt={`${titre} ${lightbox + 1}`} onClick={e => e.stopPropagation()} style={{ maxWidth: '88vw', maxHeight: '88vh', objectFit: 'contain', borderRadius: 12 }} />
          {lightbox < images.length - 1 && <button onClick={e => { e.stopPropagation(); setLightbox(lightbox + 1); }} style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.12)', color: 'white', border: 'none', borderRadius: '50%', width: 52, height: 52, fontSize: '1.6rem', cursor: 'pointer' }}>›</button>}
          <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>{lightbox + 1} / {images.length}</div>
        </div>
      )}
    </>
  );
}

function ArticleGalerieItem({ img, titre, i, total, couleur, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ borderRadius: 8, overflow: 'hidden', cursor: 'zoom-in', aspectRatio: i === 0 && total >= 3 ? '16/9' : '4/3', gridColumn: i === 0 && total >= 3 ? 'span 2' : 'span 1', position: 'relative' }}>
      <img src={img} alt={`${titre} ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: hov ? 'scale(1.04)' : 'scale(1)', transition: 'transform 0.4s ease' }} />
      <div style={{ position: 'absolute', inset: 0, background: hov ? 'rgba(0,0,0,0.22)' : 'transparent', transition: 'background 0.25s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ color: 'white', fontSize: '1.6rem', opacity: hov ? 1 : 0, transition: 'opacity 0.2s' }}>🔍</span>
      </div>
    </div>
  );
}

/* ─── Multi-PDF viewer ────────────────────────────────────────────────────── */
function MultiPdfViewer({ pdfs, couleur, titre }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = pdfs[activeIdx];
  return (
    <div style={{ background: 'white', borderRadius: '12px', padding: '2rem 2.5rem', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', marginBottom: '1.75rem', borderTop: `3px solid ${couleur}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', color: 'var(--brun)', margin: 0 }}>
          📄 Documents PDF — {pdfs.length} {pdfs.length > 1 ? 'langues' : 'langue'}
        </h2>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <a href={active.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0.5rem 1rem', borderRadius: '8px', background: `${couleur}18`, color: couleur, border: `1px solid ${couleur}44`, fontSize: '0.83rem', fontWeight: 600, textDecoration: 'none' }}>
            🔍 Plein écran
          </a>
          <a href={active.url} download style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0.5rem 1rem', borderRadius: '8px', background: couleur, color: 'white', fontSize: '0.83rem', fontWeight: 600, textDecoration: 'none' }}>
            ⬇ Télécharger
          </a>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {pdfs.map((pdf, i) => (
          <button key={pdf.code} onClick={() => setActiveIdx(i)} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.55rem 1.25rem', borderRadius: '30px', border: i === activeIdx ? 'none' : `2px solid ${couleur}44`, background: i === activeIdx ? couleur : 'transparent', color: i === activeIdx ? 'white' : couleur, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.18s' }}>
            <span>{pdf.flag}</span> {pdf.langue}
          </button>
        ))}
      </div>
      <div style={{ width: '100%', borderRadius: '8px', overflow: 'hidden', border: '1px solid #e0e0e0' }}>
        <iframe key={active.url} src={active.url} title={`${titre} — ${active.langue}`} width="100%" height="600px" className="pdf-iframe" style={{ display: 'block', border: 'none' }} />
      </div>
      <p style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: 'var(--texte-clair)', textAlign: 'center' }}>
        Si le document ne s'affiche pas,{' '}
        <a href={active.url} target="_blank" rel="noopener noreferrer" style={{ color: couleur, fontWeight: 600 }}>cliquez ici pour l'ouvrir</a>.
      </p>
    </div>
  );
}
