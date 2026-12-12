
import Link from "next/link";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Facilities", href: "#facilities" },
  { name: "Packages", href: "#packages" },
  { name: "Corporate", href: "#corporate" },
  { name: "Contact", href: "#contact" },
];

const credentials = [
  {
    number: "01",
    title: "NABL-accredited Centre",
    description: "Accreditation as stated by ARHAM Medical Centre.",
    icon: "✧",
  },
  {
    number: "02",
    title: "DG Shipping-approved",
    description: "Approved Medical Centre.",
    icon: "⚓",
  },
  {
    number: "03",
    title: "Oil & Gas UK",
    description: "On the panel of Oil & Gas UK.",
    icon: "◈",
  },
  {
    number: "04",
    title: "Panama Consulate",
    description: "On the panel of the Panama Consulate.",
    icon: "◎",
  },
  {
    number: "05",
    title: "Leading TPA Networks",
    description: "On the panel of leading TPAs for pre-policy check-ups.",
    icon: "✚",
  },
];

const services = [
  {
    number: "01",
    title: "Pre-Employment Check-up",
    description:
      "Medical examinations for candidates as part of pre-employment health assessment requirements.",
    tag: "Employment Health",
    icon: "✚",
  },
  {
    number: "02",
    title: "Annual Health Check-up",
    description:
      "Periodic employee health assessments supporting preventive healthcare and workforce wellness.",
    tag: "Preventive Healthcare",
    icon: "♡",
  },
  {
    number: "03",
    title: "On-site Health Check-up Camps",
    description:
      "Health check-up camps organised at workplaces and client premises for convenient employee assessments.",
    tag: "Workplace Healthcare",
    icon: "✳",
  },
];

const facilities = [
  {
    number: "01",
    title: "NABL-accredited Pathology Lab",
    description: "Pathology laboratory services.",
    icon: "⚕",
  },
  {
    number: "02",
    title: "X-Ray",
    description: "Radiology facility for X-ray examinations.",
    icon: "▦",
  },
  {
    number: "03",
    title: "ECG",
    description: "Electrocardiography facility.",
    icon: "♡",
  },
  {
    number: "04",
    title: "TMT",
    description: "Treadmill Test facility.",
    icon: "↗",
  },
  {
    number: "05",
    title: "Audiometry",
    description: "Hearing assessment facility.",
    icon: "◖",
  },
  {
    number: "06",
    title: "PFT",
    description: "Pulmonary Function Test facility.",
    icon: "◉",
  },
  {
    number: "07",
    title: "Physical Check-up",
    description: "Physical examination facility.",
    icon: "✚",
  },
];

const advantages = [
  {
    number: "01",
    title: "Workplace-focused Healthcare",
    description:
      "Healthcare assessment services designed around employment and organisational requirements.",
    icon: "▣",
  },
  {
    number: "02",
    title: "Diagnostic Facilities",
    description:
      "Access to listed pathology, radiology and medical testing facilities.",
    icon: "⌕",
  },
  {
    number: "03",
    title: "On-site Health Camps",
    description:
      "Health check-up camps can be organised at workplace and client locations.",
    icon: "✳",
  },
];

