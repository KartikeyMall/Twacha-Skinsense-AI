import { useEffect, useMemo, useState } from 'react'
import {
  Bell, ChevronDown, CloudSun, Droplets, Leaf, MapPin, Menu,
  ShieldCheck, ShoppingBag, Sparkles, Star, Sun, ThermometerSun, UserRound, Wind, Camera,
} from 'lucide-react'
import './App.css'

type Environment = {
  temperature: number
  humidity: number
  uv: number
  aqi: number
  location: string
}

const fallbackEnvironment: Environment = {
  temperature: 28,
  humidity: 72,
  uv: 7,
  aqi: 118,
  location: 'New Delhi',
}

const skinTypes = ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal']
const concerns = ['Pigmentation', 'Acne', 'Ageing', 'Dehydration', 'Dullness']
const products = [
  { name: 'Barrier Hydrating Serum', brand: 'Minimalist', price: 599, benefits: 'Niacinamide + hyaluronic acid', rating: 4.6, reviews: 2840, concern: 'Pigmentation', shade: 'All skin tones', icon: 'N' },
  { name: 'Salicylic Acid 2%', brand: 'Deconstruct', price: 349, benefits: 'Unclogs pores and controls oil', rating: 4.4, reviews: 1925, concern: 'Acne', shade: 'All skin tones', icon: 'S' },
  { name: 'Vitamin C Glow Serum', brand: 'Dot & Key', price: 695, benefits: 'Brightens and supports pigmentation', rating: 4.5, reviews: 3412, concern: 'Pigmentation', shade: 'All skin tones', icon: 'C' },
  { name: 'Ultra Light SPF 50', brand: 'Dr. Sheth’s', price: 599, benefits: 'Broad-spectrum UVA + UVB protection', rating: 4.7, reviews: 5261, concern: 'Ageing', shade: 'No white cast', icon: '☀' },
]

