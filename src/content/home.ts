import type { Locale } from "./site";

export type SectionKey = "about" | "areas" | "book" | "contact";

type Section = { id: string; nav: string };

type Area = {
  name: string;
  description: string;
  // Either an email with this subject, or a link to a section of the page.
  action: { label: string; subject: string } | { label: string; section: SectionKey };
  // The book keeps its Spanish title in both languages.
  firstTitle?: { label: string; work: string; by: string; author: string };
};

export type HomeContent = {
  meta: { title: string; description: string };
  languageNav: string;
  mainNav: string;
  // The theme button's label: it is a toggle, pressed in the dark theme.
  themeToggle: string;
  sections: Record<SectionKey, Section>;
  // The association's name, for the structured data (the eyebrow adds to it).
  organizationName: string;
  eyebrow: string;
  headline: [string, string];
  subtitle: string;
  lede: string;
  cta: { about: string; collaborate: string };
  // Under the hero's buttons: what kind of organisation this is.
  facts: string[];
  concept: { label: string; quote: string; body: string; attribution: string };
  about: {
    label: string;
    title: string;
    body: string[];
    // How the association and the founder's site relate; the host follows,
    // linked to her site.
    founderSite: string;
    pillars: { name: string; text: string }[];
    fields: { label: string; intro: string; items: { name: string; text: string }[] };
  };
  areas: { label: string; title: string; intro: string; items: Area[] };
  // How its paid activity sustains its social work: who commissions, who takes
  // part, who benefits, who funds.
  model: {
    label: string;
    title: string;
    body: string[];
    roles: { name: string; text: string }[];
  };
  // Who the association works with, and what it offers each.
  network: {
    label: string;
    title: string;
    intro: string;
    items: { name: string; text: string }[];
    action: string;
  };
  book: {
    label: string;
    // The section's heading: the book as one expression of the association's
    // work, not all of it.
    title: string;
    intro: string;
    by: string;
    // Front and back cover, one at a time, with a dot for each.
    gallery: {
      label: string;
      front: { name: string; alt: string };
      back: { name: string; alt: string };
    };
    // Every mention of the title is set in italics.
    paragraphs: string[];
    note?: string;
    buy: string;
    // The line under the button that points to book.otherStoreUrl.
    otherStore?: { question: string; link: string };
  };
  // Questions people ask about the association, answered from what the page
  // already says. Also given to search engines as FAQPage structured data.
  // An answer's mention of site.email or site.founder.host becomes a link.
  faq: {
    id: string;
    label: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    label: string;
    title: string;
    body: string;
    email: string;
    instagram: string;
    // A line under the buttons for people looking for support of their own,
    // which the association doesn't offer: it points to the founder's site.
    personal: { question: string; text: string };
  };
  footer: {
    tagline: string;
    kind: string;
    // "Founded by", followed by the founder's name, linked to her site.
    foundedBy: string;
    explore: string;
    follow: string;
    language: string;
  };
};

