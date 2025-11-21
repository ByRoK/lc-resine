import { Hono } from 'hono'
import { renderer } from './renderer'
import { Resend } from 'resend'

type Bindings = {
  RESEND_API_KEY: string;
}

const app = new Hono<{ Bindings: Bindings }>()

// ==========================================
// MIDDLEWARE - Redirection www
// ==========================================
app.use('*', async (c, next) => {
  const url = new URL(c.req.url)
  
  // Si le domaine est lc-resine.fr (sans www), rediriger vers www.lc-resine.fr
  if (url.hostname === 'lc-resine.fr') {
    url.hostname = 'www.lc-resine.fr'
    return c.redirect(url.toString(), 301)
  }
  
  await next()
})

app.use(renderer)

// ==========================================
// API ROUTES - CONTACT FORMS
// ==========================================

// Route API pour contact particuliers
app.post('/api/contact/particuliers', async (c) => {
  try {
    const resend = new Resend(c.env.RESEND_API_KEY)
    const formData = await c.req.formData()
    
    const nom = formData.get('nom')
    const email = formData.get('email')
    const telephone = formData.get('telephone')
    const typeProjet = formData.get('type-projet')
    const surface = formData.get('surface')
    const message = formData.get('message')
    
    await resend.emails.send({
      from: 'L&C Résine <noreply@lc-resine.fr>',
      to: 'secretariat@lc-resine.fr',
      subject: `[Particulier] Nouvelle demande de devis - ${typeProjet}`,
      html: `
        <h2>Nouvelle demande de devis - Particulier</h2>
        <p><strong>Nom :</strong> ${nom}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Téléphone :</strong> ${telephone}</p>
        <p><strong>Type de projet :</strong> ${typeProjet}</p>
        <p><strong>Surface :</strong> ${surface} m²</p>
        <p><strong>Message :</strong></p>
        <p>${message || 'Aucun message'}</p>
      `
    })
    
    return c.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="refresh" content="3;url=/particuliers/contact?success=true">
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
          .success { color: #10b981; font-size: 24px; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="success">✅ Message envoyé avec succès !</div>
        <p>Nous vous contacterons dans les plus brefs délais.</p>
        <p>Redirection en cours...</p>
      </body>
      </html>
    `)
  } catch (error) {
    console.error('Erreur envoi email:', error)
    return c.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="refresh" content="3;url=/particuliers/contact?error=true">
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
          .error { color: #ef4444; font-size: 24px; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="error">❌ Erreur lors de l'envoi</div>
        <p>Veuillez réessayer ou nous contacter directement.</p>
        <p>Redirection en cours...</p>
      </body>
      </html>
    `, 500)
  }
})

// Route API pour contact professionnels
app.post('/api/contact/professionnels', async (c) => {
  try {
    const resend = new Resend(c.env.RESEND_API_KEY)
    const formData = await c.req.formData()
    
    const nom = formData.get('nom')
    const secteur = formData.get('secteur')
    const surface = formData.get('surface')
    const solActuel = formData.get('sol-actuel')
    const telephone = formData.get('telephone')
    const email = formData.get('email')
    const message = formData.get('message')
    
    await resend.emails.send({
      from: 'L&C Résine <noreply@lc-resine.fr>',
      to: 'secretariat@lc-resine.fr',
      subject: `[Professionnel] Demande visite technique - ${secteur}`,
      html: `
        <h2>Nouvelle demande visite technique - Professionnel</h2>
        <p><strong>Nom / Entreprise :</strong> ${nom}</p>
        <p><strong>Secteur d'activité :</strong> ${secteur}</p>
        <p><strong>Surface :</strong> ${surface} m²</p>
        <p><strong>Sol actuel :</strong> ${solActuel}</p>
        <p><strong>Téléphone :</strong> ${telephone}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Message :</strong></p>
        <p>${message || 'Aucun message'}</p>
      `
    })
    
    return c.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="refresh" content="3;url=/professionnels/contact?success=true">
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
          .success { color: #10b981; font-size: 24px; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="success">✅ Message envoyé avec succès !</div>
        <p>Nous vous contacterons rapidement pour planifier la visite technique.</p>
        <p>Redirection en cours...</p>
      </body>
      </html>
    `)
  } catch (error) {
    console.error('Erreur envoi email:', error)
    return c.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="refresh" content="3;url=/professionnels/contact?error=true">
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
          .error { color: #ef4444; font-size: 24px; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="error">❌ Erreur lors de l'envoi</div>
        <p>Veuillez réessayer ou nous contacter directement.</p>
        <p>Redirection en cours...</p>
      </body>
      </html>
    `, 500)
  }
})

// ==========================================
// PAGE D'ACCUEIL PRINCIPALE (SPLIT)
// ==========================================
app.get('/', (c) => {
  return c.render(
    <>
      <div class="split-container">
        <img src="/static/images/realisations/sol-industriel-entrepot.jpg" alt="Sol résine professionnel" class="split-background" />
        <div class="split-header">
          <div class="container">
            <h1 class="animate-fade-in">L&C Résine</h1>
            <p style="color: white; font-size: 1.125rem;">Experts en revêtements de sols professionnels et décoratifs</p>
          </div>
        </div>
        
        <div class="split-choices">
          <a href="/particuliers" class="split-choice particulier">
            <div class="split-content">
              <div class="split-icon"><i class="fas fa-home"></i></div>
              <h2>Espace Particuliers</h2>
              <p style="font-size: 1.125rem;">Des sols décoratifs et résistants pour votre maison</p>
              <div class="btn btn-primary-transparent btn-large mt-3">Accéder</div>
            </div>
          </a>
          
          <a href="/professionnels" class="split-choice pro">
            <div class="split-content">
              <div class="split-icon"><i class="fas fa-industry"></i></div>
              <h2>Espace Professionnels</h2>
              <p style="font-size: 1.125rem;">Solutions haute performance pour l'industrie</p>
              <div class="btn btn-secondary btn-large mt-3">Accéder</div>
            </div>
          </a>
        </div>
      </div>
    </>,
    { title: 'L&C Résine - Accueil', showHeader: false, showFooter: false }
  )
})

// ==========================================
// PARCOURS PROFESSIONNELS
// ==========================================

