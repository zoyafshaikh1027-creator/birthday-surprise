
import { useState } from 'react'
import './App.css'

function Confetti() {
  return (
    <div className="birthday-confetti">
      {Array.from({ length: 120 }, (_, i) => (
        <span
          key={i}
          style={{
            '--i': i,
            '--delay': `${(i % 20) * 0.12}s`,
            '--drift': `${(i % 2 ? 1 : -1) * (30 + (i % 12) * 12)}px`
          }}
        />
      ))}
    </div>
  )
}

function BirthdayCake({ candles = [], onCandleClick, scale = 1 }) {
  return (
    <div
      className="cake-scene"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'center bottom'
      }}
    >
      <div className="candles">
        {candles.map((lit, index) => (
          <button
            key={index}
            className={`candle ${lit ? 'lit' : 'unlit'}`}
            onClick={onCandleClick ? () => onCandleClick(index) : undefined}
            disabled={!lit || !onCandleClick}
            aria-label={`Candle ${index + 1}`}
          >
            {lit && <span className="flame" />}
            {!lit && <span className="smoke">〰</span>}
          </button>
        ))}
      </div>

      <div className="cake-top">
        <div className="icing-drip drip-one" />
        <div className="icing-drip drip-two" />
        <div className="icing-drip drip-three" />
      </div>

      <div className="cake-middle">
        <div className="cake-decoration">
          ✦　❧　✦　❧　✦
        </div>
      </div>

      <div className="cake-bottom">
        <div className="cake-decoration">
          ✧　✦　✧　✦　✧
        </div>
      </div>

      <div className="cake-plate" />
    </div>
  )
}

