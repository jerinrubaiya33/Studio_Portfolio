// Content for the individual service pages (/services/<slug>).
//
// Rules for editing this file:
//  - Describe the service and its Bangladesh context. Do not add claims about
//    Studio DNA (awards, certifications, years, numbers, clients) unless they are true.
//  - `projects` lists project ids from ProjectsData.js. Only link a project when its own
//    description supports the link.
//  - Keep `description` under 160 characters and `title` near 60-70.
//  - Plain data only (no JSX, no imports), because the build script reads this file too.

export const serviceGroups = [
  {
    id: "design",
    name: "Design",
    intro: "Architecture and specialist design coordinated as one system — from first sketch to approval.",
  },
  {
    id: "build",
    name: "Build",
    intro: "Construction, fit-out and delivery executed across varied structural systems with rigorous supervision.",
  },
  {
    id: "supply",
    name: "Supply",
    intro: "Material and product sourcing connected directly to project delivery — local and imported.",
  },
];

export const services = [
  // ------------------------------------------------------------------ DESIGN
  {
    slug: "architectural-design",
    group: "design",
    name: "Architectural Design",
    title: "Architectural Design in Dhaka, Bangladesh | Studio DNA",
    description:
      "Architectural and exterior design for homes, resorts, hospitals, campuses and commercial buildings in Dhaka and across Bangladesh, from concept to detailed drawings.",
    h1: "Architectural Design in Dhaka, Bangladesh",
    lead:
      "Architectural design is where a building's shape, plan, light and material character are decided. Studio DNA designs residential, hospitality, healthcare, institutional, industrial and commercial buildings in Dhaka and across Bangladesh, working from the first concept sketch through to construction drawings.",
    sections: [
      {
        h2: "What architectural design covers",
        items: [
          { h3: "Concept and site planning", text: "Reading the site, its access, orientation, planting and neighbours, then testing massing and layout options against the brief." },
          { h3: "Plans, elevations and exterior design", text: "Floor plans, sections and facades that settle how the building looks from outside and how people move through it." },
          { h3: "Climate-responsive design", text: "Shading, cross-ventilation and daylight strategies suited to Bangladesh's hot, humid, monsoon climate." },
          { h3: "Detailed drawings", text: "Coordinated drawing sets that the structural and services engineers, interior team and builder can all work from." },
        ],
      },
      {
        h2: "Architectural design in Dhaka and beyond",
        paragraphs: [
          "Urban sites in Dhaka are shaped by plot size, road width and the building rules enforced by RAJUK, so a design has to work with setbacks, ground coverage and height limits from the start. Outside the capital the questions change: larger sites, water and landscape, local materials and access.",
          "Studio DNA's portfolio spans both, from a hospital in Dhanmondi and a campus in Purbachal to resort grounds in Narayanganj and an industrial site in Chandpur.",
        ],
      },
    ],
    related: ["structural-design", "authority-approval", "interior-fit-out", "graphics-visualisation", "landscape-construction"],
    projects: ["bangladesh-eye-hospital", "kindergarten-madrassa", "bashanta-bilash", "salton-pharmaceuticals"],
  },
  {
    slug: "structural-design",
    group: "design",
    name: "Structural Design",
    title: "Structural Design in Dhaka, Bangladesh | Studio DNA",
    description:
      "Structural design for foundations, frames and slabs in Dhaka and across Bangladesh, coordinated with the architecture and prepared with reference to the BNBC.",
    h1: "Structural Design in Dhaka, Bangladesh",
    lead:
      "Structural design makes sure a building can carry its loads safely and economically. Studio DNA coordinates structural design with the architecture, so that columns, beams, slabs and foundations support the design intent instead of working against it.",
    sections: [
      {
        h2: "What structural design covers",
        items: [
          { h3: "Foundations and soil", text: "Foundation type follows the soil investigation results, the weight of the building and the condition of neighbouring structures." },
          { h3: "Structural system", text: "Choosing and sizing the frame — columns, beams, slabs, walls or steel members — for the building's use, span and height." },
          { h3: "Loads and codes", text: "Calculations for dead, live, wind and seismic loads, prepared with reference to the Bangladesh National Building Code (BNBC)." },
          { h3: "Structural drawings", text: "Reinforcement and member details that the builder uses on site and that authorities ask for during plan approval." },
        ],
      },
      {
        h2: "Structural design in Bangladesh",
        paragraphs: [
          "Much of Bangladesh sits on soft alluvial deposits in a seismically active region, so soil data and earthquake requirements shape structural decisions strongly. Early coordination with the architect avoids late changes to column grids and spans.",
          "Because Studio DNA also works with RCC and masonry, prefabricated and metal, composite, timber, bamboo and rammed-earth systems, the structure can be chosen to suit the building and then built as drawn.",
        ],
      },
    ],
    related: ["architectural-design", "rcc-masonry-structures", "prefabricated-metal-structures", "authority-approval"],
    projects: [],
  },
  {
    slug: "mechanical-design",
    group: "design",
    name: "Mechanical Design",
    title: "Mechanical Design (MEP) in Dhaka, Bangladesh | Studio DNA",
    description:
      "Mechanical design for lifts, ventilation, pumps and plant rooms in Dhaka and across Bangladesh, planned with the architecture so equipment fits the building.",
    h1: "Mechanical Design in Dhaka, Bangladesh",
    lead:
      "Mechanical design plans the equipment that keeps a building working, beyond air conditioning and plumbing: lifts, mechanical ventilation, pumps and the plant space they need. It is one part of the mechanical, electrical and plumbing (MEP) design that Studio DNA coordinates with the architecture.",
    sections: [
      {
        h2: "What mechanical design covers",
        items: [
          { h3: "Vertical transportation", text: "Lift selection, number and capacity, plus the shaft and machine-room requirements the architecture must accommodate." },
          { h3: "Mechanical ventilation and exhaust", text: "Fresh air and extraction for kitchens, toilets, basements and car parks where natural ventilation is not enough." },
          { h3: "Pumps and plant", text: "Pump rooms, water transfer and the plant space a building needs, sized and located early." },
          { h3: "Coordination with other trades", text: "Routing shafts, plant rooms and service paths with the architect and the structural engineer so everything fits." },
        ],
      },
      {
        h2: "Mechanical design for Dhaka's buildings",
        paragraphs: [
          "Tall residential and commercial buildings depend on reliable lifts, ventilation and water pumping. On tight Dhaka plots, finding space for plant rooms, shafts and ceiling voids is far easier when mechanical design starts alongside the architecture, which is how Studio DNA coordinates its design disciplines.",
        ],
      },
    ],
    related: ["hvac-design", "electrical-design", "plumbing-design", "fire-design"],
    projects: [],
  },
  {
    slug: "electrical-design",
    group: "design",
    name: "Electrical Design",
    title: "Electrical Design in Dhaka, Bangladesh | Studio DNA",
    description:
      "Electrical design for power distribution, lighting, earthing and backup supply in Dhaka and across Bangladesh, coordinated with architecture and interiors.",
    h1: "Electrical Design in Dhaka, Bangladesh",
    lead:
      "Electrical design covers how power is brought into, distributed through and used within a building, including lighting, safety and the connection to the utility. Studio DNA prepares it alongside the architectural and interior design so that switches, panels and fittings land where the design needs them.",
    sections: [
      {
        h2: "What electrical design covers",
        items: [
          { h3: "Load assessment and distribution", text: "Estimating the building's demand, then laying out main and distribution boards, cable routes and circuits." },
          { h3: "Lighting circuits and controls", text: "General, task and decorative lighting layouts coordinated with the interior design and ceiling plans." },
          { h3: "Backup power and protection", text: "Generator or UPS provision where needed, plus earthing and protective devices." },
          { h3: "Extra-low-voltage services", text: "Conduit and cabling routes for data, telephone, CCTV and similar systems." },
        ],
      },
      {
        h2: "Electrical design in Dhaka",
        paragraphs: [
          "New electricity connections in Dhaka are made through the area's distribution company, such as DPDC or DESCO, which review the load a building will draw. Power interruptions and voltage variation are real concerns in Bangladesh, so backup supply and protection deserve attention at the design stage rather than after handover.",
        ],
      },
    ],
    related: ["mechanical-design", "hvac-design", "interior-fit-out", "special-approval"],
    projects: [],
  },
  {
    slug: "plumbing-design",
    group: "design",
    name: "Plumbing Design",
    title: "Plumbing Design in Dhaka, Bangladesh | Studio DNA",
    description:
      "Plumbing design for water supply, drainage, sewerage and rainwater in Dhaka and across Bangladesh, planned with the architecture and fixture layouts.",
    h1: "Plumbing Design in Dhaka, Bangladesh",
    lead:
      "Plumbing design plans how clean water reaches every fixture and how waste and rainwater leave the building. Studio DNA coordinates it with the architecture and interiors so pipes, tanks and fixtures are placed deliberately instead of squeezed in late.",
    sections: [
      {
        h2: "What plumbing design covers",
        items: [
          { h3: "Water supply", text: "Source, storage tanks, pumps and distribution to each fixture, including hot water where required." },
          { h3: "Sanitary drainage and sewerage", text: "Waste and soil lines, vents and the connection to a sewer or an on-site system such as a septic tank." },
          { h3: "Rainwater and storm drainage", text: "Roof, terrace and site drainage sized for monsoon rainfall, with rainwater harvesting considered where it suits the project." },
          { h3: "Fixture layouts", text: "Bathroom and kitchen layouts worked out with the interior design so services align with finishes." },
        ],
      },
      {
        h2: "Plumbing design in a monsoon climate",
        paragraphs: [
          "Heavy monsoon rainfall means roofs, terraces, basements and site drainage need as much attention as the bathrooms. In Dhaka, water supply and sewer connections involve Dhaka WASA; elsewhere, municipal arrangements or on-site systems apply.",
        ],
      },
    ],
    related: ["mechanical-design", "fire-design", "landscape-construction", "interior-fit-out"],
    projects: [],
  },
  {
    slug: "hvac-design",
    group: "design",
    name: "HVAC Design",
    title: "HVAC Design in Dhaka, Bangladesh | Studio DNA",
    description:
      "HVAC design for cooling, ventilation and air conditioning in Dhaka and across Bangladesh, planned with the architecture to cut cooling load and running cost.",
    h1: "HVAC Design in Dhaka, Bangladesh",
    lead:
      "HVAC stands for heating, ventilation and air conditioning. In Bangladesh the emphasis is on cooling, fresh air and moisture control. Studio DNA plans HVAC alongside the architecture, because the building's own design decides how hard the equipment has to work.",
    sections: [
      {
        h2: "What HVAC design covers",
        items: [
          { h3: "Cooling load calculation", text: "Estimating heat gain from sun, occupants, lighting and equipment so systems are sized correctly rather than guessed." },
          { h3: "System selection", text: "Choosing between split units, VRF systems or chilled-water plant to suit the building's size, use and budget." },
          { h3: "Ventilation and fresh air", text: "Bringing in fresh air and removing stale air, so comfort does not depend on recirculated air alone." },
          { h3: "Layouts and coordination", text: "Locating indoor units, ducts, outdoor equipment and condensate drainage with the architect and interior team." },
        ],
      },
      {
        h2: "Cooling in a hot, humid climate",
        paragraphs: [
          "Bangladesh's heat and humidity make cooling and moisture control central to comfort and to running costs. Good building design — orientation, shading, insulation and well-placed openings — reduces the load before any equipment is chosen, which is why HVAC design works best alongside the architecture.",
        ],
      },
    ],
    related: ["mechanical-design", "electrical-design", "green-building-certification", "architectural-design"],
    projects: [],
  },
  {
    slug: "fire-design",
    group: "design",
    name: "Fire Design",
    title: "Fire Protection Design in Dhaka, Bangladesh | Studio DNA",
    description:
      "Fire protection and life-safety design in Dhaka and across Bangladesh: escape routes, alarms, hydrants and sprinklers planned with the building from the start.",
    h1: "Fire Protection Design in Dhaka, Bangladesh",
    lead:
      "Fire design protects people first and the building second. It decides how occupants escape, how a fire is detected and how it is fought. Studio DNA plans fire safety into the architecture from the start, because exits, stairs, tanks and pump rooms are hard to add later.",
    sections: [
      {
        h2: "What fire design covers",
        items: [
          { h3: "Means of escape", text: "Exit routes, staircases, travel distances and refuge arrangements suited to the building's height and occupancy." },
          { h3: "Detection and alarm", text: "Smoke or heat detection and alarm systems laid out to warn occupants early." },
          { h3: "Fire-fighting systems", text: "Hydrants, sprinklers, extinguishers, water tanks and pumps as the building type and size require." },
          { h3: "Compartments and materials", text: "Fire-rated walls, doors and finishes that slow the spread of fire and smoke." },
        ],
      },
      {
        h2: "Fire safety requirements in Bangladesh",
        paragraphs: [
          "Fire safety requirements are set out in the Bangladesh National Building Code and enforced through the Fire Service and Civil Defence, whose clearance forms part of approving and operating many buildings. Designing the required exits, stairs, fire pumps and tanks into the building early is far simpler than retrofitting them.",
        ],
      },
    ],
    related: ["special-approval", "plumbing-design", "electrical-design", "authority-approval"],
    projects: [],
  },
  {
    slug: "graphics-visualisation",
    group: "design",
    name: "Graphics & Visualisation",
    title: "Architectural Visualisation & 3D Rendering in Dhaka | Studio DNA",
    description:
      "Architectural visualisation, 3D renders and presentation graphics for projects in Dhaka and across Bangladesh, so you can judge a design before it is built.",
    h1: "Architectural Visualisation & Graphics in Dhaka",
    lead:
      "Graphics and visualisation turn drawings into images people can judge before anything is built: 3D renders, perspective views and presentation drawings. Studio DNA produces them as part of the design process, not as an afterthought.",
    sections: [
      {
        h2: "What visualisation covers",
        items: [
          { h3: "Exterior renders", text: "Day and night views of the building in its setting, showing massing, materials and landscape." },
          { h3: "Interior perspectives", text: "Views of key rooms with proposed finishes, furniture and lighting, so decisions can be made on a picture." },
          { h3: "Presentation drawings and diagrams", text: "Plans, sections and diagrams drawn to explain the design to clients, investors and approving bodies." },
          { h3: "Material and lighting studies", text: "Comparing finishes and lighting moods before they are ordered or installed." },
        ],
      },
      {
        h2: "Why it matters before construction",
        paragraphs: [
          "Clients, family decision-makers, partners and approval bodies often need to understand a design before it exists. Clear visuals shorten that conversation, reduce costly changes on site and support marketing for hospitality and commercial projects. Rendered views of proposals, such as Shirin Villa, appear in Studio DNA's project pages.",
        ],
      },
    ],
    related: ["architectural-design", "interior-fit-out", "feasibility-reports"],
    projects: ["shirin-villa"],
  },
  {
    slug: "authority-approval",
    group: "design",
    name: "Authority Approval",
    title: "Building Plan Approval (RAJUK) in Dhaka, Bangladesh | Studio DNA",
    description:
      "Authority approval for building plans in Dhaka and across Bangladesh: drawings prepared to RAJUK and local authority rules, submitted and followed through.",
    h1: "Authority Approval for Buildings in Dhaka, Bangladesh",
    lead:
      "Authority approval is the process of having a building design approved by the government bodies that regulate construction, before work begins. Studio DNA prepares and coordinates the drawings and documents that the process requires.",
    sections: [
      {
        h2: "What authority approval involves",
        items: [
          { h3: "Plan submission", text: "Preparing the architectural, structural and services drawings in the form the authority expects, then submitting them." },
          { h3: "Compliance checks", text: "Checking the design against land use, setbacks, floor area ratio, ground coverage, height and parking requirements." },
          { h3: "Supporting documents", text: "Assembling ownership papers and other documents that accompany the drawings." },
          { h3: "Responding to comments", text: "Revising drawings when the authority raises queries, until approval is granted." },
        ],
      },
      {
        h2: "Approval in Dhaka and elsewhere",
        paragraphs: [
          "In Dhaka, building plan approval is handled by RAJUK (Rajdhani Unnayan Kartripakkha) under its building construction rules and the Detailed Area Plan. In other cities and towns, the local development authority, city corporation or pourashava is responsible.",
          "Required documents and timelines vary with the site and building type, so drawings are best prepared to the applicable rules from the start rather than corrected afterwards. Some projects also need further clearances, covered under special approval.",
        ],
      },
    ],
    related: ["special-approval", "architectural-design", "structural-design", "legal-documentation-services"],
    projects: [],
  },
  {
    slug: "special-approval",
    group: "design",
    name: "Special Approval",
    title: "Special Approvals for Building Projects in Bangladesh | Studio DNA",
    description:
      "Special approvals and clearances beyond the standard building plan approval, such as fire, environmental and utility clearances, for projects in Bangladesh.",
    h1: "Special Approvals for Building Projects in Bangladesh",
    lead:
      "Beyond the standard building plan approval, some projects need additional clearances because of their location, use or size. Special approval means identifying which ones apply and obtaining them alongside the design.",
    sections: [
      {
        h2: "Clearances a project may need",
        items: [
          { h3: "Fire safety clearance", text: "Clearance from the Fire Service and Civil Defence for buildings where fire safety approval is required." },
          { h3: "Environmental clearance", text: "Certain developments, including some industrial facilities, need clearance from the Department of Environment." },
          { h3: "Height and airspace clearance", text: "Sites near airports may need height clearance from the Civil Aviation Authority of Bangladesh." },
          { h3: "Utility connections", text: "Sanctions for electricity, gas and water or sewerage connections, each handled by the relevant provider." },
        ],
      },
      {
        h2: "Why identify them early",
        paragraphs: [
          "Which approvals apply depends on the site, the type and size of the building and the rules in force at the time. A clearance discovered late can delay construction or force design changes, so it is worth establishing the full list during planning. Studio DNA helps identify the special approvals a project is likely to need and coordinates the submissions with the design.",
        ],
      },
    ],
    related: ["authority-approval", "fire-design", "feasibility-reports", "legal-documentation-services"],
    projects: [],
  },
  {
    slug: "green-building-certification",
    group: "design",
    name: "Green Building Certification",
    title: "Green Building Certification in Bangladesh | Studio DNA",
    description:
      "Design and documentation support for green building certification such as LEED and EDGE in Bangladesh, planned from the earliest design stage.",
    h1: "Green Building Certification in Bangladesh",
    lead:
      "Green building certification recognises buildings designed and built to use less energy, water and material and to be healthier to occupy. Rating systems such as LEED and EDGE are used in Bangladesh, including for factories and commercial buildings. Studio DNA supports clients in designing toward a certification and documenting it.",
    sections: [
      {
        h2: "How certification work is organised",
        items: [
          { h3: "Choosing a system", text: "Which rating system suits a project depends on the building type, the client's goals and the market it serves." },
          { h3: "Design for efficiency", text: "Orientation, shading, daylight, insulation, efficient systems and water-saving fittings that earn credit and cut running costs." },
          { h3: "Documentation and calculations", text: "Preparing the calculations, drawings and evidence that an assessor needs to review." },
          { h3: "Specification and site coordination", text: "Making sure the materials and equipment specified are the ones installed." },
        ],
      },
      {
        h2: "Starting at the design stage",
        paragraphs: [
          "In Bangladesh's climate, passive measures such as shading, natural ventilation, daylight and reflective roofs can deliver significant savings at modest cost. Many certification credits depend on early decisions about orientation, building envelope and systems, so planning for certification during design is far easier than retrofitting afterwards.",
        ],
      },
    ],
    related: ["architectural-design", "hvac-design", "feasibility-reports", "local-supply"],
    projects: [],
  },
  {
    slug: "feasibility-reports",
    group: "design",
    name: "Feasibility Reports",
    title: "Feasibility Reports for Building Projects in Dhaka | Studio DNA",
    description:
      "Feasibility reports that test a site, the regulations and the budget before you commit to a building project in Dhaka or elsewhere in Bangladesh.",
    h1: "Feasibility Reports for Building Projects in Dhaka",
    lead:
      "A feasibility report tests whether a project makes sense before major money is committed: whether the site can hold the intended programme, whether the rules allow it and whether the budget works. Studio DNA prepares feasibility studies for single buildings and larger sites.",
    sections: [
      {
        h2: "What a feasibility report includes",
        items: [
          { h3: "Site and regulatory review", text: "Land use, plot size, setbacks, floor area ratio, access and available utilities, checked against what you want to build." },
          { h3: "Concept options and area programme", text: "Early layouts showing how much can fit on the site and how the spaces might be arranged." },
          { h3: "Cost and phasing", text: "An indicative cost range and, where useful, a sensible order in which to build." },
          { h3: "Risks and recommendation", text: "Constraints and uncertainties set out plainly, with a clear view on whether to proceed, adjust or stop." },
        ],
      },
      {
        h2: "Before buying land or committing a budget",
        paragraphs: [
          "Land in Dhaka is costly and plots are often constrained, so checking what can lawfully be built on a plot, and roughly what it will cost, before purchase can prevent expensive surprises. The same discipline helps larger developments such as resorts, campuses and industrial sites, where site conditions and phasing matter.",
        ],
      },
    ],
    related: ["architectural-design", "authority-approval", "special-approval", "project-management"],
    projects: [],
  },

  // ------------------------------------------------------------------- BUILD
  {
    slug: "rcc-masonry-structures",
    group: "build",
    name: "RCC and Masonry Structures",
    title: "RCC & Masonry Structures in Dhaka, Bangladesh | Studio DNA",
    description:
      "RCC frame and brick or block masonry construction in Dhaka and across Bangladesh, from houses to multi-storey buildings, with site supervision and quality checks.",
    h1: "RCC & Masonry Construction in Dhaka, Bangladesh",
    lead:
      "Reinforced cement concrete (RCC) frames with brick or block masonry walls are one of the most common ways of building in Bangladesh, from houses to multi-storey commercial buildings. Studio DNA builds RCC and masonry structures to the structural design and supervises the work on site.",
    sections: [
      {
        h2: "What RCC and masonry construction involves",
        items: [
          { h3: "RCC frame", text: "Foundations, columns, beams and slabs formed, reinforced and cast to the structural drawings." },
          { h3: "Masonry walls", text: "Brick or block walls, including exposed brick where the design calls for it." },
          { h3: "Quality control", text: "Checks on reinforcement, concrete mix, placing and curing before and during each pour." },
          { h3: "Waterproofing and protection", text: "Treating roofs, wet areas and basements so the structure stays dry through the monsoon." },
        ],
      },
      {
        h2: "A familiar system with local strengths",
        paragraphs: [
          "Skilled labour and materials for RCC and masonry are widely available in Bangladesh, which keeps this system practical and economical for many projects. Exposed brick details also give buildings character without added finishes: they appear in Studio DNA's designs for Pebbles Showroom, Tepantor Dayout Cottage and Doobshatar.",
        ],
      },
    ],
    related: ["structural-design", "composite-structures", "project-management", "local-supply"],
    projects: ["pebbles-showroom", "tepanter-dayout-cottage", "doobshatar-pool-leisure"],
  },
  {
    slug: "prefabricated-metal-structures",
    group: "build",
    name: "Prefabricated & Metal Structures",
    title: "Prefabricated & Metal Structures in Bangladesh | Studio DNA",
    description:
      "Prefabricated and metal structure design and construction in Bangladesh for factories, warehouses and extensions where speed and clear spans matter.",
    h1: "Prefabricated & Metal Structures in Bangladesh",
    lead:
      "Prefabricated and metal structures are built from steel members and panels made in a workshop and assembled on site. They suit projects that need speed, long clear spans or repeatable construction. Studio DNA designs and builds them as part of its range of structural systems.",
    sections: [
      {
        h2: "What this system includes",
        items: [
          { h3: "Steel and pre-engineered frames", text: "Portal frames and other steel frames designed for the span, height and loads of the building." },
          { h3: "Roof and wall cladding", text: "Metal sheeting or insulated panels fitted to the frame to close the building." },
          { h3: "Fabrication and erection", text: "Members cut and welded or bolted in a workshop, then erected on prepared foundations." },
          { h3: "Foundations and connections", text: "RCC bases and anchor details that tie the steel frame to the ground." },
        ],
      },
      {
        h2: "Where it works in Bangladesh",
        paragraphs: [
          "Prefabricated and metal construction suits factories, warehouses, extensions and phased buildings, where shorter site time and wide, column-free spaces are valuable. In humid, monsoon conditions, corrosion protection and good drainage details are part of the design, not an extra.",
        ],
      },
    ],
    related: ["structural-design", "composite-structures", "project-management", "imported-supply"],
    projects: [],
  },
  {
    slug: "composite-structures",
    group: "build",
    name: "Composite Structures",
    title: "Composite Structures in Bangladesh | Studio DNA",
    description:
      "Composite structures that combine materials such as steel and concrete for longer spans and lighter floors, designed and built for projects in Bangladesh.",
    h1: "Composite Structures in Bangladesh",
    lead:
      "A composite structure combines materials, commonly steel and concrete, so that each does the job it does best. Studio DNA designs and builds composite structures where a single material would be heavier, slower or less efficient.",
    sections: [
      {
        h2: "What composite construction can offer",
        items: [
          { h3: "Steel-concrete composite floors", text: "Steel beams and a concrete slab that act together, giving longer spans with lighter members." },
          { h3: "Hybrid building systems", text: "For example an RCC core with a steel or timber roof structure, mixing materials by function." },
          { h3: "Lighter structures", text: "Reduced dead weight, which can ease foundation demands on weaker soils." },
          { h3: "Connection details", text: "The joints between different materials, which decide whether a composite structure performs as designed." },
        ],
      },
      {
        h2: "Choosing composite construction",
        paragraphs: [
          "Composite construction can allow longer spans and lighter floors than conventional RCC, which helps in commercial buildings and on sites where reducing weight helps the foundations. It works best when the structure is chosen early in design, so Studio DNA settles the structural system together with the architecture.",
        ],
      },
    ],
    related: ["structural-design", "rcc-masonry-structures", "prefabricated-metal-structures"],
    projects: [],
  },
  {
    slug: "wooden-bamboo-structures",
    group: "build",
    name: "Wooden and Bamboo Structures",
    title: "Wooden & Bamboo Structures in Bangladesh | Studio DNA",
    description:
      "Timber and bamboo structures for cottages, pavilions and resort buildings in Bangladesh, detailed for moisture, termites and long-term durability.",
    h1: "Wooden & Bamboo Structures in Bangladesh",
    lead:
      "Timber and bamboo are renewable building materials with a warm, natural character. Studio DNA designs and builds wooden and bamboo structures, detailed so they last in Bangladesh's humid climate.",
    sections: [
      {
        h2: "What this work includes",
        items: [
          { h3: "Bamboo structures", text: "Treated bamboo used for frames, roofs and screens, with joints designed for strength and durability." },
          { h3: "Timber frames and roofs", text: "Wooden posts, beams and roof structures sized and connected for the loads they carry." },
          { h3: "Design for durability", text: "Raised bases, generous roof overhangs and treatment against moisture and insects." },
          { h3: "Typical uses", text: "Cottages, pavilions, shade structures, roofs, ceilings and screens within larger buildings." },
        ],
      },
      {
        h2: "A material with deep local roots",
        paragraphs: [
          "Bamboo grows widely in Bangladesh and has long been used to build in rural areas. Modern treated bamboo and engineered timber can bring that tradition into resorts, cottages and landscape structures, provided the detailing keeps water, termites and fire risk under control.",
          "Studio DNA's resort and cottage work, such as Tepantor Dayout Cottage and Icchhedana, draws on natural and local materials.",
        ],
      },
    ],
    related: ["rammed-earth-structures", "landscape-construction", "structural-design", "architectural-design"],
    projects: ["tepanter-dayout-cottage", "icchhedana-resort-cottage"],
  },
  {
    slug: "rammed-earth-structures",
    group: "build",
    name: "Rammed-Earth Structures",
    title: "Rammed-Earth Structures in Bangladesh | Studio DNA",
    description:
      "Rammed-earth wall design and construction in Bangladesh: compacted earth with good thermal mass, detailed to stay protected from monsoon rain.",
    h1: "Rammed-Earth Structures in Bangladesh",
    lead:
      "Rammed earth is a wall system made by compacting layers of soil, often between formwork. The walls are thick, durable and thermally calm, with a distinctive layered texture. Studio DNA designs and builds rammed-earth structures for clients who want a low-impact, hand-crafted material.",
    sections: [
      {
        h2: "How rammed-earth building works",
        items: [
          { h3: "Soil and mix", text: "The local soil is tested and, where needed, blended or stabilised so the walls reach the strength they need." },
          { h3: "Formwork and compaction", text: "Soil is placed in layers and compacted firmly, forming solid walls with visible strata." },
          { h3: "Water protection", text: "A raised plinth, deep roof overhangs and suitable finishes keep rain and splashing away from the walls." },
          { h3: "Openings and roofs", text: "Lintels, roof connections and openings are detailed to suit a thick, heavy wall." },
        ],
      },
      {
        h2: "Building with earth in a delta climate",
        paragraphs: [
          "Soils vary widely across Bangladesh, so testing the actual site soil is the first step. Heavy rain and humidity make moisture protection the main design challenge for earth walls, which is why roof and plinth detailing carry so much weight. Thick earth walls also moderate temperature swings, which suits low-energy buildings.",
        ],
      },
    ],
    related: ["wooden-bamboo-structures", "structural-design", "landscape-construction", "green-building-certification"],
    projects: [],
  },
  {
    slug: "interior-fit-out",
    group: "build",
    name: "Interior Fit-out",
    title: "Interior Design & Fit-out in Dhaka, Bangladesh | Studio DNA",
    description:
      "Interior design and fit-out for restaurants, offices, showrooms, apartments and resorts in Dhaka and across Bangladesh, from space planning to handover.",
    h1: "Interior Design & Fit-out in Dhaka, Bangladesh",
    lead:
      "Interior fit-out turns a bare shell into a finished space: partitions, ceilings, flooring, joinery, lighting and furniture. Studio DNA designs and delivers interiors for restaurants, offices, showrooms, apartments and resorts in Dhaka and beyond.",
    sections: [
      {
        h2: "What an interior project covers",
        items: [
          { h3: "Space planning and concept", text: "Arranging the functions of the space and setting the material, colour and lighting character." },
          { h3: "Joinery, ceilings and finishes", text: "Custom timber and metal joinery, ceilings, wall finishes and flooring, drawn and built to detail." },
          { h3: "Lighting and services integration", text: "Lighting, air conditioning, power and plumbing coordinated so the finished room looks clean." },
          { h3: "Delivery and supervision", text: "Coordinating trades on site and checking quality through to snagging and handover." },
        ],
      },
      {
        h2: "Interiors for Dhaka's hospitality and commercial spaces",
        paragraphs: [
          "Restaurants, offices and showrooms often need to open on a fixed date, so planning, procurement and site coordination matter as much as the design itself. Studio DNA's interior work includes Sushi Samurai in Banani, AKM Restaurant & Convention Center in Gulshan, the Simin Group Head Office in Mirpur and JB Apartment in Madhabdi, Narsingdi.",
        ],
      },
    ],
    related: ["architectural-design", "electrical-design", "graphics-visualisation", "local-supply", "imported-supply"],
    projects: ["sushi-samurai", "akm-restaurant", "simin-group-head-office", "jb-apartment"],
  },
  {
    slug: "landscape-construction",
    group: "build",
    name: "Landscape Construction",
    title: "Landscape Construction in Dhaka, Bangladesh | Studio DNA",
    description:
      "Landscape construction for resorts, campuses, homes and industrial sites in Bangladesh: grading, drainage, paving, planting and water features.",
    h1: "Landscape Construction in Dhaka, Bangladesh",
    lead:
      "Landscape construction builds the outdoor spaces around a building: levels and drainage, paths and paving, planting, water features and lighting. Studio DNA builds landscapes to the design, so the grounds and the architecture read as one project.",
    sections: [
      {
        h2: "What landscape construction covers",
        items: [
          { h3: "Earthworks, levels and drainage", text: "Shaping the ground and setting levels so water drains away from buildings and paths." },
          { h3: "Hard landscape", text: "Paving, steps, retaining walls, pavilions and other built elements outdoors." },
          { h3: "Planting", text: "Trees, shrubs and groundcover chosen for the climate, with indigenous species where they suit the design." },
          { h3: "Water features and ponds", text: "Ponds and water-retention areas designed as part of the site's drainage and character." },
        ],
      },
      {
        h2: "Landscape in a monsoon delta",
        paragraphs: [
          "In Bangladesh, landscape is also water management: levels, drainage and planting have to cope with heavy rain and seasonal wet ground. Bashanta Bilash Resort in Narayanganj integrates water-retention features with pavilions and indigenous landscaping, and Salton Pharmaceuticals' master plan includes curated landscaping around its facilities.",
        ],
      },
    ],
    related: ["architectural-design", "wooden-bamboo-structures", "plumbing-design", "project-management"],
    projects: ["bashanta-bilash", "salton-pharmaceuticals", "doobshatar-pool-leisure"],
  },
  {
    slug: "project-management",
    group: "build",
    name: "Project Management",
    title: "Construction Project Management in Dhaka, Bangladesh | Studio DNA",
    description:
      "Construction project management in Dhaka and across Bangladesh: programme, cost control, procurement and site supervision under one coordinated plan.",
    h1: "Construction Project Management in Dhaka, Bangladesh",
    lead:
      "Project management coordinates design, approvals, procurement and construction so a project finishes on time, within budget and to the intended quality. It is what holds the other services together.",
    sections: [
      {
        h2: "What project management covers",
        items: [
          { h3: "Programme and scheduling", text: "Setting out the sequence of design, approvals, procurement and construction, and tracking it." },
          { h3: "Cost control", text: "Budgets, quotations and variations tracked so there are no surprises at the end." },
          { h3: "Site supervision and quality", text: "Regular inspection of work against drawings and specifications." },
          { h3: "Coordination and handover", text: "Keeping consultants, contractors and suppliers aligned, then closing out with snag lists and project records." },
        ],
      },
      {
        h2: "Managing many parties and the weather",
        paragraphs: [
          "A building project in Bangladesh involves owners, consultants, contractors, suppliers and authorities, and the monsoon affects earthworks, concrete and external works. Studio DNA's integrated Design, Build and Supply model keeps these parties on one coordinated plan.",
        ],
      },
    ],
    related: ["feasibility-reports", "rcc-masonry-structures", "interior-fit-out", "local-supply"],
    projects: [],
  },
  {
    slug: "legal-documentation-services",
    group: "build",
    name: "Legal & Documentation Services",
    title: "Construction Legal & Documentation Services in Dhaka | Studio DNA",
    description:
      "Legal and documentation support for construction projects in Dhaka and Bangladesh: approval papers, agreements, records and handover documents kept in order.",
    h1: "Legal & Documentation Services for Construction",
    lead:
      "Construction generates a great deal of paperwork. Legal and documentation services keep that paperwork organised and complete, so approvals, agreements and handover go smoothly. Studio DNA supports clients with the documents that surround a project.",
    sections: [
      {
        h2: "What documentation support includes",
        items: [
          { h3: "Approval and permit documents", text: "Assembling the papers that accompany building plan and other approval submissions." },
          { h3: "Agreements and scope records", text: "Preparing and organising the documents that define scope, schedule and payment between the parties." },
          { h3: "Ownership and land documents", text: "Making sure the title documents authorities ask for are complete and consistent with the drawings." },
          { h3: "Records and handover", text: "Keeping approved drawings, certificates and as-built information together for the owner." },
        ],
      },
      {
        h2: "Why complete paperwork matters",
        paragraphs: [
          "Authorities in Bangladesh ask for specific documents, such as ownership papers and technical drawings, when reviewing a building plan. Having them complete and consistent from the start avoids delays. Where a matter calls for formal legal advice on land, contracts or disputes, clients should consult a qualified lawyer.",
        ],
      },
    ],
    related: ["authority-approval", "special-approval", "project-management"],
    projects: [],
  },

  // ------------------------------------------------------------------ SUPPLY
  {
    slug: "local-supply",
    group: "supply",
    name: "Local Supply",
    title: "Local Building Material Supply in Dhaka, Bangladesh | Studio DNA",
    description:
      "Local supply of building materials, finishes, fittings and furniture from Bangladeshi suppliers, matched to your design and delivery schedule.",
    h1: "Local Building Material Supply in Dhaka, Bangladesh",
    lead:
      "Local supply means sourcing materials, finishes, fittings and furniture from manufacturers and suppliers in Bangladesh, and connecting that supply to the design and the construction programme. Studio DNA offers it as part of its Design, Build and Supply approach.",
    sections: [
      {
        h2: "What local supply includes",
        items: [
          { h3: "Materials and finishes", text: "Structural and finishing materials, tiles, sanitary fittings, joinery and lighting from local sources." },
          { h3: "Matching the specification", text: "Supplying what the design specifies, with samples approved before bulk orders." },
          { h3: "Comparing price and quality", text: "Collecting and comparing quotations so choices rest on both cost and performance." },
          { h3: "Delivery to programme", text: "Scheduling deliveries to when the site needs them, rather than when they happen to arrive." },
        ],
      },
      {
        h2: "Why source locally",
        paragraphs: [
          "Bangladesh has a deep domestic market for construction materials and finishes. Local supply usually means shorter lead times and easier replacement and servicing. For items the local market does not offer in the required quality, Studio DNA also arranges imported supply.",
        ],
      },
    ],
    related: ["imported-supply", "sourcing-and-indenting", "interior-fit-out", "rcc-masonry-structures"],
    projects: [],
  },
  {
    slug: "imported-supply",
    group: "supply",
    name: "Imported Supply",
    title: "Imported Building Materials Supply in Bangladesh | Studio DNA",
    description:
      "Imported supply of building materials, fittings and equipment for projects in Bangladesh, including supplier selection, shipping and customs coordination.",
    h1: "Imported Building Materials Supply in Bangladesh",
    lead:
      "Some projects specify materials, fittings or equipment that are not available locally or not at the required quality. Imported supply covers choosing the overseas supplier and bringing the goods to site. Studio DNA coordinates it with the design and construction programme.",
    sections: [
      {
        h2: "What imported supply involves",
        items: [
          { h3: "Specification and supplier selection", text: "Identifying overseas manufacturers that meet the specification and comparing their offers." },
          { h3: "Import documentation and shipping", text: "Coordinating orders, letters of credit, shipping and customs clearance." },
          { h3: "Lead-time planning", text: "Ordering early enough that long-lead items arrive when the site needs them." },
          { h3: "Delivery and inspection", text: "Receiving goods at site and checking them against the order." },
        ],
      },
      {
        h2: "Planning for imports into Bangladesh",
        paragraphs: [
          "Imports involve letters of credit, customs duties and clearance through ports such as Chattogram, so cost and lead time must be built into the project programme from the beginning. Imported items are commonly chosen for specialist fittings, equipment and finishes where the local market cannot match the specification.",
        ],
      },
    ],
    related: ["sourcing-and-indenting", "local-supply", "interior-fit-out", "prefabricated-metal-structures"],
    projects: [],
  },
  {
    slug: "sourcing-and-indenting",
    group: "supply",
    name: "Sourcing and Indenting",
    title: "Material Sourcing & Indenting in Dhaka, Bangladesh | Studio DNA",
    description:
      "Sourcing and indenting for construction and interior projects in Bangladesh: finding the right supplier and arranging import orders on your behalf.",
    h1: "Material Sourcing & Indenting in Dhaka, Bangladesh",
    lead:
      "Sourcing is finding the right product from the right supplier. Indenting is the trade practice, common in Bangladesh, of arranging the import of goods on a buyer's behalf through a foreign supplier. Together they let a project obtain exactly what the design calls for.",
    sections: [
      {
        h2: "How sourcing and indenting work",
        items: [
          { h3: "Finding suppliers", text: "Identifying and comparing manufacturers and distributors, local and overseas, against the specification." },
          { h3: "Quotations and samples", text: "Collecting quotations and samples so the client can approve a choice before committing." },
          { h3: "Placing and tracking the order", text: "Placing the indent with the supplier and following production and shipment." },
          { h3: "Customs and delivery coordination", text: "Coordinating clearance and delivery so goods reach the site in good condition." },
        ],
      },
      {
        h2: "Connected to design and delivery",
        paragraphs: [
          "Because Studio DNA designs and builds as well as supplies, sourcing decisions are made with the specification in front of the team. That keeps substitutions deliberate and gives the programme realistic delivery dates for items that must be ordered well ahead.",
        ],
      },
    ],
    related: ["imported-supply", "local-supply", "interior-fit-out", "project-management"],
    projects: [],
  },
];

/** services grouped for the hub page and structured data */
export const serviceCatalog = serviceGroups.map((g) => ({
  ...g,
  services: services.filter((s) => s.group === g.id),
}));

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