// Accueil Professionnels - Design inspiré Sika & Conica
app.get('/professionnels', (c) => {
  return c.render(
    <>
      {/* Hero avec grande image immersive */}
      <div class="hero">
        <img src="/static/images/realisations/realisation-pro-01.jpg" alt="Industrial Flooring" class="hero-image" />
        <div class="hero-content centered">
          <h1>Solutions professionnelles de revêtements en résine haute performance</h1>
          <p>Expertise technique pour l'industrie, l'aéronautique, l'agroalimentaire et le pharmaceutique. Des sols durables qui répondent aux normes les plus exigeantes.</p>
          <div class="btn-group" style="margin-top: 2rem;">
            <a href="/professionnels/contact" class="btn btn-primary btn-large">Demander un audit technique</a>
            <a href="/professionnels/prestations" class="btn btn-white btn-large">Découvrir nos prestations</a>
          </div>
        </div>
      </div>
      
      {/* Section avantages */}
      <section class="section">
        <div class="container">
          <div class="section-title">
            <div class="section-title-small">Nos Atouts</div>
            <h2>Pourquoi choisir L&C Résine ?</h2>
            <p>Des solutions techniques éprouvées pour les environnements industriels les plus exigeants</p>
          </div>
          
          <div class="feature-boxes">
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-hard-hat"></i></div>
              <h3>Expertise technique</h3>
              <p>Équipe formée aux techniques les plus avancées de pose de résine industrielle avec certification professionnelle.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-shield-alt"></i></div>
              <h3>Garanties étendues</h3>
              <p>Garantie décennale et assurances professionnelles complètes pour votre sérénité totale.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-clock"></i></div>
              <h3>Respect des délais</h3>
              <p>Planning rigoureux et gestion de projet professionnelle pour une livraison dans les temps.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-certificate"></i></div>
              <h3>Conformité normative</h3>
              <p>Respect strict des normes HACCP, ATEX et réglementations sectorielles en vigueur.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-tools"></i></div>
              <h3>Matériel professionnel</h3>
              <p>Équipements de dernière génération pour une application optimale de la résine.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-headset"></i></div>
              <h3>Suivi personnalisé</h3>
              <p>Accompagnement dédié de A à Z avec un interlocuteur unique pour votre projet.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section image + texte */}
      <section class="section">
        <div class="container">
          <div class="image-text-section">
            <div class="image-text-image">
              <img src="/static/images/realisations/realisation-pro-02.jpg" alt="Industrial Flooring Application" />
            </div>
            <div class="image-text-content">
              <h2>Des solutions adaptées à chaque secteur</h2>
              <p>Nos revêtements en résine sont conçus pour répondre aux contraintes spécifiques de votre industrie.</p>
              <ul>
                <li><strong>Aéronautique :</strong> Résistance aux hydrocarbures et charges lourdes</li>
                <li><strong>Agroalimentaire :</strong> Certifications HACCP, facilité de nettoyage</li>
                <li><strong>Pharmaceutique :</strong> Salles blanches ISO 5 à ISO 8</li>
                <li><strong>Industrie lourde :</strong> Résistance aux chocs et abrasion extrême</li>
                <li><strong>Logistique :</strong> Sols adaptés au trafic intensif de chariots</li>
              </ul>
              <a href="/professionnels/prestations" class="btn btn-primary mt-3">Voir toutes nos prestations</a>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section secteurs d'activité */}
      <section class="section" style="background: var(--color-gray-50); padding: var(--spacing-3xl) 0;">
        <div class="container">
          <div class="section-title">
            <div class="section-title-small">Secteurs d'expertise</div>
            <h2>Nos domaines d'intervention</h2>
          </div>
          
          <div class="card-grid">
            <div class="card">
              <div class="card-icon"><i class="fas fa-plane"></i></div>
              <h3>Aéronautique</h3>
              <p>Hangars, ateliers de maintenance, zones de stockage. Résistance aux hydrocarbures et aux charges lourdes.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-apple-alt"></i></div>
              <h3>Agroalimentaire</h3>
              <p>Cuisines industrielles, zones de production, chambres froides. Certifications HACCP et nettoyage facilité.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-pills"></i></div>
              <h3>Pharmaceutique</h3>
              <p>Salles blanches, laboratoires, zones de conditionnement. Conformité ISO 14644 et FDA.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-industry"></i></div>
              <h3>Industrie lourde</h3>
              <p>Usines, entrepôts, ateliers de production. Résistance extrême aux chocs et à l'abrasion.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-warehouse"></i></div>
              <h3>Logistique</h3>
              <p>Plateformes logistiques, centres de distribution. Optimisation du trafic de chariots élévateurs.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-car"></i></div>
              <h3>Automobile</h3>
              <p>Ateliers mécaniques, concessions, showrooms. Résistance aux huiles et produits chimiques.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Banner */}
      <section class="section">
        <div class="container">
          <div class="cta-banner">
            <div class="cta-banner-content">
              <h2>Un projet de revêtement industriel ?</h2>
              <p>Nos experts techniques sont à votre écoute pour étudier votre projet et vous proposer la solution la plus adaptée</p>
              <div class="btn-group">
                <a href="/professionnels/contact" class="btn btn-primary btn-large">Demander un devis</a>
                <a href="tel:+33669980169" class="btn btn-white btn-large"><i class="fas fa-phone"></i> 06 69 98 01 69</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>,
    { title: 'L&C Résine - Solutions Professionnelles', type: 'pro' }
  )
})

// Prestations Industrielles
app.get('/professionnels/prestations', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Prestations Industrielles</h1>
          <p>Solutions techniques adaptées à chaque environnement professionnel</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card-grid">
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🔵</div>
                <h3>Revêtement résine époxy</h3>
                <p>Résistance chimique exceptionnelle, idéal pour les environnements industriels exigeants. Protection durable contre les produits corrosifs.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Résistance chimique supérieure</li>
                  <li>Durabilité 15-20 ans</li>
                  <li>Facile à nettoyer</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/professionnels/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🟣</div>
                <h3>Revêtement résine polyuréthane</h3>
                <p>Flexibilité et résistance aux chocs thermiques. Parfait pour les zones de production soumises à variations de température.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Flexible et élastique</li>
                  <li>Résiste aux chocs thermiques</li>
                  <li>Adapté zones froides</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/professionnels/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">⚠️</div>
                <h3>Systèmes antidérapants</h3>
                <p>Sécurité maximale pour vos équipes. Coefficient de friction R10 à R13 selon les besoins.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Normes R10 à R13</li>
                  <li>Zones humides sécurisées</li>
                  <li>Prévention des accidents</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/professionnels/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">⚡</div>
                <h3>Revêtements conducteurs / ESD</h3>
                <p>Protection contre les décharges électrostatiques pour les environnements sensibles (électronique, salles blanches).</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Protection ESD</li>
                  <li>Salles blanches</li>
                  <li>Électronique de précision</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/professionnels/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🔧</div>
                <h3>Réparations et ragréages</h3>
                <p>Remise en état de vos sols industriels. Reprofilage, comblement de fissures, réparations structurelles.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Réparation fissures</li>
                  <li>Ragréage de surface</li>
                  <li>Reprofilage complet</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/professionnels/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🚗</div>
                <h3>Marquages au sol industriels</h3>
                <p>Signalisation professionnelle pour parkings, entrepôts, zones de sécurité. Lignes, pictogrammes, zones délimitées.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Marquage parking</li>
                  <li>Zones de sécurité</li>
                  <li>Pictogrammes normatifs</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/professionnels/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🧼</div>
                <h3>Solutions hygiéniques</h3>
                <p>Revêtements certifiés pour l'agroalimentaire et la pharmacie. Conformité HACCP, surfaces lisses et imperméables.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Certification HACCP</li>
                  <li>Surface lisse et étanche</li>
                  <li>Nettoyage facilité</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/professionnels/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🛡️</div>
                <h3>Traitement anti-poussières / anti-acides</h3>
                <p>Protection spécialisée contre la poussière et les attaques chimiques. Durcisseur de surface et traitement de protection.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Élimination poussières</li>
                  <li>Protection acides</li>
                  <li>Durcissement surface</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/professionnels/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>,
    { title: 'Prestations Industrielles - L&C Résine', type: 'pro' }
  )
})

