import { getAbout } from '@/lib/directus/queries';
import { generatePageMetadata } from '@/lib/seo/meta'
import Link from 'next/link';

export const metadata = generatePageMetadata(
  'About Us',
  'Learn about the National Livelihood Resources Institute, our mission, vision, and commitment to legal education excellence'
)

const SECTIONS: Section[] = [
  {
    id: "CVRUK-NLRI-OVERVIEW",
    menuLabel: "overview",
    title: "Overview of CVRU Khandwa – NLRI Partnership",
    subtitle: "Empowering Rural India through Education, Innovation, and Impact",
    // priority: 1,
    // date_published: "2025-01-10",
    media: {
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=2000",
      // video: null
    },
    description: [
      "Dr. C.V. Raman University, Khandwa (CVRUK) has officially partnered with the National Livelihood Resources Institute (NLRI), Ratlam to expand its academic and training ecosystem. Through this collaboration, a dedicated campus as per the MoU is being developed, creating new opportunities for students across India.",

      "NLRI, managed by the Gramin Vikas Trust (GVT), is a nationally recognized institution with a strong legacy in rural development, skill training, sustainable agriculture, and livelihood enhancement. The institute operates on a 10-hectare campus equipped with modern academic, residential, and research facilities, including the AICTE-approved School of Rural Management (SRM).",

      "This partnership strengthens CVRU Khandwa’s commitment to delivering industry-relevant education and hands-on training in rural management, natural resource management, agriculture, social entrepreneurship, and community development.",

      "Together, CVRUK and NLRI aim to develop career-ready professionals who are also socially responsible change-makers."
    ],
    highlights: [
      "AICTE-approved academic programs",
      "Nationally recognized rural development institute",
      "10+ hectares of modern academic infrastructure",
      "Strong industry and community network"
    ],
    offerings: [
      {
        id: "OFFER-01",
        title: "AICTE-approved Post Graduate Diplomas",
        icon: "🎓"
      },
      {
        id: "OFFER-02",
        title: "Specialized Certificate & Diploma Programs",
        icon: "📜"
      },
      {
        id: "OFFER-03",
        title: "Skill Development & Capacity Building Training",
        icon: "🛠️"
      },
      {
        id: "OFFER-04",
        title: "Research & Consultancy Services",
        icon: "📊"
      }
    ],
    cta: {
      label: "Explore Programs",
      link: "/about?section=programs"
    }
    // benefits: [
    //   "Access to state-of-the-art infrastructure",
    //   "National and international project exposure",
    //   "Diverse placement opportunities",
    //   "Hands-on field-based learning experience"
    // ],
    // call_to_action: {
    //   label: "Learn More About Programs",
    //   link: "https://example.com/cvru-nlri-programs"
    // },
    // tags: [
    //   "Partnership",
    //   "Rural Development",
    //   "Higher Education",
    //   "Skill Development"
    // ],
    //status: "published"
  },
  {
    id: "CAMPUS-INTRODUCTION",
    menuLabel: "Campus Intro",
    title: "Introduction to the CVRU Khandwa – NLRI Campus",
    subtitle: "A Hub for Rural Management Education and Research",
    media: {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSudhhkr74kcquebE6VErHC9vgqKKyezlCsSJb5VhXfCba4idyf32T5QYi9EV0G",
    },
    description: [
      "Located in the scenic surroundings of Bhadwasa village, Ratlam (Madhya Pradesh), the CVRU Khandwa – NLRI Campus offers a unique blend of academic excellence and hands-on rural innovation. Spread over more than 10 hectares along the banks of the Maleni River, the campus stands as a model of sustainable development, combining modern education facilities with eco-friendly infrastructure.",

      "The campus houses the National Livelihood Resources Institute (NLRI) and the School of Rural Management (SRM), both operated under the stewardship of Gramin Vikas Trust (GVT) — a national-level development organization with over three decades of field experience.",

      "Designed by experts from the Delhi School of Planning and Architecture, the earthquake-resistant structures, green landscapes, and water conservation systems make the campus a practical learning ground for rural development and natural resource management.",

      "The CVRUK-NLRI campus is not just a place for education — it’s a living ecosystem where theory meets practice, and where students, researchers, and rural communities collaborate to create lasting impact."
    ],
    highlights: [
      "AICTE-approved academic programs",
      "Nationally recognized rural development institute",
      "10+ hectares of modern academic infrastructure",
      "Strong industry and community network"
    ],
    offerings: [
      {
        id: "OFFER-01",
        title: "State-of-the-art academic blocks with smart classrooms and laboratories",
        icon: "🎓"
      },
      {
        id: "OFFER-02",
        title: "Specialized GIS Lab for advanced rural planning",
        icon: "📜"
      },
      {
        id: "OFFER-03",
        title: "AICTE-approved School of Rural Management (SRM)",
        icon: "🛠️"
      },
      {
        id: "OFFER-04",
        title: "Residential facilities: Meerashray Hostel and Balram Bhawan for students and trainees",
        icon: "📊"
      },
      {
        id: "OFFER-04",
        title: "Open laboratories, nurseries, research farms, and demonstration plots",
        icon: "📊"
      },
      {
        id: "OFFER-04",
        title: "Knowledge Centre and Library with over 6,000+ resources",
        icon: "📊"
      },
      {
        id: "OFFER-04",
        title: "Fully Wi-Fi enabled campus with IT and media labs",
        icon: "📊"
      },
      {
        id: "OFFER-04",
        title: "Sports and recreational areas, including dedicated grounds for football, cricket, and volleyball",
        icon: "📊"
      },
      {
        id: "OFFER-04",
        title: "Training Centres capable of hosting over 190 participants simultaneously.",
        icon: "📊"
      }
    ],
    cta: {
      label: "Explore Programs",
      link: "/about?section=programs"
    }
  },
  {
    id: "programs",
    menuLabel: "Programs",
    title: "Academic & Skill Development Programs",
    media: {
      image: "https://images.unsplash.com/photo-1588072432836-e10032774350"
    },
    offerings: [
      { id: "1", title: "PG Diploma in Rural Management", icon: "🎓" },
      { id: "2", title: "Certificate in Organic Farming", icon: "🌱" },
      { id: "3", title: "Community Development Programs", icon: "🏘️" }
    ]
  }
];