function App() {
  const [page, setPage] = useState(1)
  const [letterOpen, setLetterOpen] = useState(false)

  const [candles, setCandles] = useState([true, true, true, true, true])
  const [particles, setParticles] = useState([])

  const [showBirthdayCard, setShowBirthdayCard] = useState(false)
  const [eatingCake, setEatingCake] = useState(false)
  const [cakeBites, setCakeBites] = useState(0)
  const [biteMessage, setBiteMessage] = useState('')

  const [badBoyCount, setBadBoyCount] = useState(0)
  const [showBadBoy, setShowBadBoy] = useState(false)
  const [journeyComplete, setJourneyComplete] = useState(false)
  const [backPosition, setBackPosition] = useState(null)
  const [finalPage, setFinalPage] = useState(false)

  const allCandlesOut = candles.every(candle => !candle)

  function createParticles(e) {
    const colors = [
      '#b88b5a', '#c77b78', '#805044',
      '#e5c99b', '#d9a7a0', '#a8a078'
    ]

    const newParticles = Array.from({ length: 2 }, (_, i) => ({
      id: Math.random() + i,
      x: e.clientX,
      y: e.clientY,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 7 + 5,
      dx: (Math.random() - 0.5) * 90,
      dy: (Math.random() - 0.5) * 90
    }))

    setParticles(prev => [...prev.slice(-35), ...newParticles])
  }

  function blowCandle(index) {
    const updated = candles.map((lit, i) =>
      i === index ? false : lit
    )

    setCandles(updated)

    if (updated.every(candle => !candle)) {
      setShowBirthdayCard(true)
    }
  }

  function escapeBackButton() {
    if (journeyComplete) return

    setBadBoyCount(prev => prev + 1)
    setShowBadBoy(true)

    const maxLeft = Math.max(10, window.innerWidth - 150)
    const maxTop = Math.max(10, window.innerHeight - 60)

    setBackPosition({
      left: Math.random() * maxLeft,
      top: Math.random() * maxTop
    })

    window.setTimeout(() => setBackPosition(null), 250)
    window.setTimeout(() => setShowBadBoy(false), 1000)
  }

  function eatCake() {
    if (cakeBites >= 5) return

    const nextBite = cakeBites + 1
    setCakeBites(nextBite)

    if (nextBite === 5) {
      setBiteMessage('WOAHHH! CAKE FINISHED!! 🎉')
    } else {
      const messages = [
        'YUMMY! GOOD. LOVE THE CAKE! 🍰',
        'That was a good bite! 😋',
        'Still hungry? Have another bite!',
        'Yummm! This cake is too good!'
      ]

      setBiteMessage(messages[nextBite - 1])
    }
  }

  return (
    <div className="birthday-page" onMouseMove={createParticles}>

      {/* COLOURFUL CURSOR TRAIL */}

      <div className="cursor-particles">
        {particles.map(particle => (
          <span
            key={particle.id}
            className="particle"
            style={{
              left: particle.x,
              top: particle.y,
              backgroundColor: particle.color,
              width: particle.size,
              height: particle.size,
              '--dx': `${particle.dx}px`,
              '--dy': `${particle.dy}px`
            }}
          />
        ))}
      </div>

      {/* BAD BOY MESSAGE */}

      {showBadBoy && (
        <div className="bad-boy-message">
          <h2>BAD BOY! 😈</h2>
          <p>You tried to escape!</p>
          <strong>
            {badBoyCount > 1
              ? `BAD BOY +${badBoyCount - 1}`
              : 'BAD BOY!'}
          </strong>
        </div>
      )}

      {/* PAGE 1 */}

      {page === 1 && (
        <div className="welcome-page">
          <div className="stamp">✦ SPECIAL DELIVERY ✦</div>

          <p className="small-heading">
            A LITTLE NOTE FOR SOMEONE SPECIAL
          </p>

          <h1>HEYYYY,<br />BIRTHDAY STAR!</h1>

          <div className="decoration">❧ ✧ ❧</div>

          <p>
            Another year, another reason to celebrate you.
            <br />
            I've got something waiting for you...
          </p>

          <button onClick={() => setPage(2)}>
            There's something for you →
          </button>

          <p className="bottom-note">Made especially for you.</p>
        </div>
      )}

      {/* PAGE 2: LETTER */}

      {page === 2 && (
        <div className="surprise-page">
          <p className="small-heading">YOU'VE GOT MAIL!</p>
          <h1>A LETTER FOR YOU</h1>
          <p>Someone took the time to write you something.</p>

          <div className="envelope-area">
            <button
              className={`envelope ${letterOpen ? 'opened' : ''}`}
              onClick={() => setLetterOpen(!letterOpen)}
            >
              <span>✉</span>
              <div className="seal">✦</div>
            </button>
          </div>

          <p className="click-note">
            {letterOpen
              ? 'Click the envelope to close your letter'
              : 'Psst... try clicking the envelope'}
          </p>

          {letterOpen && (
            <div className="letter-preview">
              <p className="letter-date">A SPECIAL DAY</p>

              <h2>Dear Birthday Star,</h2>

              <p>Happy Birthday!</p>

              <p>
                Wishing you a wonderful year ahead,
                filled with happiness, good health,
                exciting opportunities and plenty
                of reasons to smile.
              </p>

              <p>
                May this new chapter bring you
                beautiful experiences, unexpected
                joys and everything you've been
                looking forward to.
              </p>

              <p>
                Hope you have an amazing day
                and make some lovely memories!
              </p>

              <p className="signature">
                Best wishes
              </p>

              <button
                className="continue-button"
                onClick={() => setPage(3)}
              >
                There's more for you →
              </button>
            </div>
          )}

          <button
            className="back-button runaway-back"
            style={backPosition ? {
              left: `${backPosition.left}px`,
              top: `${backPosition.top}px`,
              bottom: 'auto'
            } : {}}
            onMouseEnter={escapeBackButton}
            onTouchStart={e => {
              e.preventDefault()
              escapeBackButton()
            }}
            onClick={() => {
              if (journeyComplete) setPage(1)
            }}
          >
            ← Back
          </button>
        </div>
      )}

      {/* PAGE 3: CANDLES */}

      {page === 3 && (
        <div className="cake-page">
          <p className="small-heading">
            THE CELEBRATION ISN'T OVER
          </p>

          <h1>MAKE A WISH!</h1>

          <p className="cake-instruction">
            Click each candle to blow it out.
          </p>

          <BirthdayCake
            candles={candles}
            onCandleClick={blowCandle}
          />

          {!allCandlesOut && (
            <p className="candle-count">
              {candles.filter(Boolean).length} candles still glowing ✨
            </p>
          )}

          <button
            className="back-button runaway-back"
            style={backPosition ? {
              left: `${backPosition.left}px`,
              top: `${backPosition.top}px`,
              bottom: 'auto'
            } : {}}
            onMouseEnter={escapeBackButton}
            onTouchStart={e => {
              e.preventDefault()
              escapeBackButton()
            }}
            onClick={() => {
              if (journeyComplete) setPage(2)
            }}
          >
            ← Back to the letter
          </button>
        </div>
      )}

      {/* SURPRISE + CONFETTI AFTER CANDLES */}

      {showBirthdayCard && (
        <div className="birthday-overlay">
          <Confetti />

          <div className="birthday-popup">
            <p className="small-heading">
              ✦ A SPECIAL ANNOUNCEMENT ✦
            </p>

            <h1>SURPRISE!!</h1>

            <div className="popup-decoration">❧ ✧ ❧</div>

            <h2>YOU'RE ANOTHER YEAR OLDER!!</h2>

            <p className="wow-text">WOOOWWWW!! 🎂</p>

            <div className="popup-divider">✦ ───── ✦</div>

            <p>
              Here's to another beautiful year,
              new adventures and plenty of
              reasons to smile.
            </p>

            <p className="final-note">
              May this be your best chapter yet. 🤎
            </p>

            <button
              className="continue-button"
              onClick={() => {
                setShowBirthdayCard(false)
                setEatingCake(true)
                setCakeBites(0)
                setBiteMessage('')
                setShowBadBoy(false)
              }}
            >
              Let's eat cake! 🍰
            </button>
          </div>
        </div>
      )}

      {/* CAKE EATING */}

      {eatingCake && (
        <div className="birthday-overlay">

          {cakeBites === 5 && <Confetti />}

          <div className="birthday-popup cake-eating-popup">

            {cakeBites < 5 ? (
              <>
                <p className="small-heading">
                  WAIT... ONE LAST THING!
                </p>

                <h1>CAKE TIME!</h1>

                <p className="cake-instruction">
                  Tap the cake to take a bite! 👇
                </p>

                <button
                  className="eatable-cake"
                  onClick={eatCake}
                  aria-label="Take a bite of the birthday cake"
                >
                  <BirthdayCake
                    candles={candles.map(() => false)}
                    scale={Math.max(0.35, 1 - cakeBites * 0.13)}
                  />

                  <span className="tap-hint">TAP ME! 🍰</span>
                </button>

                <h2>
                  {biteMessage || 'Now eat your cake!'}
                </h2>

                <p className="bite-count">
                  {cakeBites === 0
                    ? "Go on... don't be shy!"
                    : 'Are you full?? Eat more of the cake!'}
                </p>

                <div className="bite-progress">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i}>
                      {i < cakeBites ? '🍴' : '🍰'}
                    </span>
                  ))}
                </div>

                <p className="candle-count">
                  Bites taken: {cakeBites}/5
                </p>
              </>
            ) : (
              <>
                <p className="small-heading">
                  MISSION ACCOMPLISHED
                </p>

                <h1>WOAHHH!!</h1>

                <div className="eating-cake">🎉🍰🎉</div>

                <h2>CAKE FINISHED!!</h2>

                <p>
                  You ate the whole thing!
                  Not even a tiny crumb left!
                </p>

                <p className="final-note">
                  Hope you enjoyed every bite! 🤎
                </p>

                <button
                  className="continue-button"
                  onClick={() => {
                    setEatingCake(false)
                    setFinalPage(true)
                    setJourneyComplete(true)
                    setShowBadBoy(false)
                  }}
                >
                  I'm officially full! →
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* FINAL ENDING PAGE */}

      {finalPage && (
        <div className="final-ending-page">
          <Confetti />

          <div className="final-ending-content">
            <div className="ending-decoration">✦ ❧ ✦</div>

            <p className="small-heading">THE END</p>

            <h1>YOU REACHED THE END!</h1>

            <div className="ending-cake">🎂</div>

            <h2>Thanks for watching!</h2>

            <p>
              Hope you enjoyed this little surprise.
              Wishing you a wonderful year ahead!
            </p>

            <div className="ending-decoration">✧ ✧ ✧</div>

            <p className="ending-signature">
              Made with good wishes, 🤎
            </p>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