// Réalisations Professionnels
app.get('/professionnels/realisations', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Réalisations Professionnelles</h1>
          <p>Portfolio technique de nos projets industriels</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="gallery-grid">
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-01.jpg" alt="Sol industriel résine brillant" />
              <div class="gallery-overlay">
                <h4>Sol industriel haute brillance</h4>
                <p>Revêtement époxy pour environnement technique exigeant</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/sol-industriel-entrepot.jpg" alt="Entrepôt industriel" />
              <div class="gallery-overlay">
                <h4>Entrepôt industriel</h4>
                <p>Sol résine gris haute résistance avec marquage</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/application-resine-gris.jpg" alt="Application résine en cours" />
              <div class="gallery-overlay">
                <h4>Application résine époxy</h4>
                <p>Technique professionnelle d'application au sol</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/bassin-aludium-1.jpg" alt="Bassin Aludium rénové" />
              <div class="gallery-overlay">
                <h4>Bassin de traitement Aludium</h4>
                <p>Rénovation complète avec résine époxy haute résistance</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/bassin-aludium-1.jpg" alt="Bassin industriel revêtement résine" />
              <div class="gallery-overlay">
                <h4>Bassin étanche haute performance</h4>
                <p>Résistance chimique garantie 10 ans</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/sol-resine-granulat-garage.jpg" alt="Sol résine granulat" />
              <div class="gallery-overlay">
                <h4>Garage / Parking résidentiel</h4>
                <p>Sol résine avec granulats effet terrazzo</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/sol-resine-bleu-brillant.jpg" alt="Sol résine bleu brillant" />
              <div class="gallery-overlay">
                <h4>Salle sportive / Gymnase</h4>
                <p>Sol résine bleu haute brillance antidérapant</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/sol-industriel-hangar.jpg" alt="Hangar industriel" />
              <div class="gallery-overlay">
                <h4>Hangar industriel</h4>
                <p>Sol résine gris pour zone de stockage et production</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-09.jpg" alt="Entrepôt grande surface" />
              <div class="gallery-overlay">
                <h4>Entrepôt grande surface</h4>
                <p>Revêtement résine pour stockage et logistique</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-10.jpg" alt="Salle blanche industrielle" />
              <div class="gallery-overlay">
                <h4>Salle blanche / Laboratoire</h4>
                <p>Sol résine lisse et hygiénique conforme normes HACCP</p>
              </div>
            </div>
          </div>
          
          <div class="card mt-3" style="max-width: 800px; margin-left: auto; margin-right: auto; text-align: center;">
            <h3>Premier projet : Rénovation bassin Aludium</h3>
            <div style="margin: 1.5rem 0;">
              <img src="/static/images/realisations/bassin-aludium-1.jpg" alt="Bassin Aludium après rénovation" style="width: 100%; max-width: 600px; border-radius: var(--border-radius); box-shadow: var(--shadow-lg);" />
            </div>
            <p><strong>Contexte :</strong> Bassin de traitement de surface nécessitant une rénovation complète.</p>
            <p><strong>Problème initial :</strong> Dégradation du revêtement ancien, attaque chimique, risques de fuite.</p>
            <p><strong>Solution appliquée :</strong> Décapage complet, préparation du support, application d'une résine époxy haute résistance chimique en 3 couches.</p>
            <p><strong>Résultat final :</strong> Bassin parfaitement étanche, résistance aux produits chimiques garantie 10 ans, remise en service rapide.</p>
          </div>
        </div>
      </section>
    </>,
    { title: 'Réalisations Professionnelles - L&C Résine', type: 'pro' }
  )
})

// Process & Normes
app.get('/professionnels/process', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Process & Normes</h1>
          <p>Notre méthodologie professionnelle et respect des normes</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card" style="text-align: center;">
            <h2>Étapes d'intervention</h2>
            <div style="display: grid; gap: 1.5rem; margin-top: 1.5rem;">
              <div>
                <h4>1. Audit technique</h4>
                <p>Visite sur site, analyse du support existant, identification des contraintes et besoins spécifiques.</p>
              </div>
              <div>
                <h4>2. Étude et proposition</h4>
                <p>Recommandations techniques, choix des systèmes adaptés, devis détaillé et planning prévisionnel.</p>
              </div>
              <div>
                <h4>3. Préparation du support</h4>
                <p>Ponçage, grenaillage, décapage si nécessaire. Traitement des fissures et ragréage.</p>
              </div>
              <div>
                <h4>4. Application de la résine</h4>
                <p>Primaire d'accrochage, couches intermédiaires, couche de finition selon le système choisi.</p>
              </div>
              <div>
                <h4>5. Contrôle qualité</h4>
                <p>Vérification de l'épaisseur, de l'adhérence, de la planéité et de l'aspect final.</p>
              </div>
              <div>
                <h4>6. Réception et garantie</h4>
                <p>Livraison du chantier, conseils d'entretien, activation de la garantie.</p>
              </div>
            </div>
          </div>
          
          <div class="card-grid-2col mt-3">
            <div class="card">
              <div class="card-icon">✅</div>
              <h3>Contrôle qualité</h3>
              <p>Chaque étape fait l'objet d'un contrôle rigoureux : préparation du support, épaisseurs appliquées, temps de séchage respectés.</p>
            </div>
            
            <div class="card">
              <div class="card-icon">📋</div>
              <h3>Respect des normes</h3>
              <p>HACCP pour l'agroalimentaire, normes de sécurité industrielle, résistance chimique certifiée, conformité ESD si nécessaire.</p>
            </div>
            
            <div class="card">
              <div class="card-icon">🦺</div>
              <h3>Sécurité de chantier</h3>
              <p>Équipes formées aux normes de sécurité, port des EPI obligatoire, signalisation des zones de travail, respect de votre activité.</p>
            </div>
            
            <div class="card">
              <div class="card-icon">🛡️</div>
              <h3>Garanties</h3>
              <p>Garantie décennale sur les travaux, garantie produit selon les systèmes (5 à 10 ans), SAV réactif.</p>
            </div>
          </div>
        </div>
      </section>
    </>,
    { title: 'Process & Normes - L&C Résine', type: 'pro' }
  )
})