type Section = {
  id: string;
  menuLabel: string;
  title: string;
  subtitle?: string;
  media?: {
    image?: string;
    video?: string;
  };
  description?: string[];
  offerings?: {
    id: string;
    title: string;
    icon?: string;
  }[];
  highlights?: string[];
  cta?: {
    label: string;
    link: string;
  };
};

interface PageProps {
  searchParams: {
    section?: string;
  };
}


export default async function AboutPage({ searchParams }: PageProps) {
  // const about = await getAbout()
  // console.log('about', about)
  const activeId =  await searchParams.section || SECTIONS[0].id;
  console.log('abo', activeId)
  const activeSection =
    SECTIONS.find(section => section.id === activeId) || SECTIONS[0];
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors">

      {/* =======================
          TOP MENU (SSR)
      ======================= */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
  <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

    <span className="font-bold text-lg">CVRUK × NLRI</span>

    {/* Desktop Menu */}
    <div className="hidden md:flex space-x-8">
      {SECTIONS.map(section => (
        <Link
          key={section.id}
          href={section.id === SECTIONS[0].id ? '/about' : `/about?section=${section.id}`}
          className={`font-medium transition ${
            section.id === activeId
              ? "text-indigo-600 dark:text-indigo-400"
              : "hover:text-indigo-500"
          }`}
        >
          {section.menuLabel}
        </Link>
      ))}
    </div>

    {/* Mobile Dropdown (SSR SAFE) */}
    <form method="GET" action="/about" className="md:hidden">
      <select
        name="section"
        defaultValue={activeId}
        className="bg-transparent border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
      >
        {SECTIONS.map(section => (
          <option key={section.id} value={section.id}>
            {section.menuLabel}
          </option>
        ))}
      </select>
    </form>

  </div>
</nav>


      {/* =======================
          CONTENT SECTION
      ======================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 animate-fadeIn">

        {/* HERO */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {activeSection.title}
            </h1>

            {activeSection.subtitle && (
              <p className="text-lg text-indigo-600 dark:text-indigo-400">
                {activeSection.subtitle}
              </p>
            )}
          </div>

          {/* MEDIA */}
          {activeSection.media?.image && (
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={activeSection.media.image}
                alt={activeSection.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          )}

          {activeSection.media?.video && !activeSection.media?.image && (
            <video
              src={activeSection.media.video}
              autoPlay
              muted
              loop
              className="rounded-2xl shadow-2xl w-full"
            />
          )}
        </div>

        {/* DESCRIPTION */}
        {activeSection.description?.map((text, index) => (
          <p
            key={index}
            className="mb-4 max-w-7xl text-gray-700 dark:text-gray-300"
          >
            {text}
          </p>
        ))}

        {/* OFFERINGS */}
        {activeSection.offerings && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {activeSection.offerings.map(item => (
              <div
                key={item.id}
                className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:-translate-y-1 transition"
              >
                {item.icon && (
                  <div className="text-4xl mb-3">{item.icon}</div>
                )}
                <h3 className="font-semibold">{item.title}</h3>
              </div>
            ))}
          </div>
        )}

        {/* HIGHLIGHTS */}
        {activeSection.highlights && (
          <ul className="mt-16 space-y-4">
            {activeSection.highlights.map((highlight, i) => (
              <li key={i} className="flex items-center space-x-3">
                <span className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {/* CTA */}
        {activeSection.cta && (
          <div className="mt-16">
            <a
              href={activeSection.cta.link}
              className="inline-block px-10 py-4 rounded-full bg-indigo-600 text-white font-semibold hover:scale-105 transition"
            >
              {activeSection.cta.label}
            </a>
          </div>
        )}
      </section>
    </main>
  )
}
