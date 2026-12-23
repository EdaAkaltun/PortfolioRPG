const profile = {
  name: "Eda Akaltun",
  linkedin: "https://www.linkedin.com/in/edaakaltun/",
  github: "https://github.com/EdaAkaltun",
  behance: "https://www.behance.net/edaakaltun",
  flickr: "https://www.flickr.com/people/142242166@N08/",
  thesis:
    "https://repository.tudelft.nl/record/uuid:ac38ca66-578b-425d-869b-68da3b585e8d",
  thesisCode: "https://github.com/EdaAkaltun/Project-T",
  role: [
    "Construction cost engineer",
    "Bouwkostendeskundige",
    "İnşaat maliyet mühendisi",
  ],
  intro: [
    "I estimate construction costs and build BIM tools that turn models into data: automated quantity take-offs, model checks and cost insights.",
    "Ik raam bouwkosten en bouw BIM-tools die modellen omzetten in data: automatische hoeveelhedenstaten, modelcontroles en inzicht in kosten.",
    "İnşaat maliyetlerini hesaplıyor ve modelleri veriye dönüştüren BIM araçları geliştiriyorum: otomatik metrajlar, model kontrolleri ve maliyet analizleri.",
  ],
  bio: [
    "I’m a construction cost engineer at IGG Bouweconomie with an MSc in Building Technology from TU Delft. My background in structures, façades, materials and building physics helps me assess how design decisions affect buildability and cost. I also develop software for take-offs, estimating and BIM review.",
    "Ik werk als bouwkostendeskundige bij IGG Bouweconomie en heb een MSc in Building Technology van de TU Delft. Met mijn kennis van constructies, gevels, materialen en bouwfysica beoordeel ik hoe ontwerpkeuzes de maakbaarheid en bouwkosten beïnvloeden. Ik ontwikkel ook software voor hoeveelhedenbepaling, kostenraming en BIM-controle.",
    "IGG Bouweconomie’de inşaat maliyet mühendisi olarak çalışıyorum. TU Delft’te Yapı Teknolojisi alanında yüksek lisans yaptım. Taşıyıcı sistemler, cepheler, malzemeler ve yapı fiziği konusundaki bilgimle tasarım kararlarının uygulanabilirlik ve maliyet üzerindeki etkilerini değerlendiriyorum. Ayrıca metraj, maliyet tahmini ve BIM incelemesi için yazılım geliştiriyorum.",
  ],
};

// Used by build.js for search engines and link previews.
const site = {
  url: "https://edaakaltun.github.io/Portfolio/",
  // Paste the code from Google Search Console here (HTML tag method).
  googleVerification: "",
  jobTitle: [
    "Construction Cost Engineer & BIM Developer",
    "Bouwkostendeskundige & BIM-ontwikkelaar",
    "İnşaat Maliyet Mühendisi ve BIM Geliştiricisi",
  ],
  employer: { name: "IGG Bouweconomie", url: "https://igg.nl/" },
  studiedAt: [
    { name: "TU Delft", url: "https://www.tudelft.nl/" },
    {
      name: "The Hague University of Applied Sciences",
      url: "https://www.thehagueuniversity.com/",
    },
  ],
  knowsAbout: [
    "Construction cost estimating",
    "Quantity take-off",
    "Building information modeling",
    "Building technology",
    "IFC",
    "Python",
  ],
};

// Title and description of each page in search results. Project pages use the
// title and description of the project itself.
const pageInfo = {
  home: {
    title: site.jobTitle.map((job) => `${profile.name} | ${job}`),
    description: [
      "Portfolio of Eda Akaltun, construction cost engineer at IGG Bouweconomie and TU Delft graduate who builds BIM tools for quantity take-offs and cost insights.",
      "Portfolio van Eda Akaltun, bouwkostendeskundige bij IGG Bouweconomie en afgestudeerd aan de TU Delft. Bouwt BIM-tools voor hoeveelheden en kosteninzicht.",
      "IGG Bouweconomie’de inşaat maliyet mühendisi ve TU Delft mezunu Eda Akaltun’un portfolyosu. Metraj ve maliyet analizi için BIM araçları geliştiriyor.",
    ],
  },
  about: {
    title: [
      "About Eda Akaltun | Cost Engineer, MSc TU Delft",
      "Over Eda Akaltun | Bouwkostendeskundige, MSc TU Delft",
      "Eda Akaltun Hakkında | Maliyet Mühendisi, TU Delft",
    ],
    description: [
      "Who Eda Akaltun is: construction cost engineer with an MSc in Building Technology from TU Delft. Education, languages, certifications and contact links.",
      "Wie Eda Akaltun is: bouwkostendeskundige met een MSc Building Technology van de TU Delft. Opleiding, talen, certificaten en contactgegevens.",
      "Eda Akaltun kimdir: TU Delft Yapı Teknolojisi yüksek lisanslı inşaat maliyet mühendisi. Eğitim, diller, sertifikalar ve iletişim bağlantıları.",
    ],
  },
  experience: {
    title: [
      "Experience in Cost Engineering and BIM | Eda Akaltun",
      "Ervaring in bouwkosten en BIM | Eda Akaltun",
      "Maliyet Mühendisliği ve BIM Deneyimi | Eda Akaltun",
    ],
    description: [
      "Eda Akaltun’s work at IGG Bouweconomie: estimates, quantity take-offs and automation, and earlier roles in BIM, Revit modelling and climate systems.",
      "Het werk van Eda Akaltun bij IGG Bouweconomie: ramingen, hoeveelhedenstaten en automatisering, en eerdere functies in BIM, Revit en klimaatsystemen.",
      "Eda Akaltun’un IGG Bouweconomie’deki çalışmaları: maliyet tahmini, metraj ve otomasyon; ayrıca BIM, Revit ve iklimlendirme alanındaki önceki görevleri.",
    ],
  },
  projects: {
    title: [
      "Cost Estimating, BIM and MSc Projects | Eda Akaltun",
      "Bouwkosten-, BIM- en MSc-projecten | Eda Akaltun",
      "Maliyet, BIM ve Yüksek Lisans Projeleri | Eda Akaltun",
    ],
    description: [
      "Cost estimating projects such as KLM Hangar 10, QuTech and Slingeland Ziekenhuis, BIM automation tools, TU Delft MSc projects and personal work.",
      "Bouwkostenprojecten zoals KLM Hangar 10, QuTech en het Slingeland Ziekenhuis, BIM-automatisering, MSc-projecten aan de TU Delft en eigen werk.",
      "KLM Hangar 10, QuTech ve Slingeland Ziekenhuis gibi maliyet projeleri, BIM otomasyon araçları, TU Delft yüksek lisans projeleri ve kişisel işler.",
    ],
  },
  skills: {
    title: [
      "Skills: Cost Planning, BIM and Python | Eda Akaltun",
      "Vaardigheden: kostenplanning, BIM en Python | Eda Akaltun",
      "Yetkinlikler: Maliyet Planlaması, BIM, Python | Eda Akaltun",
    ],
    description: [
      "Skills of Eda Akaltun: estimating, quantity take-off and NEN 2580, Revit, Solibri and IFC, building physics, Python, JavaScript and Grasshopper.",
      "Vaardigheden van Eda Akaltun: kostenraming, hoeveelheden en NEN 2580, Revit, Solibri en IFC, bouwfysica, Python, JavaScript en Grasshopper.",
      "Eda Akaltun’un yetkinlikleri: maliyet tahmini, metraj ve NEN 2580, Revit, Solibri ve IFC, yapı fiziği, Python, JavaScript ve Grasshopper.",
    ],
  },
};

const experience = [
  {
    org: "IGG Bouweconomie",
    logo: "igg.png",
    period: ["Sep 2023 – present", "sep. 2023 – heden", "Eyl. 2023 – günümüz"],
    title: profile.role,
    description: [
      "Prepare independent estimates and quantity take-offs from project definition to technical design. Benchmark estimates, review quotations, advise on design changes and coach junior cost engineers. Build tools for automated take-offs, Grasshopper-based estimating and IFC review.",
      "Maak onafhankelijke ramingen en hoeveelhedenstaten van projectdefinitie tot technisch ontwerp. Toets ramingen en offertes, adviseer bij ontwerpwijzigingen en begeleid junior bouwkostendeskundigen. Ontwikkel tools voor automatische hoeveelhedenbepaling, ramingen met Grasshopper en IFC-controle.",
      "Proje tanımından teknik tasarıma kadar bağımsız maliyet tahminleri ve metrajlar hazırlıyorum. Tahminleri kıyaslıyor, teklifleri inceliyor, tasarım değişiklikleri konusunda danışmanlık veriyor ve genç maliyet mühendislerine mentorluk yapıyorum. Otomatik metraj, Grasshopper tabanlı maliyet tahmini ve IFC incelemesi için araçlar geliştiriyorum.",
    ],
  },
  {
    org: "Symbiotic Urban Movement (SUM), TU Delft",
    logo: "sum.png",
    period: [
      "Jun 2021 – Jun 2022",
      "jun. 2021 – jun. 2022",
      "Haz. 2021 – Haz. 2022",
    ],
    title: [
      "Climate Systems Engineer",
      "Engineer klimaatsystemen",
      "İklimlendirme sistemleri mühendisi",
    ],
    description: [
      "Designed climate systems for the Solar Decathlon Europe entry, which placed joint third in Wuppertal in 2022.",
      "Ontwierp klimaatsystemen voor de inzending van Solar Decathlon Europe, die in 2022 in Wuppertal gedeeld derde werd.",
      "2022’de Wuppertal’da üçüncülüğü paylaşan Solar Decathlon Europe projesinin iklimlendirme sistemlerini tasarladım.",
    ],
  },
  {
    org: "HFB",
    logo: "hfb.jpg",
    period: ["Jan – Jul 2020", "jan. – jul. 2020", "Oca. – Tem. 2020"],
    title: [
      "Graduation Intern, Energy Performance",
      "Afstudeerstagiair energieprestatie",
      "Enerji performansı bitirme stajyeri",
    ],
    description: [
      "Assessed nearly zero-energy building performance during concept design.",
      "Beoordeelde de BENG-prestatie tijdens het conceptontwerp.",
      "Kavramsal tasarım aşamasında neredeyse sıfır enerjili bina performansını değerlendirdim.",
    ],
  },
  {
    org: "HFB",
    logo: "hfb.jpg",
    period: [
      "Jan 2019 – Jan 2020",
      "jan. 2019 – jan. 2020",
      "Oca. 2019 – Oca. 2020",
    ],
    title: ["Revit Modeller", "Revit-modelleur", "Revit modelleme uzmanı"],
    description: [
      "Created Revit families and modelled existing and new buildings from LOD 200 to LOD 400. Used Dynamo and performed clash detection in Solibri.",
      "Maakte Revit-families en modelleerde bestaande en nieuwe gebouwen van LOD 200 tot LOD 400. Werkte met Dynamo en voerde clashdetectie uit in Solibri.",
      "Revit aileleri oluşturdum, mevcut ve yeni binaları LOD 200 ile LOD 400 arasında modelledim. Dynamo kullandım ve Solibri ile çakışma analizi yaptım.",
    ],
  },
  {
    org: "HFB",
    logo: "hfb.jpg",
    period: [
      "Aug 2018 – Jan 2019",
      "aug. 2018 – jan. 2019",
      "Ağu. 2018 – Oca. 2019",
    ],
    title: ["BIM Intern", "BIM-stagiair", "BIM stajyeri"],
    description: [
      "Produced BIM models and drawings in Revit and AutoCAD.",
      "Maakte BIM-modellen en tekeningen in Revit en AutoCAD.",
      "Revit ve AutoCAD ile BIM modelleri ve çizimler hazırladım.",
    ],
  },
];

const education = [
  {
    org: "That Open Company",
    logo: "thatopen.png",
    period: "2024–2025",
    title: [
      "BIM Master course · Open-source BIM software development",
      "BIM Master-cursus · Open-source BIM-softwareontwikkeling",
      "BIM Master kursu · Açık kaynaklı BIM yazılım geliştirme",
    ],
  },
  {
    org: "TU Delft",
    logo: "tudelft.jpg",
    period: "2021–2023",
    title: [
      "MSc Architecture, Urbanism and Building Sciences · Building Technology",
      "MSc Architecture, Urbanism and Building Sciences · Building Technology",
      "Mimarlık, Şehircilik ve Yapı Bilimleri Yüksek Lisansı · Yapı Teknolojisi",
    ],
    link: ["projects_thesis.html", "thesis"],
  },
  {
    org: "TU Delft",
    logo: "tudelft.jpg",
    period: "2020–2021",
    title: [
      "Bridging Programme · Geomatics and Architecture",
      "Schakelprogramma · Geomatics en Bouwkunde",
      "Yüksek Lisans Hazırlık Programı · Jeomatik ve Mimarlık",
    ],
  },
  {
    org: [
      "The Hague University of Applied Sciences",
      "De Haagse Hogeschool",
      "Lahey Uygulamalı Bilimler Üniversitesi",
    ],
    logo: "hhs.jpg",
    period: "2016–2020",
    title: [
      "BSc Architecture and Construction Engineering",
      "BSc Bouwkunde",
      "Mimarlık ve Yapı Mühendisliği Lisansı",
    ],
  },
  {
    org: "Maerlant-Lyceum",
    logo: "maerlant.jpg",
    period: "2011–2016",
    title: [
      "HAVO · Science and technology",
      "HAVO · Natuur & Techniek en Natuur & Gezondheid",
      "HAVO · Fen ve teknoloji",
    ],
  },
];

const volunteering = [
  {
    org: "TU Delft",
    logo: "bk.jpg",
    period: "2022–2023",
    title: [
      "Student Council member",
      "Lid van de studentenraad",
      "Öğrenci konseyi üyesi",
    ],
  },
  {
    org: "TU Delft",
    logo: "bk.jpg",
    period: "2021–2022",
    title: ["Student mentor", "Studentmentor", "Öğrenci mentoru"],
  },
];