const faqs = [
  {
    question: "What healthcare services does ARHAM Medical Centre offer?",
    answer:
      "ARHAM Medical Centre lists Pre-Employment Check-ups, Annual Health Check-ups and On-site Health Check-up Camps among its services.",
  },
  {
    question: "What medical facilities are available?",
    answer:
      "The listed facilities include a NABL-accredited Pathology Lab, X-Ray, ECG, TMT, Audiometry, PFT and Physical Check-up.",
  },
  {
    question: "Does ARHAM organise on-site employee health camps?",
    answer:
      "Yes. On-site Health Check-up Camps are among the services offered by ARHAM Medical Centre. Contact the centre to discuss your organisation's requirements.",
  },
  {
    question: "Does ARHAM provide pre-policy check-ups?",
    answer:
      "ARHAM Medical Centre states that it is on the panel of leading TPA networks for pre-policy check-ups. Contact the centre for specific TPA and appointment details.",
  },
  {
    question: "Can organisations enquire about customised healthcare packages?",
    answer:
      "Yes. Organisations can contact ARHAM Medical Centre to enquire about tailored and customised healthcare packages.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-[11px] font-bold tracking-[0.2em] text-[#087F73] sm:text-xs">
        {eyebrow}
      </p>

      <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-[#173A40] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F7FAF8] text-[#173A40]">

      {/* NAVIGATION */}

      <header className="sticky top-0 z-50 border-b border-[#E1EBE6] bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">

          <Link
            href="#home"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="ARHAM Medical Centre home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087F73] text-xl font-bold text-white sm:h-11 sm:w-11">
              A
            </div>

            <div>
              <p className="text-lg font-extrabold tracking-wide text-[#123D40] sm:text-xl">
                ARHAM
              </p>
              <p className="text-[8px] font-bold tracking-[0.2em] text-slate-500 sm:text-[10px]">
                MEDICAL CENTRE
              </p>
            </div>
          </Link>

          {/* DESKTOP NAV */}

          <nav className="hidden items-center gap-3 whitespace-nowrap text-[13px] font-medium text-slate-600 xl:flex 2xl:gap-5 2xl:text-sm">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="transition-colors hover:text-[#087F73]"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Link
              href="/book-appointment"
              className="rounded-full bg-[#087F73] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#06665D]"
            >
              Make an Enquiry ↗
            </Link>

            <Link
              href="/admin/login"
              className="rounded-full border border-[#087F73] px-4 py-3 text-sm font-semibold text-[#087F73] transition hover:bg-[#087F73] hover:text-white"
            >
              Admin Login
            </Link>
          </div>

          {/* MOBILE MENU */}

          <details className="relative xl:hidden">
            <summary
              aria-label="Open navigation menu"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-slate-200 bg-white text-2xl text-[#123D40] [&::-webkit-details-marker]:hidden"
            >
              <span aria-hidden="true">☰</span>
            </summary>

            <div className="absolute right-0 top-full z-50 mt-3 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
              <nav className="flex flex-col gap-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#EFF7F3] hover:text-[#087F73]"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <Link
                href="/book-appointment"
                className="mt-3 flex justify-center rounded-xl bg-[#087F73] px-4 py-3 text-sm font-semibold text-white"
              >
                Make an Enquiry ↗
              </Link>

              <Link
                href="/admin/login"
                className="mt-2 flex justify-center rounded-xl border border-[#087F73] px-4 py-3 text-sm font-semibold text-[#087F73]"
              >
                Admin Login
              </Link>
            </div>
          </details>
        </div>
      </header>

      {/* HERO */}

      <section
        id="home"
        className="scroll-mt-24 relative overflow-hidden bg-gradient-to-br from-[#E0F2EC] via-[#F3F9F6] to-[#E9F3F3]"
      >
        <div className="pointer-events-none absolute -right-32 -top-28 h-96 w-96 rounded-full border-[45px] border-white/40" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-5 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:py-16">

          {/* HERO COPY */}

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B7DFD6] bg-white/90 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-[#087F73] sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#087F73]" />
              OCCUPATIONAL HEALTHCARE & DIAGNOSTICS
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#173A40] sm:text-5xl lg:text-6xl">
              Healthcare,
              <span className="mt-1 block text-[#087F73]">
                centred around you.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Comprehensive workplace health assessments,
              diagnostic facilities and healthcare services
              for individuals and organisations.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book-appointment"
                className="inline-flex items-center justify-center rounded-full bg-[#087F73] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition hover:-translate-y-0.5 hover:bg-[#06665D]"
              >
                Enquire for Healthcare Services ↗
              </Link>

              <Link
                href="#about"
                className="inline-flex items-center justify-center rounded-full border border-[#087F73] bg-white px-7 py-3.5 text-sm font-bold text-[#087F73] transition hover:bg-[#E5F3EF]"
              >
                Discover ARHAM
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold tracking-wide text-slate-500 sm:text-xs">
              <span>Workplace Health</span>
              <span className="text-[#087F73]">•</span>
              <span>Medical Diagnostics</span>
              <span className="text-[#087F73]">•</span>
              <span>Preventive Check-ups</span>
            </div>
          </div>

          {/* HERO VISUAL */}

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[#A9DBCC] blur-3xl" />

            <div className="relative rounded-[2rem] border border-white/70 bg-white/50 p-3 shadow-xl shadow-teal-900/5 backdrop-blur-sm sm:p-5">
              <div className="rounded-[1.5rem] bg-white p-6 shadow-sm sm:p-8">

                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-wide text-[#087F73]">
                    ARHAM
                  </span>

                  <span className="rounded-full bg-[#E3F3EE] px-3 py-1.5 text-[10px] font-bold tracking-wide text-[#087F73]">
                    MEDICAL CENTRE
                  </span>
                </div>

                <div className="my-7 flex items-center justify-center">
                  <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#E3F3EE] sm:h-48 sm:w-48">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#087F73] text-7xl font-light text-white sm:h-36 sm:w-36 sm:text-8xl">
                      +
                    </div>
                  </div>
                </div>

                <h2 className="text-center text-xl font-extrabold text-[#173A40] sm:text-2xl">
                  Your Healthcare Connection
                </h2>

                <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-6 text-slate-500">
                  Medical assessments, diagnostics and
                  workplace healthcare support.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-[#F0F7F4] p-3 text-center">
                    <p className="text-xl font-extrabold text-[#087F73]">05</p>
                    <p className="mt-1 text-[10px] font-semibold text-slate-500">
                      Credentials
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F0F7F4] p-3 text-center">
                    <p className="text-xl font-extrabold text-[#087F73]">03</p>
                    <p className="mt-1 text-[10px] font-semibold text-slate-500">
                      Services
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F0F7F4] p-3 text-center">
                    <p className="text-xl font-extrabold text-[#087F73]">07</p>
                    <p className="mt-1 text-[10px] font-semibold text-slate-500">
                      Facilities
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US & CREDENTIALS */}

      <section
        id="about"
        className="scroll-mt-24 border-b border-[#E1EBE6] bg-white px-5 py-12 sm:px-6 md:py-14"
      >
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">

            <div className="lg:py-3">
              <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#087F73]">
                ABOUT ARHAM MEDICAL CENTRE
              </p>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#173A40] sm:text-4xl">
                A Trusted Partner in
                <span className="block text-[#087F73]">
                  Occupational Healthcare.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                ARHAM Medical Centre provides occupational
                healthcare assessments and diagnostic support
                through its medical facilities and healthcare
                services.
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Its listed accreditations and institutional
                empanelments reflect its professional
                associations across healthcare and
                occupational medical services.
              </p>

              <Link
                href="#services"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087F73] transition hover:gap-4"
              >
                Explore Our Services →
              </Link>
            </div>

            <div>
              <div className="mb-5">
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#087F73]">
                  TRUST & RECOGNITION
                </p>

                <h3 className="mt-2 text-xl font-extrabold text-[#173A40] sm:text-2xl">
                  Accreditations & Empanelments
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {credentials.map((item, index) => (
                  <article
                    key={item.number}
                    className={`group flex gap-3 rounded-xl border border-[#E1EBE6] bg-[#FBFDFC] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#087F73] hover:shadow-md ${
                      index === 4 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F3EF] text-xl text-[#087F73] transition group-hover:bg-[#087F73] group-hover:text-white">
                      {item.icon}
                    </div>

                    <div>
                      <h4 className="text-sm font-bold leading-5 text-[#173A40]">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section
        id="services"
        className="scroll-mt-24 bg-[#F5F9F7] px-5 py-12 sm:px-6 md:py-14"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionHeading
                eyebrow="OUR SERVICES"
                title="Healthcare Solutions for Every Workplace"
              />
            </div>

            <p className="max-w-xl text-sm leading-7 text-slate-600">
              Employee health assessments and workplace
              healthcare services designed around
              organisational requirements.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group relative overflow-hidden rounded-2xl border border-[#E1EBE6] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#087F73] hover:shadow-xl"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#E8F4EF] transition group-hover:scale-125" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-widest text-slate-400">
                      SERVICE {service.number}
                    </span>

                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#087F73] text-2xl text-white">
                      {service.icon}
                    </span>
                  </div>

                  <span className="mt-7 inline-flex rounded-full bg-[#EAF5F0] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#087F73]">
                    {service.tag}
                  </span>

                  <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#173A40]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <Link
                    href="/book-appointment"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#087F73] transition group-hover:gap-4"
                  >
                    Enquire Now →
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* FACILITIES */}

      <section
        id="facilities"
        className="scroll-mt-24 border-y border-[#E1EBE6] bg-white px-5 py-12 sm:px-6 md:py-14"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="OUR FACILITIES"
              title="Medical & Diagnostic Facilities"
            />

            <p className="max-w-xl text-sm leading-7 text-slate-600">
              Medical testing, diagnostic and examination
              facilities supporting healthcare assessments.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {facilities.map((facility) => (
              <article
                key={facility.number}
                className="group rounded-xl border border-[#E1EBE6] bg-[#FBFDFC] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#087F73] hover:bg-white hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-widest text-slate-400">
                    FACILITY {facility.number}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F3EF] text-xl text-[#087F73] transition group-hover:bg-[#087F73] group-hover:text-white">
                    {facility.icon}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#173A40]">
                  {facility.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  {facility.description}
                </p>

                <Link
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#087F73]"
                >
                  Enquire About Facility →
                </Link>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* WHY ARHAM */}

      <section className="bg-[#123F42] px-5 py-12 text-white sm:px-6 md:py-14">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#A5DED0]">
                THE ARHAM APPROACH
              </p>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
                Healthcare Support That Works Around Your Organisation.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-200">
                From employee health assessments to on-site
                camps and diagnostic facilities, explore the
                healthcare services available through ARHAM.
              </p>

              <Link
                href="/book-appointment"
                className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-[#087F73] transition hover:bg-[#E5F3EF]"
              >
                Discuss Your Requirements ↗
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {advantages.map((item) => (
                <article
                  key={item.number}
                  className="rounded-xl border border-white/15 bg-white/5 p-5 transition hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-xl text-[#A5DED0]">
                    {item.icon}
                  </div>

                  <p className="mt-4 text-[10px] font-bold tracking-widest text-[#A5DED0]">
                    {item.number}
                  </p>

                  <h3 className="mt-2 text-base font-bold leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-300">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* HEALTHCARE PACKAGES */}

      <section
        id="packages"
        className="scroll-mt-24 bg-[#F5F9F7] px-5 py-12 sm:px-6 md:py-14"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#087F73]">
              HEALTHCARE PROGRAMMES
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#173A40] sm:text-4xl">
              Tailored & Customised Health Check-up Packages
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
              Explore healthcare package options designed
              around your organisation's requirements and
              the services offered by ARHAM Medical Centre.
            </p>

            <Link
              href="/book-appointment"
              className="mt-6 inline-flex rounded-full bg-[#087F73] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#06665D]"
            >
              Enquire About Packages ↗
            </Link>
          </div>

          <div className="rounded-2xl border border-[#DFEAE5] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-[#087F73]">
                  FOR ORGANISATIONS
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#173A40]">
                  Corporate Health Check-ups
                </h3>
              </div>

              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5F3EF] text-2xl text-[#087F73]">
                ◇
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex gap-3 rounded-xl bg-[#F3F8F6] p-4">
                <span className="text-lg text-[#087F73]">✓</span>
                <div>
                  <h4 className="text-sm font-bold text-[#173A40]">
                    Tailored Packages
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Enquire about package options for your organisation.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 rounded-xl bg-[#F3F8F6] p-4">
                <span className="text-lg text-[#087F73]">✓</span>
                <div>
                  <h4 className="text-sm font-bold text-[#173A40]">
                    Workplace Health Camps
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Discuss on-site employee health assessment requirements.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 rounded-xl bg-[#F3F8F6] p-4">
                <span className="text-lg text-[#087F73]">✓</span>
                <div>
                  <h4 className="text-sm font-bold text-[#173A40]">
                    Pre-Employment & Annual Check-ups
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Explore employee health assessment services.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CORPORATE PARTNERSHIPS */}

      <section
        id="corporate"
        className="scroll-mt-24 border-y border-[#E1EBE6] bg-white px-5 py-12 sm:px-6 md:py-14"
      >
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="CORPORATE & INSTITUTIONAL ASSOCIATIONS"
            title="Building Healthcare Partnerships"
            description="Connect with ARHAM Medical Centre to discuss workplace healthcare, institutional associations and corporate health programmes."
          />

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Affiliated Centres",
                description:
                  "Information about affiliated centres and their healthcare services.",
                icon: "⌖",
              },
              {
                title: "Institutional Partnerships",
                description:
                  "Explore professional healthcare associations and partnership opportunities.",
                icon: "◇",
              },
              {
                title: "Corporate Wellness",
                description:
                  "Discuss employee health check-ups and workplace healthcare requirements.",
                icon: "✧",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="group rounded-xl border border-[#E1EBE6] bg-[#FBFDFC] p-6 transition hover:-translate-y-1 hover:border-[#087F73] hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F3EF] text-xl text-[#087F73]">
                  {item.icon}
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-[#173A40]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>

                <Link
                  href="/book-appointment"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087F73] transition group-hover:gap-4"
                >
                  Make an Enquiry →
                </Link>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* APPOINTMENT CALL TO ACTION */}

      <section className="px-5 py-10 sm:px-6 md:py-12">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#087F73] to-[#075B55] px-6 py-9 text-white sm:px-10 md:flex md:items-center md:justify-between md:gap-8">

          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#BCE9DB]">
              CONNECT WITH ARHAM
            </p>

            <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
              Let's Discuss Your Healthcare Requirements.
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/85">
              Get in touch for information about services,
              facilities, health check-up packages and
              workplace healthcare.
            </p>
          </div>

          <Link
            href="/book-appointment"
            className="mt-6 inline-flex shrink-0 items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#087F73] transition hover:-translate-y-0.5 hover:bg-[#E5F3EF] md:mt-0"
          >
            Send an Enquiry ↗
          </Link>

        </div>
      </section>

      {/* FAQ */}

      <section className="border-y border-[#E1EBE6] bg-white px-5 py-12 sm:px-6 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.7fr_1.3fr]">

          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#087F73]">
              NEED TO KNOW MORE?
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#173A40] sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Find information about ARHAM's services,
              diagnostic facilities and workplace healthcare.
            </p>

            <Link
              href="/book-appointment"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087F73]"
            >
              Ask Us a Question →
            </Link>
          </div>

          <div className="space-y-3">
            {faqs.map((item, index) => (
              <details
                key={item.question}
                className="group rounded-xl border border-[#E1EBE6] bg-[#FBFDFC] p-4 open:bg-[#F1F8F5]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#173A40] [&::-webkit-details-marker]:hidden">
                  <span>
                    {item.question}
                  </span>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E5F3EF] text-[#087F73] transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-3 border-t border-[#DCEAE4] pt-3 text-sm leading-7 text-slate-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="scroll-mt-24 bg-[#F5F9F7] px-5 py-12 sm:px-6 md:py-14"
      >
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#087F73]">
            GET IN TOUCH
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-[#173A40] sm:text-4xl">
            Contact ARHAM Medical Centre
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Have an enquiry regarding medical services,
            facilities, healthcare packages or corporate
            health programmes? Connect with our team.
          </p>

          <div className="mx-auto mt-7 max-w-3xl rounded-2xl border border-[#E1EBE6] bg-white p-7 shadow-sm sm:p-9">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5F3EF] text-2xl text-[#087F73]">
              ✉
            </div>

            <h3 className="mt-4 text-xl font-bold text-[#173A40]">
              How can we help you?
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Contact us for further information about
              our healthcare services and facilities.
            </p>

            <Link
              href="/book-appointment"
              className="mt-5 inline-flex rounded-full bg-[#087F73] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#06665D]"
            >
              Contact Our Team ↗
            </Link>

          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bg-[#102F35] px-5 py-10 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">

          <div>
            <h2 className="text-2xl font-extrabold tracking-wider">
              ARHAM
            </h2>

            <p className="mt-1 text-[10px] font-bold tracking-[0.25em] text-[#A5DED0]">
              MEDICAL CENTRE
            </p>

            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
              Occupational healthcare, medical diagnostics,
              employee health assessments and workplace
              healthcare services.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-300">
              <Link href="#about" className="hover:text-white">About Us</Link>
              <Link href="#services" className="hover:text-white">Services</Link>
              <Link href="#facilities" className="hover:text-white">Facilities</Link>
              <Link href="#packages" className="hover:text-white">Packages</Link>
              <Link href="#corporate" className="hover:text-white">Corporate</Link>
              <Link href="#contact" className="hover:text-white">Contact</Link>

              <Link
                href="/admin/login"
                className="font-semibold text-[#A5DED0] hover:text-white"
              >
                Admin Login
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Connect With Us</h3>

            <p className="mt-4 text-sm leading-6 text-slate-300">
              For information regarding health check-ups,
              medical facilities and corporate healthcare
              requirements, contact our team.
            </p>

            <Link
              href="/book-appointment"
              className="mt-5 inline-flex rounded-full bg-[#087F73] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#06665D]"
            >
              Make an Enquiry ↗
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-center text-xs text-slate-400">
          © 2026 ARHAM Medical Centre. All rights reserved.
        </div>
      </footer>

    </main>
  );
}
