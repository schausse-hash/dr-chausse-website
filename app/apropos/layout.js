// app/apropos/layout.js
export const metadata = {
  title: 'À propos — Dr Serge Chaussé | Chirurgien dentiste Montréal',
  description: 'Découvrez le parcours du Dr Serge Chaussé, dentiste généraliste depuis 1984 à Montréal. Services d\'implants dentaires, de CEREC et d\'All-on-4. Plus de 42 ans d\'expérience.',
  keywords: 'Dr Serge Chaussé dentiste, dentiste Montréal Plateau, implants dentaires Montréal',
  alternates: { canonical: 'https://www.dentiste.com/apropos' },
  openGraph: {
    title: 'À propos — Dr Serge Chaussé',
    description: 'Plus de 42 ans d\'expertise en soins dentaires à Montréal.',
    url: 'https://www.dentiste.com/apropos',
    images: [{ url: '/images/portrait-principal.jpg', width: 1200, height: 630, alt: 'Dr Serge Chaussé' }],
  },
}
export default function AProposLayout({ children }) {
  return <>{children}</>
}