const skills = [
  {
    title: [
      "Cost engineering and quantity surveying",
      "Bouwkosten en hoeveelheden",
      "Maliyet mühendisliği ve metraj",
    ],
    items: [
      [["Estimating", "Kostenraming", "Maliyet tahmini"], "badge-est.png"],
      [
        ["Cost planning", "Kostenplanning", "Maliyet planlaması"],
        "badge-cp.png",
      ],
      [["Benchmarking", "Benchmarking", "Kıyaslama"], "badge-bm.png"],
      [
        [
          "Feasibility studies",
          "Haalbaarheidsstudies",
          "Fizibilite çalışmaları",
        ],
        "badge-fs.png",
      ],
      [
        ["Quotation review", "Offertetoetsing", "Teklif incelemesi"],
        "badge-qr.png",
      ],
      [
        ["Quantity take-off", "Hoeveelhedenbepaling", "Metraj"],
        "badge-qto.png",
      ],
      [
        [
          "NEN 2580 area measurement",
          "NEN 2580-oppervlaktemeting",
          "NEN 2580 alan ölçümü",
        ],
        "badge-nen.png",
      ],
      [
        ["Cost data management", "Kostendatabeheer", "Maliyet verisi yönetimi"],
        "badge-cdm.png",
      ],
      ["Microsoft Excel", "badge-excel.png"],
      ["Microsoft Office", "Office.png"],
    ],
  },
  {
    title: [
      "Construction, BIM and GIS",
      "Bouw, BIM en GIS",
      "İnşaat, BIM ve CBS",
    ],
    items: [
      ["Revit", "Revit.png"],
      ["Solibri", "Solibri.png"],
      ["IFC", "badge-ifc.png"],
      ["AutoCAD", "Autocad.png"],
      ["Rhino", "Rhino.png"],
      ["SketchUp", "Sketchup.png"],
      ["Autodesk FormIt", "FormIt.png"],
      ["ArcGIS Pro", "ArcGISPro.png"],
    ],
  },
  {
    title: [
      "Building performance and materials",
      "Gebouwprestaties en materialen",
      "Bina performansı ve malzemeler",
    ],
    items: [
      [["Building physics", "Bouwfysica", "Yapı fiziği"], "badge-bp.png"],
      [["Ventilation", "Ventilatie", "Havalandırma"], "badge-vent.png"],
      [
        ["Building services", "Gebouwinstallaties", "Bina tesisatı"],
        "badge-bs.png",
      ],
      [
        [
          "BENG energy assessments",
          "BENG-berekeningen",
          "BENG enerji değerlendirmesi",
        ],
        "badge-beng.png",
      ],
      ["DesignBuilder", "DesignBuilder.jpg"],
      ["ENORM", "Enorm.jpg"],
      ["UNIEC", "Uniec.png"],
      ["CES EduPack", "Edupack.jpg"],
    ],
  },
  {
    title: ["Programming and web", "Programmeren en web", "Programlama ve web"],
    items: [
      ["Python", "Python.png"],
      ["JavaScript", "javascript.svg"],
      ["VBA", "badge-vba.png"],
      ["HTML", "badge-html.png"],
      ["CSS", "badge-css.png"],
      ["Markdown", "Markdown.png"],
      [["REST APIs", "REST-API’s", "REST API’ler"], "badge-api.svg"],
    ],
  },
  {
    title: [
      "Development and automation",
      "Ontwikkeling en automatisering",
      "Yazılım geliştirme ve otomasyon",
    ],
    items: [
      ["Grasshopper", "Grasshopper.png"],
      ["Dynamo", "Dynamo.png"],
      ["Visual Studio Code", "vscode.svg"],
      ["Git", "git.svg"],
      ["Tkinter", "Tkinter.png"],
      ["Flutter", "flutter.svg"],
      ["Godot", "godot.svg"],
      ["Tiled", "Tiled.png"],
    ],
  },
  {
    title: [
      "AI-assisted development",
      "AI-ondersteund ontwikkelen",
      "Yapay zekâ destekli geliştirme",
    ],
    items: [
      ["Claude", "ai-claude.svg"],
      ["Claude Code", "ai-claude-code.svg"],
      ["ChatGPT", "ai-chatgpt.svg"],
      ["Codex", "ai-codex.svg"],
      ["GitHub Copilot", "ai-copilot.svg"],
    ],
  },
  {
    title: [
      "Creative and visualisation tools",
      "Ontwerp en visualisatie",
      "Tasarım ve görselleştirme",
    ],
    items: [
      ["Adobe Photoshop", "Photoshop.png"],
      ["Adobe Illustrator", "Illustrator.png"],
      ["Adobe InDesign", "Indesign.png"],
      ["Adobe XD", "badge-xd.png"],
      ["GIMP", "GIMP.png"],
      ["Enscape", "Enscape.png"],
      ["Lumion", "Lumion.jpg"],
    ],
  },
];

const nativeLanguage = ["Native", "Moedertaal", "Ana dil"];
const spokenLanguages = [
  [["Dutch", "Nederlands", "Felemenkçe"], "Dutch.png", nativeLanguage],
  [["Turkish", "Turks", "Türkçe"], "Turkish.png", nativeLanguage],
  [["English", "Engels", "İngilizce"], "English.jpg", "C2"],
  [["German", "Duits", "Almanca"], "German.svg", "B1"],
  [["French", "Frans", "Fransızca"], "French.svg", "A2"],
  [
    ["Arabic", "Arabisch", "Arapça"],
    "Kuwait.svg",
    ["Learning", "Aan het leren", "Öğreniyorum"],
  ],
];

const certifications = [
  [
    "VCA-VOL",
    "badge-vca.png",
    ["Valid through 2028", "Geldig tot 2028", "2028’e kadar geçerli"],
  ],
  ["Cambridge C2 Proficiency", "badge-c2.png", "2020"],
];

const workProjects = [
  {
    title: "KLM Hangar 10",
    category: "aviation",
    type: ["Aircraft hangar", "Vliegtuighangar", "Uçak hangarı"],
  },
  {
    title: "Slingeland Ziekenhuis",
    category: "health",
    type: ["New hospital", "Nieuwbouw ziekenhuis", "Yeni hastane"],
  },
  {
    title: [
      "QuTech Research Building",
      "Nieuwbouw QuTech",
      "QuTech Araştırma Binası",
    ],
    category: "research",
    type: [
      "Quantum research labs and offices",
      "Kwantumonderzoekslabs en kantoren",
      "Kuantum araştırma laboratuvarları ve ofisler",
    ],
    reference: "https://www.tudelftcampus.nl/projects/qutech",
  },
  {
    title: "Rabobank Matserterrein",
    category: "housing",
    type: [
      "Mixed-use office and housing redevelopment",
      "Gemengde herontwikkeling met kantoren en woningen",
      "Ofis ve konut içeren karma kullanımlı yeniden geliştirme",
    ],
    reference: "https://na-u.org/nieuws/presentatie-matserterrein/",
  },
  {
    title: "DC-ANSP OPS Facility · Curaçao",
    category: "aviation",
    type: [
      "Air traffic control centre",
      "Luchtverkeersleidingscentrum",
      "Hava trafik kontrol merkezi",
    ],
  },
  {
    title: ["Arnhem City Hall", "Stadhuis Arnhem", "Arnhem Belediye Binası"],
    category: "public",
    type: ["Municipal building", "Gemeentelijk gebouw", "Belediye binası"],
  },
  {
    title: "De Hes · TenneT",
    category: "housing",
    type: [
      "Office building for TenneT",
      "Kantoorgebouw voor TenneT",
      "TenneT için ofis binası",
    ],
  },
  {
    title: "Gele Scheikunde · Delft",
    category: "research",
    type: [
      "Laboratory building in the former chemistry faculty",
      "Laboratoriumgebouw in de voormalige faculteit Scheikunde",
      "Eski kimya fakültesinde laboratuvar binası",
    ],
    reference: "https://gelescheikunde.com/over-gele-scheikunde/",
  },
  {
    title: "Strandeiland Makerskade",
    category: "housing",
    type: [
      "Modular social housing",
      "Modulaire sociale huurwoningen",
      "Modüler sosyal konut",
    ],
    reference: "https://www.strandeilandamsterdam.nl/",
  },
  {
    title: "Wisselspoor · Utrecht",
    category: "housing",
    type: [
      "Mixed-use redevelopment of a former railway site",
      "Gemengde herontwikkeling van voormalig spoorwegterrein",
      "Eski demiryolu arazisinin karma kullanımlı dönüşümü",
    ],
    reference:
      "https://www.utrecht.nl/wonen-en-leven/bouwprojecten-en-stedelijke-ontwikkeling/bouwprojecten/noordwest/wisselspoor-bouwen-aan-een-autovrije-buurt",
  },
  {
    title: "KLM Catering",
    category: "aviation",
    type: [
      "Airport catering facilities",
      "Cateringfaciliteiten op de luchthaven",
      "Havalimanı ikram tesisleri",
    ],
  },
  {
    title: [
      "Fire Stations · Sloten and Vijfhuizen",
      "Brandweerposten Sloten – Vijfhuizen",
      "İtfaiye İstasyonları · Sloten ve Vijfhuizen",
    ],
    category: "aviation",
    type: [
      "Airport fire stations for Schiphol",
      "Brandweerposten voor Schiphol",
      "Schiphol için havalimanı itfaiye istasyonları",
    ],
  },
  {
    title: [
      "Ministry of the Interior and Kingdom Relations",
      "Ministerie van Binnenlandse Zaken en Koninkrijksrelaties",
      "İçişleri ve Krallık İlişkileri Bakanlığı",
    ],
    category: "public",
    type: [
      "Construction cost research on adaptive reuse and vertical extensions",
      "Bouwkostenonderzoek naar transformatie en optoppen",
      "Yapıların yeniden işlevlendirilmesi ve kat ilavesi üzerine maliyet araştırması",
    ],
  },
  {
    title: [
      "Faculty of Mathematics and Natural Sciences",
      "Faculteit Wiskunde en Natuurwetenschappen",
      "Matematik ve Doğa Bilimleri Fakültesi",
    ],
    category: "research",
    type: [
      "University faculty building",
      "Universitair faculteitsgebouw",
      "Üniversite fakülte binası",
    ],
  },
  {
    title: "Sanquin Health Center Solutions",
    category: "health",
    type: ["Healthcare facility", "Zorgvoorziening", "Sağlık tesisi"],
  },
  {
    title: [
      "Central Diagnostics Laboratory",
      "Centraal Laboratorium voor Diagnostiek",
      "Merkezi Teşhis Laboratuvarı",
    ],
    category: "health",
    type: [
      "Clinical laboratory",
      "Klinisch laboratorium",
      "Klinik laboratuvar",
    ],
  },
  {
    title: [
      "Care-suitable Housing",
      "Zorggeschikte woningen",
      "Bakıma uygun konutlar",
    ],
    category: "housing",
    type: [
      "Investment cost study",
      "Onderzoek naar investeringskosten",
      "Yatırım maliyeti çalışması",
    ],
  },
  {
    title: [
      "Heimstaden Price Book",
      "Prijzenboek Heimstaden",
      "Heimstaden Fiyat Kitabı",
    ],
    category: "housing",
    type: [
      "Unit price book for a housing portfolio",
      "Prijzenboek voor een woningportefeuille",
      "Konut portföyü için birim fiyat kitabı",
    ],
  },
  {
    title: [
      "Cost Review · Pré Wonen",
      "Bouwkostentoets Pré Wonen",
      "Maliyet İncelemesi · Pré Wonen",
    ],
    category: "housing",
    type: [
      "Construction cost review for a housing association",
      "Bouwkostentoets voor een woningcorporatie",
      "Konut kooperatifi için yapım maliyeti incelemesi",
    ],
  },
  {
    title: [
      "Building Permit Fees for Municipalities",
      "Leges voor gemeenten",
      "Belediyeler için Yapı İzni Harçları",
    ],
    category: "public",
    type: [
      "Building permit fee assessments for The Hague, Groningen, Leiden and other municipalities",
      "Bouwkostentoetsing voor leges voor Den Haag, Groningen, Leiden en andere gemeenten",
      "Lahey, Groningen, Leiden ve diğer belediyeler için yapı izni harç değerlendirmeleri",
    ],
  },
  {
    title: [
      "COA Cost Benchmarks",
      "COA Kengetallen",
      "COA Maliyet Göstergeleri",
    ],
    category: "public",
    type: [
      "Cost benchmarks for asylum reception facilities",
      "Kengetallen voor opvanglocaties",
      "Sığınmacı kabul tesisleri için maliyet göstergeleri",
    ],
  },
  {
    title: [
      "Lounge 2 · Schiphol",
      "Lounge 2 · Schiphol",
      "Lounge 2 · Schiphol",
    ],
    category: "aviation",
    type: ["Airport lounge", "Luchthavenlounge", "Havalimanı salonu"],
  },
  {
    title: "KLM JUP 2025",
    category: "aviation",
    type: [
      "Renovation of hangars into offices",
      "Renovatie van hangars naar kantoren",
      "Hangarların ofise dönüştürülmesi",
    ],
  },
  {
    title: "Hofbrouckerpark · Oegstgeest",
    category: "housing",
    type: ["New housing", "Nieuwbouwwoningen", "Yeni konutlar"],
    reference:
      "https://www.zuid-holland.nl/actueel/nieuws/januari-2025/provincie-geeft-subsidie-woningen-hofbrouckerpark",
  },
  {
    title: "09 Vianen",
    category: "housing",
    type: ["Housing", "Woningbouw", "Konut"],
  },
  {
    title: "22 Almere",
    category: "housing",
    type: ["Housing", "Woningbouw", "Konut"],
  },
  {
    title: "Scheepvaartstraat",
    category: "housing",
    type: ["Housing and offices", "Woningen en kantoren", "Konut ve ofis"],
  },
  {
    title: "UNIEK",
    category: "housing",
    type: ["Office building", "Kantoorgebouw", "Ofis binası"],
  },
  { title: "The July", category: "leisure", type: ["Hotel", "Hotel", "Otel"] },
  {
    title: "De Pier · Scheveningen",
    category: "leisure",
    type: [
      "Hotel and mixed-use on the pier",
      "Hotel en gemengd programma op de pier",
      "İskelede otel ve karma kullanım",
    ],
  },
  {
    title: "Fraterhuis · Zwolle",
    category: "leisure",
    type: [
      "Cultural venue with cinema and opera",
      "Cultureel gebouw met bioscoop en opera",
      "Sinema ve operalı kültür binası",
    ],
  },
  {
    title: "Oudwijkerlaan 47",
    category: "leisure",
    type: [
      "Renovation of a listed monument",
      "Renovatie van een rijksmonument",
      "Tescilli anıt binanın renovasyonu",
    ],
  },
  {
    title: [
      "Grasshopper Pricing Tool · with Elephant",
      "Grasshopper-prijstool · met Elephant",
      "Grasshopper Fiyatlandırma Aracı · Elephant ile",
    ],
    category: "automation",
    type: [
      "Cost pricing in Grasshopper, built in collaboration with Elephant",
      "Kostprijsbepaling in Grasshopper, ontwikkeld in samenwerking met Elephant",
      "Elephant ile birlikte geliştirilen Grasshopper tabanlı fiyatlandırma",
    ],
  },
  {
    title: [
      "Renor Sustainability Calculator",
      "Verduurzamingscalculator Renor",
      "Renor Sürdürülebilirlik Hesaplayıcısı",
    ],
    category: "automation",
    type: [
      "Cost calculator for sustainability upgrades",
      "Calculator voor verduurzamingskosten",
      "Sürdürülebilirlik iyileştirmeleri için maliyet hesaplayıcı",
    ],
  },
  {
    title: "Stadsentree Van Beethovenlaan",
    category: "other",
    type: ["Cost estimate", "Kostenraming", "Maliyet tahmini"],
  },
  {
    title: "Erasmusplein",
    category: "other",
    type: ["Cost estimate", "Kostenraming", "Maliyet tahmini"],
  },
  {
    title: "Hamerkwartier EO",
    category: "other",
    type: ["Cost estimate", "Kostenraming", "Maliyet tahmini"],
  },
  {
    title: "Nieuw Aelmere",
    category: "other",
    type: ["Cost estimate", "Kostenraming", "Maliyet tahmini"],
  },
  {
    title: "Bouwkostentoets 18.117",
    category: "other",
    type: ["Cost estimate", "Kostenraming", "Maliyet tahmini"],
  },
  {
    title: "That Open Company IFC Viewer",
    category: "automation",
    type: ["BIM model review", "BIM-modelcontrole", "BIM model incelemesi"],
  },
  {
    title: [
      "VBA Excel Scripts",
      "VBA-scripts voor Excel",
      "Excel VBA Betikleri",
    ],
    category: "automation",
    type: [
      "Spreadsheet automation",
      "Spreadsheetautomatisering",
      "Elektronik tablo otomasyonu",
    ],
  },
  {
    title: [
      "Machine Learning Floor Plan Recognition",
      "Plattegrondherkenning met machine learning",
      "Makine Öğrenmesiyle Kat Planı Tanıma",
    ],
    category: "automation",
    type: [
      "Machine learning for quantity take-offs",
      "Machine learning voor hoeveelhedenbepaling",
      "Metraj için makine öğrenmesi",
    ],
  },
  {
    title: ["IFC Template", "IFC-template", "IFC Şablonu"],
    category: "automation",
    type: [
      "IFC template for miniBIM and general use",
      "IFC-template voor miniBIM en algemeen gebruik",
      "miniBIM ve genel kullanım için IFC şablonu",
    ],
  },
  {
    title: [
      "Vector Measurement in Python",
      "Vectormeting met Python",
      "Python ile Vektör Ölçümü",
    ],
    category: "automation",
    type: [
      "Automated measuring of vector drawings · in progress",
      "Automatisch meten in vectortekeningen · in ontwikkeling",
      "Vektör çizimlerde otomatik ölçüm · devam ediyor",
    ],
  },
  {
    title: [
      "Building Benchmarking Dashboard",
      "Dashboard voor gebouwbenchmarks",
      "Bina Kıyaslama Paneli",
    ],
    category: "automation",
    type: [
      "Cost and building data benchmarking",
      "Benchmarking van kosten- en gebouwdata",
      "Maliyet ve bina verisi kıyaslaması",
    ],
  },
];

