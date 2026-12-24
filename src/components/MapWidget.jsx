import { sm } from '../sm.jsx'
import { Icon } from './Icon.jsx'
import { links } from '../data.js'

const W = 500
const H = 360
const pin = [210, 144] // Mirpur-12, Dhaka

// Stylized Dhaka Metropolitan area & rivers (Turag on the west, Buriganga on the south, Balu on the east)
const dhakaCityPath =
  'M 192 52 L 268 48 L 310 92 L 326 154 L 318 228 L 288 274 L 228 286 L 182 252 L 166 196 L 176 118 Z'
const turagRiver = 'M 148 24 Q 168 106 156 178 T 182 276 T 258 340'
const baluRiver = 'M 332 30 Q 348 118 336 198 T 302 316'

// An Apple Maps style card: the camera flies in on Mirpur-12, Dhaka, its outline traces itself,
// and a pin drops with a ripple.
export function MapWidget() {
  return (
    <div className="card widget map-widget">
      <sm.div
        className="map-camera"
        style={{ transformOrigin: `${(pin[0] / W) * 100}% ${(pin[1] / H) * 100}%` }}
        initial={{ scale: 2.4 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: false, amount: 'some' }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of Mirpur-12, Dhaka, Bangladesh">
          <rect width={W} height={H} className="m-sea" />
          {/* Surrounding Dhaka districts landmass */}
          <rect x="0" y="0" width={W} height={H} className="m-land" opacity="0.35" />

          {/* Turag, Buriganga & Balu river curves */}
          <path d={turagRiver} fill="none" stroke="rgba(10,132,255,0.28)" strokeWidth="10" strokeLinecap="round" />
          <path d={baluRiver} fill="none" stroke="rgba(10,132,255,0.24)" strokeWidth="8" strokeLinecap="round" />

          <sm.path
            d={dhakaCityPath}
            className="m-mp-fill"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 1.0, duration: 1 }}
          />
          <sm.path
            d={dhakaCityPath}
            className="m-mp-line"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 0.4, duration: 2.1, ease: 'easeInOut' }}
          />

          <text x="278" y="74" className="m-label" textAnchor="middle">
            Uttara
          </text>
          <text x="308" y="156" className="m-label" textAnchor="middle">
            Gulshan
          </text>
          <text x="206" y="228" className="m-label" textAnchor="middle">
            Dhanmondi
          </text>
          <text x="282" y="262" className="m-label" textAnchor="middle">
            Motijheel
          </text>
          <text x={pin[0]} y={pin[1] + 24} className="m-label m-label-main" textAnchor="middle">
            Mirpur-12
          </text>

          <g transform={`translate(${pin[0]} ${pin[1]})`}>
            {[0, 1].map((i) => (
              <sm.circle
                key={i}
                r="14"
                className="m-ripple"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: [0.4, 3.4], opacity: [0.55, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, delay: 2.2 + i * 1.3, ease: 'easeOut' }}
              />
            ))}
            <sm.g
              initial={{ y: -150, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false }}
              watch="parent"
              landSound={{ name: 'pop', delay: 1950 }}
              transition={{ type: 'spring', stiffness: 220, damping: 11, delay: 1.9 }}
            >
              <ellipse cx="0" cy="2" rx="12" ry="4" className="m-pin-shadow" />
              <path d="M0 0C-14-16-24-27-24-42a24 24 0 0 1 48 0C24-27 14-16 0 0Z" className="m-pin" />
              <circle cx="0" cy="-42" r="9" fill="#fff" />
            </sm.g>
          </g>
        </svg>
      </sm.div>

      <span className="map-label">
        <Icon name="solar:map-point-linear" size={14} /> Maps
      </span>
      <sm.span
        className="compass"
        aria-hidden="true"
        animate={{ rotate: [-14, 14, -14] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <i />
        <b>N</b>
      </sm.span>

      <sm.div
        className="place-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 2.4 }}
      >
        <span>
          <b>Dhaka</b>
          <small>Mirpur-12 · Bangladesh</small>
        </span>
        <a href={links.maps} className="directions" target="_blank" rel="noopener noreferrer">
          <Icon name="solar:compass-linear" size={16} /> Open
        </a>
      </sm.div>
    </div>
  )
}
