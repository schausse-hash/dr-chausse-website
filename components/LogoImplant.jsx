// Logo du Dr Chaussé : un implant (couleur du texte) et sa couronne dorée.
// Les creux des filets sont transparents : le logo va sur un fond foncé ou pâle.
const FILETS = [
  [2.75, 5.12, 5.82], [8.3, 5.68, 11.7], [13.87, 6.15, 17.56],
  [19.45, 6.59, 23.4], [25.05, 6.99, 29.24], [30.64, 7.37, 35.07],
]
const CREUX = [
  [5.81, 4.44, 8.47], [11.4, 4.86, 14.31], [17, 5.23, 20.14],
  [22.62, 5.57, 25.96], [28.23, 5.89, 31.77], [33.87, 6.15, 37.56],
]
const lignes = (points) => points.map(([x1, y, x2]) => (
  <line key={x1} x1={x1} y1={y} x2={x2} y2={-y} />
))

export default function LogoImplant({ className }) {
  return (
    <svg className={className} viewBox="-11.5 -63 23 63.5" fill="currentColor" aria-hidden="true">
      <mask id="creux-implant" maskUnits="userSpaceOnUse" x="-2" y="-12" width="50" height="24">
        <rect x="-2" y="-12" width="50" height="24" fill="#fff" />
        <g stroke="#000" strokeWidth="1.1">{lignes(CREUX)}</g>
      </mask>
      <g transform="rotate(-90)">
        <g mask="url(#creux-implant)">
          <path d="M0 0C.6-2.6 1.8-4.1 4-4.2L35-6.15H42.5L45.1-4.65V4.65L42.5 6.15H35L4 4.2C1.8 4.1.6 2.6 0 0Z" />
          <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">{lignes(FILETS)}</g>
        </g>
        <path
          className="text-accent-400"
          d="M46.1-4.95C48.4-8.6 52.4-11.25 56.3-10.65C59.9-10.2 62.3-8.4 62.3-6C62.4-3.75 60.6-2.25 60.5 0C60.6 2.25 62.4 3.75 62.3 6C62.3 8.4 59.9 10.2 56.3 10.65C52.4 11.25 48.4 8.6 46.1 4.95C45.5 2.25 45.5-2.25 46.1-4.95Z"
        />
      </g>
    </svg>
  )
}