const personalProjects = [
  {
    title: "Salam App: Muslim Companion",
    tag: ["Mobile app", "Mobiele app", "Mobil uygulama"],
    image: "assets/projects/salam/cover.jpg",
    icon: "assets/projects/salam/salam-app.png",
    route: "projects_salam.html",
    description: [
      "As a form of charity, I co-created a free, ad-free and privacy-friendly app with prayer times, Quran and Qibla, available on Android and iOS phones, tablets and desktop. I designed the interface, the illustrations, the app logo, the Salam Labs logo and the website, and I work on new features.",
      "Als vorm van liefdadigheid ontwikkelde ik mee aan een gratis, privacyvriendelijke app zonder advertenties met gebedstijden, de Koran en de qibla, beschikbaar voor Android en iOS op telefoons, tablets en desktop. Ik ontwierp de interface, de illustraties, het app-logo, het logo van Salam Labs en de website, en ik werk aan nieuwe functies.",
      "Bir hayır işi olarak; namaz vakitleri, Kur’an ve kıble özellikleri sunan, Android ve iOS telefonlarda, tabletlerde ve masaüstünde kullanılabilen ücretsiz, reklamsız ve gizlilik dostu bir uygulamanın ortak geliştiricisiyim. Arayüzü, illüstrasyonları, uygulama logosunu, Salam Labs logosunu ve web sitesini tasarladım; yeni özellikler üzerinde de çalışıyorum.",
    ],
    cardLinks: [["salamSite", "https://salam.app/"]],
    links: [
      ["salamSite", "https://salam.app/"],
      [
        "playStore",
        "https://play.google.com/store/apps/details?id=com.salamlabs.salamapp",
      ],
      ["appStore", "https://apps.apple.com/app/id1629159763"],
      ["windowsStore", "https://apps.microsoft.com/detail/9n1jc7g1j9wp"],
    ],
    facts: [
      [
        "role",
        [
          "Co-creator, UI and graphic designer, app developer",
          "Medeoprichter, UI- en grafisch ontwerper, app-ontwikkelaar",
          "Ortak geliştirici, arayüz ve grafik tasarımcısı, uygulama geliştiricisi",
        ],
      ],
      ["team", "Salam Labs"],
      ["platforms", "Android, iOS, Windows, macOS"],
      [
        "result",
        [
          "More than 100,000 downloads",
          "Meer dan 100.000 downloads",
          "100.000’den fazla indirme",
        ],
      ],
    ],
    sections: [
      {
        title: ["Why we made it", "Waarom we het maakten", "Neden yaptık"],
        text: [
          [
            "Many prayer apps show ads or collect personal data. Salam App does neither. It is free, it has no ads, and we make it as a form of charity.",
            "Veel gebedsapps tonen advertenties of verzamelen persoonlijke gegevens. Salam App doet dat allebei niet. De app is gratis, heeft geen advertenties en we maken hem als vorm van liefdadigheid.",
            "Birçok namaz uygulaması reklam gösteriyor veya kişisel veri topluyor. Salam App ikisini de yapmıyor. Ücretsiz, reklamsız ve bir hayır işi olarak geliştiriyoruz.",
          ],
        ],
      },
      {
        title: ["What I do", "Wat ik doe", "Ben ne yapıyorum"],
        text: [
          [
            "I designed the interface, the illustrations, the app logo, the Salam Labs logo and the website, along with most of the early promotional material. I also develop features and propose new modules.",
            "Ik ontwierp de interface, de illustraties, het app-logo, het logo van Salam Labs en de website, en het meeste vroege promotiemateriaal. Daarnaast ontwikkel ik functies en stel ik nieuwe modules voor.",
            "Arayüzü, illüstrasyonları, uygulama logosunu, Salam Labs logosunu, web sitesini ve ilk tanıtım materyallerinin çoğunu tasarladım. Ayrıca özellikler geliştiriyor ve yeni modüller öneriyorum.",
          ],
        ],
        images: [
          [
            "assets/projects/salam/gallery/website.jpg",
            [
              "The website, salam.app",
              "De website, salam.app",
              "Web sitesi, salam.app",
            ],
          ],
        ],
      },
      {
        title: [
          "What’s in the app",
          "Wat er in de app zit",
          "Uygulamada neler var",
        ],
        text: [
          [
            "The app gives prayer times with 24 calculation methods, adhan notifications and widgets. It also has a Qibla compass, a Quran reader that works offline with audio and tafsir, hadith collections, duas, a prayer tracker and an Islamic calendar.",
            "De app geeft gebedstijden met 24 berekeningsmethoden, adhan-meldingen en widgets. Er zit ook een qibla-kompas in, een Koranlezer die offline werkt met audio en tafsir, hadithverzamelingen, smeekbeden, een gebedstracker en een islamitische kalender.",
            "Uygulama; 24 hesaplama yöntemiyle namaz vakitleri, ezan bildirimleri ve widget’lar sunuyor. Ayrıca kıble pusulası, ses ve tefsirle çevrimdışı çalışan Kur’an okuyucu, hadis koleksiyonları, dualar, namaz takibi ve İslami takvim içeriyor.",
          ],
          [
            "The home screen changes its illustration with the time of prayer. The app is available in 15 languages, including Dutch, English, Turkish and Arabic.",
            "De illustratie op het beginscherm verandert mee met de gebedstijd. De app is beschikbaar in 15 talen, waaronder Nederlands, Engels, Turks en Arabisch.",
            "Ana ekrandaki illüstrasyon namaz vaktine göre değişiyor. Uygulama; Felemenkçe, İngilizce, Türkçe ve Arapça dahil 15 dilde kullanılabiliyor.",
          ],
        ],
        images: [
          [
            "assets/projects/salam/gallery/prayer-times.jpg",
            [
              "Prayer times and themes",
              "Gebedstijden en thema’s",
              "Namaz vakitleri ve temalar",
            ],
          ],
          [
            "assets/projects/salam/gallery/quran.jpg",
            ["The Quran reader", "De Koranlezer", "Kur’an okuyucu"],
          ],
        ],
      },
    ],
  },
  {
    title: [
      "Web Design & Development",
      "Webdesign & -ontwikkeling",
      "Web Tasarımı ve Geliştirme",
    ],
    tag: ["Websites", "Websites", "Web siteleri"],
    image: "assets/projects/website/cover.jpg",
    route: "projects_website.html",
    description: [
      "I design and build websites. This portfolio began in 2022 as a handwritten site for a TU Delft course, and I later rebuilt it with cleaner code, three languages and a day and night mode. I also turned it into a small RPG that you can play in the browser.",
      "Ik ontwerp en bouw websites. Dit portfolio begon in 2022 als een met de hand geschreven site voor een TU Delft-vak. Later heb ik het vernieuwd met opgeschoonde code, drie talen en een dag- en nachtmodus. Daarna heb ik er ook een kleine RPG van gemaakt, die je in de browser speelt.",
      "Web siteleri tasarlayıp geliştiriyorum. Bu portfolyo 2022’de bir TU Delft dersi için elle yazdığım bir site olarak başladı; daha sonra daha temiz kodla, üç dille ve gündüz/gece moduyla yeniledim. Ardından onu tarayıcıda oynanabilen küçük bir RPG’ye de dönüştürdüm.",
    ],
    cardLinks: [
      ["github", "https://github.com/EdaAkaltun/Portfolio"],
      ["oldSite", "https://edaakaltun.github.io/PortfolioOLD/"],
      ["oldCode", "https://github.com/EdaAkaltun/PortfolioOLD"],
      ["rpgPlay", "https://edaakaltun.github.io/PortfolioRPG/"],
      ["rpg", "https://github.com/EdaAkaltun/PortfolioRPG"],
    ],
    links: [
      ["github", "https://github.com/EdaAkaltun/Portfolio"],
      ["oldSite", "https://edaakaltun.github.io/PortfolioOLD/"],
      ["oldCode", "https://github.com/EdaAkaltun/PortfolioOLD"],
      ["rpgPlay", "https://edaakaltun.github.io/PortfolioRPG/"],
      ["rpg", "https://github.com/EdaAkaltun/PortfolioRPG"],
    ],
    facts: [
      [
        "course",
        [
          "First version: AR0051 Online Digital Portfolio, TU Delft",
          "Eerste versie: AR0051 Online Digital Portfolio, TU Delft",
          "İlk sürüm: AR0051 Online Digital Portfolio, TU Delft",
        ],
      ],
      ["date", ["2022 to now", "2022 tot nu", "2022’den bugüne"]],
      ["software", "HTML, CSS, JavaScript"],
    ],
    sections: [
      {
        title: ["The first version", "De eerste versie", "İlk sürüm"],
        text: [
          [
            "I made the first version for the TU Delft course Online Digital Portfolio and wrote all the HTML, CSS and JavaScript by hand. The home page is a pixel-art town where each building opens a page.",
            "De eerste versie maakte ik voor het TU Delft-vak Online Digital Portfolio. Alle HTML, CSS en JavaScript schreef ik met de hand. De homepage is een pixelart-stad waarin elk gebouw een pagina opent.",
            "İlk sürümü TU Delft’in Online Digital Portfolio dersi için yaptım; tüm HTML, CSS ve JavaScript’i elle yazdım. Ana sayfa, her binanın bir sayfa açtığı bir piksel sanatı kasaba.",
          ],
        ],
        images: [
          [
            "assets/projects/website/gallery/old-home.png",
            [
              "The first version, 2022",
              "De eerste versie, 2022",
              "İlk sürüm, 2022",
            ],
          ],
        ],
      },
      {
        title: [
          "The version you’re looking at",
          "De versie die je nu bekijkt",
          "Şu an baktığınız sürüm",
        ],
        text: [
          [
            "I kept the town and rebuilt the rest. The code is cleaned up and formatted with Prettier, the site is in English, Dutch and Turkish, and it has a day and night mode.",
            "De stad heb ik gehouden, de rest heb ik vernieuwd. De code is opgeschoond en geformatteerd met Prettier, de site is er in het Engels, Nederlands en Turks, en er is een dag- en nachtmodus.",
            "Kasabayı korudum, geri kalanını yeniledim. Kod temizlendi ve Prettier ile biçimlendirildi; site İngilizce, Felemenkçe ve Türkçe; ayrıca gündüz ve gece modu var.",
          ],
        ],
        images: [
          [
            "assets/projects/website/gallery/new-home.png",
            [
              "The current home page at night",
              "De huidige homepage in nachtmodus",
              "Güncel ana sayfa, gece modunda",
            ],
          ],
          [
            "assets/projects/website/gallery/new-projects.png",
            ["The projects page", "De projectenpagina", "Projeler sayfası"],
          ],
        ],
      },
      {
        title: ["The RPG version", "De RPG-versie", "RPG sürümü"],
        text: [
          [
            "The portfolio is also a small RPG. You pick a character, land at Schiphol and walk through a pixel-art town with places from the Netherlands and Kuwait, such as the Architecture faculty in Delft, the Scheveningen pier and the Kuwait Towers. Each building holds a part of the portfolio, and a short story with quests leads you past all of it.",
            "Het portfolio is er ook als kleine RPG. Je kiest een personage, landt op Schiphol en loopt door een pixelart-stad met plekken uit Nederland en Koeweit, zoals de faculteit Bouwkunde in Delft, de Pier van Scheveningen en de Kuwait Towers. In elk gebouw vind je een deel van het portfolio, en een kort verhaal met opdrachten brengt je overal langs.",
            "Portfolyonun küçük bir RPG sürümü de var. Bir karakter seçiyor, Schiphol’e iniyor ve Delft’teki Mimarlık Fakültesi, Scheveningen İskelesi ve Kuveyt Kuleleri gibi Hollanda ve Kuveyt’ten yerlerin bulunduğu bir piksel sanatı şehirde dolaşıyorsunuz. Her binada portfolyonun bir bölümü var; görevlerden oluşan kısa bir hikâye sizi hepsine götürüyor.",
          ],
          [
            "The map is made in Tiled and the game is written in plain HTML, CSS and JavaScript. It runs in the browser on a computer or phone, with nothing to install.",
            "De kaart is gemaakt in Tiled en de game is geschreven in gewone HTML, CSS en JavaScript. Hij draait in de browser op computer en telefoon, zonder iets te installeren.",
            "Harita Tiled’da hazırlandı; oyun sade HTML, CSS ve JavaScript ile yazıldı. Bilgisayarda ve telefonda, hiçbir şey yüklemeden tarayıcıda çalışıyor.",
          ],
        ],
        images: [
          [
            "assets/projects/website/gallery/rpg-town.png",
            [
              "The Architecture faculty in the RPG",
              "De faculteit Bouwkunde in de RPG",
              "RPG’deki Mimarlık Fakültesi",
            ],
          ],
          [
            "assets/projects/website/gallery/rpg-map.png",
            ["The world map", "De wereldkaart", "Dünya haritası"],
          ],
          [
            "assets/projects/website/gallery/rpg-projects.png",
            [
              "Inside the Projects gallery",
              "In de projectengalerij",
              "Projeler galerisinin içi",
            ],
          ],
        ],
      },
    ],
  },
  {
    title: "Vainglory GFX Designs",
    image: "assets/projects/vainglory/cover.jpg",
    tag: [
      "Graphic design · 2016",
      "Grafisch ontwerp · 2016",
      "Grafik tasarım · 2016",
    ],
    route: "projects_vainglory.html",
    description: [
      "More than 50 banners and avatars I designed for the mobile game Vainglory. They were featured in the game and used by the community, including professional players.",
      "Meer dan 50 banners en avatars die ik ontwierp voor de mobiele game Vainglory. Ze werden in de game uitgelicht en gebruikt door de community, ook door professionele spelers.",
      "Mobil oyun Vainglory için tasarladığım 50’den fazla banner ve avatar. Oyunda öne çıkarıldılar ve profesyonel oyuncular dahil topluluk tarafından kullanıldılar.",
    ],
    links: [["flickr", "https://www.flickr.com/photos/142242166@N08/"]],
    facts: [
      ["role", ["Graphic designer", "Grafisch ontwerper", "Grafik tasarımcı"]],
      ["date", "2016"],
      [
        "result",
        [
          "More than 50 free banners and avatars",
          "Meer dan 50 gratis banners en avatars",
          "50’den fazla ücretsiz banner ve avatar",
        ],
      ],
    ],
    sections: [
      {
        title: [
          "Made for the community",
          "Gemaakt voor de community",
          "Topluluk için",
        ],
        text: [
          [
            "Vainglory is a mobile game where teams of heroes battle each other. I designed banners and avatars around its heroes that players could use for free on their own social media.",
            "Vainglory is een mobiele game waarin teams van helden het tegen elkaar opnemen. Ik ontwierp banners en avatars rond die helden, die spelers gratis op hun eigen social media konden gebruiken.",
            "Vainglory, kahramanlardan oluşan takımların birbiriyle savaştığı bir mobil oyun. Oyuncuların kendi sosyal medya hesaplarında ücretsiz kullanabileceği, bu kahramanları konu alan banner ve avatarlar tasarladım.",
          ],
        ],
      },
      {
        title: [
          "Players chose what came next",
          "Spelers kozen wat er daarna kwam",
          "Sıradakini oyuncular seçti",
        ],
        text: [
          [
            "I ran polls on Twitter so players could vote for the next designs. The full collection is still on Flickr.",
            "Via polls op Twitter konden spelers stemmen op de volgende ontwerpen. De hele collectie staat nog op Flickr.",
            "Twitter’daki anketlerle oyuncular sıradaki tasarımlar için oy verebiliyordu. Koleksiyonun tamamı hâlâ Flickr’da.",
          ],
        ],
      },
    ],
  },
];

