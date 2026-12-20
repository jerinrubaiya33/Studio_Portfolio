import { useMemo, useState, useEffect, useRef } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { Helmet } from "react-helmet-async";

import Bashanta from "../assets/bashanta.png";
import Kindergarten from "../assets/kindergarten.jpg";
import Simin from "../assets/simin.jpg";
import HospitalImg from "../assets/hospital(1).jpg";
import InteriorLobby from "../assets/jb.jpg";
import InteriorRestaurant from "../assets/sushi.jpg";
import bashantaInte from "../assets/bashantaInte.jpg";
import AKM from "../assets/akm.jpg";
import Shirin from "../assets/shirin.jpg";
import TepantorExtFull from "../assets/tepantor.jpg";
import IcchhedanaExtFull from "../assets/icchhedana.JPG";
import DoobshatarExtFull from "../assets/Doobshatar4.jpg";
import SiminOfficeExtFull from "../assets/simin_office.jpg";
import Pebbles from "../assets/Pebbles Front Elv. 0.jpg";
import Salton from "../assets/salton.jpg";
import Footer from "./Footer";
import CTASection from "./CTA";

export const fullProjects = [

    {
    id: "pebbles-showroom",
    type: "Interior & Exterior",
    category: "Commercial",
    title: "Pebbles Showroom",
    location: "Gulshan 2, Dhaka",
    area: "6,500 Sqft",
    year: "Completed",
    image: Pebbles,
    summary:
      "A spacious clothing showroom featuring open interiors, large glazing, and distinctive exposed brick details.",
    description:
      "Designed for visibility and an open shopping experience, the showroom combines generous ceiling heights, extensive glazing, and exposed brick elements to create a distinctive retail space.",
  },
 {
    id: "simin-group-head-office",
    type: "Interior",
    category: "Office Interior",
    title: "Simin Group Head Office",
    location: "Mirpur 12",
    locationType: "Town",
    status: "Ongoing",
    area: "2,800 Sqft",
    year: "Ongoing",
    image: SiminOfficeExtFull,
    summary:
      "The brief called for a corporate office. The design concept was to create a bright space that feels wider.",
  },

  {
    id: "tepanter-dayout-cottage",
    type: "Exterior",
    category: "Resort",
    title: "Tepantor Dayout Cottage",
    location: "Mugrakul, Tarabo",
    locationType: "Countryside",
    status: "Completed",
    area: "2,000 Sqft",
    year: "Completed",
    image: TepantorExtFull,
    summary:
      "A countryside resort cottage featuring vernacular architecture, exposed brick details, and a connection to nature.",
  },
  {
    id: "icchhedana-resort-cottage",
    type: "Exterior",
    category: "Resort",
    title: "Icchhedana",
    location: "Mugrakul",
    locationType: "Countryside",
    status: "Completed",
    area: "1,250 Sqft",
    year: "Completed",
    image: IcchhedanaExtFull,
    summary:
      "A 1,250 sq ft eco-inspired resort cottage featuring two rooms and natural materials on a 12-katha site.",
  },
  {
    id: "doobshatar-pool-leisure",
    type: "Exterior",
    category: "Swimming Pool",
    title: "Doobshatar",
    location: "Mugrakul",
    locationType: "Countryside",
    status: "Completed",
    area: "1,500 Sqft",
    year: "Completed",
    image: DoobshatarExtFull,
    summary:
      "A thoughtfully designed pool and leisure space combining geometric forms, natural surroundings, and distinctive brickwork.",
  },
  {
    id: "bashanta-bilash",
    type: "Exterior",
    category: "Resort",
    title: "Bashanta Bilash",
    location: "Tarabo, Kachpur, Narayangonj",
    locationType: "Countryside",
    status: "On Progress",
    area: "35 Bigha +",
    year: "2020–Present",
    image: Bashanta,
    summary:
      "A resort landscape composed around water, pavilions, gardens, and long-view hospitality sequences.",
  },
  {
    id: "salton-pharmaceuticals",
    type: "Exterior & Interior",
    category: "Commercial",
    title: "Salton Pharmaceuticals Master Plan Design and Facilities Development",
    location: "Bayek, Sachar, Kachua, Chandpur",
    status: "Completed",
    area: "109,240 Sqft",
    year: "Completed",
    image: Salton,
    summary:
      "The project focuses on creating a well-organized and functional space suited to the company's day-to-day operations and future needs.",
  },
  {
    id: "kindergarten-madrassa",
    type: "Exterior",
    category: "Institutional",
    title: "Kindergarten Madrassa",
    location: "Purbachal, Dhaka",
    locationType: "Town",
    status: "Recent Project",
    area: "22 Bigha",
    year: "2022–2024",
    image: Kindergarten,
    summary:
      "A calm learning campus shaped with shaded courts, efficient circulation, and durable architectural language.",
  },
  {
    id: "simin-complex",
    type: "Exterior",
    category: "Villa",
    title: "Simin Complex",
    location: "Nokla, Sherpur",
    locationType: "Countryside",
    status: "Recent Project",
    area: "10 Katha",
    year: "2024",
    image: Simin,
    summary:
      "A private complex balancing residential privacy, landscape edges, and a crisp contemporary massing.",
  },
  {
    id: "bangladesh-eye-hospital",
    type: "Exterior",
    category: "Hospital",
    title: "Bangladesh Eye Hospital",
    location: "Dhanmondhi, Dhaka",
    locationType: "Town",
    status: "Recent Project",
    area: "1.5 Acre",
    year: "2023",
    image: HospitalImg,
    summary:
      "A healthcare environment planned for clarity, accessibility, patient comfort, and strong civic presence.",
  },
  {
    id: "shirin-villa",
    type: "Exterior",
    category: "Villa",
    title: "Shirin Villa",
    location: "Kachpur, Narayangonj",
    locationType: "Countryside",
    status: "Recent Project",
    area: "10 Katha",
    year: "2024",
    image: Shirin,
    summary:
      "A residence and home-office proposal with a restrained facade and clear separation of public and private life.",
  },
  {
    id: "jb-apartment",
    type: "Interior",
    category: "Residential",
    title: "JB Apartment",
    location: "Madhabdi, Narsingdi",
    locationType: "Town",
    status: "On Progress",
    area: "12,000 Sqft",
    year: "2021–Present",
    image: InteriorLobby,
    summary:
      "A warm residential interior with layered lighting, composed material transitions, and calm daily-use zones.",
  },
  {
    id: "sushi-samurai",
    type: "Interior",
    category: "Restaurant",
    title: "Sushi Samurai",
    location: "Banani, Dhaka",
    locationType: "Town",
    status: "Recent Project",
    area: "4,500 Sqft",
    year: "2023",
    image: InteriorRestaurant,
    summary:
      "A restaurant interior designed around intimate seating, crafted surfaces, and strong hospitality rhythm.",
  },
  {
    id: "bashanta-interior",
    type: "Interior",
    category: "Resort",
    title: "Bashanta Bilash Interior",
    location: "Tarabo, Kachpur, Narayangonj",
    locationType: "Countryside",
    status: "On Progress",
    area: "12,000 Sqft",
    year: "2021–Present",
    image: bashantaInte,
    summary:
      "Interior suites and gathering spaces for the resort, developed with earthy finishes and relaxed detail.",
  },
  {
    id: "akm-restaurant",
    type: "Interior",
    category: "Restaurant",
    title: "AKM Restaurant & Convention",
    location: "Gulshan, Dhaka",
    locationType: "Town",
    status: "Recent Project",
    area: "4,500 Sqft",
    year: "2023",
    image: AKM,
    summary:
      "A hospitality and event interior with flexible seating, ceremonial arrival, and a polished material palette.",
  },
];

