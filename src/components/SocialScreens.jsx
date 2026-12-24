import { sm } from '../sm.jsx'
import { Icon } from './Icon.jsx'
import { links } from '../data.js'
import './screens.css'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

// Wakil Ahmed Anam's GitHub avatar with fallback to custom WA monogram
function Avatar({ alt = 'Wakil Ahmed Anam' }) {
  return (
    <img
      className="logo-img"
      src={links.avatar}
      onError={(e) => {
        e.currentTarget.src = `${import.meta.env.BASE_URL}favicon.svg`
      }}
      width="96"
      height="96"
      alt={alt}
      decoding="async"
    />
  )
}

function StatusBar() {
  return (
    <div className="sb" aria-hidden="true">
      <b>9:41</b>
      <span className="sb-icons">
        <i className="sb-signal" />
        <i className="sb-wifi" />
        <i className="sb-batt" />
      </span>
    </div>
  )
}

const rise = (i) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 },
  transition: { type: 'spring', stiffness: 120, damping: 20, delay: 0.1 + i * 0.07 },
})

/* ---------------------------------- GitHub ---------------------------------- */
export function GitHubScreen() {
  return (
    <article className="screen gh" aria-label="GitHub profile: Wakil-Ahmed-Anam">
      <StatusBar />
      <header className="app-bar gh-top">
        <Icon name="solar:hamburger-menu-linear" size={22} />
        <Icon name="simple-icons:github" size={26} />
        <Icon name="solar:bell-linear" size={22} />
      </header>

      <div className="gh-id">
        <span className="gh-avatar">
          <Avatar />
        </span>
        <sm.div {...rise(0)}>
          <h3>Wakil-Ahmed-Anam</h3>
          <p className="muted gh-tags">
            <Icon name="solar:code-linear" size={13} /> Full-Stack Dev <Icon name="solar:wi-fi-router-linear" size={13} /> Networking
          </p>
        </sm.div>
      </div>

      <sm.p className="gh-bio" {...rise(1)}>
        Full-Stack Web &amp; Software Developer building scalable web apps, C#/.NET tools, and network utilities.
      </sm.p>

      <sm.a href={links.github} className="gh-follow" data-sfx="pop" {...ext} {...rise(2)}>
        Follow on GitHub
      </sm.a>

      <sm.ul className="gh-meta" {...rise(3)}>
        <li>
          <Icon name="solar:book-bookmark-linear" size={16} />
          <b>7</b> public repositories
        </li>
        <li>
          <Icon name="solar:map-point-linear" size={16} /> Dhaka, Bangladesh
        </li>
        <li>
          <Icon name="solar:letter-linear" size={16} /> wakilahmedanam@gmail.com
        </li>
      </sm.ul>

      <sm.div className="gh-list" {...rise(4)}>
        <a href={links.repos} {...ext}>
          <Icon name="solar:book-bookmark-linear" size={20} />
          <span>Repositories (CloudPlayX, NetBlocker...)</span>
          <Icon name="solar:alt-arrow-right-linear" size={16} />
        </a>
        <a href={links.github} {...ext}>
          <Icon name="solar:user-circle-linear" size={20} />
          <span>GitHub Profile</span>
          <Icon name="solar:alt-arrow-right-linear" size={16} />
        </a>
      </sm.div>

      <nav className="app-nav gh-nav" aria-hidden="true">
        <span>
          <Icon name="solar:home-2-linear" size={19} />
          <small>Home</small>
        </span>
        <span>
          <Icon name="solar:bell-linear" size={19} />
          <small>Inbox</small>
        </span>
        <span className="on">
          <Icon name="solar:user-circle-linear" size={19} />
          <small>Profile</small>
        </span>
      </nav>
    </article>
  )
}

/* ---------------------------------- LinkedIn ---------------------------------- */
export function LinkedInScreen() {
  return (
    <article className="screen gh" aria-label="LinkedIn profile: Wakil Ahmed Anam">
      <StatusBar />
      <header className="app-bar gh-top">
        <Icon name="solar:arrow-left-linear" size={22} />
        <Icon name="simple-icons:linkedin" size={24} />
        <Icon name="solar:menu-dots-bold" size={22} />
      </header>

      <div className="gh-id">
        <span className="gh-avatar">
          <Avatar />
        </span>
        <sm.div {...rise(0)}>
          <h3>Wakil Ahmed Anam</h3>
          <p className="muted gh-tags">Web &amp; Software Dev · MTCNA / MTCRE</p>
        </sm.div>
      </div>

      <sm.p className="gh-bio" {...rise(1)}>
        Diploma in Computer Science &amp; Technology (Barishal Polytechnic Institute). Networking Trainee at Tech Elevate (Race Online Ltd.).
      </sm.p>

      <sm.a href={links.linkedin} className="gh-follow" style={{ background: '#0a66c2' }} data-sfx="pop" {...ext} {...rise(2)}>
        Connect on LinkedIn
      </sm.a>

      <sm.ul className="gh-meta" {...rise(3)}>
        <li>
          <Icon name="solar:case-minimalistic-linear" size={16} />
          Techsolve, Barishal (1.5 yrs)
        </li>
        <li>
          <Icon name="solar:wi-fi-router-linear" size={16} />
          Tech Elevate · Race Online Ltd.
        </li>
        <li>
          <Icon name="solar:map-point-linear" size={16} /> Mirpur-12, Dhaka-1216
        </li>
      </sm.ul>

      <sm.div className="gh-list" {...rise(4)}>
        <a href={links.linkedin} {...ext}>
          <Icon name="solar:diploma-linear" size={20} />
          <span>MTCNA · MTCRE · Cisco Academy</span>
          <Icon name="solar:alt-arrow-right-linear" size={16} />
        </a>
        <a href={links.email} {...ext}>
          <Icon name="solar:letter-linear" size={20} />
          <span>wakilahmedanam@gmail.com</span>
          <Icon name="solar:alt-arrow-right-linear" size={16} />
        </a>
      </sm.div>

      <nav className="app-nav gh-nav" aria-hidden="true">
        <span>
          <Icon name="solar:home-2-linear" size={19} />
          <small>Home</small>
        </span>
        <span>
          <Icon name="solar:users-group-rounded-linear" size={19} />
          <small>Network</small>
        </span>
        <span className="on">
          <Icon name="solar:user-circle-linear" size={19} />
          <small>Profile</small>
        </span>
      </nav>
    </article>
  )
}

