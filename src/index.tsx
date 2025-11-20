import { Hono } from 'hono'
import { renderer } from './renderer'

const app = new Hono()

app.use(renderer)

// ==========================================
// PAGE D'ACCUEIL PRINCIPALE (SPLIT)
// ==========================================
app.get('/', (c) => {
  return c.render(
    <>
      <div class="split-container">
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
              <div class="btn btn-primary btn-large mt-3">Accéder</div>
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

// Accueil Professionnels
app.get('/professionnels', (c) => {
  return c.render(
    <>
      <div class="hero">
        <div class="hero-content">
          <h1>Des sols en résine haute performance pour environnements exigeants</h1>
          <p>Solutions industrielles pour l'aéronautique, l'agroalimentaire, le pharmaceutique et l'industrie lourde</p>
          <p style="margin-top: 1rem; font-weight: 600; color: var(--color-green);">📍 Intervention dans toute la France</p>
          
          <div class="card-grid" style="margin-top: 3rem;">
            <div class="card">
              <div class="card-icon">💪</div>
              <h3>Durabilité extrême</h3>
              <p>Résistance aux charges lourdes et trafic intensif</p>
            </div>
            <div class="card">
              <div class="card-icon">🧪</div>
              <h3>Résistance chimique & mécanique</h3>
              <p>Protection contre les produits chimiques agressifs</p>
            </div>
            <div class="card">
              <div class="card-icon">✨</div>
              <h3>Hygiène & sécurité</h3>
              <p>Conformité aux normes HACCP et réglementations</p>
            </div>
          </div>
          
          <a href="/professionnels/contact" class="btn btn-primary btn-large mt-3">Planifier un audit technique</a>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <h2 class="text-center">Secteurs d'expertise</h2>
          <div class="card-grid">
            <div class="card">
              <h4>✈️ Aéronautique</h4>
              <p>Sols techniques pour hangars et ateliers</p>
            </div>
            <div class="card">
              <h4>🥘 Agroalimentaire</h4>
              <p>Revêtements hygiéniques certifiés HACCP</p>
            </div>
            <div class="card">
              <h4>💊 Pharmaceutique</h4>
              <p>Salles blanches et zones contrôlées</p>
            </div>
            <div class="card">
              <h4>🏭 Industrie lourde</h4>
              <p>Résistance aux charges et impacts</p>
            </div>
          </div>
        </div>
      </section>
    </>,
    { title: 'L&C Résine - Professionnels', type: 'pro' }
  )
})

// Prestations Industrielles
app.get('/professionnels/prestations', (c) => {
  return c.render(
    <>
      <div class="hero" style="min-height: 40vh;">
        <div class="hero-content">
          <h1>Prestations Industrielles</h1>
          <p>Solutions techniques adaptées à chaque environnement professionnel</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card-grid">
            <div class="card">
              <div class="card-icon">🔵</div>
              <h3>Revêtement résine époxy</h3>
              <p>Résistance chimique exceptionnelle, idéal pour les environnements industriels exigeants. Protection durable contre les produits corrosifs.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Résistance chimique supérieure</li>
                <li>Durabilité 15-20 ans</li>
                <li>Facile à nettoyer</li>
              </ul>
              <a href="/professionnels/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">🟣</div>
              <h3>Revêtement résine polyuréthane</h3>
              <p>Flexibilité et résistance aux chocs thermiques. Parfait pour les zones de production soumises à variations de température.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Flexible et élastique</li>
                <li>Résiste aux chocs thermiques</li>
                <li>Adapté zones froides</li>
              </ul>
              <a href="/professionnels/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">⚠️</div>
              <h3>Systèmes antidérapants</h3>
              <p>Sécurité maximale pour vos équipes. Coefficient de friction R10 à R13 selon les besoins.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Normes R10 à R13</li>
                <li>Zones humides sécurisées</li>
                <li>Prévention des accidents</li>
              </ul>
              <a href="/professionnels/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">⚡</div>
              <h3>Revêtements conducteurs / ESD</h3>
              <p>Protection contre les décharges électrostatiques pour les environnements sensibles (électronique, salles blanches).</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Protection ESD</li>
                <li>Salles blanches</li>
                <li>Électronique de précision</li>
              </ul>
              <a href="/professionnels/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">🔧</div>
              <h3>Réparations et ragréages</h3>
              <p>Remise en état de vos sols industriels. Reprofilage, comblement de fissures, réparations structurelles.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Réparation fissures</li>
                <li>Ragréage de surface</li>
                <li>Reprofilage complet</li>
              </ul>
              <a href="/professionnels/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">🚗</div>
              <h3>Marquages au sol industriels</h3>
              <p>Signalisation professionnelle pour parkings, entrepôts, zones de sécurité. Lignes, pictogrammes, zones délimitées.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Marquage parking</li>
                <li>Zones de sécurité</li>
                <li>Pictogrammes normatifs</li>
              </ul>
              <a href="/professionnels/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">🧼</div>
              <h3>Solutions hygiéniques</h3>
              <p>Revêtements certifiés pour l'agroalimentaire et la pharmacie. Conformité HACCP, surfaces lisses et imperméables.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Certification HACCP</li>
                <li>Surface lisse et étanche</li>
                <li>Nettoyage facilité</li>
              </ul>
              <a href="/professionnels/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">🛡️</div>
              <h3>Traitement anti-poussières / anti-acides</h3>
              <p>Protection spécialisée contre la poussière et les attaques chimiques. Durcisseur de surface et traitement de protection.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Élimination poussières</li>
                <li>Protection acides</li>
                <li>Durcissement surface</li>
              </ul>
              <a href="/professionnels/contact" class="btn btn-primary">Demander un devis</a>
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
      <div class="hero" style="min-height: 40vh;">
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
              <img src="/static/images/realisations/realisation-pro-02.jpg" alt="Grande surface industrielle" />
              <div class="gallery-overlay">
                <h4>Entrepôt logistique</h4>
                <p>Revêtement résine pour trafic intense et charges lourdes</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-03.jpg" alt="Application résine en cours" />
              <div class="gallery-overlay">
                <h4>Application résine époxy</h4>
                <p>Travaux en cours - Technique professionnelle</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-04.jpg" alt="Finition sol résine" />
              <div class="gallery-overlay">
                <h4>Finition professionnelle</h4>
                <p>Application méticuleuse pour résultat optimal</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-05.jpg" alt="Application résine rouleau" />
              <div class="gallery-overlay">
                <h4>Technique d'application</h4>
                <p>Application professionnelle au rouleau</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-06.jpg" alt="Parking souterrain avec marquage" />
              <div class="gallery-overlay">
                <h4>Parking souterrain</h4>
                <p>Résine époxy avec marquage au sol sécuritaire</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-07.jpg" alt="Atelier industriel" />
              <div class="gallery-overlay">
                <h4>Atelier industriel</h4>
                <p>Sol résine résistant aux huiles et produits chimiques</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-08.jpg" alt="Hangar aéronautique" />
              <div class="gallery-overlay">
                <h4>Hangar aéronautique</h4>
                <p>Sol technique ultra-résistant pour environnement exigeant</p>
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
          
          <div class="card mt-3" style="max-width: 800px; margin-left: auto; margin-right: auto;">
            <h3>Exemple de projet : Rénovation bassin Aludium</h3>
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
      <div class="hero" style="min-height: 40vh;">
        <div class="hero-content">
          <h1>Process & Normes</h1>
          <p>Notre méthodologie professionnelle et respect des normes</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card">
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
          
          <div class="card-grid mt-3">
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
      <div class="hero" style="min-height: 40vh;">
        <div class="hero-content">
          <h1>Contact Professionnels</h1>
          <p>Planifiez une visite technique ou demandez un devis</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card" style="max-width: 700px; margin: 0 auto;">
            <form>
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

// Accueil Particuliers
app.get('/particuliers', (c) => {
  return c.render(
    <>
      <div class="hero">
        <div class="hero-content">
          <h1>Des sols décoratifs résistants et élégants pour votre maison</h1>
          <p>Terrasses, garages, intérieurs, escaliers... Transformez vos espaces</p>
          <p style="margin-top: 1rem; font-weight: 600; color: var(--color-green);">📍 Intervention dans toute la France</p>
          
          <div class="card-grid" style="margin-top: 3rem;">
            <div class="card">
              <div class="card-icon">🎨</div>
              <h3>Esthétique</h3>
              <p>Large choix de couleurs et d'effets décoratifs</p>
            </div>
            <div class="card">
              <div class="card-icon">🧹</div>
              <h3>Facile à nettoyer</h3>
              <p>Entretien simplifié au quotidien</p>
            </div>
            <div class="card">
              <div class="card-icon">⏳</div>
              <h3>Durable</h3>
              <p>Résistance dans le temps garantie</p>
            </div>
          </div>
          
          <a href="/particuliers/contact" class="btn btn-primary btn-large mt-3">Demander un devis gratuit</a>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <h2 class="text-center">Applications</h2>
          <div class="card-grid">
            <div class="card">
              <h4>🏡 Intérieurs</h4>
              <p>Sols décoratifs pour salon, cuisine, salle de bain</p>
            </div>
            <div class="card">
              <h4>🌳 Extérieurs</h4>
              <p>Terrasses, plages de piscine, allées</p>
            </div>
            <div class="card">
              <h4>🚗 Garages</h4>
              <p>Revêtements résistants et faciles à entretenir</p>
            </div>
            <div class="card">
              <h4>🪜 Escaliers</h4>
              <p>Rénovation et habillage d'escaliers</p>
            </div>
          </div>
        </div>
      </section>
    </>,
    { title: 'L&C Résine - Particuliers', type: 'particulier' }
  )
})

// Revêtements Décoratifs
app.get('/particuliers/revetements', (c) => {
  return c.render(
    <>
      <div class="hero" style="min-height: 40vh;">
        <div class="hero-content">
          <h1>Revêtements Décoratifs</h1>
          <p>Un large choix de solutions pour embellir votre maison</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card-grid">
            <div class="card">
              <div class="card-icon">🏠</div>
              <h3>Résine intérieure décorative</h3>
              <p>Effet béton ciré, lissé ou quartz pour vos pièces de vie. Finition mate ou brillante selon vos préférences.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Effet béton ciré</li>
                <li>Finition personnalisable</li>
                <li>Large palette de couleurs</li>
              </ul>
              <a href="/particuliers/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">☀️</div>
              <h3>Résine extérieure</h3>
              <p>Résistance aux UV et intempéries. Idéal pour terrasses et plages de piscine. Surface antidérapante.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Résistant aux UV</li>
                <li>Antidérapant</li>
                <li>Entretien facile</li>
              </ul>
              <a href="/particuliers/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">✨</div>
              <h3>Effet quartz / béton ciré</h3>
              <p>Aspect minéral haut de gamme. Texture lisse et élégante. Parfait pour les espaces modernes.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Look contemporain</li>
                <li>Surface lisse</li>
                <li>Facilité d'entretien</li>
              </ul>
              <a href="/particuliers/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">🪜</div>
              <h3>Résine sur escaliers</h3>
              <p>Rénovation complète d'escaliers béton ou bois. Finition antidérapante pour la sécurité.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Rénovation rapide</li>
                <li>Antidérapant sécurisé</li>
                <li>Personnalisable</li>
              </ul>
              <a href="/particuliers/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">🎨</div>
              <h3>Bordures décoratives</h3>
              <p>Délimitations et motifs personnalisés. Ajoutez une touche unique à vos sols.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Motifs sur mesure</li>
                <li>Délimitation zones</li>
                <li>Créativité illimitée</li>
              </ul>
              <a href="/particuliers/contact" class="btn btn-primary">Demander un devis</a>
            </div>
            
            <div class="card">
              <div class="card-icon">🔄</div>
              <h3>Avant / Après</h3>
              <p>Transformation spectaculaire de vos espaces existants. Résultats garantis et visibles.</p>
              <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                <li>Rénovation complète</li>
                <li>Résultats durables</li>
                <li>Satisfaction garantie</li>
              </ul>
              <a href="/particuliers/realisations" class="btn btn-primary">Voir nos réalisations</a>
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
      <div class="hero" style="min-height: 40vh;">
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
          
          <div class="card mt-3">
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
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-top: 1rem;">
              <div style="text-align: center;">
                <div style="height: 80px; background: linear-gradient(135deg, #f5f5f5 0%, #d4d4d4 100%); border-radius: 0.5rem; margin-bottom: 0.5rem;"></div>
                <p>Blanc Carrare</p>
              </div>
              <div style="text-align: center;">
                <div style="height: 80px; background: linear-gradient(135deg, #d4a373 0%, #a67c52 100%); border-radius: 0.5rem; margin-bottom: 0.5rem;"></div>
                <p>Jaune Doré</p>
              </div>
              <div style="text-align: center;">
                <div style="height: 80px; background: linear-gradient(135deg, #8b7355 0%, #5d4a3a 100%); border-radius: 0.5rem; margin-bottom: 0.5rem;"></div>
                <p>Brun Cigale</p>
              </div>
              <div style="text-align: center;">
                <div style="height: 80px; background: linear-gradient(135deg, #4a5568 0%, #2d3748 100%); border-radius: 0.5rem; margin-bottom: 0.5rem;"></div>
                <p>Noir Basalte</p>
              </div>
              <div style="text-align: center;">
                <div style="height: 80px; background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); border-radius: 0.5rem; margin-bottom: 0.5rem;"></div>
                <p>Rouge Rosso</p>
              </div>
              <div style="text-align: center;">
                <div style="height: 80px; background: linear-gradient(135deg, #059669 0%, #047857 100%); border-radius: 0.5rem; margin-bottom: 0.5rem;"></div>
                <p>Vert Alpi</p>
              </div>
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
      <div class="hero" style="min-height: 40vh;">
        <div class="hero-content">
          <h1>Réalisations Particuliers</h1>
          <p>Découvrez nos projets pour les particuliers</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="gallery-grid">
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-03.jpg" alt="Garage résine grise" />
              <div class="gallery-overlay">
                <h4>Garage résidentiel</h4>
                <p>Résine époxy grise effet béton ciré</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-06.jpg" alt="Parking privé" />
              <div class="gallery-overlay">
                <h4>Parking privé avec marquage</h4>
                <p>Sol résine avec délimitation personnalisée</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-02.jpg" alt="Grande surface résine" />
              <div class="gallery-overlay">
                <h4>Grand garage / Atelier</h4>
                <p>Revêtement résine résistant et facile d'entretien</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-10.jpg" alt="Sol résine bleu" />
              <div class="gallery-overlay">
                <h4>Espace moderne</h4>
                <p>Résine colorée pour un effet contemporain</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-01.jpg" alt="Sol brillant" />
              <div class="gallery-overlay">
                <h4>Sol haute brillance</h4>
                <p>Finition miroir pour un effet luxueux</p>
              </div>
            </div>
            
            <div class="gallery-item">
              <img src="/static/images/realisations/realisation-pro-08.jpg" alt="Hangar privé" />
              <div class="gallery-overlay">
                <h4>Hangar / Local technique</h4>
                <p>Sol résine blanc ultra-résistant</p>
              </div>
            </div>
          </div>
          
          <div class="card mt-3" style="max-width: 800px; margin-left: auto; margin-right: auto;">
            <h3>Témoignages clients</h3>
            <div style="display: grid; gap: 1.5rem; margin-top: 1.5rem;">
              <blockquote style="border-left: 4px solid var(--color-blue); padding-left: 1rem;">
                <p>"Équipe professionnelle et résultat magnifique ! Notre terrasse est transformée."</p>
                <footer>— Marie D., Lyon</footer>
              </blockquote>
              
              <blockquote style="border-left: 4px solid var(--color-blue); padding-left: 1rem;">
                <p>"Travail soigné et respect des délais. Je recommande vivement L&C Résine."</p>
                <footer>— Pierre L., Grenoble</footer>
              </blockquote>
              
              <blockquote style="border-left: 4px solid var(--color-blue); padding-left: 1rem;">
                <p>"Notre garage n'a jamais été aussi beau ! Facile à nettoyer et très résistant."</p>
                <footer>— Sophie M., Chambéry</footer>
              </blockquote>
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
      <div class="hero" style="min-height: 40vh;">
        <div class="hero-content">
          <h1>Entretien de vos sols en résine</h1>
          <p>Conseils pratiques pour préserver la beauté de vos revêtements</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card-grid">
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
          
          <div class="card mt-3">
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
      <div class="hero" style="min-height: 40vh;">
        <div class="hero-content">
          <h1>Contact Particuliers</h1>
          <p>Obtenez votre devis gratuit et personnalisé</p>
        </div>
      </div>
      
      <section class="section">
        <div class="container">
          <div class="card" style="max-width: 700px; margin: 0 auto;">
            <form>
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
      <div class="hero" style="min-height: 40vh;">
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
      <div class="hero" style="min-height: 40vh;">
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

export default app