// Contact Professionnels
app.get('/professionnels/contact', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Contact Professionnels</h1>
          <p>Planifiez une visite technique ou demandez un devis</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card" style="max-width: 700px; margin: 0 auto;">
            <form method="POST" action="/api/contact/professionnels">
              <div class="form-group">
                <label for="nom">Nom / Entreprise *</label>
                <input type="text" id="nom" name="nom" required />
              </div>
              
              <div class="form-group">
                <label for="secteur">Secteur d'activité *</label>
                <select id="secteur" name="secteur" required>
                  <option value="">Sélectionnez...</option>
                  <option value="aeronautique">Aéronautique</option>
                  <option value="agroalimentaire">Agroalimentaire</option>
                  <option value="pharmaceutique">Pharmaceutique</option>
                  <option value="industrie-lourde">Industrie lourde</option>
                  <option value="logistique">Logistique</option>
                  <option value="automobile">Automobile</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="surface">Surface à couvrir (m²) *</label>
                <input type="number" id="surface" name="surface" required />
              </div>
              
              <div class="form-group">
                <label for="sol-actuel">Type de sol actuel *</label>
                <select id="sol-actuel" name="sol-actuel" required>
                  <option value="">Sélectionnez...</option>
                  <option value="beton">Béton brut</option>
                  <option value="carrelage">Carrelage</option>
                  <option value="resine-ancienne">Résine ancienne</option>
                  <option value="enrobe">Enrobé</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="telephone">Téléphone *</label>
                <input type="tel" id="telephone" name="telephone" required />
              </div>
              
              <div class="form-group">
                <label for="email">Email *</label>
                <input type="email" id="email" name="email" required />
              </div>
              
              <div class="form-group">
                <label for="message">Message / Détails du projet</label>
                <textarea id="message" name="message" rows="5"></textarea>
              </div>
              
              <button type="submit" class="btn btn-primary btn-large" style="width: 100%;">
                Planifier une visite technique
              </button>
            </form>
          </div>
        </div>
      </section>
    </>,
    { title: 'Contact Professionnels - L&C Résine', type: 'pro' }
  )
})

// ==========================================
// PARCOURS PARTICULIERS
// ==========================================

// Accueil Particuliers - Design inspiré Sika & Conica
app.get('/particuliers', (c) => {
  return c.render(
    <>
      {/* Hero avec grande image immersive */}
      <div class="hero">
        <img src="/static/images/generated/sol-resine-interieur-1.jpg" alt="Sol résine intérieur moderne" class="hero-image" />
        <div class="hero-content centered">
          <h1>Transformez votre maison avec des sols en résine élégants et durables</h1>
          <p>Intérieurs, terrasses, garages, escaliers... Découvrez des revêtements esthétiques et faciles d'entretien pour tous vos espaces de vie.</p>
          <div class="btn-group" style="margin-top: 2rem;">
            <a href="/particuliers/contact" class="btn btn-primary-outline btn-large">Demander un devis gratuit</a>
            <a href="/particuliers/revetements" class="btn btn-white btn-large">Découvrir nos revêtements</a>
          </div>
        </div>
      </div>
      
      {/* Section avantages */}
      <section class="section">
        <div class="container">
          <div class="section-title">
            <div class="section-title-small">Nos Avantages</div>
            <h2>Pourquoi choisir la résine pour votre maison ?</h2>
            <p>Un revêtement moderne qui allie esthétique, praticité et durabilité</p>
          </div>
          
          <div class="feature-boxes">
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-palette"></i></div>
              <h3>Design personnalisé</h3>
              <p>Large choix de couleurs, textures et effets décoratifs. Effet béton ciré, lissé, marbré ou pailleté selon vos envies.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-broom"></i></div>
              <h3>Entretien facile</h3>
              <p>Surface lisse et sans joints, nettoyage simplifié. Un coup de serpillière suffit pour un sol impeccable au quotidien.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-shield-alt"></i></div>
              <h3>Ultra-résistant</h3>
              <p>Résistance aux chocs, à l'usure et aux taches. Un revêtement qui garde son éclat pendant des années.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-droplet"></i></div>
              <h3>Étanche et hygiénique</h3>
              <p>Revêtement sans joints, imperméable et anti-poussière. Idéal pour cuisines, salles de bain et garages.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-clock"></i></div>
              <h3>Pose rapide</h3>
              <p>Pose rapide et séchage express. Remise en service de votre espace en quelques jours seulement.</p>
            </div>
            <div class="feature-box">
              <div class="feature-box-icon"><i class="fas fa-euro-sign"></i></div>
              <h3>Excellent rapport qualité-prix</h3>
              <p>Durabilité exceptionnelle et coût d'entretien minimal. Un investissement rentable sur le long terme.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section image + texte */}
      <section class="section">
        <div class="container">
          <div class="image-text-section reverse">
            <div class="image-text-image">
              <img src="/static/images/generated/sol-resine-interieur-2.jpg" alt="Salon moderne avec sol résine" />
            </div>
            <div class="image-text-content">
              <h2>Des espaces sublimés par la résine</h2>
              <p>Nos revêtements s'adaptent à tous les styles et toutes les pièces de votre maison.</p>
              <ul>
                <li><strong>Intérieurs :</strong> Salon, cuisine, salle de bain - effet béton ciré moderne</li>
                <li><strong>Terrasses :</strong> Moquette de pierre drainante et antidérapante</li>
                <li><strong>Garages :</strong> Sol résistant aux traces de pneus et aux hydrocarbures</li>
                <li><strong>Escaliers :</strong> Rénovation complète avec finition antidérapante</li>
                <li><strong>Sous-sols :</strong> Protection contre l'humidité et finition esthétique</li>
              </ul>
              <a href="/particuliers/revetements" class="btn btn-primary mt-3">Voir tous nos revêtements</a>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section applications */}
      <section class="section" style="background: var(--color-gray-50); padding: var(--spacing-3xl) 0;">
        <div class="container">
          <div class="section-title">
            <div class="section-title-small">Applications</div>
            <h2>La résine s'adapte à tous vos espaces</h2>
          </div>
          
          <div class="card-grid-2col">
            <div class="card">
              <div class="card-icon"><i class="fas fa-couch"></i></div>
              <h3>Intérieurs</h3>
              <p>Sols décoratifs pour salon, cuisine, salle de bain. Effet béton ciré, lissé ou quartz. Surface sans joints, facile à nettoyer.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-sun"></i></div>
              <h3>Terrasses & Extérieurs</h3>
              <p>Moquette de pierre drainante, résine antidérapante pour plages de piscine. Résistance aux UV et aux intempéries.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-car"></i></div>
              <h3>Garages</h3>
              <p>Revêtement résistant aux pneus chauds, hydrocarbures et impacts. Finition brillante ou mate selon vos préférences.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-stairs"></i></div>
              <h3>Escaliers</h3>
              <p>Rénovation et habillage d'escaliers béton, carrelage ou bois. Options antidérapantes pour une sécurité optimale.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-warehouse"></i></div>
              <h3>Sous-sols & Caves</h3>
              <p>Protection contre l'humidité, finition esthétique. Transformation de vos espaces de stockage en pièces agréables.</p>
            </div>
            <div class="card">
              <div class="card-icon"><i class="fas fa-store"></i></div>
              <h3>Commerces</h3>
              <p>Boutiques, restaurants, showrooms. Sol design et résistant au passage. Large choix de finitions décoratives.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section moquette de pierre */}
      <section class="section">
        <div class="container">
          <div class="image-text-section">
            <div class="image-text-image">
              <img src="/static/images/generated/moquette-pierre-piscine-1.jpg" alt="Moquette de pierre plage de piscine" />
            </div>
            <div class="image-text-content">
              <h2>La moquette de pierre : le must pour l'extérieur</h2>
              <p>Solution idéale pour vos terrasses, allées et plages de piscine.</p>
              <ul>
                <li><strong>Drainante :</strong> Évacuation rapide de l'eau, pas de flaques</li>
                <li><strong>Antidérapante :</strong> Sécurité maximale même pieds nus</li>
                <li><strong>Esthétique naturelle :</strong> Choix de granulats de marbre colorés</li>
                <li><strong>Confortable :</strong> Surface agréable sous les pieds</li>
                <li><strong>Durable :</strong> Résistance aux UV et au gel</li>
              </ul>
              <a href="/particuliers/moquette-pierre" class="btn btn-primary mt-3">Découvrir la moquette de pierre</a>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Banner */}
      <section class="section">
        <div class="container">
          <div class="cta-banner">
            <div class="cta-banner-content">
              <h2>Un projet de rénovation de sol ?</h2>
              <p>Obtenez un devis gratuit et personnalisé en 24h. Nos experts vous conseillent sur la meilleure solution pour votre maison.</p>
              <div class="btn-group">
                <a href="/particuliers/contact" class="btn btn-primary btn-large">Demander un devis gratuit</a>
                <a href="tel:+33669980169" class="btn btn-white btn-large"><i class="fas fa-phone"></i> 06 69 98 01 69</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>,
    { title: 'L&C Résine - Revêtements pour Particuliers', type: 'particulier' }
  )
})