function App() {
  const [environment, setEnvironment] = useState(fallbackEnvironment)
  const [loadingLocation, setLoadingLocation] = useState(false)
  const [activeNav, setActiveNav] = useState('Today')
  const [skinType, setSkinType] = useState('Combination')
  const [skinConcerns, setSkinConcerns] = useState<string[]>(['Pigmentation'])
  const [profileOpen, setProfileOpen] = useState(false)
  const [completed, setCompleted] = useState<string[]>([])
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState([
    { from: 'bot', text: 'Hi Kartikey — I’m your SkinSense helper. What would you like to understand today?' },
  ])
  const [streak, setStreak] = useState(12)
  const [tone, setTone] = useState('Medium warm')
  const [region, setRegion] = useState('North India')
  const [photoUrl, setPhotoUrl] = useState('')
  const [scanResult, setScanResult] = useState<{ shade: string; undertone: string; quality: string; makeup: string } | null>(null)
  const [selectedReview, setSelectedReview] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('skinsense-profile')
    if (saved) {
      const profile = JSON.parse(saved) as { skinType: string; concern?: string; concerns?: string[]; tone?: string; region?: string }
      setSkinType(profile.skinType)
      setSkinConcerns(profile.concerns ?? (profile.concern ? [profile.concern] : ['Pigmentation']))
      if (profile.tone) setTone(profile.tone)
      if (profile.region) setRegion(profile.region)
    }
  }, [])

  const routine = useMemo(() => {
    const pollutionBoost = environment.aqi > 100
    const uvBoost = environment.uv >= 6
    return [
      {
        id: 'cleanse',
        time: '7:30 AM',
        title: 'Gentle gel cleanse',
        detail: pollutionBoost ? 'Removes overnight buildup and daily particulate residue.' : 'Keeps the skin barrier clean without over-stripping.',
        tag: 'Barrier-safe',
        icon: '◌',
      },
      {
        id: 'antioxidant',
        time: '7:45 AM',
        title: 'Vitamin C serum',
        detail: skinConcerns.includes('Pigmentation') ? 'Helps fade dark spots and supports defence against pollution.' : 'Adds antioxidant defence for your selected skin concerns.',
        tag: 'AM essential',
        icon: 'C',
      },
      {
        id: 'spf',
        time: '8:00 AM',
        title: uvBoost ? 'SPF 50 broad spectrum' : 'SPF 30 broad spectrum',
        detail: `UV index is ${environment.uv}. Reapply every 2 hours during direct sun.`,
        tag: 'High priority',
        icon: '☀',
      },
      {
        id: 'night',
        time: '10:00 PM',
        title: environment.humidity > 65 ? 'Light gel moisturiser' : 'Barrier repair cream',
        detail: 'Supports overnight recovery while matching today’s humidity.',
        tag: 'Recovery',
        icon: '◒',
      },
    ]
  }, [environment, skinConcerns])

  const useLocation = () => {
    if (!navigator.geolocation) return
    setLoadingLocation(true)
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,relative_humidity_2m&daily=uv_index_max&timezone=auto&forecast_days=1`
        const airUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${coords.latitude}&longitude=${coords.longitude}&current=european_aqi&timezone=auto`
        const [weather, air] = await Promise.all([fetch(weatherUrl).then(r => r.json()), fetch(airUrl).then(r => r.json())])
        setEnvironment({
          temperature: Math.round(weather.current.temperature_2m),
          humidity: weather.current.relative_humidity_2m,
          uv: Math.round(weather.daily.uv_index_max[0]),
          aqi: air.current.european_aqi,
          location: 'Your location',
        })
      } finally {
        setLoadingLocation(false)
      }
    }, () => setLoadingLocation(false))
  }

  const saveProfile = () => {
    localStorage.setItem('skinsense-profile', JSON.stringify({ skinType, concerns: skinConcerns, tone, region }))
    setProfileOpen(false)
  }

  const toggleConcern = (concern: string) => {
    setSkinConcerns(previous =>
      previous.includes(concern)
        ? previous.filter(item => item !== concern)
        : [...previous, concern]
    )
  }

  const toggleComplete = (id: string) => {
    setCompleted(prev => {
      const next = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
      if (next.length === routine.length && prev.length !== routine.length) setStreak(current => current + 1)
      return next
    })
  }

  const sendChat = () => {
    const question = chatInput.trim()
    if (!question) return
    const lower = question.toLowerCase()
    let answer = 'I can personalise this based on UV, humidity, pollution and your skin concern. Which concern feels most active today: pigmentation, acne, dehydration or visible ageing?'
    if (lower.includes('spf') || lower.includes('sunscreen') || lower.includes('sun')) {
      answer = 'Use a broad-spectrum SPF 50 today because UV is high in most Indian cities around midday. Apply two finger-lengths to the face and neck 15 minutes before sun exposure, then reapply every 2 hours outdoors.'
    } else if (lower.includes('pollution') || lower.includes('aqi') || lower.includes('dust')) {
      answer = 'With elevated AQI, gently cleanse in the evening and consider an antioxidant in the morning. Avoid aggressive scrubs—they can weaken the barrier and increase sensitivity to particulate pollution.'
    } else if (lower.includes('pigment') || lower.includes('dark spot')) {
      answer = 'For pigmentation, consistent broad-spectrum SPF is essential. Vitamin C or niacinamide can support an even tone, but introduce one active at a time and patch-test before regular use.'
    }
    setChatMessages(prev => [...prev, { from: 'user', text: question }, { from: 'bot', text: answer }])
    setChatInput('')
  }

  const analysePhoto = (file: File) => {
    const url = URL.createObjectURL(file)
    setPhotoUrl(url)
    setScanResult(null)
    const image = new Image()
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 80
      canvas.height = 80
      const context = canvas.getContext('2d', { willReadFrequently: true })
      if (!context) return
      context.drawImage(image, 0, 0, 80, 80)
      const pixels = context.getImageData(20, 12, 40, 56).data
      let red = 0
      let green = 0
      let blue = 0
      let count = 0
      for (let index = 0; index < pixels.length; index += 16) {
        red += pixels[index]
        green += pixels[index + 1]
        blue += pixels[index + 2]
        count += 1
      }
      red /= count
      green /= count
      blue /= count
      const luminance = (red * 299 + green * 587 + blue * 114) / 1000
      const shade = luminance > 205 ? 'Fair' : luminance > 175 ? 'Light' : luminance > 145 ? 'Medium' : luminance > 112 ? 'Tan' : 'Deep'
      const undertone = red - blue > 22 ? 'Warm' : red - blue < 8 ? 'Cool' : 'Neutral'
      const warmth = undertone === 'Warm' ? 'warm gold' : undertone === 'Cool' ? 'rose-neutral' : 'balanced neutral'
      const quality = skinType === 'Oily' ? 'Oil-prone finish; use satin control' : skinType === 'Dry' ? 'Dryness-prone finish; use hydrating' : skinType === 'Sensitive' ? 'Sensitivity-prone; choose fragrance-free' : 'Balanced coverage'
      setTone(`${shade} ${undertone.toLowerCase()}`)
      setScanResult({
        shade: `${shade} · ${undertone}`,
        undertone: warmth,
        quality,
        makeup: `${shade} base shade with ${undertone.toLowerCase()} undertones; choose a concealer up to 1 shade lighter and a lipstick finish that complements ${warmth}.`,
      })
    }
    image.src = url
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Leaf size={18} fill="currentColor" /></div>
          <span>SkinSense</span>
        </div>
        <nav>
          {[
            ['Today', CloudSun],
            ['Weather', Wind],
            ['Recommended', ShoppingBag],
            ['My profile', UserRound],
            ['Progress', ShieldCheck],
            ['Skin helper', Sparkles],
          ].map(([label, Icon]) => (
            <button
              key={label as string}
              className={activeNav === label ? 'active' : ''}
              onClick={() => {
                setActiveNav(label as string)
                if (label === 'My profile') setProfileOpen(true)
                if (label === 'Skin helper') setChatOpen(true)
              }}
            >
              <Icon size={18} />
              <span>{label as string}</span>
            </button>
          ))}
        </nav>
        <div className="eco-card">
          <Leaf size={19} />
          <div>
            <strong>Eco score</strong>
            <span>84 · Great choices</span>
          </div>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <button className="mobile-menu" aria-label="Menu"><Menu size={20} /></button>
          <div>
            <p className="eyebrow">Saturday, 28 November</p>
            <h1>Good morning, Kartikey</h1>
          </div>
          <div className="header-actions">
            <button className="location-button" onClick={useLocation}>
              <MapPin size={16} />
              {loadingLocation ? 'Updating...' : environment.location}
              <ChevronDown size={14} />
            </button>
            <button className="icon-button" aria-label="Notifications"><Bell size={19} /></button>
            <button className="avatar" aria-label="Profile" onClick={() => setProfileOpen(true)}>KM</button>
          </div>
        </header>

        <div className="content">
          {(activeNav === 'Today' || activeNav === 'My profile' || activeNav === 'Skin helper') && (
          <>
          <section className="environment-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Live environment</p>
                <h2>Today’s skin forecast</h2>
              </div>
              <span className="live-badge"><span /> Live</span>
            </div>

            <div className="metrics-grid">
              <article className="metric-card uv">
                <div className="metric-icon"><Sun size={21} /></div>
                <div><span>UV index</span><strong>{environment.uv}</strong></div>
                <em>{environment.uv >= 6 ? 'Very high' : 'Moderate'}</em>
              </article>
              <article className="metric-card aqi">
                <div className="metric-icon"><Wind size={21} /></div>
                <div><span>Air quality</span><strong>{environment.aqi}</strong></div>
                <em>{environment.aqi > 100 ? 'Poor' : 'Good'}</em>
              </article>
              <article className="metric-card temp">
                <div className="metric-icon"><ThermometerSun size={21} /></div>
                <div><span>Temperature</span><strong>{environment.temperature}°</strong></div>
                <em>Feels warm</em>
              </article>
              <article className="metric-card humidity">
                <div className="metric-icon"><Droplets size={21} /></div>
                <div><span>Humidity</span><strong>{environment.humidity}%</strong></div>
                <em>{environment.humidity > 65 ? 'Humid' : 'Comfortable'}</em>
              </article>
            </div>
          </section>

          <div className="dashboard-grid">
            <section className="routine-card">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Personalised for you</p>
                  <h2>Today’s routine</h2>
                </div>
                <button className="text-button" onClick={() => setProfileOpen(true)}>Edit profile</button>
              </div>
              <div className="routine-list">
                {routine.map(step => (
                  <article className={completed.includes(step.id) ? 'routine-step completed' : 'routine-step'} key={step.id}>
                    <button className="step-check" onClick={() => toggleComplete(step.id)} aria-label={`Complete ${step.title}`}>
                      {completed.includes(step.id) ? '✓' : ''}
                    </button>
                    <div className="step-icon">{step.icon}</div>
                    <div className="step-content">
                      <span className="step-time">{step.time}</span>
                      <h3>{step.title}</h3>
                      <p>{step.detail}</p>
                    </div>
                    <span className="step-tag">{step.tag}</span>
                  </article>
                ))}
              </div>
            </section>

            <aside className="insight-column">
              <section className="insight-card">
                <div className="insight-top">
                  <div className="insight-icon"><Sparkles size={19} /></div>
                  <span>Why this routine?</span>
                </div>
                <p>
                  High UV and {environment.aqi > 100 ? 'elevated pollution' : 'current pollution'} increase oxidative stress.
                  Your routine prioritises <strong>{skinConcerns.length ? skinConcerns.join(' and ').toLowerCase() : 'overall skin'} support</strong> and barrier protection.
                </p>
              </section>

              <section className="profile-card">
                <div className="profile-ring">
                  <span>{skinType.slice(0, 1)}</span>
                </div>
                <div className="profile-details">
                  <p className="eyebrow">My skin</p>
                  <h3>{skinType}</h3>
                  <span>Main concern: {skinConcerns.join(', ')}</span>
                  <button onClick={() => setProfileOpen(true)}>Update profile</button>
                </div>
              </section>

              <section className="progress-card">
                <div>
                  <ShieldCheck size={20} />
                  <span>Daily protection</span>
                </div>
                <strong>{completed.length}/{routine.length}</strong>
                <div className="progress-track"><span style={{ width: `${completed.length / routine.length * 100}%` }} /></div>
              </section>
            </aside>
          </div>
          </>
          )}

          {activeNav === 'Weather' && (
            <section className="weather-page">
              <div className="page-heading">
                <div><p className="eyebrow">Live weather intelligence</p><h2>{environment.location} · Hour by hour</h2></div>
                <button className="location-button" onClick={useLocation}><MapPin size={16} /> Update location</button>
              </div>
              <div className="weather-hero">
                <div className="weather-now">
                  <CloudSun size={48} />
                  <div><strong>{environment.temperature}°</strong><span>Warm with passing clouds</span></div>
                </div>
                <div className="weather-risk">
                  <span>Today’s skin risk</span>
                  <strong>{environment.uv >= 6 || environment.aqi > 100 ? 'Elevated' : 'Low'}</strong>
                  <p>{environment.uv >= 6 ? 'Strong UV exposure' : 'UV is manageable'} · {environment.aqi > 100 ? 'Particulate pollution is elevated' : 'Air quality is acceptable'} · {environment.humidity > 65 ? 'Humidity may feel heavy' : 'Humidity is moderate'}</p>
                </div>
              </div>
              <div className="hour-grid">
                {[
                  ['Now', environment.temperature, environment.uv, environment.aqi],
                  ['10 AM', environment.temperature + 2, environment.uv + 1, environment.aqi + 8],
                  ['12 PM', environment.temperature + 3, Math.max(environment.uv + 2, 9), environment.aqi + 12],
                  ['2 PM', environment.temperature + 2, environment.uv + 1, environment.aqi + 5],
                  ['5 PM', environment.temperature - 1, Math.max(environment.uv - 3, 2), environment.aqi - 4],
                ].map(([time, temp, uv, aqi]) => (
                  <article key={String(time)}><span>{time}</span><CloudSun size={22}/><strong>{temp}°</strong><small>UV {uv}</small><small>AQI {aqi}</small></article>
                ))}
              </div>
              <div className="regional-note">
                <MapPin size={18} />
                <div><strong>{region} skin conditions</strong><p>{region === 'North India' ? 'Dry winters and intense summer UV can both disrupt barrier function. Keep moisturiser and SPF consistent.' : 'Heat and humidity can increase sweat, oil and clogged pores. Prefer lightweight, non-comedogenic textures.'}</p></div>
              </div>
            </section>
          )}

          {activeNav === 'Progress' && (
            <section className="progress-page">
              <div className="page-heading"><div><p className="eyebrow">Consistency builds healthier skin</p><h2>Your routine journey</h2></div></div>
              <div className="streak-hero">
                <div className="flame">🔥</div>
                <div><strong>{streak}</strong><span>day streak</span></div>
                <p>Longest streak: {Math.max(streak, 18)} days</p>
              </div>
              <div className="week-grid">
                {['M','T','W','T','F','S','S'].map((day, index) => (
                  <article className={index < 5 ? 'done' : index === 5 ? 'current' : ''} key={`${day}-${index}`}><span>{day}</span><div>{index < 5 ? '✓' : index === 5 ? completed.length : ''}</div></article>
                ))}
              </div>
              <div className="progress-stats">
                <article><span>Routine completion</span><strong>{Math.round(completed.length / routine.length * 100)}%</strong></article>
                <article><span>Today’s steps</span><strong>{completed.length}/{routine.length}</strong></article>
                <article><span>Skin tone profile</span><strong>{tone}</strong></article>
              </div>
            </section>
          )}

          {activeNav === 'Recommended' && (
            <section className="products-page">
              <div className="page-heading">
                <div><p className="eyebrow">Matched to your profile</p><h2>Recommended products</h2></div>
                <button className="filter-button" onClick={() => setProfileOpen(true)}>Filters: {skinConcerns.length}</button>
              </div>
              <div className="product-layout">
                <aside className="product-filters">
                  <strong>Your matches</strong>
                  {skinConcerns.map(concern => <span key={concern}>{concern}</span>)}
                  <hr />
                  <strong>Skin compatibility</strong>
                  <p>{skinType} · {tone}</p>
                  <strong>Finish</strong>
                  <p>{skinType === 'Oily' ? 'Lightweight / matte' : skinType === 'Dry' ? 'Hydrating / cream' : 'Balanced / satin'}</p>
                </aside>
                <div className="product-grid">
                  {products.map(product => {
                    const matched = skinConcerns.includes(product.concern)
                    return (
                      <article className="product-card" key={product.name}>
                        <div className="product-image"><span>{product.icon}</span>{matched && <em>Good match</em>}</div>
                        <div className="product-info">
                          <p className="product-brand">{product.brand}</p>
                          <h3>{product.name}</h3>
                          <p className="product-benefits">{product.benefits}</p>
                          <div className="product-meta">
                            <span className="rating"><Star size={12} fill="currentColor" /> {product.rating}</span>
                            <button onClick={() => setSelectedReview(selectedReview === product.name ? null : product.name)}>
                              {product.reviews.toLocaleString()} reviews
                            </button>
                          </div>
                          {selectedReview === product.name && (
                            <div className="review-preview">
                              <strong>Community review</strong>
                              <p>“Works well for {product.concern.toLowerCase()} when used consistently. Patch testing is still recommended.”</p>
                              <span>— Verified buyer · India</span>
                            </div>
                          )}
                          <div className="product-buy"><strong>₹{product.price}</strong><button>View product</button></div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {chatOpen && (
        <aside className="chat-panel">
          <div className="chat-header">
            <div className="chat-avatar"><Sparkles size={18} /></div>
            <div><strong>SkinSense helper</strong><span>Personalised guidance</span></div>
            <button onClick={() => setChatOpen(false)} aria-label="Close chat">×</button>
          </div>
          <div className="chat-messages">
            {chatMessages.map((message, index) => (
              <div className={message.from === 'user' ? 'chat-message user' : 'chat-message bot'} key={index}>{message.text}</div>
            ))}
          </div>
          <div className="quick-prompts">
            <button onClick={() => setChatInput('Why do I need SPF today?')}>Why SPF today?</button>
            <button onClick={() => setChatInput('How should pollution affect my routine?')}>Pollution tips</button>
          </div>
          <form className="chat-input" onSubmit={event => { event.preventDefault(); sendChat() }}>
            <input value={chatInput} onChange={event => setChatInput(event.target.value)} placeholder="Ask about your skin..." />
            <button type="submit" aria-label="Send">↑</button>
          </form>
        </aside>
      )}

      {profileOpen && (
        <div className="modal-backdrop" onMouseDown={() => setProfileOpen(false)}>
          <section className="profile-modal" onMouseDown={event => event.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="eyebrow">Personalise SkinSense</p>
                <h2>Tell us about your skin</h2>
              </div>
              <button onClick={() => setProfileOpen(false)} aria-label="Close">×</button>
            </div>
            <label>Skin photo analysis</label>
            <div className="photo-analyser">
              {photoUrl ? (
                <img src={photoUrl} alt="Uploaded skin preview" />
              ) : (
                <div className="photo-placeholder"><Camera size={22} /><span>Upload in natural light</span></div>
              )}
              <div className="photo-actions">
                <label className="photo-button">
                  <Camera size={16} />
                  <span>{photoUrl ? 'Retake / replace' : 'Add photo'}</span>
                  <input type="file" accept="image/*" capture="user" onChange={event => event.target.files?.[0] && analysePhoto(event.target.files[0])} />
                </label>
                <small>Photo stays in this browser. This is a cosmetic estimate, not a medical scan.</small>
              </div>
            </div>
            {scanResult && (
              <div className="scan-result">
                <div><span>Detected shade</span><strong>{scanResult.shade}</strong></div>
                <div><span>Undertone</span><strong>{scanResult.undertone}</strong></div>
                <div><span>Finish guidance</span><strong>{scanResult.quality}</strong></div>
                <p>{scanResult.makeup}</p>
              </div>
            )}
            <label>Skin type</label>
            <div className="choice-grid">
              {skinTypes.map(type => (
                <button className={skinType === type ? 'selected' : ''} key={type} onClick={() => setSkinType(type)}>{type}</button>
              ))}
            </div>
            <label>Main concerns · select all that apply</label>
            <div className="choice-grid">
              {concerns.map(concern => (
                <button
                  className={skinConcerns.includes(concern) ? 'selected' : ''}
                  key={concern}
                  onClick={() => toggleConcern(concern)}
                  aria-pressed={skinConcerns.includes(concern)}
                >
                  {skinConcerns.includes(concern) ? '✓ ' : ''}{concern}
                </button>
              ))}
            </div>
            <label>Skin tone range</label>
            <div className="choice-grid tone-grid">
              {['Fair warm', 'Medium warm', 'Tan warm', 'Deep warm', 'Deep neutral'].map(value => (
                <button className={tone === value ? 'selected' : ''} key={value} onClick={() => setTone(value)}>{value}</button>
              ))}
            </div>
            <label>Regional exposure</label>
            <div className="choice-grid region-grid">
              {['North India', 'West India', 'South India', 'East India', 'Coastal India'].map(value => (
                <button className={region === value ? 'selected' : ''} key={value} onClick={() => setRegion(value)}>{value}</button>
              ))}
            </div>
            <button className="save-button" onClick={saveProfile}>Save my profile</button>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
