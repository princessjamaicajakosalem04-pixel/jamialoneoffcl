import { createFileRoute } from '@tanstack/react-router'
import {
  CalendarHeart,
  MessageSquareText,
  Instagram,
  Link as LinkIcon,
  MessageCircle,
  Play,
  Users,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const links = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/jamia.lone04?igsh=MXZ0dWh5ZHo4MG5pbQ==',
    icon: Instagram,
  },
  {
    label: 'Facebook Page',
    href: 'https://www.facebook.com/share/1BD1od6Xkf/',
    icon: MessageSquareText,
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@jamialone04?si=nYH_05Dg26dZ-d-c',
    icon: Play,
  },
  {
    label: 'Ask me on NGL',
    href: 'https://ngl.link/jamia.lone',
    icon: MessageCircle,
  },
  {
    label: 'All Links',
    href: 'https://linktr.ee/princessjamaicajakosalem04',
    icon: LinkIcon,
  },
  {
    label: 'FB Community',
    href: 'https://m.me/cm/AbYB9p_-_EqZCX0Q/?send_source=cm%3Acopy_invite_link',
    icon: Users,
  },
  {
    label: 'IG Event',
    href: 'https://ig.me/j/AbYDvjDCscBGitvQ/',
    icon: CalendarHeart,
  },
]

function HomePage() {
  return (
    <main className="site-shell">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Antipolo, PH / independent artist</p>
            <h1 id="hero-title">JAMIA.lone</h1>
            <p className="tagline">Built, Not Born</p>
            <p className="bio">
              Rising independent artist and songwriter fusing pop, R&B, and
              alternative into stories of resilience, late-night overthinking,
              and turning pain into power.
            </p>
            <div className="button-row" aria-label="Primary actions">
              <a
                href="https://youtube.com/@jamialone04?si=nYH_05Dg26dZ-d-c"
                className="button primary"
              >
                <Play size={18} aria-hidden="true" />
                Stream Elliot
              </a>
              <a href="#connect" className="button secondary">
                <Users size={18} aria-hidden="true" />
                Join the Movement
              </a>
            </div>
          </div>

          <div className="portrait-wrap" aria-label="JAMIA.lone portrait">
            <img
              src="/profile.webp"
              alt="JAMIA.lone"
              className="profile-pic"
            />
            <div className="stamp">Built / Not Born</div>
          </div>
        </div>
      </section>

      <section className="release-section" aria-labelledby="release-title">
        <div className="release-art">
          <img
            src="/elliot-cover.jpg"
            alt="Elliot single cover by JAMIA.lone"
            className="elliot-cover"
          />
        </div>
        <div className="release-copy">
          <p className="eyebrow">Debut digital single</p>
          <h2 id="release-title">Elliot</h2>
          <p className="quote">"ever had an Elliot?"</p>
          <p>
            A bold narrative of self-creation for anyone who's ever had that
            one person they never got over, then chose to build themselves
            anyway.
          </p>
          <a
            href="https://youtube.com/@jamialone04?si=nYH_05Dg26dZ-d-c"
            className="text-link"
          >
            Watch on YouTube
            <Play size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="movement-section" aria-labelledby="movement-title">
        <p className="eyebrow">The movement</p>
        <h2 id="movement-title">Stories for self-made journeys.</h2>
        <p>
          JAMIA.lone creates music that makes space for young people to feel
          seen, heard, and empowered. Through TikTok, Instagram, NGL, and live
          community moments, she is building direct connections with listeners
          who turn vulnerability into strength.
        </p>
      </section>

      <section id="connect" className="connect-section" aria-labelledby="connect-title">
        <div>
          <p className="eyebrow">Connect</p>
          <h2 id="connect-title">Find JAMIA online</h2>
        </div>
        <div className="links-grid">
          {links.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} className="link-card">
              <Icon size={21} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