// Revêtements Décoratifs
app.get('/particuliers/revetements', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Revêtements Décoratifs</h1>
          <p>Un large choix de solutions pour embellir votre maison</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card-grid">
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🏠</div>
                <h3>Résine intérieure décorative</h3>
                <p>Effet béton ciré, lissé ou quartz pour vos pièces de vie. Finition mate ou brillante selon vos préférences.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Effet béton ciré</li>
                  <li>Finition personnalisable</li>
                  <li>Large palette de couleurs</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/particuliers/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">☀️</div>
                <h3>Résine extérieure</h3>
                <p>Résistance aux UV et intempéries. Idéal pour terrasses et plages de piscine. Surface antidérapante.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Résistant aux UV</li>
                  <li>Antidérapant</li>
                  <li>Entretien facile</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/particuliers/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">✨</div>
                <h3>Effet quartz / béton ciré</h3>
                <p>Aspect minéral haut de gamme. Texture lisse et élégante. Parfait pour les espaces modernes.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Look contemporain</li>
                  <li>Surface lisse</li>
                  <li>Facilité d'entretien</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/particuliers/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🪜</div>
                <h3>Résine sur escaliers</h3>
                <p>Rénovation complète d'escaliers béton ou bois. Finition antidérapante pour la sécurité.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Rénovation rapide</li>
                  <li>Antidérapant sécurisé</li>
                  <li>Personnalisable</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/particuliers/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🎨</div>
                <h3>Bordures décoratives</h3>
                <p>Délimitations et motifs personnalisés. Ajoutez une touche unique à vos sols.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Motifs sur mesure</li>
                  <li>Délimitation zones</li>
                  <li>Créativité illimitée</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/particuliers/contact" class="btn btn-primary" style="width: 100%;">Demander un devis</a>
              </div>
            </div>
            
            <div class="card">
              <div class="card-content">
                <div class="card-icon">🔄</div>
                <h3>Avant / Après</h3>
                <p>Transformation spectaculaire de vos espaces existants. Résultats garantis et visibles.</p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                  <li>Rénovation complète</li>
                  <li>Résultats durables</li>
                  <li>Satisfaction garantie</li>
                </ul>
              </div>
              <div class="card-actions">
                <a href="/particuliers/realisations" class="btn btn-primary" style="width: 100%;">Voir nos réalisations</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>,
    { title: 'Revêtements Décoratifs - L&C Résine', type: 'particulier' }
  )
})

