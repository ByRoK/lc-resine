import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children, title, showHeader = true, showFooter = true, type }) => {
  return (
    <html lang="fr">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="format-detection" content="telephone=yes" />
        
        {/* SEO Meta Tags */}
        <title>{title || 'L&C Résine - Revêtements de sols en résine pour professionnels et particuliers'}</title>
        <meta name="description" content="L&C Résine, expert en revêtements de sols en résine époxy, moquette de pierre pour professionnels et particuliers. Intervention dans toute la France. Devis gratuit." />
        <meta name="keywords" content="L&C Résine, LC Résine, lc resine, résine époxy, sol résine, moquette de pierre, revêtement sol, sol industriel, sol garage, terrasse résine, Finhan, Tarn-et-Garonne, France" />
        <meta name="author" content="L&C Résine" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.lc-resine.fr/" />
        <meta property="og:title" content={title || 'L&C Résine - Revêtements de sols en résine'} />
        <meta property="og:description" content="Expert en revêtements de sols en résine époxy et moquette de pierre. Intervention dans toute la France." />
        <meta property="og:image" content="https://www.lc-resine.fr/static/images/logo-lc-resine.png" />
        <meta property="og:locale" content="fr_FR" />
        <meta property="og:site_name" content="L&C Résine" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://www.lc-resine.fr/" />
        <meta name="twitter:title" content={title || 'L&C Résine - Revêtements de sols en résine'} />
        <meta name="twitter:description" content="Expert en revêtements de sols en résine époxy et moquette de pierre. Intervention dans toute la France." />
        <meta name="twitter:image" content="https://www.lc-resine.fr/static/images/logo-lc-resine.png" />
        
        {/* Informations de contact structurées */}
        <meta name="geo.region" content="FR-82" />
        <meta name="geo.placename" content="Finhan" />
        <meta name="geo.position" content="43.9589;1.2219" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://www.lc-resine.fr/" />
        
        {/* Favicon */}
        <link rel="icon" type="image/png" href="/static/images/logo-lc-resine.png" />
        
        {/* Styles */}
        <link href="/static/style.css" rel="stylesheet" />
        
        {/* Font Awesome pour les icônes */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body>
        {showHeader && (
          <header>
            <div class="header-container">
              <a href="/" class="logo">
                <img src="/static/images/logo-lc-resine.png" alt="L&C Résine" />
              </a>
              
              <button class="menu-toggle" aria-label="Menu">
                <i class="fas fa-bars"></i>
              </button>
              
              {type === 'pro' ? (
                <nav>
                  <ul class="nav-menu">
                    <li><a href="/professionnels">Accueil</a></li>
                    <li><a href="/professionnels/prestations">Prestations</a></li>
                    <li><a href="/professionnels/realisations">Réalisations</a></li>
                    <li><a href="/professionnels/process">Process & Normes</a></li>
                    <li><a href="/professionnels/contact">Contact</a></li>
                  </ul>
                </nav>
              ) : type === 'particulier' ? (
                <nav>
                  <ul class="nav-menu">
                    <li><a href="/particuliers">Accueil</a></li>
                    <li><a href="/particuliers/revetements">Revêtements</a></li>
                    <li><a href="/particuliers/moquette-pierre">Moquette de pierre</a></li>
                    <li><a href="/particuliers/realisations">Réalisations</a></li>
                    <li><a href="/particuliers/entretien">Entretien</a></li>
                    <li><a href="/particuliers/contact">Contact</a></li>
                  </ul>
                </nav>
              ) : (
                <nav>
                  <ul class="nav-menu">
                    <li><a href="/">Accueil</a></li>
                    <li><a href="/professionnels">Professionnels</a></li>
                    <li><a href="/particuliers">Particuliers</a></li>
                  </ul>
                </nav>
              )}
            </div>
          </header>
        )}
        
        <main>
          {children}
        </main>
        
        {showFooter && (
          <footer>
            <div class="footer-container">
              <div class="footer-grid">
                <div class="footer-section">
                  <img src="/static/images/logo-lc-resine.png" alt="L&C Résine" style="height: 80px; margin-bottom: 1rem;" />
                  <p>Experts en revêtements de sols en résine.</p>
                  <p style="margin-top: 0.5rem; font-size: 0.9rem;">Intervention dans toute la France</p>
                  <div class="social-links">
                    <a href="https://www.linkedin.com/company/109246170" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                  </div>
                </div>
                
                <div class="footer-section">
                  <h4>Professionnels</h4>
                  <a href="/professionnels">Accueil Pro</a>
                  <a href="/professionnels/prestations">Prestations</a>
                  <a href="/professionnels/realisations">Réalisations</a>
                  <a href="/professionnels/contact">Contact Pro</a>
                </div>
                
                <div class="footer-section">
                  <h4>Particuliers</h4>
                  <a href="/particuliers">Accueil Particulier</a>
                  <a href="/particuliers/revetements">Revêtements</a>
                  <a href="/particuliers/moquette-pierre">Moquette de pierre</a>
                  <a href="/particuliers/contact">Contact</a>
                </div>
                
                <div class="footer-section">
                  <h4>Contact</h4>
                  <p><i class="fas fa-phone"></i> 06 69 98 01 69</p>
                  <p><i class="fas fa-envelope"></i> secretariat@lc-resine.fr</p>
                  <p><i class="fas fa-map-marker-alt"></i> 9 Rue des Payssots, 82700 Finhan</p>
                </div>
              </div>
              
              <div class="footer-bottom">
                <p>&copy; {new Date().getFullYear()} L&C Résine - Tous droits réservés</p>
                <p>
                  <a href="/mentions-legales" style="margin: 0 1rem;">Mentions légales</a>
                  <a href="/cgv">CGV</a>
                </p>
              </div>
            </div>
          </footer>
        )}
        
        {/* Scripts */}
        <script src="/static/app.js"></script>
      </body>
    </html>
  )
})