export const home: Record<Locale, HomeContent> = {
  es: {
    meta: {
      // Search results cut a description at about 155 characters.
      title: "Asociación TuResiliencia · Reconstrucción Humana e innovación social",
      description:
        "Asociación sin ánimo de lucro dedicada a la Reconstrucción Humana: formación, investigación, publicaciones y cooperación. Fundada por Deissy Olarte.",
    },
    languageNav: "Idioma",
    mainNav: "Principal",
    themeToggle: "Tema oscuro",
    sections: {
      about: { id: "asociacion", nav: "La asociación" },
      areas: { id: "areas", nav: "Áreas" },
      book: { id: "editorial", nav: "Editorial" },
      contact: { id: "contacto", nav: "Contacto" },
    },
    organizationName: "Asociación TuResiliencia",
    eyebrow: "Asociación TuResiliencia · Innovación social",
    headline: ["Reconstruir vidas", "Transformar realidades"],
    subtitle:
      "Reconstrucción Humana para transformar las transiciones en dignidad, conocimiento y participación",
    lede: "Impulsamos la Reconstrucción Humana ante los procesos de cambio y transición. Conectamos dignidad, identidad, vínculos, conocimiento y propósito a través de nuestros ámbitos de actuación y del trabajo compartido con personas y organizaciones.",
    cta: { about: "Conocer la asociación", collaborate: "Colaborar con la asociación" },
    facts: ["Sin ánimo de lucro", "Ámbito estatal", "Vocación internacional"],
    concept: {
      label: "Reconstrucción Humana",
      quote: "Reconstruirse no es volver al punto de partida.",
      body: "La Reconstrucción Humana comprende a la persona desde aquello que sostiene su existencia: identidad, vínculos, memoria, pertenencia, decisiones, dignidad y sentido. Parte de una convicción: la dignidad de una persona no depende de sus circunstancias ni del momento que atraviesa.",
      attribution: "Deissy Olarte, fundadora de TuResiliencia",
    },
    about: {
      label: "La asociación",
      title: "Conocimiento al servicio de las personas",
      body: [
        "TuResiliencia es una asociación sin ánimo de lucro, de ámbito estatal y con vocación internacional. Trabajamos desde una mirada humana, intelectual y social, y promovemos la formación, el conocimiento, la colaboración y la innovación vinculados a nuestros fines.",
        "Nuestra propuesta de Reconstrucción Humana parte de una pregunta: ¿qué necesita una persona o una comunidad para volver a construir su identidad, sus vínculos, su participación y su propósito después de un cambio profundo?",
        "Cada uno de nuestros ámbitos de actuación aborda una dimensión distinta de esa pregunta, con un mismo objetivo: poner el conocimiento y la colaboración al servicio de la dignidad y el desarrollo humano.",
      ],
      founderSite:
        "La asociación nace de la trayectoria de su fundadora, Deissy Olarte, y comparte nombre y origen con su web personal, pero son espacios distintos: aquí presentamos la actividad de la asociación; su trayectoria y su trabajo personal están en",
      pillars: [
        {
          name: "Conocimiento",
          text: "Investigación, formación y publicaciones para comprender lo que cambia en una persona y lo que la ayuda a rehacerse.",
        },
        {
          name: "Dignidad",
          text: "Cada persona es más que lo que le ha ocurrido: la miramos desde sus capacidades y sus derechos.",
        },
        {
          name: "Innovación",
          text: "Tecnología e inteligencia artificial ética, centradas en las personas y en reducir las brechas digitales.",
        },
      ],
      fields: {
        label: "Ámbitos de actuación",
        intro: "Nuestros estatutos recogen seis ámbitos de actuación.",
        items: [
          {
            name: "Reconstrucción Humana, inclusión y derechos humanos",
            text: "Personas, familias y comunidades ante la pérdida, el duelo, la migración o la exclusión; igualdad, diversidad y dignidad.",
          },
          {
            name: "Legado, empresa familiar y juventud",
            text: "Continuidad de las empresas familiares, liderazgo joven, envejecimiento activo y conocimiento compartido entre generaciones.",
          },
          {
            name: "Formación, investigación y sello editorial",
            text: "Cursos, jornadas y mentorías, en especial en el ámbito de los cuidados, e investigación publicada con sello propio.",
          },
          {
            name: "Desarrollo rural y cohesión territorial",
            text: "Emprendimiento, empleo y digitalización en los entornos rurales, y redes contra la despoblación.",
          },
          {
            name: "Innovación e inteligencia artificial ética",
            text: "Alfabetización digital y uso responsable de la inteligencia artificial en la educación, los cuidados y el territorio.",
          },
          {
            name: "Cooperación internacional y alianzas",
            text: "Codesarrollo, voluntariado y proyectos con universidades, administraciones, empresas y entidades sociales.",
          },
        ],
      },
    },
    areas: {
      label: "Áreas",
      title: "Una organización, varios caminos",
      intro:
        "Nuestro trabajo se organiza en cuatro áreas. Si representas a una universidad, una empresa o una entidad, escríbenos desde la que te interese.",
      items: [
        {
          name: "Academia",
          description:
            "Formación y programas para profesionales, entidades y empresas: derechos humanos, cuidados, diversidad, liderazgo e inteligencia artificial ética.",
          action: { label: "Solicitar formación", subject: "Academia" },
        },
        {
          name: "Cooperación",
          description:
            "Un espacio para idear y poner en marcha proyectos entre España y Latinoamérica, junto a universidades, administraciones y entidades sociales.",
          action: { label: "Proponer un proyecto", subject: "Cooperación" },
        },
        {
          name: "Alianzas",
          description:
            "Para empresas y organizaciones que quieran trabajar con nosotros: bienestar organizacional, impacto social y transferencia de conocimiento.",
          action: { label: "Proponer una alianza", subject: "Alianzas" },
        },
        {
          name: "Editorial",
          description: "Libros y publicaciones de investigación y divulgación.",
          action: { label: "Ver el libro", section: "book" },
          firstTitle: {
            label: "Primer título",
            work: "Sobrevivir no es reconstruirse",
            by: "de",
            author: "Deissy Olarte",
          },
        },
      ],
    },
    model: {
      label: "Cómo trabajamos",
      title: "Formación y conocimiento al servicio de la sociedad",
      body: [
        "Generamos formación y conocimiento profesional para fortalecer a las organizaciones y ampliar las oportunidades de las personas y comunidades con las que trabajan. Estas actividades, vinculadas a nuestros ámbitos de actuación, nos permiten ofrecer un trabajo profesional y sostener nuestra labor social.",
        "Trabajamos con ONG, universidades, administraciones, empresas y profesionales en ámbitos relacionados con la Reconstrucción Humana, los derechos humanos, las mujeres, el desarrollo rural y la cooperación. Una organización puede encargar una actividad para sus equipos o sus comunidades; los profesionales pueden participar en formaciones especializadas; y cuando hay financiación o patrocinio, una entidad puede abrir el acceso a personas o grupos que no podrían asumir el coste.",
      ],
      roles: [
        {
          name: "Quien encarga",
          text: "Obtiene formación o conocimiento adaptados a una necesidad concreta.",
        },
        {
          name: "Quien participa",
          text: "Recibe herramientas para fortalecer su labor profesional.",
        },
        {
          name: "Quien se beneficia",
          text: "Las personas y comunidades vinculadas a cada proyecto reciben una atención, una formación o una colaboración mejor preparadas.",
        },
        {
          name: "Quien financia",
          text: "Entidades financiadoras y mecenas hacen posible que una actividad llegue a una comunidad o a un público determinado.",
        },
      ],
    },
    network: {
      label: "Trabajo en red",
      title: "Lo que hacemos, lo hacemos con otros",
      intro:
        "La Reconstrucción Humana no se hace en solitario. Buscamos aliados que compartan este propósito, y cada uno encuentra en la asociación su propia puerta de entrada.",
      items: [
        {
          name: "Universidades y centros de investigación",
          text: "Investigación conjunta, formación especializada y transferencia de conocimiento.",
        },
        {
          name: "Empresas",
          text: "Bienestar organizacional, liderazgo, diversidad, empresa familiar y proyectos de impacto social.",
        },
        {
          name: "Administraciones públicas",
          text: "Programas de inclusión, cohesión territorial, desarrollo rural y cooperación internacional.",
        },
        {
          name: "Entidades sociales y comunidades",
          text: "Alianzas para acompañar a personas y familias ante la pérdida, la migración o la exclusión.",
        },
      ],
      action: "Proponer una colaboración",
    },
    book: {
      label: "Novedad editorial",
      title: "Del conocimiento a la acción",
      intro:
        "La Reconstrucción Humana es el eje de nuestro trabajo. Sobrevivir no es reconstruirse, de nuestra fundadora, es una de sus expresiones y un punto de partida para abrir conversación, formación y transferencia de conocimiento; nuestros demás ámbitos de actuación la llevan a los derechos humanos, el legado entre generaciones, el desarrollo rural, la innovación y la cooperación.",
      by: "de",
      gallery: {
        label: "Imágenes del libro",
        front: {
          name: "Portada",
          alt: "Portada de Sobrevivir no es reconstruirse, de Deissy Olarte: dos figuras de piedra con grietas doradas, sentadas espalda con espalda dentro de un círculo dorado.",
        },
        back: {
          name: "Contraportada",
          alt: "Contraportada de Sobrevivir no es reconstruirse. Arriba, la pregunta «¿Y si “ser fuerte” fuera precisamente lo que nos impide reconstruirnos?»; debajo, el texto de presentación de la autora.",
        },
      },
      paragraphs: [
        "Después de una pérdida, todo el mundo pregunta cómo seguir adelante. Casi nadie pregunta qué le ocurre realmente a la persona que lo intenta.",
        "Sobrevivir no es reconstruirse no es un manual de superación ni una guía para «sentirse bien». Es una invitación a mirar de frente lo que el duelo transforma por dentro: la identidad, el cuerpo, los vínculos, la dignidad y la propia idea de futuro.",
        "Desde su investigación y su trabajo en torno al duelo, Deissy Olarte plantea una diferencia esencial: seguir funcionando no significa estar bien. Sobrevivir puede ser apenas el primer paso de una historia que todavía no sabemos cómo contar.",
        "Este libro no ofrece respuestas fáciles. Abre preguntas y acompaña la posibilidad de volver a reconocerse después de lo vivido.",
      ],
      buy: "Comprar en Amazon",
      otherStore: { question: "¿Estás en Latinoamérica?", link: "Cómpralo en Amazon.com" },
    },
    faq: {
      id: "preguntas",
      label: "Preguntas frecuentes",
      title: "Antes de escribirnos",
      items: [
        {
          question: "¿Qué es la Asociación TuResiliencia?",
          answer:
            "Una asociación sin ánimo de lucro, de ámbito estatal y con vocación internacional, fundada por Deissy Olarte. Impulsamos la Reconstrucción Humana a través de la formación, la investigación, las publicaciones y la cooperación con universidades, empresas, administraciones y entidades sociales.",
        },
        {
          question: "¿Qué es la Reconstrucción Humana?",
          answer:
            "Es la propuesta que da unidad a nuestro trabajo. Después de una migración, una pérdida, una ruptura o un cambio profundo en el trabajo o en una comunidad, no siempre basta con recuperar la situación anterior: a veces hay que comprender lo vivido, redefinir la identidad, reconstruir los vínculos y abrir un nuevo horizonte de participación y propósito. No es una terapia ni un servicio clínico.",
        },
        {
          question: "¿Qué relación tiene con turesiliencia.com?",
          answer:
            "Es la web personal de nuestra fundadora, Deissy Olarte, donde presenta su trayectoria, sus conferencias y su acompañamiento personal. Comparte nombre y origen con la asociación, pero son espacios distintos: esta web presenta la actividad de la asociación.",
        },
        {
          question: "¿Cómo puede colaborar una organización?",
          answer:
            "Escríbenos a turesiliencia.com@gmail.com y cuéntanos quiénes sois y qué os interesa: formación para vuestros equipos, un proyecto de cooperación, una alianza o una publicación. Trabajamos con universidades, empresas, administraciones y entidades sociales.",
        },
        {
          question: "¿Ofrecéis formación para equipos y profesionales?",
          answer:
            "Sí. Desde nuestra área Academia preparamos formación y programas para profesionales, entidades y empresas: derechos humanos, cuidados, diversidad, liderazgo e inteligencia artificial ética. Una organización puede encargarla para sus equipos o sus comunidades.",
        },
        {
          question: "¿Trabajáis con Latinoamérica?",
          answer:
            "Tenemos vocación internacional. Nuestra área de Cooperación es un espacio para idear y poner en marcha proyectos entre España y Latinoamérica, junto a universidades, administraciones y entidades sociales. Si tu entidad está en Latinoamérica, escríbenos.",
        },
        {
          question: "¿Ofrecéis acompañamiento personal?",
          answer:
            "La asociación no ofrece sesiones individuales. Nuestra fundadora, Deissy Olarte, ofrece acompañamiento personal en línea en su web, turesiliencia.com.",
        },
      ],
    },
    contact: {
      label: "Contacto",
      title: "Hablemos",
      body: "Si representas a una universidad, una empresa o una entidad y quieres colaborar con nosotros, o si quieres saber más sobre nuestro trabajo, aquí nos encuentras.",
      email: "Escríbenos",
      instagram: "Síguenos en Instagram",
      personal: {
        question: "¿Buscas acompañamiento personal?",
        text: "Deissy Olarte, fundadora de TuResiliencia, ofrece sesiones online en su web,",
      },
    },
    footer: {
      tagline: "Reconstruir vidas. Transformar realidades.",
      kind: "Asociación sin ánimo de lucro",
      foundedBy: "Fundada por",
      explore: "Explorar",
      follow: "Contacto",
      language: "Idioma",
    },
  },
  en: {
    meta: {
      title: "TuResiliencia Association · Human Reconstruction and social innovation",
      description:
        "A non-profit association devoted to Human Reconstruction: training, research, publications and cooperation. Founded by Deissy Olarte.",
    },
    languageNav: "Language",
    mainNav: "Main",
    themeToggle: "Dark theme",
    sections: {
      about: { id: "about", nav: "About" },
      areas: { id: "areas", nav: "Areas" },
      book: { id: "publishing", nav: "Publishing" },
      contact: { id: "contact", nav: "Contact" },
    },
    organizationName: "TuResiliencia Association",
    eyebrow: "TuResiliencia Association · Social innovation",
    headline: ["Rebuilding lives", "Transforming realities"],
    subtitle:
      "Human Reconstruction to turn life’s transitions into dignity, knowledge and participation",
    lede: "We promote Human Reconstruction through times of change and transition. We bring together dignity, identity, bonds, knowledge and purpose through our fields of action and through work shared with people and organisations.",
    cta: { about: "About the association", collaborate: "Work with the association" },
    facts: ["Non-profit", "Nationwide in Spain", "International outlook"],
    concept: {
      label: "Human Reconstruction",
      quote: "To rebuild yourself is not to return to where you started.",
      body: "Human Reconstruction understands a person through what sustains their existence: identity, bonds, memory, belonging, decisions, dignity and meaning. It starts from a conviction: a person’s dignity does not depend on their circumstances or on the moment they are going through.",
      attribution: "Deissy Olarte, founder of TuResiliencia",
    },
    about: {
      label: "About",
      title: "Knowledge in the service of people",
      body: [
        "TuResiliencia is a non-profit association based in Spain, working nationwide with an international outlook. We work from a human, intellectual and social perspective, and promote training, knowledge, collaboration and innovation in line with our aims.",
        "Our approach to Human Reconstruction starts from a question: what does a person or a community need to rebuild their identity, their bonds, their participation and their purpose after a profound change?",
        "Each of our fields of action takes up a different side of that question, with one aim: to put knowledge and collaboration in the service of dignity and human development.",
      ],
      founderSite:
        "The association grew out of the work of its founder, Deissy Olarte, and shares its name and origins with her personal site, but the two are separate: here we present the association’s work; her own career and practice are at",
      pillars: [
        {
          name: "Knowledge",
          text: "Research, training and publications to understand what changes in a person, and what helps them rebuild.",
        },
        {
          name: "Dignity",
          text: "Every person is more than what has happened to them: we see them through their abilities and their rights.",
        },
        {
          name: "Innovation",
          text: "Technology and ethical artificial intelligence, centred on people and on closing digital divides.",
        },
      ],
      fields: {
        label: "Fields of action",
        intro: "Our statutes set out six fields of action.",
        items: [
          {
            name: "Human Reconstruction, inclusion and human rights",
            text: "People, families and communities facing loss, grief, migration or exclusion; equality, diversity and dignity.",
          },
          {
            name: "Legacy, family business and youth",
            text: "The continuity of family businesses, young leadership, active ageing and knowledge shared between generations.",
          },
          {
            name: "Training, research and publishing",
            text: "Courses, seminars and mentoring, especially in care, and research published under its own imprint.",
          },
          {
            name: "Rural development and territorial cohesion",
            text: "Entrepreneurship, employment and digital skills in rural areas, and networks against depopulation.",
          },
          {
            name: "Innovation and ethical artificial intelligence",
            text: "Digital literacy and the responsible use of artificial intelligence in education, care and rural life.",
          },
          {
            name: "International cooperation and partnerships",
            text: "Co-development, volunteering and projects with universities, public bodies, companies and social organisations.",
          },
        ],
      },
    },
    areas: {
      label: "Areas",
      title: "One organisation, many paths",
      intro:
        "Our work is organised in four areas. If you represent a university, a company or an organisation, write to us about the one that interests you.",
      items: [
        {
          name: "Academy",
          description:
            "Training and programmes for professionals, organisations and companies: human rights, care, diversity, leadership and ethical artificial intelligence.",
          action: { label: "Request training", subject: "Academy" },
        },
        {
          name: "Cooperation",
          description:
            "A space to design and launch projects between Spain and Latin America, together with universities, public administrations and social organisations.",
          action: { label: "Propose a project", subject: "Cooperation" },
        },
        {
          name: "Partnerships",
          description:
            "For companies and organisations that want to work with us: organisational wellbeing, social impact and knowledge transfer.",
          action: { label: "Propose a partnership", subject: "Partnerships" },
        },
        {
          name: "Publishing",
          description: "Books and publications for research and a wider readership.",
          action: { label: "See the book", section: "book" },
          firstTitle: {
            label: "First title",
            work: "Sobrevivir no es reconstruirse",
            by: "by",
            author: "Deissy Olarte",
          },
        },
      ],
    },
    model: {
      label: "How we work",
      title: "Training and knowledge in the service of society",
      body: [
        "We create professional training and knowledge to strengthen organisations and widen the opportunities of the people and communities they work with. These activities, linked to our fields of action, allow us to offer professional work and sustain our social mission.",
        "We work with NGOs, universities, public bodies, companies and professionals in fields related to Human Reconstruction, human rights, women, rural development and cooperation. An organisation can commission an activity for its teams or its communities; professionals can join specialised training; and where there is funding or sponsorship, an organisation can open access to people or groups who could not otherwise afford it.",
      ],
      roles: [
        {
          name: "Who commissions",
          text: "Receives training or knowledge adapted to a specific need.",
        },
        {
          name: "Who takes part",
          text: "Gains tools to strengthen their professional work.",
        },
        {
          name: "Who benefits",
          text: "The people and communities linked to each project receive better-prepared support, training or collaboration.",
        },
        {
          name: "Who funds",
          text: "Funders and patrons make it possible for an activity to reach a particular community or audience.",
        },
      ],
    },
    network: {
      label: "Working together",
      title: "What we do, we do with others",
      intro:
        "Human Reconstruction is not done alone. We look for partners who share this purpose, and each of them finds its own way into the association.",
      items: [
        {
          name: "Universities and research centres",
          text: "Joint research, specialised training and knowledge transfer.",
        },
        {
          name: "Companies",
          text: "Organisational wellbeing, leadership, diversity, family business and social impact projects.",
        },
        {
          name: "Public bodies",
          text: "Programmes for inclusion, territorial cohesion, rural development and international cooperation.",
        },
        {
          name: "Social organisations and communities",
          text: "Partnerships to support people and families facing loss, migration or exclusion.",
        },
      ],
      action: "Propose a collaboration",
    },
    book: {
      label: "New book",
      title: "From knowledge to action",
      intro:
        "Human Reconstruction is at the heart of our work. Sobrevivir no es reconstruirse, by our founder, is one expression of it and a starting point for conversation, training and knowledge transfer; our other fields of action carry it into human rights, legacy between generations, rural development, innovation and cooperation.",
      by: "by",
      gallery: {
        label: "Book images",
        front: {
          name: "Front cover",
          alt: "Cover of Sobrevivir no es reconstruirse by Deissy Olarte: two stone figures with golden cracks, sitting back to back inside a golden circle.",
        },
        back: {
          name: "Back cover",
          alt: "Back cover of Sobrevivir no es reconstruirse, in Spanish. At the top, the question “What if ‘being strong’ were precisely what keeps us from rebuilding ourselves?”; below it, the author’s presentation of the book.",
        },
      },
      paragraphs: [
        "After a loss, everyone asks how to move on. Almost no one asks what is really happening to the person who is trying.",
        "Sobrevivir no es reconstruirse is neither a self-help manual nor a guide to “feeling good”. It is an invitation to look squarely at what grief transforms within: identity, the body, bonds, dignity and the very idea of a future.",
        "Drawing on her research and her work on grief, Deissy Olarte makes an essential distinction: to keep functioning is not to be well. Surviving may be only the first step of a story we do not yet know how to tell.",
        "This book offers no easy answers. It opens questions, and it stays with the possibility of recognising oneself again after what one has lived through.",
      ],
      note: "Published in Spanish. The title means “Surviving is not rebuilding yourself”.",
      buy: "Buy on Amazon",
      otherStore: { question: "In the US?", link: "Buy it on Amazon.com" },
    },
    faq: {
      id: "questions",
      label: "Questions",
      title: "Before you write to us",
      items: [
        {
          question: "What is the TuResiliencia Association?",
          answer:
            "A non-profit association based in Spain, working nationwide with an international outlook, founded by Deissy Olarte. We promote Human Reconstruction through training, research, publications and cooperation with universities, companies, public bodies and social organisations.",
        },
        {
          question: "What is Human Reconstruction?",
          answer:
            "It is the idea that holds our work together. After a migration, a loss, a break-up or a profound change at work or in a community, getting back to where things were is not always enough: sometimes what has happened has to be understood, identity redefined, bonds rebuilt, and a new horizon of participation and purpose opened. It is not therapy or a clinical service.",
        },
        {
          question: "How is it related to turesiliencia.com?",
          answer:
            "That is the personal site of our founder, Deissy Olarte, in Spanish, where she presents her career, her talks and her personal support. It shares its name and origins with the association, but the two are separate: this site presents the association’s work.",
        },
        {
          question: "How can an organisation work with you?",
          answer:
            "Write to us at turesiliencia.com@gmail.com and tell us who you are and what interests you: training for your teams, a cooperation project, a partnership or a publication. We work with universities, companies, public bodies and social organisations.",
        },
        {
          question: "Do you offer training for teams and professionals?",
          answer:
            "Yes. Through our Academy area we prepare training and programmes for professionals, organisations and companies: human rights, care, diversity, leadership and ethical artificial intelligence. An organisation can commission it for its teams or its communities.",
        },
        {
          question: "Do you work with Latin America?",
          answer:
            "We have an international outlook. Our Cooperation area is a space to design and launch projects between Spain and Latin America, together with universities, public administrations and social organisations. If your organisation is in Latin America, write to us.",
        },
        {
          question: "Do you offer personal support?",
          answer:
            "The association does not offer individual sessions. Our founder, Deissy Olarte, offers personal support online, in Spanish, on her own site, turesiliencia.com.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Get in touch",
      body: "If you represent a university, a company or an organisation and would like to work with us, or simply want to know more about what we do, this is where to find us.",
      email: "Write to us",
      instagram: "Follow us on Instagram",
      personal: {
        question: "Looking for personal support?",
        text: "Deissy Olarte, TuResiliencia’s founder, offers online sessions on her own site, in Spanish:",
      },
    },
    footer: {
      tagline: "Rebuilding lives. Transforming realities.",
      kind: "Non-profit association",
      foundedBy: "Founded by",
      explore: "Explore",
      follow: "Contact",
      language: "Language",
    },
  },
};