// Moquette de Pierre
app.get('/particuliers/moquette-pierre', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Moquette de Pierre</h1>
          <p>Le revêtement drainant et décoratif pour vos extérieurs</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card">
            <h2>Qu'est-ce que la moquette de pierre ?</h2>
            <p>La moquette de pierre est un revêtement composé de granulats naturels (marbre, quartz) liés par une résine. Elle offre un aspect minéral naturel tout en étant parfaitement drainante.</p>
          </div>
          
          <div class="card-grid mt-3">
            <div class="card">
              <div class="card-icon">🌊</div>
              <h3>Drainant</h3>
              <p>Évacuation naturelle de l'eau, aucune stagnation. Idéal pour les plages de piscine.</p>
            </div>
            
            <div class="card">
              <div class="card-icon">🎨</div>
              <h3>Esthétique</h3>
              <p>Large choix de couleurs et granulométries. Aspect naturel et élégant.</p>
            </div>
            
            <div class="card">
              <div class="card-icon">💪</div>
              <h3>Durable</h3>
              <p>Résistance aux UV, au gel et aux intempéries. Longévité exceptionnelle.</p>
            </div>
          </div>
          
          <div class="section-title mt-4">
            <div class="section-title-small">Nos Réalisations</div>
            <h2>Moquette de pierre en action</h2>
          </div>
          
          <div class="gallery-grid">
            <div class="gallery-item">
              <img src="/static/images/generated/moquette-pierre-piscine-1.jpg" alt="Moquette de pierre piscine 1" />
              <div class="gallery-overlay">
                <h4>Plage de piscine</h4>
                <p>Moquette de pierre drainante et antidérapante</p>
              </div>
            </div>
            <div class="gallery-item">
              <img src="/static/images/generated/moquette-pierre-piscine-2.jpg" alt="Moquette de pierre piscine 2" />
              <div class="gallery-overlay">
                <h4>Contour de piscine</h4>
                <p>Aspect naturel et confortable pieds nus</p>
              </div>
            </div>
            <div class="gallery-item">
              <img src="/static/images/generated/moquette-pierre-terrasse-1.jpg" alt="Moquette de pierre terrasse 1" />
              <div class="gallery-overlay">
                <h4>Terrasse extérieure</h4>
                <p>Élégance et durabilité pour vos espaces outdoor</p>
              </div>
            </div>
            <div class="gallery-item">
              <img src="/static/images/generated/moquette-pierre-terrasse-2.jpg" alt="Moquette de pierre terrasse 2" />
              <div class="gallery-overlay">
                <h4>Terrasse moderne</h4>
                <p>Design contemporain et résistance aux intempéries</p>
              </div>
            </div>
          </div>
          
          <div class="card mt-3" style="text-align: center;">
            <h3>Utilisations</h3>
            <div style="display: grid; gap: 1rem; margin-top: 1rem;">
              <p><strong>🏊 Plages de piscine :</strong> Surface antidérapante et drainante, confort pieds nus.</p>
              <p><strong>🌳 Terrasses :</strong> Aspect naturel et entretien minimal.</p>
              <p><strong>🚶 Allées de jardin :</strong> Cheminements esthétiques et durables.</p>
              <p><strong>🚗 Entrées / Cours :</strong> Résistance au passage et esthétique.</p>
            </div>
          </div>
          
          <div class="card mt-3">
            <h3>Coloris disponibles</h3>
            <p style="margin-top: 1rem; color: var(--color-gray-600);">Large choix de granulats naturels pour s'adapter à tous vos projets d'aménagement extérieur</p>
            <div style="margin-top: 1.5rem;">
              <img src="/static/images/coloris-moquette-pierre.jpg" alt="Coloris disponibles pour moquette de pierre" style="width: 100%; border-radius: var(--border-radius); box-shadow: var(--shadow-lg);" />
            </div>
            <div style="margin-top: 1rem;">
              <p style="font-size: 0.875rem; color: var(--color-gray-600); text-align: center;">
                <strong>12 coloris disponibles :</strong> Blanc, Beige, Caramel, Bois Clair, Bois, Corail, Beige Corail, Bleu Ciel Gris Foncé, Bleu Ciel, Gris Bleuté, Gris Foncé, Noir
              </p>
            </div>
          </div>
          
          <div class="text-center mt-3">
            <a href="/particuliers/contact" class="btn btn-primary btn-large">Demander un devis moquette de pierre</a>
          </div>
        </div>
      </section>
    </>,
    { title: 'Moquette de Pierre - L&C Résine', type: 'particulier' }
  )
})

// Réalisations Particuliers
app.get('/particuliers/realisations', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Réalisations Particuliers</h1>
          <p>Découvrez nos projets pour les particuliers</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          {/* Sol Résine - Intérieurs */}
          <div class="section-title">
            <div class="section-title-small">Intérieurs</div>
            <h2><i class="fas fa-home"></i> Sol Résine - Espaces de vie</h2>
          </div>
          <div class="gallery-grid">
            <div class="gallery-item">
              <img src="/static/images/generated/sol-resine-interieur-1.jpg" alt="Sol résine intérieur moderne" />
              <div class="gallery-overlay">
                <h4>Intérieur moderne</h4>
                <p>Sol résine époxy élégant et lumineux</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/generated/sol-resine-interieur-2.jpg" alt="Salon avec sol résine" />
              <div class="gallery-overlay">
                <h4>Salon contemporain</h4>
                <p>Finition lisse et brillante</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/generated/sol-resine-interieur-3.jpg" alt="Pièce à vivre sol résine" />
              <div class="gallery-overlay">
                <h4>Espace de vie</h4>
                <p>Design épuré et facile d'entretien</p>
              </div>
            </div>
          </div>

          {/* Sol Résine - Garages */}
          <div class="section-title mt-4">
            <div class="section-title-small">Garages</div>
            <h2><i class="fas fa-car"></i> Sol Résine - Ultra-résistant</h2>
          </div>
          <div class="gallery-grid">
            <div class="gallery-item">
              <img src="/static/images/generated/sol-resine-garage-1.jpg" alt="Sol résine garage professionnel" />
              <div class="gallery-overlay">
                <h4>Garage résidentiel</h4>
                <p>Résistance maximale aux hydrocarbures</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/generated/sol-resine-garage-2.jpg" alt="Sol garage ultra-résistant" />
              <div class="gallery-overlay">
                <h4>Revêtement garage</h4>
                <p>Finition antidérapante et durable</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/sol-resine-granulat-garage.jpg" alt="Sol résine effet granulat garage" />
              <div class="gallery-overlay">
                <h4>Garage effet granulat</h4>
                <p>Finition décorative et robuste</p>
              </div>
            </div>
          </div>

          {/* Moquette de Pierre - Extérieurs */}
          <div class="section-title mt-4">
            <div class="section-title-small">Extérieurs</div>
            <h2><i class="fas fa-water"></i> Moquette de Pierre - Piscines & Terrasses</h2>
          </div>
          <div class="gallery-grid">
            <div class="gallery-item">
              <img src="/static/images/generated/moquette-pierre-piscine-1.jpg" alt="Moquette de pierre piscine" />
              <div class="gallery-overlay">
                <h4>Plage de piscine</h4>
                <p>Drainante et confortable pieds nus</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/generated/moquette-pierre-piscine-2.jpg" alt="Contour piscine moquette pierre" />
              <div class="gallery-overlay">
                <h4>Contour piscine</h4>
                <p>Aspect naturel et antidérapant</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/generated/moquette-pierre-terrasse-1.jpg" alt="Terrasse moquette de pierre" />
              <div class="gallery-overlay">
                <h4>Terrasse extérieure</h4>
                <p>Élégance et durabilité outdoor</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/generated/moquette-pierre-terrasse-2.jpg" alt="Terrasse moderne pierre" />
              <div class="gallery-overlay">
                <h4>Terrasse contemporaine</h4>
                <p>Résistance aux intempéries</p>
              </div>
            </div>
          </div>
          
          <div class="section-title mt-4">
            <div class="section-title-small">Avis Clients</div>
            <h2>Ce que nos clients disent de nous</h2>
          </div>
          
          <div class="testimonials-grid">
            <div class="testimonial-card">
              <div class="testimonial-rating">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
              </div>
              <p class="testimonial-text">"Équipe professionnelle et résultat magnifique ! Notre terrasse est transformée. La moquette de pierre est exactement ce que nous souhaitions."</p>
              <div class="testimonial-author">
                <div class="testimonial-avatar">MD</div>
                <div>
                  <div class="testimonial-name">Marie D.</div>
                  <div class="testimonial-location">Lyon</div>
                </div>
              </div>
            </div>
            
            <div class="testimonial-card">
              <div class="testimonial-rating">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
              </div>
              <p class="testimonial-text">"Travail soigné et respect des délais. Je recommande vivement L&C Résine pour leur professionnalisme et la qualité de leur travail."</p>
              <div class="testimonial-author">
                <div class="testimonial-avatar">PL</div>
                <div>
                  <div class="testimonial-name">Pierre L.</div>
                  <div class="testimonial-location">Grenoble</div>
                </div>
              </div>
            </div>
            
            <div class="testimonial-card">
              <div class="testimonial-rating">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
              </div>
              <p class="testimonial-text">"Notre garage n'a jamais été aussi beau ! Facile à nettoyer et très résistant. Un investissement qui en vaut vraiment la peine."</p>
              <div class="testimonial-author">
                <div class="testimonial-avatar">SM</div>
                <div>
                  <div class="testimonial-name">Sophie M.</div>
                  <div class="testimonial-location">Chambéry</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>,
    { title: 'Réalisations Particuliers - L&C Résine', type: 'particulier' }
  )
})

