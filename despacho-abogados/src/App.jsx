import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [expandedServices, setExpandedServices] = useState({});

  // Services with FUSED text - corrected grammar, punctuation, and justified alignment
  const services = [
    {
      id: 'civil',
      title: 'Derecho Civil',
      description: 'Asesoramiento y representación en asuntos civiles, contratos, propiedad, familia y sucesiones. Procesos de pertenencia; reivindicatorios; declarativos; responsabilidad civil, entre otros.',
      icon: '⚖️'
    },
    {
      id: 'urbanistico',
      title: 'Derecho Urbanístico',
      description: 'Transacciones inmobiliarias, arrendamientos, hipotecas, litigios y regularización de propiedades. Asesorías urbanísticas y POT; responsabilidad civil del constructor; estudio de títulos; trámite de licencias urbanísticas; constitución de urbanismos; constitución de propiedad horizontal; estructuración de servidumbres.',
      icon: '🏙️'
    },
    {
      id: 'transito',
      title: 'Accidentes de Tránsito',
      description: 'Representación legal en casos de accidentes viales, reclamaciones de seguros y responsabilidad civil. Investigación de accidente; reclamación del SOAT; representación en litigios de responsabilidad civil; reclamación de pólizas.',
      icon: '🚗'
    },
    {
      id: 'familiar',
      title: 'Derecho Familiar',
      description: 'Divorcios, custodias, pensiones alimenticias, adopciones y mediación familiar con enfoque humanizado. Declaración de unión marital de hecho; reconocimiento de hijo/a; patria potestad.',
      icon: '👨‍👩‍👧‍👦'
    },
    {
      id: 'administrativo',
      title: 'Derecho Administrativo',
      description: 'Representación ante entidades gubernamentales, recursos administrativos y procedimientos sancionatorios. Reparación directa; nulidad y restablecimiento del derecho; tutelas; derechos de petición; acción de grupo; acción popular.',
      icon: '🏛️'
    },
    {
      id: 'seguros',
      title: 'Seguros',
      description: 'Asesoría y representación en reclamaciones de seguros, revisión de pólizas y disputas aseguradoras. Revisión de pólizas; reclamación de pólizas; fraude de seguros.',
      icon: '🛡️'
    },
    {
      id: 'minero',
      title: 'Derecho Minero',
      description: 'Asesoría integral en materia minera, titulación, cumplimiento normativo y conflictos comunitarios. Vigilancia de títulos mineros ante la ANM; asesoría de manejo y control para el cumplimiento de obligaciones legales mineras; defensa frente a conflictos con entidades públicas y comunidades; servidumbres mineras; solicitudes y titulación minera. Contamos con LS Strategic Mineral Holdings como aliada estratégica para la realización de auditorías y SGA. Para mayor información, puede visitarse su página web: www.LSMineralHoldings.com.',
      icon: '⛏️'
    },
    {
      id: 'energetico',
      title: 'Derecho Energético',
      description: 'Asesoría en proyectos energéticos, contratos, cumplimiento regulatorio y transición energética. Abarcamos hidrocarburos, gas y transición energética, brindando servicios de asesoría en proyectos de energías renovables; contratos (PPA, suministro, joint venture); cumplimiento normativo, trámites regulatorios y licencias; negociación de predios; servidumbres; gestión con comunidades; representación ante entidades públicas; asesoría en beneficios tributarios.',
      icon: '⚡'
    },
    {
      id: 'ambiental',
      title: 'Derecho Ambiental',
      description: 'Asesoría en cumplimiento ambiental, licencias, permisos y representación en procesos sancionatorios. Asesoría regulatoria; trámites de licencias y permisos ambientales ante las CAR y ANLA; representación en procesos sancionatorios y litigios contenciosos. Contamos con LS Strategic Mineral Holdings como aliada estratégica para la realización de auditorías y SGA. Para mayor información, puede visitarse su página web: www.LSMineralHoldings.com.',
      icon: '🌱'
    },
    {
      id: 'investigaciones',
      title: 'Investigaciones Privadas',
      description: 'Servicios de investigación privada y corporativa, recopilación de evidencias y due diligence. Recopilación de evidencias; fraude; competencia desleal; robo de información; due diligence para investigación de socios y proveedores; localización de testigos; seguimiento de empleados; investigaciones académicas; investigaciones financieras.',
      icon: '🔍'
    },
    {
      id: 'seguridad',
      title: 'Consultoría en Seguridad',
      description: 'Consultoría en seguridad física, patrimonial y estructural para empresas e instituciones. Estudio y diagnóstico de sistemas de seguridad y control interno; auditoría enfocada en cualificar y cuantificar daños patrimoniales; asesoría para elaboración e implementación de planes integrales de seguridad y convivencia ciudadana (PISCC); innovación e implementación de modelos tecnológicos en seguridad física; asesoría en proyectos de seguridad pública; capacitaciones en seguridad; asesoría de seguridad portuaria.',
      icon: '🔒'
    },
    {
      id: 'corporativo',
      title: 'Derecho Corporativo',
      description: 'Constituciones de sociedades, fusiones, adquisiciones, gobernanza corporativa y cumplimiento regulatorio. Consultoría legal preventiva; representación en juicios y arbitrajes; redacción y revisión de contratos; negociación y mediación; asesoría estratégica.',
      icon: '🏢'
    },
    {
      id: 'laboral',
      title: 'Derecho Laboral',
      description: 'Resolución de conflictos laborales, contratos, despidos, negociaciones colectivas y cumplimiento normativo. Consultoría legal preventiva; representación en juicios y arbitrajes; redacción y revisión de contratos; negociación y mediación; asesoría estratégica.',
      icon: '👨‍💼'
    },
    {
      id: 'penal',
      title: 'Derecho Penal',
      description: 'Defensa penal, procesos penales, apelaciones y estrategias de defensa para individuos y empresas. Consultoría legal preventiva; representación en juicios y arbitrajes; redacción y revisión de contratos; negociación y mediación; asesoría estratégica.',
      icon: '🔒'
    },
    {
      id: 'inmobiliario',
      title: 'Derecho Inmobiliario',
      description: 'Transacciones inmobiliarias, arrendamientos, hipotecas, litigios y regularización de propiedades. Asesorías urbanísticas y POT; responsabilidad civil del constructor; estudio de títulos; trámite de licencias urbanísticas; constitución de urbanismos; constitución de propiedad horizontal; estructuración de servidumbres.',
      icon: '🏠'
    }
  ];

  // Updated team members with new biographies
  const teamMembers = [
    {
      name: 'Roxan Cristina Santiago Martínez',
      position: 'Socia Fundadora',
      bio: 'Abogada, conciliadora en derecho y especialista en Derecho Minero-Energético, socia fundadora de la firma y responsable de su dirección jurídica y estratégica, con experiencia sólida en litigio estratégico, consultoría jurídica empresarial y estructuración de soluciones legales integrales para personas naturales y empresas de distintos sectores productivos.\n\nCuenta con experiencia en la Rama Judicial, lo que le ha permitido adquirir un conocimiento directo del funcionamiento interno de la administración de justicia, de las dinámicas procesales y de los criterios de decisión judicial, aportando un valor diferencial en la estructuración de estrategias de litigio y defensa.\n\nDesde el año 2020 se ha consolidado como abogada litigante en derecho civil, comercial y minero, representando personas naturales y jurídicas en asuntos de alto impacto y elevada complejidad técnica, tanto en escenarios judiciales, como administrativos. Su práctica profesional integra un enfoque preventivo y estratégico, orientado no solo a la resolución de conflictos, sino a la anticipación y mitigación de riesgos legales.\n\nHa liderado el componente jurídico corporativo de empresas del sector minero, logístico y de transporte, dirigiendo procesos de contratación estratégica, cumplimiento normativo, defensa judicial y administrativa, y gestión preventiva del riesgo legal, con un enfoque que prioriza la protección del negocio, la continuidad operativa y la toma de decisiones seguras.\n\nComo socia fundadora, su propósito es consolidar la firma como una estructura jurídica integral e interdisciplinaria, con un amplio portafolio de servicios, conformada por abogados especializados en diversas ramas del derecho y profesionales de áreas complementarias, capaz de ofrecer soluciones jurídicas completas, técnicas y alineadas con las necesidades reales de empresas y particulares en entornos complejos y altamente regulados.\n\nSu perfil profesional se distingue por el rigor técnico, la visión empresarial y el liderazgo estratégico, posicionándola como una aliada clave para la toma de decisiones jurídicas y la gestión legal integral de proyectos y organizaciones.'
    },
    {
      name: 'Roberto Andrés Leal Celis',
      position: 'Socio Fundador',
      bio: 'Oficial retirado de la Policía Nacional, con grado de Mayor, Administrador Policial, Administrador de Empresas y Abogado. Consultor en Seguridad certificado por la Superintendencia de Vigilancia y Seguridad Privada, con más de 19 años de experiencia en seguridad pública y privada, auditoría, gestión del riesgo y protección patrimonial.\n\nA lo largo de su trayectoria ha liderado y dirigido estructuras operativas, administrativas y de control, desempeñándose como Director de Seguridad Patrimonial y Auditoría, comandante de estaciones y subestaciones de policía, jefe de prevención y educación ciudadana, jefe de operaciones y responsable de procesos de evaluación, control interno y cumplimiento normativo.\n\nCuenta con amplia experiencia en la identificación, análisis y mitigación de riesgos que afectan personas, activos, operaciones logísticas e instalaciones, así como en la planificación e implementación de esquemas de seguridad física y operativa, protección a dignatarios, manejo de crisis y coordinación interinstitucional con autoridades.\n\nSu perfil se fortalece con un sólido dominio de normativas y estándares internacionales, tales como BASC, PESV e ISO 18788, aplicados al control de operaciones logísticas terrestres y portuarias, auditorías internas, cumplimiento legal y fortalecimiento de sistemas de control y prevención.\n\nComo socio, Roberto aporta una visión estratégica integral que combina disciplina institucional, liderazgo operativo, enfoque preventivo y alta capacidad analítica, convirtiéndose en un aliado clave para organizaciones que requieren seguridad corporativa, auditoría, cumplimiento normativo y gestión avanzada del riesgo en entornos complejos y altamente regulados.'
    }
  ];

  // Handle scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  // Toggle service expansion
  const toggleService = (serviceId) => {
    setExpandedServices(prev => ({
      ...prev,
      [serviceId]: !prev[serviceId]
    }));
  };

  // Handle scroll event to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'team', 'contact'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans antialiased">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md transition-all duration-300">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-[#0a0f2c] rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">SM</span>
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-gray-800">SANTIAGO MARTÍNEZ</h1>
                <p className="text-xs text-gray-600">Y ASOCIADOS ABOGADOS</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {['home', 'about', 'services', 'team', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`text-sm font-medium transition-colors duration-300 ${
                    activeSection === item 
                      ? 'text-[#0a0f2c] border-b-2 border-[#0a0f2c]' 
                      : 'text-gray-700 hover:text-[#0a0f2c]'
                  }`}
                >
                  {item === 'home' ? 'Inicio' : 
                   item === 'about' ? 'Nosotros' : 
                   item === 'services' ? 'Servicios' : 
                   item === 'team' ? 'Equipo' : 'Contacto'}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="container mx-auto px-6 py-4 space-y-4">
              {['home', 'about', 'services', 'team', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`block w-full text-left text-sm font-medium py-2 transition-colors duration-300 ${
                    activeSection === item 
                      ? 'text-[#0a0f2c] border-l-4 border-[#0a0f2c] pl-4' 
                      : 'text-gray-700 hover:text-[#0a0f2c] pl-2'
                  }`}
                >
                  {item === 'home' ? 'Inicio' : 
                   item === 'about' ? 'Nosotros' : 
                   item === 'services' ? 'Servicios' : 
                   item === 'team' ? 'Equipo' : 'Contacto'}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {/* Hero Section */}
        <section id="home" className="bg-gradient-to-r from-[#0a0f2c] to-[#12183a] text-white py-20 md:py-32">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Soluciones legales especializadas
                </h1>
                <p className="text-xl mb-8 opacity-90">
                  En Santiago Martínez y Asociados, combinamos experiencia, ética y compromiso para brindar soluciones legales personalizadas que protegen sus intereses.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="bg-white text-[#0a0f2c] px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center"
                  >
                    Contáctenos <ArrowRight className="ml-2" size={20} />
                  </button>
                  <button 
                    onClick={() => scrollToSection('services')}
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-[#0a0f2c] transition-colors duration-300"
                  >
                    Nuestros Servicios
                  </button>
                </div>
              </div>
              <div className="md:w-1/2">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <span className="text-[#0a0f2c] text-xl font-bold">SM</span>
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">SANTIAGO MARTÍNEZ</h2>
                      <p className="text-sm text-white/80">Y ASOCIADOS ABOGADOS</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Phone size={20} className="mr-3 text-white/80" />
                      <span>3215756024</span>
                    </div>
                    <div className="flex items-center">
                      <Mail size={20} className="mr-3 text-white/80" />
                      <span>Contacto@santiagomartinezabg.com</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin size={20} className="mr-3 text-white/80" />
                      <span>Cúcuta - Colombia</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nuestra Firma</h2>
              <div className="w-20 h-1 bg-[#0a0f2c] mx-auto mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Desde nuestra fundación en 2020, nos hemos comprometido a ofrecer servicios legales de la más alta calidad, basados en la integridad, el profesionalismo y el compromiso con nuestros clientes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://placehold.co/600x400/0a0f2c/ffffff?text=Nuestra+Historia" 
                  alt="Nuestra Historia" 
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Compromiso con la Excelencia</h3>
                <p className="text-gray-600 mb-6">
                  En Santiago Martínez y Asociados, entendemos que cada caso es único y merece una atención personalizada. Nuestro equipo de abogados altamente calificados se dedica a comprender profundamente las necesidades de nuestros clientes para desarrollar estrategias legales efectivas.
                </p>
                <p className="text-gray-600 mb-6">
                  Contamos con un equipo totalmente especializado y con experiencia en diversas áreas del derecho, garantizando soluciones integrales y eficaces para cada situación legal.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-[#0a0f2c]">5+</div>
                    <div className="text-sm text-gray-600">Años de Experiencia</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-[#0a0f2c]">100+</div>
                    <div className="text-sm text-gray-600">Casos Resueltos</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-[#0a0f2c]">95%</div>
                    <div className="text-sm text-gray-600">Satisfacción de Clientes</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-[#0a0f2c]">100%</div>
                    <div className="text-sm text-gray-600">Confidencialidad</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section - WITH JUSTIFIED TEXT */}
        <section id="services" className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nuestros Servicios</h2>
              <div className="w-20 h-1 bg-[#0a0f2c] mx-auto mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto text-justify">
                Ofrecemos un amplio espectro de servicios legales especializados, diseñados para satisfacer las necesidades específicas de nuestros clientes en diversos ámbitos del derecho.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div 
                  key={service.id} 
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 text-justify">{service.description}</p>
                    <button
                      onClick={() => toggleService(service.id)}
                      className="flex items-center text-[#0a0f2c] font-medium hover:text-[#0a0f2c]/80 transition-colors duration-300"
                    >
                      {expandedServices[service.id] ? 'Ver menos' : 'Ver más'}
                      {expandedServices[service.id] ? (
                        <ChevronUp className="ml-2" size={20} />
                      ) : (
                        <ChevronDown className="ml-2" size={20} />
                      )}
                    </button>
                  </div>
                  
                  {expandedServices[service.id] && (
                    <div className="px-6 pb-6 pt-4 bg-blue-50 border-t border-blue-100">
                      <h4 className="font-semibold text-gray-800 mb-3">Áreas de Especialización:</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Consultoría legal preventiva</li>
                        <li>• Representación en juicios y arbitrajes</li>
                        <li>• Redacción y revisión de contratos</li>
                        <li>• Negociación y mediación</li>
                        <li>• Asesoría estratégica</li>
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section - WITHOUT IMAGES */}
        <section id="team" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nuestro Equipo</h2>
              <div className="w-20 h-1 bg-[#0a0f2c] mx-auto mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Contamos con un equipo totalmente especializado y con experiencia en diversas áreas del derecho, liderado por nuestros socios fundadores.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {teamMembers.map((member, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-[#0a0f2c] font-medium mb-4">{member.position}</p>
                  <p className="text-gray-600 text-justify whitespace-pre-line">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-[#0a0f2c] text-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Contáctenos</h2>
              <div className="w-20 h-1 bg-white mx-auto mb-6"></div>
              <p className="text-xl max-w-3xl mx-auto">
                Estamos aquí para ayudarle. Complete el formulario o comuníquese con nosotros directamente para programar una consulta inicial sin compromiso.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6">Información de Contacto</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mr-4">
                      <Phone size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Teléfono</h4>
                      <p>3215756024</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mr-4">
                      <Mail size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Email</h4>
                      <p>Contacto@santiagomartinezabg.com</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mr-4">
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Dirección</h4>
                      <p>Cúcuta - Colombia</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                  <h4 className="font-semibold mb-4">Horario de Atención</h4>
                  <div className="space-y-2">
                    <p>Lunes - Viernes: 8:00 AM - 5:00 PM</p>
                    <p>Sábado: 9:00 AM - 12:00 PM</p>
                    <p>Domingo: Cerrado</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-xl font-bold text-black mb-6">Envíenos un Mensaje</h3>
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Nombre Completo</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-[#0a0f2c] focus:border-transparent"
                        placeholder="Ingrese su nombre completo"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Email</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-[#0a0f2c] focus:border-transparent"
                        placeholder="Ingrese su email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Teléfono</label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-[#0a0f2c] focus:border-transparent"
                        placeholder="Ingrese su teléfono"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Asunto</label>
                      <select 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-[#0a0f2c] focus:border-transparent"
                      >
                        <option className="text-black">Seleccione un asunto</option>
                        <option className="text-black">Consulta Legal</option>
                        <option className="text-black">Programar Cita</option>
                        <option className="text-black">Trabajo en Equipo</option>
                        <option className="text-black">Otro</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Mensaje</label>
                      <textarea 
                        rows="5" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-[#0a0f2c] focus:border-transparent"
                        placeholder="Describa su situación o pregunta"
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-[#0a0f2c] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#0a0f2c]/90 transition-colors duration-300"
                    >
                      Enviar Mensaje
                    </button>
                  </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-[#0a0f2c] rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl font-bold">SM</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">SANTIAGO MARTÍNEZ</h3>
                  <p className="text-sm text-gray-400">Y ASOCIADOS ABOGADOS</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6">
                Comprometidos con la excelencia legal y el servicio al cliente desde 2020.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.384H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 00-5.356-5.356 10.003 10.003 0 00-6.958 0 10 10 0 00-5.356 5.356 10.003 10.003 0 000 6.958 10 10 0 005.356 5.356 10.003 10.003 0 006.958 0 10 10 0 005.356-5.356 10.003 10.003 0 000-6.958z m-11.49 8.25a6.75 6.75 0 110-13.5 6.75 6.75 0 010 13.5z m0-9a3 3 0 100 6 3 3 0 000-6z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-.685 2.968-.875 4.5-1.008v9.243z"/>
                  </svg>
                </a>
                <a href="https://wa.me/573223517151"  target="_blank"   rel="noopener noreferrer" >
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Enlaces Rápidos</h4>
              <ul className="space-y-3">
                <li><button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-white transition-colors duration-300">Inicio</button></li>
                <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors duration-300">Nosotros</button></li>
                <li><button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-white transition-colors duration-300">Servicios</button></li>
                <li><button onClick={() => scrollToSection('team')} className="text-gray-400 hover:text-white transition-colors duration-300">Equipo</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-white transition-colors duration-300">Contacto</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Servicios</h4>
              <ul className="space-y-3">
                <li><button className="text-gray-400 hover:text-white transition-colors duration-300">Derecho Minero</button></li>
                <li><button className="text-gray-400 hover:text-white transition-colors duration-300">Derecho Energético</button></li>
                <li><button className="text-gray-400 hover:text-white transition-colors duration-300">Derecho Ambiental</button></li>
                <li><button className="text-gray-400 hover:text-white transition-colors duration-300">Derecho Administrativo</button></li>
                <li><button className="text-gray-400 hover:text-white transition-colors duration-300">Investigaciones Privadas</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Suscríbase a nuestro boletín</h4>
              <p className="text-gray-400 mb-4">Reciba actualizaciones legales y consejos prácticos directamente en su bandeja de entrada.</p>
              <form className="flex">
                <input 
                  type="email" 
                  placeholder="Su email" 
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#0a0f2c]"
                />
                <button 
                  type="submit"
                  className="bg-[#0a0f2c] px-4 py-2 rounded-r-lg hover:bg-[#0a0f2c]/90 transition-colors duration-300"
                >
                  Suscribirse
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2026 Santiago Martínez y Asociados Abogados. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">Política de Privacidad</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">Términos de Servicio</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">Aviso Legal</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