// Custom Filter Component
function CustomFilterDropdown({ label, options, selectedValue, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative font-mono" ref={dropdownRef}>
      <label className="text-xs font-bold uppercase tracking-wider text-[#D9A08B] block mb-1.5">
        {label}
      </label>

      {/* Main Selected Input Box */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between border-b pb-1.5 px-1 text-base cursor-pointer transition-all duration-300 ease-in-out focus:outline-none ${selectedValue !== "All" ? "fp-filter-active hover:border-[#D9A08B]" : `bg-transparent border-neutral-300 hover:border-[#D9A08B] ${isDark ? 'text-white' : 'text-neutral-900'}`}`}
      >
        <span className="truncate">
          {selectedValue === "All" ? `All ${label}` : selectedValue}
        </span>
        <span className="text-xs ml-2 text-[#D9A08B]">▼</span>
      </button>

      {/* Dropdown Options List */}
      {isOpen && (
        <div className={`absolute top-full left-0 mt-2 w-full backdrop-blur-md rounded-lg shadow-xl z-50 overflow-hidden flex flex-col gap-1 p-1.5 ${isDark ? 'bg-[#2a2a2a]/95 border border-white/10' : 'bg-white/95 border border-neutral-200'}`}>
          {options.map((option) => {
            const isSelected = selectedValue === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onSelect(option.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2 text-sm rounded-md font-mono transition-all duration-200 ease-in-out cursor-pointer hover:bg-[#D9A08B] hover:text-white ${isSelected
                  ? "bg-[#D9A08B] text-white font-semibold"
                  : isDark ? 'text-white bg-transparent' : 'text-neutral-900 bg-transparent'
                  }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FullProject() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'list'
  const [searchQuery, setSearchQuery] = useState("");
  // Deep-link support: /projects?discipline=Exterior|Interior
  const [searchParams] = useSearchParams();
  const [selectedDiscipline, setSelectedDiscipline] = useState(() => {
    const discipline = searchParams.get("discipline");
    return discipline === "Exterior" || discipline === "Interior" ? discipline : "All";
  });

  useEffect(() => {
    const discipline = searchParams.get("discipline");
    setSelectedDiscipline(
      discipline === "Exterior" || discipline === "Interior" ? discipline : "All"
    );
  }, [searchParams]);
  const [selectedTypology, setSelectedTypology] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");

  // Mobile detection (matches the lg: breakpoint used for the hover preview)
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(max-width: 1023px)");
    const handleChange = () => setIsMobile(mql.matches);
    handleChange();
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);

  // Expanded row id for the mobile list view
  const [expandedId, setExpandedId] = useState(null);

  // Collapse the expanded row whenever filters/search change
  useEffect(() => {
    setExpandedId(null);
  }, [searchQuery, selectedDiscipline, selectedTypology, selectedStatus, selectedLocation]);

  // Hover state for interactive list view
  const [activeHoverIndex, setActiveHoverIndex] = useState(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const filteredProjects = useMemo(() => {
    return fullProjects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.location.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDiscipline =
        selectedDiscipline === "All" || project.type === selectedDiscipline;

      const matchesTypology =
        selectedTypology === "All" || project.category === selectedTypology;

      const matchesStatus =
        selectedStatus === "All" || project.status === selectedStatus;

      const matchesLocation =
        selectedLocation === "All" || project.locationType === selectedLocation;

      return (
        matchesSearch &&
        matchesDiscipline &&
        matchesTypology &&
        matchesStatus &&
        matchesLocation
      );
    });
  }, [searchQuery, selectedDiscipline, selectedTypology, selectedStatus, selectedLocation]);

  return (
    <div className="relative min-h-screen sm:mt-10 mt-0 text-white font-sans selection:bg-[#D9A08B] selection:text-white 
    transition-colors duration-500 fp-text-soft">
      {/* Background Image Wrapper */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
      // style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* Soft overlay ensuring high text readability */}
        <div className="absolute inset-0 bg-[#2E3133] transition-colors duration-500" />
      </div>

      <main className="relative z-10 w-full min-h-screen pt-20 sm:pt-24 md:pt-28 pb-20">
        {/* Back Button */}
        <div className="px-6 sm:px-12 md:px-16 lg:px-24 pt-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-neutral-600 hover:text-[#D9A08B] transition-colors duration-200 text-sm font-semibold font-mono fp-back-light"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            Back
          </button>
        </div>

        {/* Editorial Title Block */}
        <header className="w-full max-w-5xl mb-8 pt-6 px-6 sm:px-12 md:px-16 lg:px-24">
          <h1 className={`text-2xl sm:text-3xl md:text-4xl font-light leading-snug tracking-tight ${isDark ? 'text-white' : 'text-neutral-900'}`}>
            <span className="text-[#D9A08B] font-normal mr-3 font-mono">Projects...</span>
            Every project begins with a question: how can this be better? Through design, we explore new possibilities
            and create spaces that respond to real people and real needs.
          </h1>
        </header>

        {/* Filter & Control Section */}
        <section className="w-full pt-2 pb-6 px-6 sm:px-12 md:px-16 lg:px-24">
          {/* Top Control Bar: View Switcher & Search */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-neutral-300/80">
            {/* View Mode Switcher */}
            <div className="flex items-center gap-6 text-sm font-medium">
              <button
                onClick={() => {
                  setViewMode("grid");
                  setExpandedId(null);
                }}
                className={`flex items-center gap-2 transition-all font-mono duration-200 pb-1 ${viewMode === "grid"
                  ? "text-[#D9A08B] font-bold border-b-2 border-[#D9A08B]"
                  : "text-neutral-400 hover:text-neutral-800"
                  }`}
              >
                <span className="text-base leading-none">⊞</span> Grid
              </button>

              <button
                onClick={() => {
                  setViewMode("list");
                  setExpandedId(null);
                }}
                className={`flex items-center gap-2 transition-all font-mono duration-200 pb-1 ${viewMode === "list"
                  ? "text-[#D9A08B] font-bold border-b-2 border-[#D9A08B]"
                  : "text-neutral-400 hover:text-neutral-800"
                  }`}
              >
                <span className="text-base leading-none">⫶☰</span> List
              </button>
            </div>

            {/* Search Input */}
            <div className="relative font-mono w-full sm:w-72 flex items-center justify-between pb-1 border-b border-neutral-400 focus-within:border-[#D9A08B] transition-colors">
              <input
                type="text"
                placeholder="Search Projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full bg-transparent text-sm placeholder-neutral-400 focus:outline-none font-normal ${isDark ? 'text-white' : 'text-neutral-900'}`}
              />
              <span className="text-[#D9A08B] text-base font-light ml-2">🔎︎︎</span>
            </div>
          </div>

          {/* Filter Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pt-6">
            <CustomFilterDropdown
              label="Disciplines"
              selectedValue={selectedDiscipline}
              onSelect={setSelectedDiscipline}
              options={[
                { label: "All Disciplines", value: "All" },
                { label: "Exterior", value: "Exterior" },
                { label: "Interior", value: "Interior" },
              ]}
            />

            <CustomFilterDropdown
              label="Typology"
              selectedValue={selectedTypology}
              onSelect={setSelectedTypology}
              options={[
                { label: "All Typologies", value: "All" },
                { label: "Resort", value: "Resort" },
                { label: "Institutional", value: "Institutional" },
                { label: "Villa", value: "Villa" },
                { label: "Hospital", value: "Hospital" },
                { label: "Commercial", value: "Commercial" },
                { label: "Residential", value: "Residential" },
                { label: "Restaurant", value: "Restaurant" },
              ]}
            />

            <CustomFilterDropdown
              label="Location"
              selectedValue={selectedLocation}
              onSelect={setSelectedLocation}
              options={[
                { label: "All Locations", value: "All" },
                { label: "Town", value: "Town" },
                { label: "Countryside", value: "Countryside" },
              ]}
            />

            <CustomFilterDropdown
              label="Status"
              selectedValue={selectedStatus}
              onSelect={setSelectedStatus}
              options={[
                { label: "All Projects", value: "All" },
                { label: "On Progress", value: "On Progress" },
                { label: "Recent Project", value: "Recent Project" },
              ]}
            />
          </div>
        </section>

        {/* Clean Architectural Grid / Interactive Mono List Views */}
        {viewMode === "grid" ? (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16 sm:gap-y-36 items-start mt-12 sm:mt-28 px-6 sm:px-12 md:px-16 lg:px-20">
            {filteredProjects.map((project) => {
              return (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="group flex flex-col gap-3"
                >
                  {/* Image Container */}
                  <div
                    className={`w-full overflow-hidden ${isDark ? 'bg-[#2a2a2a]' : 'bg-neutral-100'} h-[280px] sm:h-[320px]`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>                 {/* Grid Titles & Summaries */}
                  <div className="flex flex-col gap-3.5 pt-1">
                    {/* Title and Summary Inline Flow */}
                    <div className={`text-lg sm:text-xl font-light leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
                      <span className={`font-semibold font-mono text-xl sm:text-xl font-mono tracking-wide mr-2.5 inline ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                        {project.title}
                      </span>
                      <span className="inline text-xl sm:text-xl fp-summary-light">{project.summary}</span>
                    </div>

                    {/* Category & Year Metadata */}
                    <div className="flex items-center justify-between text-sm sm:text-base font-mono pt-1">
                      <span className={`${isDark ? 'text-neutral-400' : 'text-neutral-600'} font-semibold fp-category-light`}>
                        {project.type}, {project.category}
                      </span>
                      <span className="text-[#D9A08B] font-semibold">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </section>
        ) : (
          /* List View */
          <section className="mt-8 px-6 sm:px-12 md:px-16 lg:px-20 w-full font-mono">
            <div className="relative border-t border-gray-300 w-full">
              {filteredProjects.map((project, index) => {
                const isHovered = !isMobile && activeHoverIndex === index;
                const isExpanded = expandedId === project.id;
                const formattedNum = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setActiveHoverIndex(index)}
                    onMouseLeave={() => setActiveHoverIndex(null)}
                    onMouseMove={handleMouseMove}
                    onClick={() => {
                      if (isMobile) {
                        setExpandedId(isExpanded ? null : project.id);
                      } else {
                        navigate(`/projects/${project.id}`);
                      }
                    }}
                    className={`group relative border-b border-gray-300 w-full transition-all duration-300 ${isHovered
                      ? "bg-[#D9A08B] text-white"
                      : isDark ? "hover:bg-white/5 text-white" : "hover:bg-gray-200/40 text-gray-900"
                      }`}
                  >
                    {/* Row Header */}
                    <div className="flex items-center justify-between py-5 px-4 cursor-pointer w-full">
                      {/* Index & Title */}
                      <div className="flex items-center gap-6 md:gap-10 z-10">
                        <span className={`text-base md:text-lg font-bold font-mono tracking-wider transition-colors duration-300 ${isHovered ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {formattedNum}
                        </span>
                        <h3
                          className={`text-xl sm:text-2xl md:text-3xl font-mono font-medium transition-transform duration-300 ease-out ${isHovered
                            ? "translate-x-3 text-white font-semibold"
                            : "text-gray-900"
                            }`}
                        >
                          {project.title}
                        </h3>
                      </div>

                      {/* White Arrow Icon (mobile: visible tappable expand/collapse control) */}
                      <button
                        type="button"
                        aria-expanded={isMobile ? isExpanded : undefined}
                        aria-label={
                          isMobile
                            ? isExpanded
                              ? "Collapse project details"
                              : "Expand project details"
                            : undefined
                        }
                        onClick={(e) => {
                          if (isMobile) {
                            e.stopPropagation();
                            setExpandedId(isExpanded ? null : project.id);
                          }
                        }}
                        className={`z-10 flex items-center justify-center transition-all duration-300 ${isHovered
                            ? "rotate-45 text-white scale-110"
                            : isMobile
                              ? `text-gray-400 ${isExpanded ? "rotate-90" : ""}`
                              : "text-gray-400 opacity-0 group-hover:opacity-100"
                          }`}
                      >
                        <ArrowUpRight size={16} />
                      </button>
                    </div>

                    {/* Mobile Expanded Preview: image left, description right */}
                    {isMobile && isExpanded && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className={`lg:hidden backdrop-blur-sm border-t border-gray-200 px-4 pt-4 pb-5 ${isDark ? 'bg-[#2a2a2a]/70' : 'bg-white/70'}`}
                      >
                        <div className="flex items-stretch gap-4">
                          <div className={`w-2/5 shrink-0 rounded-lg overflow-hidden ${isDark ? 'bg-[#2a2a2a]' : 'bg-neutral-100'}`}>
                            <img
                              src={project.image}
                              alt={project.title}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-center text-left">
                            <p className={`text-sm leading-relaxed font-normal ${isDark ? 'text-neutral-300' : 'text-gray-800'}`}>
                              {project.summary}
                            </p>
                            <div className={`mt-3 pt-2 border-t border-gray-200 flex flex-col gap-0.5 text-[11px] ${isDark ? 'text-neutral-400' : 'text-gray-600'}`}>
                              <span>{project.type} • {project.category}</span>
                              <span className="truncate">{project.location}</span>
                              <span className="text-[#D9A08B] font-bold">{project.year}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/projects/${project.id}`);
                          }}
                          className="mt-4 w-full flex items-center justify-center gap-2 bg-[#D9A08B] text-white font-mono text-sm font-semibold tracking-wide px-6 py-3 rounded-md transition-colors duration-300 hover:bg-[#4a6db5] cursor-pointer"
                        >
                          View More Details
                          <ArrowUpRight size={16} className="shrink-0" />
                        </button>
                      </div>
                    )}

                    {/* Floating Hover Preview Card */}
                    {isHovered && (
                      <div
                        style={{
                          top: `${hoverPos.y}px`,
                          left: `${hoverPos.x}px`,
                        }}
                        className={`hidden lg:flex -mt-40 absolute z-30 h-[380px] w-[650px] shadow-2xl rounded-xl overflow-hidden border pointer-events-none transition-all duration-150 ease-out backdrop-blur-md ${isDark ? 'bg-[#2a2a2a]/95 border-white/10' : 'bg-white/95 border-white/60'}`}
                      >
                        <div className="w-1/2 h-full overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-1/2 h-full p-6 flex flex-col justify-center text-left font-mono">
                          <p className={`text-sm md:text-xl leading-relaxed font-normal ${isDark ? 'text-neutral-300' : 'text-gray-800'}`}>
                            {project.summary}
                          </p>
                          <div className={`mt-4 pt-3 border-t border-gray-200 flex flex-col gap-1 text-xs ${isDark ? 'text-neutral-400' : 'text-gray-600'}`}>
                            <span>{project.type} • {project.category}</span>
                            <span>{project.location}</span>
                            <span className="text-[#D9A08B] font-bold mt-1">{project.year}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Footer Block */}
      <div className="relative z-10 w-screen border-t border-theme pt-12 backdrop-blur-md transition-colors duration-500" style={{ backgroundColor: 'color-mix(in srgb, var(--bg-primary) 70%, transparent)' }}>
        {/* <Meet /> */}
        <CTASection />
        <Footer />
      </div>

      {/* Rendered last so the page tags win over section-level ones */}
      <Helmet>
        <title>Projects — Architecture, Interior & Engineering Portfolio | Studio DNA</title>
        <meta
          name="description"
          content="Browse completed and ongoing architecture, interior, landscape and engineering projects by Studio DNA — resorts, villas, hospitals, campuses and more across Bangladesh."
        />
        <link rel="canonical" href="https://sdnabd.com/projects" />
        <meta property="og:title" content="Projects — Architecture, Interior & Engineering Portfolio | Studio DNA" />
        <meta
          property="og:description"
          content="Browse completed and ongoing architecture, interior, landscape and engineering projects by Studio DNA — resorts, villas, hospitals, campuses and more across Bangladesh."
        />
        <meta property="og:url" content="https://sdnabd.com/projects" />
        <meta property="og:type" content="website" />
      </Helmet>
    </div>
  );
}

export default FullProject;