const projects = [
  {
    category: "code",
    id: "thesis",
    route: "projects_thesis.html",
    image: "assets/projects/thesis/cover.jpg",
    tag: [
      "MSc thesis · TU Delft · 2023",
      "Masterthesis · TU Delft · 2023",
      "Yüksek lisans tezi · TU Delft · 2023",
    ],
    title: [
      "Project T: Digital Design Tool for Climate Resilient Buildings",
      "Project T: digitaal ontwerpinstrument voor klimaatbestendige gebouwen",
      "Project T: İklime Dayanıklı Binalar İçin Dijital Tasarım Aracı",
    ],
    description: [
      "For my TU Delft master’s thesis, I developed an open-source Python tool to assess how flooding and temperature changes affect structural elements in IFC models.",
      "Voor mijn masterthesis aan de TU Delft ontwikkelde ik een open-source Python-tool om te beoordelen hoe overstromingen en temperatuurveranderingen constructie-elementen in IFC-modellen beïnvloeden.",
      "TU Delft’teki yüksek lisans tezim için sel ve sıcaklık değişimlerinin IFC modellerindeki taşıyıcı elemanları nasıl etkilediğini değerlendiren açık kaynaklı bir Python aracı geliştirdim.",
    ],
    links: [
      ["read", profile.thesis],
      ["thesisCode", profile.thesisCode],
    ],
    facts: [
      [
        "course",
        [
          "MSc Building Technology, graduation project",
          "MSc Building Technology, afstudeerproject",
          "Yapı Teknolojisi yüksek lisansı, bitirme projesi",
        ],
      ],
      ["date", ["June 2023", "Juni 2023", "Haziran 2023"]],
      ["supervisors", "S. Bianchi, A. Rafiee"],
    ],
    sections: [
      {
        title: ["Why this tool", "Waarom deze tool", "Neden bu araç"],
        text: [
          [
            "The Dutch climate is changing: higher temperatures, more moisture and a greater risk of flooding. Steel, concrete and timber structures all feel the effects. Project T is the tool I built for my thesis to show designers what those changes could mean for a structure while they are still working on the model.",
            "Het Nederlandse klimaat verandert: hogere temperaturen, meer vocht en een groter overstromingsrisico. Constructies van staal, beton en hout ondervinden daar allemaal gevolgen van. Project T is de tool die ik voor mijn thesis bouwde om ontwerpers te laten zien wat die veranderingen voor een constructie kunnen betekenen, terwijl ze nog aan het model werken.",
            "Hollanda’nın iklimi değişiyor: sıcaklıklar yükseliyor, nem ve sel riski artıyor. Çelik, beton ve ahşap taşıyıcı sistemlerin hepsi bundan etkileniyor. Project T, bu değişimlerin bir yapı için ne anlama gelebileceğini tasarımcılara daha model aşamasındayken göstermek üzere tezim için geliştirdiğim araç.",
          ],
        ],
      },
      {
        title: ["How it works", "Hoe het werkt", "Nasıl çalışıyor"],
        text: [
          [
            "The tool reads the size and material of an element from an IFC model with IfcOpenShell. For the building’s location it collects flood data from the Klimaateffectatlas and climate data from Open-Meteo, both through an API.",
            "De tool leest met IfcOpenShell de afmetingen en het materiaal van een element uit een IFC-model. Voor de locatie van het gebouw haalt hij overstromingsdata op uit de Klimaateffectatlas en klimaatdata van Open-Meteo, allebei via een API.",
            "Araç, IfcOpenShell ile bir elemanın boyutlarını ve malzemesini IFC modelinden okuyor. Binanın konumu için Klimaateffectatlas’tan sel verilerini, Open-Meteo’dan iklim verilerini API üzerinden alıyor.",
          ],
          [
            "I also designed a desktop interface with a map for choosing the location. The calculations are published as Jupyter notebooks, so others can check and extend them.",
            "Ik ontwierp ook een desktopinterface met een kaart om de locatie te kiezen. De berekeningen zijn gepubliceerd als Jupyter-notebooks, zodat anderen ze kunnen controleren en uitbreiden.",
            "Konumu seçmek için haritalı bir masaüstü arayüzü de tasarladım. Hesaplamalar, başkalarının inceleyip geliştirebilmesi için Jupyter not defterleri olarak yayımlandı.",
          ],
        ],
      },
      {
        title: [
          "Flood chances and depths",
          "Overstromingskansen en -dieptes",
          "Sel olasılıkları ve derinlikleri",
        ],
        text: [
          [
            'The flood data comes from the <a href="https://www.klimaateffectatlas.nl/nl/kaartviewer">Klimaateffectatlas</a>, the Dutch climate impact atlas. Through its API, the tool asks how deep the water could get at the chosen location for four flood probabilities, from high to extremely low.',
            'De overstromingsdata komt uit de <a href="https://www.klimaateffectatlas.nl/nl/kaartviewer">Klimaateffectatlas</a>. Via de API vraagt de tool op hoe hoog het water op de gekozen locatie kan komen te staan bij vier overstromingskansen, van groot tot extreem klein.',
            'Sel verileri, Hollanda’nın iklim etkileri atlası olan <a href="https://www.klimaateffectatlas.nl/nl/kaartviewer">Klimaateffectatlas</a>’tan geliyor. Araç, API üzerinden seçilen konumda suyun ne kadar derinleşebileceğini yüksekten son derece düşüğe dört sel olasılığı için sorguluyor.',
          ],
          [
            "The maps show the maximum water depth around Rotterdam, Delft and The Hague. Source: Klimaateffectatlas, 2026 (CC BY 4.0). Base map: Kadaster / PDOK (CC BY 4.0).",
            "De kaarten tonen de maximale waterdiepte rond Rotterdam, Delft en Den Haag. Bron: Klimaateffectatlas, 2026 (CC BY 4.0). Ondergrond: Kadaster / PDOK (CC BY 4.0).",
            "Haritalar Rotterdam, Delft ve Lahey çevresindeki en yüksek su derinliğini gösteriyor. Kaynak: Klimaateffectatlas, 2026 (CC BY 4.0). Altlık harita: Kadaster / PDOK (CC BY 4.0).",
          ],
        ],
        images: [
          [
            "assets/projects/thesis/gallery/flood-depth-high.png",
            ["High chance", "Grote kans", "Yüksek olasılık"],
          ],
          [
            "assets/projects/thesis/gallery/flood-depth-medium.png",
            ["Medium chance", "Middelgrote kans", "Orta olasılık"],
          ],
          [
            "assets/projects/thesis/gallery/flood-depth-low.png",
            ["Low chance", "Kleine kans", "Düşük olasılık"],
          ],
          [
            "assets/projects/thesis/gallery/flood-depth-extremely-low.png",
            [
              "Extremely low chance",
              "Extreem kleine kans",
              "Son derece düşük olasılık",
            ],
          ],
        ],
      },
      {
        title: ["Flood damage", "Overstromingsschade", "Sel hasarı"],
        text: [
          [
            "Using load formulas from the FEMA Coastal Construction Handbook, the tool calculates breaking waves, water pressure, flow and floating debris for four flood probabilities. It checks whether a column bends more than allowed, then estimates the damage, the repair time and the recovery time.",
            "Met belastingformules uit het FEMA Coastal Construction Handbook berekent de tool brekende golven, waterdruk, stroming en drijvend puin voor vier overstromingskansen. Hij controleert of een kolom meer doorbuigt dan toegestaan en schat daarna de schade, de reparatietijd en de hersteltijd.",
            "Araç, FEMA Coastal Construction Handbook’taki yük formülleriyle dört farklı sel olasılığı için kırılan dalgaları, su basıncını, akıntıyı ve yüzen enkazı hesaplıyor. Bir kolonun izin verilenden fazla eğilip eğilmediğini kontrol ediyor, ardından hasarı, onarım süresini ve toparlanma süresini tahmin ediyor.",
          ],
        ],
      },
      {
        title: [
          "Temperature and corrosion",
          "Temperatuur en corrosie",
          "Sıcaklık ve korozyon",
        ],
        text: [
          [
            "Warmer conditions speed up the deterioration of materials. The tool uses the Arrhenius equation for steel and timber, and an empirical corrosion formula for concrete, to estimate how much of the cross-section is lost over time. A thinner element also bends more in a flood, so the two effects are linked.",
            "Hogere temperaturen versnellen de achteruitgang van materialen. Met de Arrheniusvergelijking voor staal en hout en een empirische corrosieformule voor beton schat de tool hoeveel van de doorsnede in de loop van de tijd verloren gaat. Een dunner element buigt bij een overstroming ook meer door, dus de twee effecten hangen samen.",
            "Yüksek sıcaklıklar malzemelerin bozulmasını hızlandırıyor. Araç, çelik ve ahşap için Arrhenius denklemini, beton için ampirik bir korozyon formülünü kullanarak zamanla kesitin ne kadarının kaybedildiğini tahmin ediyor. İncelen bir eleman selde daha fazla eğildiği için iki etki birbirine bağlı.",
          ],
        ],
      },
      {
        title: [
          "Limits and next steps",
          "Beperkingen en vervolg",
          "Sınırlar ve sonraki adımlar",
        ],
        text: [
          [
            "The flood check looks at deflection only. Stress calculations and a concrete formula that takes the concrete cover into account would be logical next steps.",
            "De overstromingstoets kijkt alleen naar doorbuiging. Spanningsberekeningen en een betonformule die rekening houdt met de betondekking zijn logische vervolgstappen.",
            "Sel kontrolü yalnızca eğilmeyi (sehimi) inceliyor. Gerilme hesapları ve beton örtüsünü dikkate alan bir beton formülü mantıklı sonraki adımlar olur.",
          ],
        ],
      },
    ],
  },
  {
    category: "sustainability",
    route: "projects_start.html",
    image: "assets/projects/start/cover.jpg",
    tag: [
      "Emergency shelter · 2023",
      "Noodopvang · 2023",
      "Acil barınma · 2023",
    ],
    title: "TU Delft Start",
    description: [
      "Shelter ideas for the earthquake region in Turkey and Syria that turn rubble and waste into building material, made in a workshop week at TU Delft.",
      "Ideeën voor onderdak in het aardbevingsgebied in Turkije en Syrië, waarbij puin en afval bouwmateriaal worden. Gemaakt tijdens een workshopweek aan de TU Delft.",
      "Türkiye ve Suriye’deki deprem bölgesi için, enkazı ve atıkları yapı malzemesine dönüştüren barınak fikirleri. TU Delft’teki bir atölye haftasında geliştirildi.",
    ],
    links: [
      [
        "article",
        "https://www.tudelft.nl/en/2023/tu-delft/four-designs-for-earthquake-resistant-shelters-for-turkey-and-syria",
      ],
    ],
    facts: [
      [
        "course",
        [
          "Five-day START workshop, TU Delft",
          "Vijfdaagse START-workshop, TU Delft",
          "Beş günlük START atölyesi, TU Delft",
        ],
      ],
      ["date", ["March 2023", "Maart 2023", "Mart 2023"]],
      ["team", "Shreye Sin, Deniz Erinc, Stijn Kuijsters, Eda Akaltun"],
    ],
    sections: [
      {
        title: ["The initiative", "Het initiatief", "Girişim"],
        text: [
          [
            "START, the Syrian Turkish Architectural Recovery Team, is a student initiative set up at TU Delft after the earthquakes of February 2023. In its workshop week, 50 students learned about earthquake-resistant building and designed housing for people who had lost their homes. My group’s design was called Rebuilding the future with the past.",
            "START, het Syrian Turkish Architectural Recovery Team, is een studenteninitiatief dat aan de TU Delft ontstond na de aardbevingen van februari 2023. Tijdens de workshopweek leerden 50 studenten over aardbevingsbestendig bouwen en ontwierpen ze onderdak voor mensen die hun huis kwijt waren. Het ontwerp van mijn groep heette Rebuilding the future with the past.",
            "START (Syrian Turkish Architectural Recovery Team), Şubat 2023 depremlerinin ardından TU Delft’te kurulan bir öğrenci girişimi. Atölye haftasında 50 öğrenci depreme dayanıklı yapılar hakkında bilgi edindi ve evini kaybedenler için barınaklar tasarladı. Grubumuzun tasarımının adı Rebuilding the future with the past (Geleceği geçmişle yeniden inşa etmek) idi.",
          ],
        ],
      },
      {
        title: [
          "Building with rubble",
          "Bouwen met puin",
          "Enkazla inşa etmek",
        ],
        text: [
          [
            "The affected cities were left with huge amounts of concrete rubble and other waste, and damaged roads made it hard to bring in new materials. So we asked whether the debris itself could become the building material. We came up with ways to turn it into building blocks and tested several of them.",
            "De getroffen steden bleven achter met enorme hoeveelheden betonpuin en ander afval, en door beschadigde wegen was de aanvoer van nieuw materiaal lastig. Daarom vroegen we ons af of het puin zelf bouwmateriaal kon worden. We bedachten manieren om er bouwblokken van te maken en testten er een aantal.",
            "Etkilenen şehirlerde büyük miktarda beton enkazı ve başka atıklar kaldı; hasarlı yollar yeni malzeme getirmeyi zorlaştırıyordu. Biz de enkazın kendisinin yapı malzemesine dönüşüp dönüşemeyeceğini sorduk. Onu yapı bloklarına çevirmenin yollarını geliştirdik ve birkaçını test ettik.",
          ],
        ],
      },
      {
        title: ["Quick shelter", "Snel onderdak", "Hızlı barınak"],
        text: [
          [
            "For the short term we designed emergency tents with a frame of reinforcing steel, and walls of old car tyres that are filled and strengthened with waste.",
            "Voor de korte termijn ontwierpen we noodtenten met een frame van wapeningsstaal, en muren van oude autobanden die met afval worden gevuld en versterkt.",
            "Kısa vadeli çözüm olarak, iskeleti inşaat demirinden yapılan acil durum çadırları ve atıklarla doldurulup güçlendirilen eski araba lastiklerinden duvarlar tasarladık.",
          ],
        ],
      },
    ],
  },
  {
    category: "architecture",
    route: "projects_stuctural.html",
    image: "assets/projects/structural/cover.jpg",
    tag: [
      "Structural design",
      "Constructief ontwerp",
      "Taşıyıcı sistem tasarımı",
    ],
    title: [
      "Glass Aurora Observatory",
      "Glazen noorderlichtobservatorium",
      "Cam Kuzey Işıkları Gözlemevi",
    ],
    description: [
      "A 200 m² all-glass observatory concept in Iceland, with glass beams, columns, façades and roof. Our team designed the glass structure and selected glass types and layer build-ups. I calculated bending moments and stresses and made the renders.",
      "Een volledig glazen observatorium van 200 m² in IJsland, met glazen liggers, kolommen, gevels en dak. Ons team ontwierp de draagconstructie en bepaalde de glassoorten en laagopbouw. Ik berekende buigmomenten en spanningen en maakte de renders.",
      "İzlanda’da kirişleri, kolonları, cepheleri ve çatısı camdan tasarlanan 200 m²’lik bir gözlemevi. Ekibimiz cam taşıyıcı sistemi tasarladı, cam türlerini ve katman dizilimlerini belirledi. Eğilme momentlerini ve gerilmeleri hesapladım, renderları hazırladım.",
    ],
    gallery: [
      "assets/projects/structural/gallery/11.3.png",
      "assets/projects/structural/gallery/5.jpg",
      "assets/projects/structural/gallery/10.1.jpg",
      "assets/projects/structural/gallery/colors.jpg",
      "assets/projects/structural/gallery/climate-01.png",
      "assets/projects/structural/gallery/calcu.png",
      "assets/projects/structural/gallery/3.jpg",
      "assets/projects/structural/gallery/7.jpg",
      "assets/projects/structural/gallery/6.png",
    ],
    links: [
      [
        "report",
        "https://drive.google.com/file/d/1kx4Jq1SnzveFDwOwFTDsHpdpvM3wJjEL/view?usp=sharing",
      ],
    ],

    facts: [
      [
        "course",
        [
          "Technoledge Structural Design, MSc elective, 5 ECTS, TU Delft",
          "Technoledge Structural Design, MSc-keuzevak, 5 ECTS, TU Delft",
          "Technoledge Structural Design, yüksek lisans seçmeli dersi, 5 AKTS, TU Delft",
        ],
      ],
      [
        "date",
        ["February–April 2022", "Februari–april 2022", "Şubat–Nisan 2022"],
      ],
      ["size", "200 m²"],
      ["team", "Cedric Spijksma, Nick Heijne, Eda Akaltun"],
      ["supervisors", "F. Oikonomopoulou, M. Overend, J.D. O’Callaghan"],
    ],
    sections: [
      {
        title: ["The assignment", "De opgave", "Görev"],
        text: [
          [
            "Design a structural all-glass observatory for watching the aurora in Iceland, then choose its materials, calculate it and work out the details. As a group we chose a site by a waterfall, to challenge ourselves. We started with a complex shape and made it simpler and more realistic step by step.",
            "Ontwerp een volledig glazen, dragend observatorium om het noorderlicht in IJsland te bekijken, kies de materialen, reken het door en werk de details uit. Als groep kozen we een plek bij een waterval, om onszelf uit te dagen. We begonnen met een complexe vorm en maakten die stap voor stap eenvoudiger en realistischer.",
            "İzlanda’da kuzey ışıklarını izlemek için taşıyıcısı tamamen cam olan bir gözlemevi tasarlamak, malzemelerini seçmek, hesaplamak ve detaylandırmak. Grup olarak kendimizi zorlamak için bir şelalenin yanındaki yeri seçtik. Karmaşık bir biçimle başladık ve onu adım adım sadeleştirip daha gerçekçi hâle getirdik.",
          ],
        ],
      },
      {
        title: ["My part", "Mijn bijdrage", "Benim katkım"],
        text: [
          [
            "I calculated the bending moments and stresses, helped rationalise the shape and chose the type of glass. I also made the passive climate design, the floor plans, the renders and the drawings that explain the structure.",
            "Ik berekende de buigmomenten en spanningen, hielp de vorm te rationaliseren en koos het type glas. Ook maakte ik het passieve klimaatontwerp, de plattegronden, de renders en de tekeningen die de constructie uitleggen.",
            "Eğilme momentlerini ve gerilmeleri hesapladım, biçimin rasyonelleştirilmesine katkıda bulundum ve cam türünü seçtim. Pasif iklim tasarımını, kat planlarını, renderları ve taşıyıcı sistemi anlatan çizimleri de hazırladım.",
          ],
        ],
      },
    ],
  },
  {
    category: "sustainability",
    route: "projects_zero.html",
    image: "assets/projects/zero/cover.jpg",
    tag: [
      "Energy retrofit",
      "Energetische renovatie",
      "Enerji verimliliği yenilemesi",
    ],
    title: [
      "Zero Energy Design",
      "Energieneutraal ontwerp",
      "Sıfır Enerjili Tasarım",
    ],
    description: [
      "An energy retrofit for a student housing complex in Delft. I developed ventilation, heating, insulation and solar strategies and produced the Revit model.",
      "Energetische renovatie van een studentencomplex in Delft. Ik werkte ventilatie, verwarming, isolatie en zonnepanelen uit en maakte het Revit-model.",
      "Delft’te bir öğrenci konut kompleksinin enerji yenilemesi. Havalandırma, ısıtma, yalıtım ve güneş enerjisi stratejilerini geliştirdim ve Revit modelini hazırladım.",
    ],
    gallery: [
      "assets/projects/zero/gallery/3d.png",
      "assets/projects/zero/gallery/dak.png",
      "assets/projects/zero/gallery/inter.png",
      "assets/projects/zero/gallery/situation2.png",
      "assets/projects/zero/gallery/planfloor.png",
      "assets/projects/zero/gallery/situation22.png",
      "assets/projects/zero/gallery/struct.png",
      "assets/projects/zero/gallery/facade.png",
      "assets/projects/zero/gallery/roof.png",
      "assets/projects/zero/gallery/venti.png",
      "assets/projects/zero/gallery/plan.png",
    ],
    links: [
      [
        "report",
        "https://drive.google.com/file/d/1_alawLPdXTLCpEXSmarEBym3h1gY-kSa/view?usp=sharing",
      ],
    ],

    facts: [
      [
        "course",
        [
          "ZERO Energy Design, MSc elective, 5 ECTS, TU Delft",
          "ZERO Energy Design, MSc-keuzevak, 5 ECTS, TU Delft",
          "ZERO Energy Design, yüksek lisans seçmeli dersi, 5 AKTS, TU Delft",
        ],
      ],
      [
        "date",
        ["February–April 2022", "Februari–april 2022", "Şubat–Nisan 2022"],
      ],
      ["size", "1200 m²"],
      ["team", "Eliana Chuquizuta, Hassan Javed, Eda Akaltun"],
      ["supervisors", "Leo Gommans"],
    ],
    sections: [
      {
        title: ["The assignment", "De opgave", "Görev"],
        text: [
          [
            "Turn a poorly performing 1960s housing block into a multifunctional building with a zero-energy performance, counting both the energy its users need and the energy and carbon in its materials. The case was a student housing complex at Oudraadtweg 1–39 in Delft: four large five-storey buildings with small two-storey apartments next to them.",
            "Maak van een slecht presterend woonblok uit de jaren 60 een multifunctioneel gebouw dat energieneutraal is, waarbij zowel het gebruik als de energie en CO₂ in de materialen meetellen. De casus was een studentencomplex aan de Oudraadtweg 1–39 in Delft: vier grote gebouwen van vijf lagen met daarnaast kleine appartementen van twee lagen.",
            "Enerji performansı düşük, 1960’lardan kalma bir konut bloğunu; hem kullanıcıların enerji ihtiyacını hem de malzemelerdeki enerji ve karbonu hesaba katarak sıfır enerjili, çok işlevli bir binaya dönüştürmek. Örnek alan, Delft’te Oudraadtweg 1–39’daki öğrenci konut kompleksiydi: beş katlı dört büyük bina ve yanlarında iki katlı küçük daireler.",
          ],
        ],
      },
      {
        title: ["Our approach", "Onze aanpak", "Yaklaşımımız"],
        text: [
          [
            "We followed three steps: reduce, reuse and produce. The plan works on every scale, from the individual home to the building block and the neighbourhood, with one integrated climate concept backed by energy calculations.",
            "We volgden drie stappen: verminderen, hergebruiken en opwekken. Het plan werkt op elke schaal, van de woning tot het bouwblok en de buurt, met één integraal klimaatconcept dat met energieberekeningen is onderbouwd.",
            "Üç adım izledik: azalt, yeniden kullan ve üret. Plan, tek bir konuttan yapı bloğuna ve mahalleye kadar her ölçekte çalışıyor ve enerji hesaplarıyla desteklenen bütünleşik bir iklim konseptine dayanıyor.",
          ],
        ],
      },
      {
        title: ["My part", "Mijn bijdrage", "Benim katkım"],
        text: [
          [
            "I designed the urban plan, the ventilation principle, the heating system, the solar panels and the insulation improvements. I analysed the site and the existing building, made the renders and the Revit model with its floor plans and drawings, and helped calculate the new energy performance.",
            "Ik ontwierp het stedenbouwkundig plan, het ventilatieprincipe, het verwarmingssysteem, de zonnepanelen en de verbeterde isolatie. Ik analyseerde de omgeving en het bestaande gebouw, maakte de renders en het Revit-model met plattegronden en tekeningen, en hielp de nieuwe energieprestatie te berekenen.",
            "Kentsel planı, havalandırma ilkesini, ısıtma sistemini, güneş panellerini ve yalıtım iyileştirmelerini tasarladım. Çevreyi ve mevcut binayı analiz ettim, renderları ve kat planlarıyla çizimleri içeren Revit modelini hazırladım, yeni enerji performansının hesaplanmasına yardımcı oldum.",
          ],
        ],
      },
    ],
  },
  {
    category: "sustainability",
    route: "projects_sum.html",
    image: "assets/projects/sum/cover.jpg",
    tag: [
      "Solar Decathlon Europe",
      "Solar Decathlon Europe",
      "Solar Decathlon Europe",
    ],
    title: "Symbiotic Urban Movement",
    description: experience[1].description,
    links: [
      [
        "article",
        "https://www.tudelft.nl/en/2022/tu-delft/tu-delft-students-impress-in-competition-with-sustainable-solution-for-tenement-flats",
      ],
    ],
    facts: [
      [
        "role",
        [
          "Climate Systems Engineer",
          "Engineer klimaatsystemen",
          "İklimlendirme sistemleri mühendisi",
        ],
      ],
      [
        "date",
        [
          "June 2021 – June 2022",
          "Juni 2021 – juni 2022",
          "Haziran 2021 – Haziran 2022",
        ],
      ],
      [
        "team",
        [
          "SUM, TU Delft student team",
          "SUM, studententeam van de TU Delft",
          "SUM, TU Delft öğrenci ekibi",
        ],
      ],
      [
        "result",
        [
          "Joint third prize, Solar Decathlon Europe 21/22",
          "Gedeelde derde prijs, Solar Decathlon Europe 21/22",
          "Üçüncülük ödülü (paylaşılan), Solar Decathlon Europe 21/22",
        ],
      ],
    ],
    sections: [
      {
        title: ["The project", "Het project", "Proje"],
        text: [
          [
            "The Netherlands has about 847,000 homes in ageing walk-up flats, known as portiekflats. SUM is a plan to make them sustainable without tearing them down: renovate the existing block, add two new floors of housing on top, and turn the ground floor into a shared space for the neighbourhood.",
            "Nederland telt ongeveer 847.000 woningen in verouderde portiekflats. SUM is een plan om die te verduurzamen zonder ze te slopen: renoveer het bestaande blok, zet er twee nieuwe woonlagen bovenop en maak van de begane grond een gedeelde plek voor de buurt.",
            "Hollanda’da “portiekflat” denilen eskimiş, asansörsüz apartmanlarda yaklaşık 847.000 konut bulunuyor. SUM, bunları yıkmadan sürdürülebilir hâle getirme planı: mevcut bloğu yenilemek, üzerine iki yeni konut katı eklemek ve zemin katı mahalle için ortak bir alana dönüştürmek.",
          ],
          [
            "Old and new help each other. The top-up produces more energy than it needs and shares solar power and rainwater with the homes below. A new insulated façade holds the pipes for the installations.",
            "Oud en nieuw helpen elkaar. De optopping wekt meer energie op dan ze nodig heeft en deelt zonnestroom en regenwater met de woningen eronder. In een nieuwe, geïsoleerde gevel lopen de leidingen van de installaties.",
            "Eski ve yeni birbirini destekliyor. Eklenen katlar ihtiyaçlarından fazla enerji üretiyor, güneş enerjisini ve yağmur suyunu alttaki konutlarla paylaşıyor. Tesisat boruları yeni, yalıtımlı cephenin içinden geçiyor.",
          ],
        ],
      },
      {
        title: ["My part", "Mijn bijdrage", "Benim katkım"],
        text: [
          [
            "I joined the team for a year as a climate systems engineer and designed climate systems for the competition entry. I was also the team’s contest champion for ventilation.",
            "Ik zat een jaar in het team als engineer klimaatsystemen en ontwierp klimaatsystemen voor de wedstrijdinzending. Ook was ik binnen het team ‘contest champion’ voor ventilatie.",
            "Ekipte bir yıl boyunca iklimlendirme sistemleri mühendisi olarak yer aldım ve yarışma projesi için iklimlendirme sistemleri tasarladım. Ayrıca ekibin havalandırma alanındaki yarışma sorumlusuydum (contest champion).",
          ],
        ],
      },
      {
        title: ["The competition", "De wedstrijd", "Yarışma"],
        text: [
          [
            "The team built a prototype at The Green Village in Delft, took it apart and rebuilt it in Wuppertal, Germany, for the 2022 final of Solar Decathlon Europe. SUM shared third prize overall with team AuRA from Grenoble. It came first for affordability and viability, second for energy performance and third for both sustainability and urban mobility.",
            "Het team bouwde een prototype op The Green Village in Delft, haalde het uit elkaar en bouwde het in Wuppertal weer op voor de finale van Solar Decathlon Europe in 2022. SUM deelde de derde prijs in het eindklassement met team AuRA uit Grenoble. Het werd eerste op betaalbaarheid en haalbaarheid, tweede op energieprestatie en derde op zowel duurzaamheid als stedelijke mobiliteit.",
            "Ekip, Delft’teki The Green Village’da bir prototip inşa etti, onu söküp Solar Decathlon Europe’un 2022 finali için Almanya’nın Wuppertal kentinde yeniden kurdu. SUM, genel sıralamada üçüncülük ödülünü Grenoble’dan AuRA ekibiyle paylaştı. Ekonomiklik ve uygulanabilirlikte birinci, enerji performansında ikinci, sürdürülebilirlik ve kentsel hareketlilikte üçüncü oldu.",
          ],
        ],
      },
    ],
  },
  {
    category: "architecture",
    route: "projects_extreme.html",
    image: "assets/projects/extreme/cover.jpg",
    tag: [
      "Climate-responsive design",
      "Klimaatbewust ontwerp",
      "İklime duyarlı tasarım",
    ],
    title: ["Azraq Camp School", "School in kamp Azraq", "Azrak Kampı Okulu"],
    description: [
      "A school design for the Azraq refugee camp in Jordan, developed around the local climate, limited resources and the needs of children.",
      "Een schoolontwerp voor het vluchtelingenkamp Azraq in Jordanië, afgestemd op het plaatselijke klimaat, schaarse middelen en de behoeften van kinderen.",
      "Ürdün’deki Azrak mülteci kampı için yerel iklimi, sınırlı kaynakları ve çocukların ihtiyaçlarını dikkate alan bir okul tasarımı.",
    ],

    facts: [
      [
        "course",
        [
          "EXTREME Technology, MSc elective, 15 ECTS, TU Delft",
          "EXTREME Technology, MSc-keuzevak, 15 ECTS, TU Delft",
          "EXTREME Technology, yüksek lisans seçmeli dersi, 15 AKTS, TU Delft",
        ],
      ],
      ["date", ["June 2022", "Juni 2022", "Haziran 2022"]],
      ["size", "200+ m²"],
      ["team", ["Individual project", "Individueel project", "Bireysel proje"]],
    ],
    sections: [
      {
        title: ["The assignment", "De opgave", "Görev"],
        text: [
          [
            "EXTREME is about integral design in extreme environments, where every technical and architectural choice counts. This edition was dedicated to a school for the Azraq refugee camp in Jordan. The aid organisation CARE helped us understand the local situation.",
            "EXTREME draait om integraal ontwerpen in extreme omgevingen, waar elke technische en architectonische keuze telt. Deze editie stond in het teken van een school voor het vluchtelingenkamp Azraq in Jordanië. Hulporganisatie CARE hielp ons de lokale situatie te begrijpen.",
            "EXTREME, her teknik ve mimari kararın önem taşıdığı zorlu ortamlarda bütünleşik tasarımı konu alıyor. Bu dönem, Ürdün’deki Azrak mülteci kampı için bir okula ayrılmıştı. Yardım kuruluşu CARE, yerel durumu anlamamıza yardımcı oldu.",
          ],
        ],
        images: [
          [
            "assets/projects/extreme/gallery/urban map.png",
            [
              "The school between the villages of the camp",
              "De school tussen de dorpen van het kamp",
              "Kampın köyleri arasındaki okul",
            ],
          ],
        ],
      },
      {
        title: ["The design", "Het ontwerp", "Tasarım"],
        text: [
          [
            "I looked for solutions to the extreme climate and the limited resources, and above all for the social needs of the children.",
            "Ik zocht oplossingen voor het extreme klimaat en de schaarse middelen, en vooral voor de sociale behoeften van de kinderen.",
            "Aşırı iklime ve kısıtlı kaynaklara, en önemlisi de çocukların sosyal ihtiyaçlarına çözümler aradım.",
          ],
          [
            "The classrooms lie around a courtyard with trees and flowers, with a canopy for shade along the edge. The school also has an event hall, a canteen, a first aid room, showers and a laundry room.",
            "De klaslokalen liggen rond een binnentuin met bomen en bloemen, met langs de rand een overkapping voor schaduw. De school heeft ook een evenementenzaal, een kantine, een EHBO-ruimte, douches en een wasruimte.",
            "Derslikler, ağaçlı ve çiçekli bir avlunun çevresinde yer alıyor; avlunun kenarında gölge sağlayan bir örtü var. Okulda ayrıca etkinlik salonu, kantin, ilk yardım odası, duşlar ve çamaşır odası bulunuyor.",
          ],
        ],
        images: [
          [
            "assets/projects/extreme/gallery/1_5 - Photo.png",
            [
              "The courtyard and its canopy",
              "De binnentuin met overkapping",
              "Avlu ve gölgelik",
            ],
          ],
          [
            "assets/projects/extreme/gallery/1_9 - Ph3oto.png",
            ["The entrance", "De ingang", "Giriş"],
          ],
          [
            "assets/projects/extreme/gallery/1_2 - Photo.png",
            ["A classroom", "Een klaslokaal", "Bir derslik"],
          ],
          [
            "assets/projects/extreme/gallery/floorplan.png",
            ["Floor plan", "Plattegrond", "Kat planı"],
          ],
          [
            "assets/projects/extreme/gallery/section2.png",
            [
              "Elevations and section",
              "Gevels en doorsnede",
              "Görünüşler ve kesit",
            ],
          ],
        ],
      },
      {
        title: ["How it’s built", "Hoe het is gebouwd", "Nasıl inşa ediliyor"],
        text: [
          [
            "The thick outer walls are filled with sandbags and held in place by rope and a light steel frame of interlocking parts. Metal cladding protects the outside, and wood or green panels finish the inside. Steel pegs anchor the building in the sand.",
            "De dikke buitenmuren zijn gevuld met zandzakken, op hun plek gehouden door touw en een licht stalen frame van in elkaar grijpende delen. Metalen platen beschermen de buitenkant en de binnenkant is afgewerkt met hout of groene panelen. Stalen pennen verankeren het gebouw in het zand.",
            "Kalın dış duvarlar kum torbalarıyla dolu; torbaları halat ve birbirine geçen parçalardan oluşan hafif bir çelik çerçeve tutuyor. Dışını metal kaplama koruyor, içi ahşap veya yeşil panellerle tamamlanıyor. Çelik kazıklar binayı kuma sabitliyor.",
          ],
        ],
        images: [
          [
            "assets/projects/extreme/gallery/alldetails.png",
            ["Construction details", "Bouwkundige details", "Yapı detayları"],
          ],
        ],
      },
    ],
  },
  {
    category: "architecture",
    route: "projects_on6.html",
    image: "assets/projects/on6/cover.jpg",
    tag: ["BSc design project", "BSc-ontwerpproject", "Lisans tasarım projesi"],
    title: [
      "SC010 Sports College",
      "SC010 Sporthogeschool",
      "SC010 Spor Yüksekokulu",
    ],
    description: [
      "A sports college concept in Rotterdam developed as a TU Delft undergraduate design project, with studies in building physics and structural design.",
      "Een sporthogeschool in Rotterdam, uitgewerkt als bachelorontwerpproject aan de TU Delft met studies naar bouwfysica en constructie.",
      "TU Delft lisans tasarım projesi kapsamında Rotterdam’da geliştirilen, yapı fiziği ve taşıyıcı sistem çalışmaları içeren bir spor yüksekokulu tasarımı.",
    ],
    links: [
      ["poster", "assets/projects/on6/documents/poster_do.pdf"],
      [
        "physics",
        "assets/projects/on6/documents/5419123_EdaAkaltun_BK6ON6_KOverslag.pdf",
      ],
      [
        "structure",
        "assets/projects/on6/documents/5419123_EdaAkaltun_BK6ON6_DCverslag.pdf",
      ],
    ],

    facts: [
      [
        "course",
        [
          "BK6ON6, BSc graduation project, TU Delft",
          "BK6ON6, bachelor-eindproject, TU Delft",
          "BK6ON6, lisans bitirme projesi, TU Delft",
        ],
      ],
      ["date", ["June 2021", "Juni 2021", "Haziran 2021"]],
      ["team", ["Individual project", "Individueel project", "Bireysel proje"]],
      ["supervisors", "Suzana Milinovic, Bjorn Peters, Dirk Visser"],
    ],
    sections: [
      {
        title: ["The design", "Het ontwerp", "Tasarım"],
        text: [
          [
            "The college combines classrooms, a lecture hall and a media library with sports halls, a climbing wall and a restaurant. An old railway line along the site is kept and turned into a running track.",
            "De hogeschool combineert klaslokalen, een collegezaal en een mediatheek met sportzalen, een klimwand en een restaurant. Een oude spoorlijn langs de locatie blijft behouden en wordt een renbaan.",
            "Yüksekokul; derslikleri, bir amfiyi ve medya kütüphanesini spor salonları, tırmanma duvarı ve restoranla bir araya getiriyor. Alan boyunca uzanan eski demiryolu hattı korunarak koşu pistine dönüştürülüyor.",
          ],
          [
            "The school part has a brick façade. The sports halls get a mirrored façade that leans outwards.",
            "Het schoolgedeelte heeft een gevel van metselwerk. De sportzalen krijgen een spiegelende gevel die naar buiten helt.",
            "Okul bölümünün cephesi tuğla. Spor salonlarının ise dışa doğru eğilen, yansıtıcı bir cephesi var.",
          ],
        ],
        images: [
          [
            "assets/projects/on6/gallery/aerial.jpg",
            [
              "Ground floor and surroundings",
              "Begane grond en omgeving",
              "Zemin kat ve çevresi",
            ],
          ],
          [
            "assets/projects/on6/gallery/north-west.jpg",
            [
              "View from the north-west",
              "Aanzicht vanuit het noordwesten",
              "Kuzeybatıdan görünüm",
            ],
          ],
          [
            "assets/projects/on6/gallery/north.jpg",
            [
              "View from the north",
              "Aanzicht vanuit het noorden",
              "Kuzeyden görünüm",
            ],
          ],
          [
            "assets/projects/on6/gallery/interior.jpg",
            [
              "Inside, with the restaurant at the back",
              "Het interieur, met achterin het restaurant",
              "İç mekân, arkada restoran",
            ],
          ],
          [
            "assets/projects/on6/gallery/facade.jpg",
            ["Façade fragment", "Gevelfragment", "Cephe kesiti"],
          ],
        ],
      },
      {
        title: ["Climate", "Klimaat", "İklim"],
        text: [
          [
            "The running track also works as a wind tunnel that leads the south-westerly wind to the heart of the building. A pond there cools the incoming air by evaporation. Rainwater is collected and used to flush the toilets.",
            "De renbaan werkt ook als windtunnel, die de zuidwestenwind naar het hart van het gebouw leidt. Een vijver koelt daar de binnenkomende lucht door verdamping. Regenwater wordt opgevangen en gebruikt om de toiletten door te spoelen.",
            "Koşu pisti aynı zamanda güneybatı rüzgârını binanın kalbine yönlendiren bir rüzgâr tüneli olarak çalışıyor. Buradaki gölet, gelen havayı buharlaşma yoluyla serinletiyor. Yağmur suyu toplanıp tuvaletlerde kullanılıyor.",
          ],
          [
            "The green roof carries solar panels and solar water heaters. I also worked out the daylight, reverberation, heating and ventilation, which you can find in the building physics report.",
            "Op het groene dak liggen zonnepanelen en zonneboilers. Ook daglicht, nagalm, warmtebehoefte en ventilatie heb ik uitgewerkt; die staan in het verslag bouwfysica.",
            "Yeşil çatıda güneş panelleri ve güneş enerjili su ısıtıcıları var. Gün ışığı, yankılanma, ısıtma ve havalandırmayı da hesapladım; bunlar yapı fiziği raporunda.",
          ],
        ],
        images: [
          [
            "assets/projects/on6/gallery/climate-section.jpg",
            [
              "Section with the climate concept",
              "Doorsnede met het klimaatconcept",
              "İklim konseptini gösteren kesit",
            ],
          ],
          [
            "assets/projects/on6/gallery/heart.jpg",
            [
              "The pond in the heart of the building",
              "De vijver in het hart van het gebouw",
              "Binanın kalbindeki gölet",
            ],
          ],
        ],
      },
      {
        title: ["Structure", "Constructie", "Taşıyıcı sistem"],
        text: [
          [
            "A repeating steel grid with hollow-core floors keeps the rooms flexible, so they can take on other functions later. Castellated beams span the sports halls, up to 24.5 metres, and let the ducts pass through their openings.",
            "Een herhalend stalen grid met kanaalplaatvloeren houdt de ruimtes flexibel, zodat ze later een andere functie kunnen krijgen. Raatliggers overspannen de sportzalen, tot 24,5 meter, en laten de installaties door hun openingen lopen.",
            "Boşluklu döşemeli, tekrar eden çelik ızgara mekânları esnek tutuyor; böylece ileride başka işlevler üstlenebiliyorlar. Petek kirişler spor salonlarında 24,5 metreye kadar açıklık geçiyor ve tesisat kanalları açıklıklarından ilerliyor.",
          ],
        ],
        images: [
          [
            "assets/projects/on6/gallery/structure.jpg",
            [
              "The structure, floor by floor",
              "De constructie per verdieping",
              "Kat kat taşıyıcı sistem",
            ],
          ],
        ],
      },
    ],
  },
  {
    category: "product",
    route: "projects_bucky.html",
    image: "assets/projects/bucky/cover.jpg",
    tag: ["Façade design", "Gevelontwerp", "Cephe tasarımı"],
    title: "Parshade · Bucky Lab",
    links: [
      ["poster", "assets/projects/bucky/documents/Poster parshade.pdf"],
      [
        "report",
        "assets/projects/bucky/documents/Buckylab Design_Definitive Report_Eda Akaltun_Oscar Chantrel_Laura Romano_Cedric Spijksma.pdf",
      ],
      ["video", "https://www.youtube.com/watch?v=7b6mIpysgOE"],
    ],

    description: [
      "Sun shading made of particles that flow in and out of a double-glazed cavity, for curved glass façades that ordinary blinds don’t fit. A Bucky Lab project with a working prototype.",
      "Zonwering van korrels die in en uit een glazen spouw stromen, voor gebogen glasgevels waar gewone zonwering niet op past. Een Bucky Lab-project met een werkend prototype.",
      "Sıradan güneşliklerin uymadığı kavisli cam cepheler için, cam boşluğuna dolup boşalan taneciklerden oluşan güneş kontrolü. Çalışan prototipi olan bir Bucky Lab projesi.",
    ],
    facts: [
      [
        "course",
        [
          "Bucky Lab Design (AR1B011), MSc Building Technology, TU Delft",
          "Bucky Lab Design (AR1B011), MSc Building Technology, TU Delft",
          "Bucky Lab Design (AR1B011), Yapı Teknolojisi yüksek lisansı, TU Delft",
        ],
      ],
      ["date", "2021–2022"],
      ["team", "Oscar Chantrel, Laura Romano, Cedric Spijksma, Eda Akaltun"],
      ["supervisors", "Marcel Bilow, Nadia Remmerswaal"],
    ],
    sections: [
      {
        title: ["The problem", "Het probleem", "Sorun"],
        text: [
          [
            "Glass façades that bend in several directions are becoming more popular, but there is hardly any sun shading that fits them. Solid screens can’t follow the shape. Loose particles can.",
            "Glasgevels die in meerdere richtingen buigen worden steeds populairder, maar er is nauwelijks zonwering die erop past. Vaste schermen kunnen de vorm niet volgen. Losse korrels wel.",
            "Birden fazla yönde kıvrılan cam cepheler giderek yaygınlaşıyor, ancak bunlara uyan güneş kontrolü neredeyse yok. Sert paneller bu biçimi izleyemiyor, gevşek tanecikler ise izleyebiliyor.",
          ],
        ],
        images: [
          [
            "assets/projects/bucky/gallery/facade-open.jpg",
            [
              "Open: the particles are in storage",
              "Open: de korrels zitten in de opslag",
              "Açık: tanecikler depoda",
            ],
          ],
          [
            "assets/projects/bucky/gallery/facade-partly.jpg",
            [
              "Partly closed: each panel works on its own",
              "Deels gesloten: elk paneel werkt apart",
              "Kısmen kapalı: her panel ayrı çalışıyor",
            ],
          ],
          [
            "assets/projects/bucky/gallery/facade-closed.jpg",
            [
              "Closed: every panel is filled",
              "Gesloten: alle panelen zijn gevuld",
              "Kapalı: tüm paneller dolu",
            ],
          ],
          [
            "assets/projects/bucky/gallery/facade-close-up.jpg",
            [
              "The filled panels up close",
              "De gevulde panelen van dichtbij",
              "Dolu paneller yakından",
            ],
          ],
        ],
      },
      {
        title: [
          "How Parshade works",
          "Hoe Parshade werkt",
          "Parshade nasıl çalışıyor",
        ],
        text: [
          [
            "Parshade is short for particular shade. Compressed air blows particles from a storage unit, through the spider that holds the glass, into the cavity between the panes. Suction brings them back. When open, the shading is out of sight. When closed, it adds insulation, and the particles can be coloured to match the building.",
            "Parshade is een afkorting van ‘particular shade’. Perslucht blaast korrels vanuit een opslag, door de spider die het glas vasthoudt, in de spouw tussen de ruiten. Met zuigkracht gaan ze weer terug. Geopend is de zonwering uit het zicht. Gesloten isoleert ze extra, en de korrels kunnen een kleur krijgen die bij het gebouw past.",
            "Parshade, “particular shade” ifadesinin kısaltması. Basınçlı hava, tanecikleri depodan camı tutan örümcek bağlantının içinden geçirerek camlar arasındaki boşluğa üflüyor; emişle geri alınıyorlar. Açıkken güneşlik görünmüyor. Kapalıyken ek yalıtım sağlıyor ve tanecikler binaya uygun renkte olabiliyor.",
          ],
        ],
        images: [
          [
            "assets/projects/bucky/gallery/section.jpg",
            [
              "The route of the particles",
              "De route van de korrels",
              "Taneciklerin izlediği yol",
            ],
          ],
          [
            "assets/projects/bucky/gallery/exploded.jpg",
            [
              "All parts of the prototype",
              "Alle onderdelen van het prototype",
              "Prototipin tüm parçaları",
            ],
          ],
        ],
      },
      {
        title: ["Testing", "Testen", "Denemeler"],
        text: [
          [
            "We first tried three ways to move the particles: pushing them up, letting them slide down and blowing them through tubes. The tubes worked best. In the first spiders the particles still got stuck in the corners, so we made the channels wider and rounded them off.",
            "We probeerden eerst drie manieren om de korrels te verplaatsen: omhoog duwen, naar beneden laten glijden en door buizen blazen. De buizen werkten het best. In de eerste spiders bleven de korrels nog in de hoeken steken, dus maakten we de kanalen breder en ronder.",
            "Önce tanecikleri taşımanın üç yolunu denedik: yukarı itmek, aşağı kaydırmak ve borulardan üflemek. En iyi sonucu borular verdi. İlk örümcek bağlantılarda tanecikler hâlâ köşelere takılıyordu; bu yüzden kanalları genişletip yuvarlattık.",
          ],
        ],
        images: [
          [
            "assets/projects/bucky/gallery/spider-tests.jpg",
            [
              "Two test versions of the spider",
              "Twee testversies van de spider",
              "Örümcek bağlantının iki deneme sürümü",
            ],
          ],
          [
            "assets/projects/bucky/gallery/particles.jpg",
            [
              "Polystyrene particles in the storage",
              "Korrels van polystyreen in de opslag",
              "Depodaki polistiren tanecikler",
            ],
          ],
        ],
      },
      {
        title: ["The prototype", "Het prototype", "Prototip"],
        text: [
          [
            "We built and tested a 600 × 600 mm prototype, which you can see working in the video. The cavity fills in a few seconds, faster than we expected. It doesn’t always fill or empty completely yet, so the air inlets need more work.",
            "We bouwden en testten een prototype van 600 × 600 mm; in de video zie je het werken. De spouw vult zich in een paar seconden, sneller dan we hadden verwacht. Hij loopt nog niet altijd helemaal vol of leeg, dus de luchtinlaten moeten beter.",
            "600 × 600 mm boyutunda bir prototip yapıp test ettik; çalışmasını videoda görebilirsiniz. Boşluk birkaç saniyede doluyor, beklediğimizden daha hızlı. Henüz her zaman tamamen dolup boşalmıyor; hava girişlerinin geliştirilmesi gerekiyor.",
          ],
          [
            "In a real building the panes could be up to 3 metres, with a metal structure instead of wood.",
            "In een echt gebouw kunnen de ruiten tot 3 meter groot zijn, met een constructie van metaal in plaats van hout.",
            "Gerçek bir binada camlar 3 metreye kadar çıkabilir ve taşıyıcı yapı ahşap yerine metal olur.",
          ],
        ],
        images: [
          [
            "assets/projects/bucky/gallery/prototype.jpg",
            [
              "The finished prototype",
              "Het voltooide prototype",
              "Tamamlanan prototip",
            ],
          ],
          [
            "assets/projects/bucky/gallery/spider-detail.jpg",
            [
              "The spider that holds the glass",
              "De spider die het glas vasthoudt",
              "Camı tutan örümcek bağlantı",
            ],
          ],
        ],
      },
    ],
  },
  {
    category: "code",
    tag: ["Spatial computing", "Ruimtelijk rekenen", "Mekânsal hesaplama"],
    title: "Project Apidae",

    route: "projects_apidae.html",
    image: "assets/projects/apidae/gallery/render-garden.jpg",
    description: [
      "A housing complex in Rotterdam shaped by scripts instead of by hand. In a team of three, we used Python, topoGenesis and Grasshopper to let 210 homes and their shared spaces grow into the best spots on the site.",
      "Een wooncomplex in Rotterdam dat door scripts is gevormd in plaats van met de hand. Met een team van drie lieten we met Python, topoGenesis en Grasshopper 210 woningen en hun gedeelde ruimtes naar de beste plekken op de kavel groeien.",
      "Rotterdam’da elle değil, betiklerle şekillenen bir konut kompleksi. Üç kişilik ekibimizle Python, topoGenesis ve Grasshopper kullanarak 210 konutun ve ortak alanların arsadaki en uygun yerlere doğru büyümesini sağladık.",
    ],
    links: [
      ["reference", "https://edaakaltun.github.io/project_apidae/"],
      ["github", "https://github.com/EdaAkaltun/project_apidae"],
    ],
    facts: [
      [
        "course",
        [
          "Minor Spatial Computing in Architectural Design, TU Delft",
          "Minor Spatial Computing in Architectural Design, TU Delft",
          "Spatial Computing in Architectural Design yan dalı, TU Delft",
        ],
      ],
      ["date", "2020–2021"],
      ["team", "Maartje Damen, Siebren Meines, Eda Akaltun"],
      ["supervisors", "Pirouz Nourian, Hans Hoogenboom, Shervin Azadi"],
    ],
    sections: [
      {
        title: ["The idea", "Het idee", "Fikir"],
        text: [
          [
            "Apidae is a family of bees. A beehive is communal, every bee has its own task, and its shape follows from what works best. We wanted a building that comes about in the same way: design choices backed by calculations, with room left for the designer’s own judgement.",
            "Apidae is een bijenfamilie. Een bijenkorf is gemeenschappelijk, elke bij heeft een eigen taak en de vorm volgt uit wat het beste werkt. Wij wilden een gebouw dat op dezelfde manier ontstaat: ontwerpkeuzes onderbouwd met berekeningen, met ruimte voor het oordeel van de ontwerper.",
            "Apidae bir arı familyasıdır. Kovan ortak bir yaşam alanıdır, her arının kendi görevi vardır ve biçimi en iyi işleyen düzenden doğar. Biz de aynı şekilde ortaya çıkan bir bina istedik: hesaplamalara dayanan, ama tasarımcının kendi kararlarına da yer bırakan tasarım seçimleri.",
          ],
          [
            "The assignment was a live-work-play complex on the block between Vijverhofstraat, Zomerhofstraat, Schoterbosstraat and Teilingerstraat in Rotterdam: 80 student homes, 100 starter homes and 30 assisted living units, together with shared and public spaces such as a library, a gym, workshops and a café. At least 30% of the plot had to be green.",
            "De opgave was een complex om te wonen, werken en ontspannen in het blok tussen de Vijverhofstraat, Zomerhofstraat, Schoterbosstraat en Teilingerstraat in Rotterdam: 80 studentenwoningen, 100 starterswoningen en 30 woningen met begeleiding, samen met gedeelde en openbare ruimtes zoals een bibliotheek, een gym, werkplaatsen en een café. Minstens 30% van de kavel moest groen zijn.",
            "Görev, Rotterdam’da Vijverhofstraat, Zomerhofstraat, Schoterbosstraat ve Teilingerstraat arasındaki adada yaşama, çalışma ve eğlenceyi birleştiren bir kompleksti: 80 öğrenci konutu, 100 başlangıç konutu ve 30 destekli yaşam birimi; ayrıca kütüphane, spor salonu, atölyeler ve kafe gibi ortak ve kamusal alanlar. Arsanın en az %30’u yeşil olmalıydı.",
          ],
        ],
      },
      {
        title: [
          "1. Measuring the site",
          "1. De kavel doormeten",
          "1. Arsayı ölçmek",
        ],
        text: [
          [
            "We filled the plot with voxels, small cubes of 1.8 metres. For each one, our scripts calculated sunlight, sky view, quietness and the distance to the entrances.",
            "We vulden de kavel met voxels, kubusjes van 1,8 meter. Voor elke voxel berekenden onze scripts het zonlicht, het zicht op de hemel, de rust en de afstand tot de ingangen.",
            "Arsayı voksellerle, yani 1,8 metrelik küçük küplerle doldurduk. Betiklerimiz her biri için güneş ışığını, gökyüzü görüşünü, sessizliği ve girişlere uzaklığı hesapladı.",
          ],
        ],
        images: [
          [
            "assets/projects/apidae/gallery/sun-access.jpg",
            ["Sun access", "Zonlicht", "Güneş erişimi"],
          ],
          [
            "assets/projects/apidae/gallery/quietness.jpg",
            ["Street noise", "Straatgeluid", "Sokak gürültüsü"],
          ],
        ],
      },
      {
        title: [
          "2. Carving out the envelope",
          "2. Het volume uitsnijden",
          "2. Hacmi oymak",
        ],
        text: [
          [
            "Voxels that would cast too much shadow on the neighbours or block too much of their sky were removed. The least valuable 30% of the plot became the garden.",
            "Voxels die te veel schaduw op de buren zouden werpen of te veel van hun hemel zouden blokkeren, haalden we weg. De minst waardevolle 30% van de kavel werd de tuin.",
            "Komşulara fazla gölge düşürecek ya da gökyüzünü fazla kapatacak vokselleri çıkardık. Arsanın en az değerli %30’u bahçeye ayrıldı.",
          ],
        ],
        images: [
          [
            "assets/projects/apidae/gallery/full-lattice.jpg",
            [
              "Everything that fits on the plot",
              "Alles wat op de kavel past",
              "Arsaya sığan her şey",
            ],
          ],
          [
            "assets/projects/apidae/gallery/shadow-envelope.jpg",
            [
              "After removing voxels that block sun and sky",
              "Na het weghalen van voxels die zon en hemel blokkeren",
              "Güneşi ve gökyüzünü kapatan vokseller çıkarıldıktan sonra",
            ],
          ],
          [
            "assets/projects/apidae/gallery/available-lattice.jpg",
            [
              "After making room for the garden",
              "Nadat er ruimte is gemaakt voor de tuin",
              "Bahçeye yer açıldıktan sonra",
            ],
          ],
        ],
      },
      {
        title: [
          "3. Letting the building grow",
          "3. Het gebouw laten groeien",
          "3. Binayı büyütmek",
        ],
        text: [
          [
            "Every function became an agent with its own wishes. Student homes, the library or the gym each grow voxel by voxel towards the places that suit them best, and swap poor voxels for better ones until they reach the required size. The final simulation ran for 2,500 steps.",
            "Elke functie werd een agent met eigen wensen. Studentenwoningen, de bibliotheek of de gym groeien voxel voor voxel naar de plekken die het beste bij ze passen en ruilen slechte voxels in voor betere, tot ze de gevraagde grootte hebben. De laatste simulatie telde 2.500 stappen.",
            "Her işlev, kendi istekleri olan bir etmene dönüştü. Öğrenci konutları, kütüphane ya da spor salonu kendilerine en uygun yerlere doğru voksel voksel büyüyor ve istenen boyuta ulaşana kadar kötü vokselleri daha iyileriyle değiştiriyor. Son simülasyon 2.500 adım sürdü.",
          ],
        ],
        images: [
          [
            "assets/projects/apidae/gallery/growth-0.jpg",
            ["Step 0", "Stap 0", "Adım 0"],
          ],
          [
            "assets/projects/apidae/gallery/growth-500.jpg",
            ["Step 500", "Stap 500", "Adım 500"],
          ],
          [
            "assets/projects/apidae/gallery/growth-2500.jpg",
            ["Step 2,500", "Stap 2.500", "Adım 2.500"],
          ],
        ],
      },
      {
        title: [
          "4. From voxels to architecture",
          "4. Van voxels naar architectuur",
          "4. Voksellerden mimariye",
        ],
        text: [
          [
            "To turn the voxels into façades, we made our own Grasshopper script. It cuts a façade module into 152 pieces and sorts and exports them, so a new set of tiles takes far less manual work.",
            "Om van de voxels gevels te maken, schreven we een eigen Grasshopper-script. Het snijdt een gevelmodule in 152 stukken, sorteert ze en exporteert ze, zodat een nieuwe set tegels veel minder handwerk kost.",
            "Vokselleri cephelere dönüştürmek için kendi Grasshopper betiğimizi yazdık. Betik bir cephe modülünü 152 parçaya bölüyor, sıralıyor ve dışa aktarıyor; böylece yeni bir karo seti çok daha az el emeği gerektiriyor.",
          ],
        ],
        images: [
          [
            "assets/projects/apidae/gallery/render-street.jpg",
            ["Street side", "Straatzijde", "Sokak cephesi"],
          ],
          [
            "assets/projects/apidae/gallery/render-roof.jpg",
            [
              "Balconies and green roofs",
              "Balkons en groene daken",
              "Balkonlar ve yeşil çatılar",
            ],
          ],
          [
            "assets/projects/apidae/gallery/render-park.jpg",
            ["The garden", "De tuin", "Bahçe"],
          ],
        ],
      },
      {
        title: [
          "What we would improve",
          "Wat we zouden verbeteren",
          "Neyi geliştirirdik",
        ],
        text: [
          [
            "The spaces don’t attract each other yet: they end up side by side because they like the same spots. The corridors blocked the growth, so we left them out of the final simulation. Generating them afterwards would work better.",
            "De ruimtes trekken elkaar nog niet aan: ze belanden naast elkaar omdat ze dezelfde plekken prettig vinden. De gangen blokkeerden de groei, dus die lieten we weg uit de laatste simulatie. Ze achteraf genereren zou beter werken.",
            "Mekânlar henüz birbirini çekmiyor; aynı yerleri sevdikleri için yan yana geliyorlar. Koridorlar büyümeyi engellediği için onları son simülasyonun dışında bıraktık. Koridorları sonradan oluşturmak daha iyi olurdu.",
          ],
        ],
      },
    ],
  },
  {
    category: "code",
    tag: [
      "Computational design",
      "Computationeel ontwerp",
      "Hesaplamalı tasarım",
    ],
    title: [
      "MIEV Mobility Hub Location Generator",
      "MIEV-locatiegenerator voor mobiliteitshubs",
      "MIEV Ulaşım Aktarma Merkezi Konum Aracı",
    ],
    description: [
      "A Python project that compares mobility hub locations using OpenStreetMap, walking distances, travel times and points of interest.",
      "Een Python-project dat locaties voor mobiliteitshubs vergelijkt met OpenStreetMap, loopafstanden, reistijden en voorzieningen.",
      "OpenStreetMap, yürüme mesafeleri, yolculuk süreleri ve ilgi noktalarıyla ulaşım aktarma merkezi konumlarını karşılaştıran bir Python projesi.",
    ],

    route: "projects_miev.html",
    image: "assets/projects/miev/cover.jpg",
    links: [["github", "https://github.com/EdaAkaltun/MIEV"]],
    facts: [
      [
        "course",
        [
          "CORE (AR3B012), MSc Building Technology, TU Delft",
          "CORE (AR3B012), MSc Building Technology, TU Delft",
          "CORE (AR3B012), Yapı Teknolojisi yüksek lisansı, TU Delft",
        ],
      ],
      ["date", ["Autumn 2022", "Najaar 2022", "Sonbahar 2022"]],
      ["software", "Python, OSMnx, NetworkX, GeoPandas, pandas"],
    ],
    sections: [
      {
        title: ["What MIEV is", "Wat MIEV is", "MIEV nedir"],
        text: [
          [
            "MIEV stands for Minimal Infrastructure, Enhanced Vehicle. The idea is a network of hubs with shared cars at the edge of the city centre. I wrote the scripts that answer the first question: where should those hubs go?",
            "MIEV staat voor Minimal Infrastructure, Enhanced Vehicle. Het idee is een netwerk van hubs met deelauto’s aan de rand van de binnenstad. Ik schreef de scripts die de eerste vraag beantwoorden: waar moeten die hubs komen?",
            "MIEV, Minimal Infrastructure, Enhanced Vehicle (asgari altyapı, geliştirilmiş araç) anlamına geliyor. Fikir, şehir merkezinin çevresinde paylaşımlı araçların bulunduğu bir merkezler ağı. İlk soruyu yanıtlayan betikleri ben yazdım: bu merkezler nerede olmalı?",
          ],
          [
            "The test case was the centre of Delft and the kilometre around it. The scripts use OpenStreetMap, so they can be run for other places too.",
            "De test was de binnenstad van Delft met een kilometer eromheen. De scripts gebruiken OpenStreetMap en werken dus ook voor andere plaatsen.",
            "Test alanı, Delft şehir merkezi ve çevresindeki bir kilometrelik bölgeydi. Betikler OpenStreetMap kullandığı için başka yerlerde de çalıştırılabiliyor.",
          ],
        ],
      },
      {
        title: [
          "Comparing every junction",
          "Elk kruispunt vergelijken",
          "Her kavşağı karşılaştırmak",
        ],
        text: [
          [
            "Every junction in the street network is a possible hub. For each one, the scripts calculate the walking time to the centre, the driving time to the nearest of four motorway entrances, and how central it is in the network.",
            "Elk kruispunt in het stratennet is een mogelijke hub. Voor elk punt berekenen de scripts de looptijd naar het centrum, de rijtijd naar de dichtstbijzijnde van vier snelwegopritten en hoe centraal het in het netwerk ligt.",
            "Sokak ağındaki her kavşak olası bir merkez. Betikler her biri için şehir merkezine yürüme süresini, dört otoyol girişinden en yakınına sürüş süresini ve ağ içinde ne kadar merkezi olduğunu hesaplıyor.",
          ],
        ],
        images: [
          [
            "assets/projects/miev/gallery/intersections.jpg",
            [
              "Every junction in the network",
              "Elk kruispunt in het netwerk",
              "Ağdaki tüm kavşaklar",
            ],
          ],
          [
            "assets/projects/miev/gallery/walking-distance.jpg",
            [
              "Walking distance to the centre",
              "Loopafstand tot het centrum",
              "Merkeze yürüme mesafesi",
            ],
          ],
        ],
      },
      {
        title: [
          "Choosing the best spots",
          "De beste plekken kiezen",
          "En iyi yerleri seçmek",
        ],
        text: [
          [
            "A multi-criteria analysis combines the scores. Walking time counts most, then centrality, then the drive to the motorway. The 200 best junctions are shown on the map, and the weights are easy to change.",
            "Een multicriteria-analyse combineert de scores. Looptijd telt het zwaarst, daarna centraliteit en dan de rit naar de snelweg. De 200 beste kruispunten staan op de kaart en de gewichten zijn eenvoudig aan te passen.",
            "Çok ölçütlü bir analiz puanları birleştiriyor. En çok yürüme süresi, ardından merkezilik, sonra da otoyola sürüş süresi ağırlık taşıyor. En iyi 200 kavşak haritada gösteriliyor ve ağırlıklar kolayca değiştirilebiliyor.",
          ],
        ],
        images: [
          [
            "assets/projects/miev/gallery/ranked-nodes.jpg",
            [
              "The 200 highest-scoring junctions",
              "De 200 kruispunten met de hoogste score",
              "En yüksek puanlı 200 kavşak",
            ],
          ],
        ],
      },
      {
        title: ["Sizing a hub", "De grootte van een hub", "Merkezin boyutu"],
        text: [
          [
            "Two more scripts look at the area within 500 metres of a chosen hub: land use, buildings and amenities, and the number of homes. With Delft’s parking standards they estimate how many shared cars could replace private ones. For the first location, with 2,023 houses and 127 apartment buildings, that came to at most 539.",
            "Twee andere scripts bekijken het gebied binnen 500 meter van een gekozen hub: grondgebruik, gebouwen en voorzieningen, en het aantal woningen. Met de parkeernormen van Delft schatten ze hoeveel deelauto’s de privéauto’s kunnen vervangen. Voor de eerste locatie, met 2.023 huizen en 127 appartementengebouwen, waren dat er maximaal 539.",
            "İki betik daha, seçilen bir merkezin 500 metre çevresini inceliyor: arazi kullanımı, binalar, olanaklar ve konut sayısı. Delft’in otopark normlarıyla, özel araçların yerini kaç paylaşımlı aracın alabileceğini tahmin ediyorlar. 2.023 ev ve 127 apartman binası bulunan ilk konum için bu sayı en fazla 539 çıktı.",
          ],
        ],
        images: [
          [
            "assets/projects/miev/gallery/landuse.jpg",
            [
              "Land use around the first hub",
              "Grondgebruik rond de eerste hub",
              "İlk merkezin çevresindeki arazi kullanımı",
            ],
          ],
          [
            "assets/projects/miev/gallery/buildings.jpg",
            ["Buildings", "Gebouwen", "Binalar"],
          ],
          [
            "assets/projects/miev/gallery/amenities.jpg",
            ["Amenities", "Voorzieningen", "Olanaklar"],
          ],
        ],
      },
    ],
  },
];
