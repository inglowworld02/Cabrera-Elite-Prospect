/* ============================================================================
   CONFIGURACION DE CONTENIDO (llena solo lo que tengas; lo vacío NO se muestra)
   Cabrera Elite - edita este archivo, guarda y publica. No hace falta tocar index.html.
   - Fotos de atletas (menores): usa SOLO las de familias que marcaron la autorización de medios.
   - Testimonios: usa solo textos reales y con permiso de la persona.
   ============================================================================ */
window.CE_CONFIG = {

  // Enlace para dejar reseña en Google (Perfil de Empresa > "Pedir reseñas" > copiar enlace). Vacío = sin botón.
  googleReviewUrl: '',

  // Redes extra (Instagram y TikTok ya están en el sitio). Vacío = no se muestran.
  facebookUrl: '',
  youtubeUrl: '',

  // Cuántos atletas por entrenador en cada sesión (solo el número, ej. 8). Vacío = no se muestra.
  athletesPerCoach: '',

  // ---- VIDEOS (sección "Míranos en acción") ----
  // Cada video: src (MP4 liviano en images/), poster (foto de portada), url (enlace del reel en Instagram) y seconds (a qué segundo se detiene).
  // label_en / label_es: etiqueta corta sobre el video.
  // Al terminar o llegar a "seconds", aparece "¿Quieres ver el resto?" con el botón al reel + "Ver otra vez".
  // Si "url" está vacío, el botón lleva al perfil de Instagram hasta que pongas el enlace del reel.
  videos: [
    { src: 'images/teaser.mp4', poster: 'images/teaser.jpg', url: 'https://www.instagram.com/reel/DfKADk_BEFS/', seconds: 10, label_en: 'Prospects Game', label_es: 'Juego de Prospectos' },
    { src: 'images/video2.mp4', poster: 'images/video2.jpg', url: 'https://www.instagram.com/reel/DfQP2J8MKxW/', seconds: 5, label_en: 'Game Vlog', label_es: 'Vlog del juego' },
    { src: 'images/video3.mp4', poster: 'images/video3.jpg', url: 'https://www.instagram.com/reel/DfaXp6zvYyP/', seconds: 6, label_en: 'Highlights', label_es: 'Lo mejor del juego' }
  ],

  // ---- HORARIO SEMANAL (vacío = no se muestra). Pon SOLO los días reales. Ejemplo:
  // { day_en: 'Monday', day_es: 'Lunes', time: '4:30 – 6:30 pm', note_en: 'All levels', note_es: 'Todos los niveles' }
  schedule: [
    { day_en: 'Monday', day_es: 'Lunes', time: '4:30 – 6:30 pm' },
    { day_en: 'Tuesday', day_es: 'Martes', time: '4:30 – 6:30 pm' },
    { day_en: 'Wednesday', day_es: 'Miércoles', time: '4:30 – 6:30 pm' },
    { day_en: 'Thursday', day_es: 'Jueves', time: '4:30 – 6:30 pm' },
    { day_en: 'Friday', day_es: 'Viernes', time: '4:30 – 6:30 pm' }
  ],

  // Enlace para que las familias agenden su evaluación gratis con fecha y hora (Cal.com, Calendly o Google Calendar).
  // Debe empezar con https://. Vacío = no se muestra el botón.
  bookingUrl: 'https://calendly.com/cabreraeliteprospect/30min',

  // ---- TIENDA (vacío = el enlace "Tienda" no aparece en el menú) ----
  // Cada producto. 'buyUrl' = enlace de pago de Stripe (Payment Link). Si lo dejas vacío, el botón pide el producto por WhatsApp.
  // { name_en: 'Practice jersey', name_es: 'Camiseta de práctica', price: '35',
  //   desc_en: 'Breathable, team colors.', desc_es: 'Transpirable, colores del equipo.',
  //   sizes: ['YS','YM','YL','AS','AM','AL'], photo: 'images/store/jersey.jpg',
  //   buyUrl: 'https://buy.stripe.com/...' }
  products: [],

  // Testimonios reales. Ejemplo:
  // { name: 'María P.', role_en: 'Parent of a 12-year-old', role_es: 'Madre de atleta de 12 años',
  //   text_en: '...', text_es: '...', photo: 'images/gallery/maria.jpg' }   // photo es opcional
  testimonials: [],

  // Galería de fotos de entrenamientos. Sube la foto a images/gallery/ y agrega:
  // { src: 'images/gallery/bateo1.jpg', alt_en: 'Batting practice', alt_es: 'Práctica de bateo' }
  gallery: [],

  // Atletas destacados (resultados reales). Ejemplo:
  // { name: 'Nombre', detail_en: 'Signed with ...', detail_es: 'Firmó con ...', photo: 'images/gallery/atleta.jpg' }
  featuredAthletes: [],

  // Ofertas (referidos, plan hermanos, campamentos...). Ejemplo:
  // { title_en: 'Sibling discount', title_es: 'Descuento para hermanos',
  //   text_en: '...', text_es: '...' }
  offers: []
};