// Entretien
app.get('/particuliers/entretien', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Entretien de vos sols en résine</h1>
          <p>Conseils pratiques pour préserver la beauté de vos revêtements</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card-grid-2col">
            <div class="card">
              <div class="card-icon">🧹</div>
              <h3>Nettoyage quotidien</h3>
              <p>Un simple balayage ou passage d'aspirateur suffit pour l'entretien quotidien. Pour le lavage, utilisez de l'eau tiède et un détergent neutre (pH neutre).</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Balai ou aspirateur</li>
                <li>Eau tiède + détergent neutre</li>
                <li>Serpillière microfibre</li>
              </ul>
            </div>
            
            <div class="card">
              <div class="card-icon">⏳</div>
              <h3>Longévité</h3>
              <p>Avec un entretien approprié, vos sols en résine conservent leur aspect d'origine pendant 10 à 20 ans selon l'application.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Intérieur : 15-20 ans</li>
                <li>Extérieur : 10-15 ans</li>
                <li>Garage : 10-15 ans</li>
              </ul>
            </div>
            
            <div class="card">
              <div class="card-icon">⚠️</div>
              <h3>À éviter</h3>
              <p>Certains produits peuvent endommager votre revêtement. Évitez les produits trop agressifs ou abrasifs.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Produits acides ou alcalins forts</li>
                <li>Éponges abrasives métalliques</li>
                <li>Solvants puissants</li>
              </ul>
            </div>
            
            <div class="card">
              <div class="card-icon">✨</div>
              <h3>Entretien spécifique</h3>
              <p>Pour les taches tenaces, nous recommandons des produits spécifiques selon le type de tache.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Graisse : dégraissant doux</li>
                <li>Traces de pneus : nettoyant dédié</li>
                <li>Moisissures : eau de javel diluée</li>
              </ul>
            </div>
          </div>
          
          <div class="card mt-3" style="text-align: center;">
            <h3>Conseils d'entretien par saison</h3>
            <div style="display: grid; gap: 1rem; margin-top: 1rem;">
              <div>
                <h4>🌸 Printemps</h4>
                <p>Nettoyage en profondeur après l'hiver. Vérification de l'état général du revêtement.</p>
              </div>
              <div>
                <h4>☀️ Été</h4>
                <p>Nettoyage régulier des surfaces extérieures. Protection contre les UV déjà intégrée dans la résine.</p>
              </div>
              <div>
                <h4>🍂 Automne</h4>
                <p>Élimination régulière des feuilles mortes pour éviter les taches. Nettoyage avant l'hiver.</p>
              </div>
              <div>
                <h4>❄️ Hiver</h4>
                <p>Éviter l'utilisation de sel de déneigement agressif. Privilégier le sable ou produits adaptés.</p>
              </div>
            </div>
          </div>
          
          <div class="text-center mt-3">
            <a href="/particuliers/contact" class="btn btn-primary btn-large">Besoin de conseils personnalisés ?</a>
          </div>
        </div>
      </section>
    </>,
    { title: 'Entretien - L&C Résine', type: 'particulier' }
  )
})

// Contact Particuliers
app.get('/particuliers/contact', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Contact Particuliers</h1>
          <p>Obtenez votre devis gratuit et personnalisé</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card" style="max-width: 700px; margin: 0 auto;">
            <form method="POST" action="/api/contact/particuliers">
              <div class="form-group">
                <label for="nom">Nom *</label>
                <input type="text" id="nom" name="nom" required />
              </div>
              
              <div class="form-group">
                <label for="email">Email *</label>
                <input type="email" id="email" name="email" required />
              </div>
              
              <div class="form-group">
                <label for="telephone">Téléphone *</label>
                <input type="tel" id="telephone" name="telephone" required />
              </div>
              
              <div class="form-group">
                <label for="type-projet">Type de projet *</label>
                <select id="type-projet" name="type-projet" required>
                  <option value="">Sélectionnez...</option>
                  <option value="terrasse">Terrasse</option>
                  <option value="garage">Garage</option>
                  <option value="interieur">Intérieur (salon, cuisine, etc.)</option>
                  <option value="piscine">Plage de piscine</option>
                  <option value="escalier">Escalier</option>
                  <option value="allee">Allée de jardin</option>
                  <option value="moquette-pierre">Moquette de pierre</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="surface">Surface approximative (m²)</label>
                <input type="number" id="surface" name="surface" />
              </div>
              
              <div class="form-group">
                <label for="message">Décrivez votre projet</label>
                <textarea id="message" name="message" rows="5"></textarea>
              </div>
              
              <button type="submit" class="btn btn-primary btn-large" style="width: 100%;">
                Obtenir mon devis gratuit
              </button>
            </form>
          </div>
          
          <div class="card-grid mt-3">
            <div class="card text-center">
              <div class="card-icon">📞</div>
              <h4>Téléphone</h4>
              <p><a href="tel:0669980169" style="color: var(--color-blue); font-weight: 600;">06 69 98 01 69</a></p>
            </div>
            
            <div class="card text-center">
              <div class="card-icon">📧</div>
              <h4>Email</h4>
              <p><a href="mailto:secretariat@lc-resine.fr" style="color: var(--color-blue); font-weight: 600;">secretariat@lc-resine.fr</a></p>
            </div>
            
            <div class="card text-center">
              <div class="card-icon">📍</div>
              <h4>Siège Social</h4>
              <p>9 Rue des Payssots<br/>82700 Finhan</p>
              <p style="margin-top: 0.5rem; font-weight: 600; color: var(--color-green);">📍 Intervention dans toute la France</p>
            </div>
          </div>
        </div>
      </section>
    </>,
    { title: 'Contact Particuliers - L&C Résine', type: 'particulier' }
  )
})

