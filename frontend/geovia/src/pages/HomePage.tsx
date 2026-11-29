import { ArrowRight, BookOpen, Clock3, Flame, Globe2, Lightbulb } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import CategoryList from '../components/CategoryList'

const facts = [
  {
    title: 'Państwo otoczone przez jedno państwo',
    text: 'Lesotho jest całkowicie otoczone przez terytorium Republiki Południowej Afryki.',
    tag: 'PAŃSTWA',
    icon: Globe2,
    source: 'Australian Department of Foreign Affairs and Trade',
    sourceUrl: 'https://www.dfat.gov.au/geo/lesotho',
  },
  {
    title: 'Granica między dwoma dniami',
    text: 'Między wyspami Diomedesa na Cieśninie Beringa przebiega Międzynarodowa Linia Zmiany Daty. Dzieli je więc nie tylko granica, ale i kalendarz.',
    tag: 'WYSPY',
    icon: Lightbulb,
    source: 'U.S. Geological Survey',
    sourceUrl: 'https://www.usgs.gov/media/images/diomede-islands',
  },
  {
    title: 'Trzy stolice jednego państwa',
    text: 'Republika Południowej Afryki ma trzy stolice pełniące różne funkcje: Pretoria jest administracyjna, Kapsztad ustawodawcza, a Bloemfontein sądownicza.',
    tag: 'STOLICE',
    icon: BookOpen,
    source: 'South African Government',
    sourceUrl: 'https://www.gov.za/about-sa/south-africas-provinces',
  },
]

function getTodayFactIndex() {
  const today = new Date()
  const dayOfYear = Math.floor((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) - Date.UTC(today.getFullYear(), 0, 1)) / 86_400_000)
  return dayOfYear % facts.length
}

function HomePage() {
  const [featuredFactIndex, setFeaturedFactIndex] = useState(getTodayFactIndex)
  const featuredFact = facts[featuredFactIndex]
  const FeaturedIcon = featuredFact.icon
  const sideFacts = [1, 2].map((offset) => facts[(featuredFactIndex + offset) % facts.length])

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">PLATFORMA GEOGRAFICZNA</span>
          <h1>Poznaj świat.<br /><span>Sprawdź swoją wiedzę.</span></h1>
          <p>
            Odkrywaj państwa, stolice, flagi i wiele więcej.
            Wybierz kategorię i sprawdź, ile wiesz o świecie.
          </p>
          <Link to="/quizzes" className="primary-button">
            Rozpocznij quiz <ArrowRight size={18} />
          </Link>
        </div>
        <div className="daily-feature-card hero-daily-card">
          <div className="daily-feature-copy">
            <span className="eyebrow"><Flame size={14}/> WYZWANIE DNIA</span>
            <h2>Stolica w 30 sekund</h2>
            <p>5 państw, 5 stolic i 30 sekund na zdobycie jak największej liczby punktów. Podejmij dzisiejsze wyzwanie i spróbuj pobić swój rekord.</p>
            <div className="daily-feature-meta"><span><BookOpen size={15}/> 5 pytań</span><span><Clock3 size={15}/> 30 sekund</span></div>
            <Link to="/daily-challenge" className="primary-button">Podejmij wyzwanie <ArrowRight size={18}/></Link>
          </div>
          <div className="daily-feature-art"><div className="daily-art-circle"><Clock3 size={82} strokeWidth={1.4}/><span>30</span></div></div>
        </div>
      </section>

      <section className="quiz-section">
        <div className="section-heading">
          <span className="eyebrow">WYBIERZ KATEGORIĘ</span>
          <h2>Co chcesz dzisiaj ćwiczyć?</h2>
          <p>Wybierz kategorię i przejdź do dostępnych quizów.</p>
        </div>
        <CategoryList carousel />
        <Link to="/quizzes" className="primary-button catalog-button">
          Zobacz wszystkie quizy <ArrowRight size={18} />
        </Link>
      </section>

      <section className="home-section facts-section">
        <div className="section-heading home-section-heading home-facts-heading">
          <span className="eyebrow"><Lightbulb size={14}/> WIEDZA O ŚWIECIE</span>
          <h2>Ciekawostki geograficzne</h2>
          <p>Odkrywaj zaskakujące miejsca i fakty z różnych zakątków świata.</p>
        </div>
        <div className="facts-showcase">
          <article className="fact-feature-card" aria-live="polite">
            <div className="fact-feature-icon"><FeaturedIcon size={30}/></div>
            <span className="fact-feature-kicker"><Lightbulb size={14}/> CIEKAWOSTKA DNIA</span>
            <span className="eyebrow fact-category">{featuredFact.tag}</span>
            <h3>{featuredFact.title}</h3>
            <p>{featuredFact.text}</p>
            <div className="fact-feature-footer">
              <a href={featuredFact.sourceUrl} target="_blank" rel="noreferrer">Źródło: {featuredFact.source}</a>
              <button type="button" className="fact-next-button" onClick={() => setFeaturedFactIndex((index) => (index + 1) % facts.length)}>
                Następna <ArrowRight size={16}/>
              </button>
            </div>
          </article>
          <div className="facts-side-list">
            {sideFacts.map((fact) => {
            const Icon = fact.icon
            return (
              <article className="fact-compact-card" key={fact.title}>
                <div className="fact-card-icon"><Icon size={21}/></div>
                <span className="eyebrow fact-category">{fact.tag}</span>
                <h3>{fact.title}</h3>
                <p>{fact.text}</p>
                <a href={fact.sourceUrl} target="_blank" rel="noreferrer">Źródło: {fact.source}</a>
              </article>
            )
          })}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div>
          <span className="eyebrow">ODKRYWAJ ŚWIAT</span>
          <h2>Gotowy, żeby sprawdzić<br />swoją wiedzę?</h2>
        </div>
        <Link to="/quizzes" className="secondary-button">
          Wybierz quiz <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  )
}

export default HomePage
