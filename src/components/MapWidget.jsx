import { sm } from '../sm.jsx'
import { Icon } from './Icon.jsx'
import { links } from '../data.js'

const W = 500
const H = 360
const pin = [248, 172] // Dhaka

// Stylized Bangladesh map outline so the camera zooms into Dhaka & Barishal
const bangladeshPath =
  'M 185 38 L 222 44 L 245 78 L 285 88 L 328 118 L 320 158 L 348 188 L 345 256 L 372 308 L 350 326 L 325 278 L 298 258 L 274 282 L 242 290 L 210 282 L 188 260 L 166 226 L 154 182 L 168 136 L 152 94 L 168 58 Z'

// An Apple Maps style card: the camera flies in on Dhaka, Bangladesh, its outline traces itself,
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
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of Dhaka, Bangladesh">
          <rect width={W} height={H} className="m-sea" />
          {/* subtle surrounding landmass */}
          <path d="M 0 0 H 500 V 295 Q 400 280 355 325 L 340 360 H 0 Z" className="m-land" opacity="0.45" />

          <sm.path
            d={bangladeshPath}
            className="m-mp-fill"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 1.0, duration: 1 }}
          />
          <sm.path
            d={bangladeshPath}
            className="m-mp-line"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 0.4, duration: 2.1, ease: 'easeInOut' }}
          />

          <text x="235" y="108" className="m-label" textAnchor="middle">
            Rajshahi
          </text>
          <text x="305" y="128" className="m-label" textAnchor="middle">
            Sylhet
          </text>
          <text x="242" y="254" className="m-label" textAnchor="middle">
            Barishal
          </text>
          <text x="334" y="242" className="m-label" textAnchor="middle">
            Chattogram
          </text>
          <text x={pin[0]} y={pin[1] + 44} className="m-label m-label-main" textAnchor="middle">
            Dhaka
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
          <b>Mirpur-12, Dhaka</b>
          <small>Bangladesh</small>
        </span>
        <a href={links.maps} className="directions" target="_blank" rel="noopener noreferrer">
          <Icon name="solar:compass-linear" size={16} /> Open
        </a>
      </sm.div>
    </div>
  )
}
