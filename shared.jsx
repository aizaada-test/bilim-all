/* ============================================================
   shared.jsx — data + small shared components
   exported to window for the other page scripts
   ============================================================ */
const { useState, useEffect, useRef } = React;

/* ---------- nav ---------- */
const NAV = [
  { id: 'home',     label: 'Башкы' },
  { id: 'about',    label: 'Биз жөнүндө' },
  { id: 'programs', label: 'Программалар' },
  { id: 'contacts', label: 'Байланыш' },
  { id: 'faq',      label: 'FAQ' },
];

/* ---------- programs ---------- */
const PROGRAMS = [
  {
    id: 'bachelor', tint: 'var(--mint)', tags: ['Популярдуу', 'Бакалавр'],
    title: 'Бакалавриат чет өлкөдө',
    desc: 'Дүйнөнүн мыкты университеттерине бакалаврга тапшырууда толук коштоо — тандоодон визага чейин.',
    points: ['Университет тандоо', 'Документтерди даярдоо', 'Мотивациялык кат'],
    icon: '🎓',
  },
  {
    id: 'master', tint: 'var(--pastel-blue)', tags: ['Магистр', 'PhD'],
    title: 'Магистратура & PhD',
    desc: 'Илимий жана кесиптик карьераңызды чет өлкөдө улантуу үчүн магистратура жана докторантура.',
    points: ['Изилдөө планы', 'Профессорлор менен байланыш', 'Сунуш каттары'],
    icon: '🔬',
  },
  {
    id: 'language', tint: 'var(--peach)', tags: ['Онлайн', 'Тил'],
    title: 'Тил даярдыгы — IELTS / TOEFL',
    desc: 'Тажрыйбалуу мугалимдер менен максаттуу даярдык. Керектүү упайга тез жана ишенимдүү жетесиз.',
    points: ['Деңгээлди аныктоо', 'Жекече план', 'Сынак симуляциясы'],
    icon: '🗣️',
  },
  {
    id: 'grants', tint: 'var(--lilac)', tags: ['Популярдуу', 'Финансы'],
    title: 'Грант & стипендия колдоо',
    desc: 'Толук жана жарым-жартылай каржылануучу стипендияларды табуу жана аларга тапшыруу боюнча эксперттик кеңеш.',
    points: ['Грант базасы', 'Эссе редакциясы', 'Бюджет планы'],
    icon: '💸',
  },
  {
    id: 'visa', tint: 'var(--mint)', tags: ['Виза', 'Документ'],
    title: 'Виза жана документтер',
    desc: 'Студенттик визага даярдоо, интервьюга машыктыруу жана бардык документтерди катасыз жыйноо.',
    points: ['Документ тизмеси', 'Интервью машыгуу', 'Камсыздандыруу'],
    icon: '🛂',
  },
  {
    id: 'career', tint: 'var(--pastel-blue)', tags: ['Кеңеш', 'Career'],
    title: 'Кесип тандоо & карьера',
    desc: 'Кызыкчылыгыңызга ылайык багытты тандоо жана келечектеги карьераңызды пландаштыруу.',
    points: ['Жөндөм тести', 'Багыт талдоо', 'Менторлук'],
    icon: '🧭',
  },
];

/* ---------- process steps ---------- */
const STEPS = [
  { t: 'Акысыз кеңеш', d: 'Максатыңызды угуп, мүмкүнчүлүктөрүңүздү бирге баалайбыз.' },
  { t: 'Жекече план', d: 'Сизге ылайыкталган университет жана убакыт планын түзөбүз.' },
  { t: 'Тапшыруу',    d: 'Документтер, эссе жана визаны катасыз даярдап тапшырабыз.' },
  { t: 'Ийгилик',     d: 'Кабыл алуу катын алып, кыялыңыздагы окууну баштайсыз.' },
];

/* ---------- stats ---------- */
const STATS = [
  { n: '1500+', l: 'Колдоо көргөн студент' },
  { n: '12',    l: 'Окуу багытталган өлкө' },
  { n: '95%',   l: 'Кабыл алуу деңгээли' },
  { n: '300+',  l: 'Жеңип алынган грант' },
];