/* ---------------------------------- Resume & Certs ---------------------------------- */
export function ResumeScreen() {
  return (
    <article className="screen tg" aria-label="Resume and Credentials">
      <StatusBar />
      <header className="app-bar tg-top">
        <Icon name="solar:arrow-left-linear" size={22} />
        <span className="tg-title">
          <b>CV &amp; Credentials</b>
          <small>Wakil Ahmed Anam</small>
        </span>
        <Icon name="solar:diploma-linear" size={22} />
      </header>

      <div className="tg-feed">
        <sm.div className="tg-post" {...rise(0)}>
          <b>Education</b>
          <p>
            Diploma in Engineering (CST) — Barishal Polytechnic Institute (BTEB).
            <br />
            SSC (Science) — Satla High School &amp; College (GPA 4.44).
          </p>
        </sm.div>
        <sm.div className="tg-post" {...rise(1)}>
          <b>Experience &amp; Training</b>
          <p>
            • Technical Support Assistant @ Techsolve (1.5 yrs): PC diagnostics, Windows OS, SOHO routers, LAN cabling &amp; CCTV.
            <br />
            • Networking Trainee @ Tech Elevate (Race Online Ltd.): TCP/IP, routing &amp; switching.
          </p>
        </sm.div>
        <sm.div className="tg-post" {...rise(2)}>
          <b>Certifications &amp; Languages</b>
          <p>
            MTCNA · MTCRE · Cisco Cybersecurity &amp; Networking Basics · Computer Operation Level 3 · Bangla, English, Hindi.
          </p>
        </sm.div>
      </div>

      <a href={links.email} className="tg-join" data-sfx="pop" {...ext}>
        Request Full CV
      </a>
    </article>
  )
}

/* ---------------------------------- Facebook ---------------------------------- */
export function FacebookScreen() {
  return (
    <article className="screen ig" aria-label="Facebook profile: wakilahmedanam">
      <StatusBar />
      <header className="app-bar">
        <Icon name="solar:arrow-left-linear" size={22} />
        <b className="ig-user">wakilahmedanam</b>
        <Icon name="solar:menu-dots-bold" size={22} />
      </header>

      <div className="ig-top">
        <span className="ig-ring">
          <Avatar />
        </span>
        <div className="ig-stats">
          <span>
            <b>7+</b>
            <small>Repos</small>
          </span>
          <span>
            <b>5+</b>
            <small>Certs</small>
          </span>
          <span>
            <b>1.5y</b>
            <small>Exp</small>
          </span>
        </div>
      </div>

      <sm.div className="ig-bio" {...rise(1)}>
        <b>Wakil Ahmed Anam</b>
        <p>Software &amp; Web Developer · Network Engineer</p>
        <a href={links.github} className="ig-link" {...ext}>
          <Icon name="solar:link-round-linear" size={13} /> github.com/Wakil-Ahmed-Anam
        </a>
      </sm.div>

      <div className="ig-actions">
        <a href={links.facebook} className="ig-follow" style={{ background: '#1877f2' }} data-sfx="pop" {...ext}>
          Follow
        </a>
        <a href={links.email} className="ig-msg" data-sfx="select" {...ext}>
          Email
        </a>
      </div>

      <div className="ig-grid" aria-hidden="true">
        {[
          { label: 'Web Dev', color: '#0a84ff', icon: 'logos:react' },
          { label: 'C# / .NET', color: '#239120', icon: 'logos:c-sharp' },
          { label: 'Java', color: '#ed8b00', icon: 'logos:java' },
          { label: 'Python', color: '#3572a5', icon: 'logos:python' },
          { label: 'MikroTik', color: '#30d158', icon: 'solar:wi-fi-router-linear' },
          { label: 'IoT', color: '#bf5af2', icon: 'solar:cpu-bolt-linear' },
        ].map((item) => (
          <span key={item.label} className="ig-tile" style={{ display: 'grid', placeItems: 'center', background: `${item.color}18` }}>
            <Icon name={item.icon} size={26} />
          </span>
        ))}
      </div>

      <nav className="app-nav" aria-hidden="true">
        <Icon name="solar:home-2-linear" size={21} />
        <Icon name="solar:magnifer-linear" size={21} />
        <Icon name="solar:code-linear" size={21} />
        <Icon name="solar:user-circle-linear" size={21} />
      </nav>
    </article>
  )
}