// ==========================================
// PAGES LÉGALES
// ==========================================

app.get('/mentions-legales', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Mentions Légales</h1>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card">
            <h2>Informations légales</h2>
            <p><strong>Raison sociale :</strong> L&C RÉSINE</p>
            <p><strong>Forme juridique :</strong> SAS (Société par Actions Simplifiée) au capital de 1 000€</p>
            <p><strong>Capital social :</strong> 1 000€</p>
            <p><strong>Siège social :</strong> 9 Rue des Payssots, 82700 Finhan, France</p>
            <p><strong>SIRET :</strong> 988 347 118</p>
            <p><strong>Immatriculation :</strong> Inscrite au greffe de Montauban le 23/06/2025</p>
            <p><strong>Téléphone :</strong> <a href="tel:0669980169">06 69 98 01 69</a></p>
            <p><strong>Email :</strong> <a href="mailto:secretariat@lc-resine.fr">secretariat@lc-resine.fr</a></p>
            
            <h3 style="margin-top: 2rem;">Hébergement</h3>
            <p>Le site est hébergé par Cloudflare Pages.</p>
            
            <h3 style="margin-top: 2rem;">Propriété intellectuelle</h3>
            <p>L'ensemble du contenu de ce site (textes, images, vidéos) est la propriété exclusive de L&C Résine.</p>
            
            <h3 style="margin-top: 2rem;">Données personnelles</h3>
            <p>Les informations recueillies via les formulaires de contact sont destinées exclusivement à L&C Résine pour le traitement de vos demandes.</p>
          </div>
        </div>
      </section>
    </>,
    { title: 'Mentions Légales - L&C Résine' }
  )
})

app.get('/cgv', (c) => {
  return c.render(
    <>
      <div class="hero hero-small">
        <div class="hero-content">
          <h1>Conditions Générales de Vente</h1>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card">
            <h2>Préambule</h2>
            <p>Les présentes conditions générales de vente (CGV) régissent les relations contractuelles entre L&C Résine et ses clients.</p>
            
            <h3 style="margin-top: 2rem;">Article 1 - Devis et commandes</h3>
            <p>Tout devis établi par L&C Résine est valable 30 jours. La commande est confirmée après signature du devis et versement de l'acompte.</p>
            
            <h3 style="margin-top: 2rem;">Article 2 - Prix</h3>
            <p>Les prix sont indiqués en euros TTC. Ils comprennent la fourniture et la pose. Toute prestation supplémentaire fera l'objet d'un devis complémentaire.</p>
            
            <h3 style="margin-top: 2rem;">Article 3 - Paiement</h3>
            <p>Un acompte de 30% est demandé à la commande. Le solde est payable à la fin des travaux après réception.</p>
            
            <h3 style="margin-top: 2rem;">Article 4 - Délais</h3>
            <p>Les délais d'intervention sont indiqués à titre indicatif. L&C Résine s'engage à respecter les délais convenus sauf cas de force majeure.</p>
            
            <h3 style="margin-top: 2rem;">Article 5 - Garanties</h3>
            <p>L&C Résine garantit ses travaux selon les conditions légales en vigueur. Les garanties produits varient selon les systèmes appliqués (5 à 10 ans).</p>
          </div>
        </div>
      </section>
    </>,
    { title: 'CGV - L&C Résine' }
  )
})

// ==========================================
// SEO ROUTES - Sitemap & Robots
// ==========================================

// Route pour sitemap.xml
app.get('/sitemap.xml', async (c) => {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.lc-resine.fr/</loc><lastmod>2025-11-21</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>https://www.lc-resine.fr/professionnels</loc><lastmod>2025-11-21</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://www.lc-resine.fr/professionnels/prestations</loc><lastmod>2025-11-21</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://www.lc-resine.fr/professionnels/realisations</loc><lastmod>2025-11-21</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://www.lc-resine.fr/professionnels/process</loc><lastmod>2025-11-21</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>https://www.lc-resine.fr/professionnels/contact</loc><lastmod>2025-11-21</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>https://www.lc-resine.fr/particuliers</loc><lastmod>2025-11-21</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://www.lc-resine.fr/particuliers/revetements</loc><lastmod>2025-11-21</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://www.lc-resine.fr/particuliers/moquette-pierre</loc><lastmod>2025-11-21</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://www.lc-resine.fr/particuliers/realisations</loc><lastmod>2025-11-21</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://www.lc-resine.fr/particuliers/entretien</loc><lastmod>2025-11-21</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>https://www.lc-resine.fr/particuliers/contact</loc><lastmod>2025-11-21</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>https://www.lc-resine.fr/mentions-legales</loc><lastmod>2025-11-21</lastmod><changefreq>yearly</changefreq><priority>0.3</priority></url>
  <url><loc>https://www.lc-resine.fr/cgv</loc><lastmod>2025-11-21</lastmod><changefreq>yearly</changefreq><priority>0.3</priority></url>
</urlset>`;
  
  return c.text(sitemap, 200, {
    'Content-Type': 'application/xml; charset=utf-8',
  })
})

// Route pour robots.txt
app.get('/robots.txt', (c) => {
  const robots = `# robots.txt pour L&C Résine
User-agent: *
Allow: /

Sitemap: https://www.lc-resine.fr/sitemap.xml

Disallow: /static/app.js
Disallow: /static/style.css

User-agent: Googlebot-Image
Allow: /static/images/

Crawl-delay: 1`;
  
  return c.text(robots, 200, {
    'Content-Type': 'text/plain; charset=utf-8',
  })
})

export default app