/* ---------- faqs ---------- */
const FAQS = [
  { q: 'Биринчи кеңеш акысызбы?', a: 'Ооба. Биринчи 30 мүнөттүк таанышуу кеңеши толугу менен акысыз. Анда максатыңызды угуп, мүмкүн болгон жолдорду түшүндүрөбүз — эч кандай милдеттенме жок.' },
  { q: 'Кайсы өлкөлөргө окууга жиберип жатасыздар?', a: 'Германия, Түркия, АКШ, Улуу Британия, Канада, Польша, Венгрия жана дагы 12дөн ашык өлкө. Багытты сиздин кызыкчылыгыңыз жана бюджетиңизге жараша тандайбыз.' },
  { q: 'Грант алууга кепилдик бересиздерби?', a: 'Биз кепилдик бербейбиз — себеби чечим университеттин колунда. Бирок биз туура программаларды тандап, документтериңизди мыкты деңгээлде даярдап, ийгилик ыктымалдыгын кыйла жогорулатабыз.' },
  { q: 'Тил сертификаты сөзсүз керекпи?', a: 'Көпчүлүк программалар үчүн IELTS же TOEFL талап кылынат, бирок айрым университеттерде тил курстары же шарттуу кабыл алуу бар. Биз сиздин учурга ылайык вариантты табабыз.' },
  { q: 'Бүт процесс канча убакыт алат?', a: 'Орточо 3–9 ай. Бул тандалган өлкөгө, программага жана даярдык деңгээлиңизге жараша өзгөрөт. Эрте баштаганыңыз канчалык жакшы.' },
  { q: 'Документтерди даярдоого жардам бересиздерби?', a: 'Албетте. Мотивациялык кат, CV, сунуш каттары, эссе жана бардык расмий документтерди биргелешип даярдайбыз жана текшеребиз.' },
  { q: 'Кеңештер кайсы тилде жүргүзүлөт?', a: 'Кыргызча жана орусча. Зарыл болсо англис тилинде да коштоо көрсөтөбүз.' },
];

/* ---------- testimonials ---------- */
const TESTIMONIALS = [
  { name: 'Айпери С.', role: 'TU Berlin · Бакалавр', text: 'Bilim All менен бирге Германияга акысыз окууга кирдим. Документтерди даярдоо эң оор бөлүгү эле — алар ар бир кадамда жанымда болушту.' },
  { name: 'Дастан К.', role: 'Warsaw Univ. · Магистр', text: 'Гранттарды өзүм таппай жүргөм. Алардын базасы аркылуу толук каржылануучу стипендия алдым. Чын жүрөктөн ыраазымын.' },
  { name: 'Нурзат А.', role: 'IELTS 7.5', text: 'Тил даярдыгы абдан системалуу болду. Эки айда керектүү упайга жеттим. Мугалимдер шектенүүлөрүмдү жок кылды.' },
];

/* ============================================================
   small components
   ============================================================ */

function Btn({ variant = 'dark', size, href, onClick, children, icon }) {
  const cls = `btn btn-${variant}${size === 'sm' ? ' btn-sm' : ''}`;
  const inner = <>{children}{icon}</>;
  if (href) return <a className={cls} href={href} onClick={onClick}>{inner}</a>;
  return <button className={cls} onClick={onClick}>{inner}</button>;
}

function Avatars({ n = 3 }) {
  const cols = ['#7cc3f2', '#f6b8a0', '#a8d8c0', '#c9b8f0', '#f3cf86'];
  return (
    <div className="avatars">
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} style={{ background: cols[i % cols.length] }} />
      ))}
    </div>
  );
}

/* user-fillable 3D-character placeholder */
function ImgSlot({ id, w, h, radius = 20, shape = 'rounded', placeholder = '3D сүрөт коюңуз', style = {} }) {
  return React.createElement('image-slot', {
    id, shape, radius: String(radius), placeholder,
    style: { width: w, height: h, borderRadius: radius + 'px', display: 'block', ...style },
  });
}

function Eyebrow({ children, center = true }) {
  return <p className="eyebrow" style={center ? null : { textAlign: 'left' }}>{children}</p>;
}

/* scroll reveal */
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.in)'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    // safety: anything still hidden after 1.4s reveals anyway
    const t = setTimeout(() => els.forEach((e) => e.classList.add('in')), 1400);
    return () => { io.disconnect(); clearTimeout(t); };
  });
}

/* hero clouds decoration */
function Clouds() {
  return (
    <>
      <span className="cloud" style={{ width: 240, height: 90, top: '12%', left: '8%' }} />
      <span className="cloud" style={{ width: 180, height: 70, top: '30%', right: '12%' }} />
      <span className="cloud" style={{ width: 160, height: 60, top: '60%', left: '18%' }} />
    </>
  );
}

Object.assign(window, {
  NAV, PROGRAMS, STEPS, STATS, FAQS, TESTIMONIALS,
  Btn, Avatars, ImgSlot, Eyebrow, useReveal, Clouds,
});
