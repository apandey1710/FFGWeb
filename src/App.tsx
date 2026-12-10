const CHARACTERISTICS = [
  'Brawn',
  'Agility',
  'Intellect',
  'Cunning',
  'Willpower',
  'Presence',
] as const

export default function App() {
  return (
    <>
      <header className="topbar">
        <p className="brand">FFGWeb</p>
        <p className="tagline">Character Manager</p>
      </header>

      <div className="page">
        <main className="welcome">
          <p className="eyebrow">Star Wars Roleplaying</p>
          <h1>Hello, galaxy.</h1>
          <p className="description">
            A new home for your Star Wars FFG characters.
          </p>

          <ul className="characteristics" aria-label="Characteristics">
            {CHARACTERISTICS.map((name) => (
              <li key={name} className="characteristic">
                <span className="value">2</span>
                <span className="label">{name}</span>
              </li>
            ))}
          </ul>

          <p className="footnote">Every adventure starts with a character.</p>
        </main>
      </div>
    </>
  )
}
