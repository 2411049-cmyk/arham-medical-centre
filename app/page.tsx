
import Link from "next/link";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Packages", href: "#packages" },
  { name: "Partnership", href: "#partnership" },
  { name: "Contact", href: "#contact" },
];

const services = [
  {
    number: "01",
    title: "Facilities",
    description:
      "Explore the facilities available at ARHAM Medical Centre.",
    icon: "✳",
  },
  {
    number: "02",
    title: "Medical Services",
    description:
      "Discover the medical services offered by the centre.",
    icon: "⌕",
  },
  {
    number: "03",
    title: "Health Packages",
    description:
      "Explore tailored and customised healthcare packages.",
    icon: "◇",
  },
];

export default function Home() {
  return (
    <main
      className="min-h-screen text-[#172E35]"
      style={{
        backgroundImage: `
          radial-gradient(
            circle at 10% 15%,
            rgba(13, 148, 136, 0.16),
            transparent 32%
          ),
          radial-gradient(
            circle at 90% 75%,
            rgba(59, 130, 246, 0.12),
            transparent 32%
          ),
          linear-gradient(
            135deg,
            #EAF5F0 0%,
            #F8FBFA 48%,
            #EDF3F9 100%
          )
        `,
      }}
    >
      {/* RESPONSIVE NAVIGATION BAR */}

      <header className="sticky top-0 z-50 border-b border-white/70 bg-white/90 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">

          {/* LOGO */}

          <Link
            href="#home"
            className="flex shrink-0 items-center gap-2 sm:gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087F73] text-xl font-bold text-white sm:h-12 sm:w-12 sm:text-2xl">
              A
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-wide text-[#123D40] sm:text-xl">
                ARHAM
              </h1>

              <p className="text-[8px] font-semibold tracking-[0.2em] text-slate-500 sm:text-[10px]">
                MEDICAL CENTRE
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden items-center gap-4 whitespace-nowrap text-sm font-medium text-slate-600 xl:flex xl:gap-5">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="transition hover:text-[#087F73]"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* DESKTOP ACTION BUTTONS */}

          <div className="hidden shrink-0 items-center gap-2 xl:flex">

            <Link
              href="/book-appointment"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#087F73] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#06665D]"
            >
              Book Appointment ↗
            </Link>

            <Link
              href="/admin/login"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#087F73] bg-white px-4 py-3 text-sm font-semibold text-[#087F73] transition hover:bg-[#087F73] hover:text-white"
            >
              Admin Login
            </Link>

          </div>

          {/* MOBILE AND TABLET MENU */}

          <details className="relative xl:hidden">

            <summary
              aria-label="Open navigation menu"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-slate-200 bg-white text-2xl text-[#123D40] shadow-sm [&::-webkit-details-marker]:hidden"
            >
              <span aria-hidden="true">☰</span>
            </summary>

            <div className="absolute right-0 top-full z-50 mt-3 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">

              <nav className="flex flex-col gap-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#F0F7F4] hover:text-[#087F73]"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <Link
                href="/book-appointment"
                className="mt-3 flex w-full items-center justify-center rounded-xl bg-[#087F73] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#06665D]"
              >
                Book Appointment ↗
              </Link>

              <Link
                href="/admin/login"
                className="mt-2 flex w-full items-center justify-center rounded-xl border border-[#087F73] bg-white px-4 py-3 text-sm font-semibold text-[#087F73] transition hover:bg-[#087F73] hover:text-white"
              >
                Admin Login
              </Link>

            </div>

          </details>

        </div>
      </header>

      {/* HERO SECTION */}

      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:gap-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:py-24"
      >
        <div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#B7DFD6] bg-white px-4 py-2 text-xs font-semibold tracking-widest text-[#087F73]">
            <span className="h-2 w-2 rounded-full bg-[#087F73]" />
            WELCOME TO ARHAM MEDICAL CENTRE
          </div>

          <h2 className="max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight text-[#173A40] sm:text-5xl lg:text-6xl">
            Healthcare,
            <span className="block text-[#087F73]">
              centred around you.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            Discover our facilities, medical services and
            customised healthcare packages. Connect with
            ARHAM Medical Centre for information and
            appointment enquiries.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">

            <Link
              href="#services"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#087F73] px-6 py-4 font-semibold text-white shadow-lg shadow-teal-900/10 transition hover:bg-[#06665D] sm:w-auto sm:px-8"
            >
              Explore Services
            </Link>

            <Link
              href="/book-appointment"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#087F73] px-6 py-4 font-semibold text-white shadow-lg shadow-teal-900/10 transition hover:bg-[#06665D] sm:w-auto sm:px-8"
            >
              Book Appointment
            </Link>

          </div>

          <p className="mt-8 text-sm text-slate-500">
            Facilities • Services • Healthcare Packages
          </p>

        </div>

        {/* HERO VISUAL */}

        <div className="relative">

          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[#B8E3D7] blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] bg-[#DCEFE9] p-8 md:p-12">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/40" />

            <div className="relative rounded-3xl bg-white p-8 shadow-xl shadow-teal-900/10">

              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-wider text-[#087F73]">
                  ARHAM
                </span>

                <span className="rounded-full bg-[#E3F3EE] px-3 py-1 text-xs font-semibold text-[#087F73]">
                  MEDICAL CENTRE
                </span>
              </div>

              <div className="my-10 flex items-center justify-center">
                <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#E0F2EC]">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#087F73] text-7xl font-light text-white">
                    +
                  </div>
                </div>
              </div>

              <h3 className="text-center text-2xl font-bold text-[#173A40]">
                Your Healthcare Connection
              </h3>

              <p className="mt-3 text-center text-sm leading-6 text-slate-500">
                Explore information, services and ways to connect
                with ARHAM Medical Centre.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">

                <div className="rounded-xl bg-[#F1F7F5] p-4 text-center">
                  <p className="text-sm font-bold text-[#087F73]">
                    Facilities
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Explore
                  </p>
                </div>

                <div className="rounded-xl bg-[#F1F7F5] p-4 text-center">
                  <p className="text-sm font-bold text-[#087F73]">
                    Packages
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Discover
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}

      <section
        id="about"
        className="bg-white/45 px-6 py-24 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <div>
              <p className="font-semibold tracking-widest text-[#087F73]">
                GET TO KNOW US
              </p>

              <h2 className="mt-4 text-4xl font-bold leading-tight text-[#173A40]">
                About ARHAM Medical Centre
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                ARHAM Medical Centre brings information about
                its facilities, services and healthcare offerings
                together in one place.

                The centre's official introduction, background
                and approach will be presented here.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="rounded-2xl bg-[#F1F7F5] p-8">
                <h3 className="text-2xl font-bold text-[#087F73]">
                  Our Vision
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  The official vision statement of ARHAM
                  Medical Centre will be added here.
                </p>
              </div>

              <div className="rounded-2xl bg-[#E5F1ED] p-8">
                <h3 className="text-2xl font-bold text-[#087F73]">
                  Our Mission
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  The official mission statement of ARHAM
                  Medical Centre will be added here.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}

      <section id="services" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold tracking-widest text-[#087F73]">
              WHAT WE OFFER
            </p>

            <h2 className="mt-4 text-4xl font-bold text-[#173A40]">
              Facilities & Services
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore the facilities, services and healthcare
              options available at ARHAM Medical Centre.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="group rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#087F73] hover:shadow-xl hover:shadow-teal-900/5"
              >
                <div className="flex items-center justify-between">

                  <span className="text-sm font-semibold text-slate-400">
                    {service.number}
                  </span>

                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F3EF] text-3xl text-[#087F73]">
                    {service.icon}
                  </span>

                </div>

                <h3 className="mt-8 text-2xl font-bold text-[#173A40]">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {service.description}
                </p>

                <Link
                  href="#contact"
                  className="mt-8 inline-block font-semibold text-[#087F73] transition group-hover:translate-x-1"
                >
                  Enquire Now →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES SECTION */}

      <section
        id="packages"
        className="bg-white/30 px-6 py-24 backdrop-blur-sm"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="font-semibold tracking-widest text-[#087F73]">
              HEALTHCARE OPTIONS
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#173A40]">
              Tailored & Customised Packages
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-600">
              Explore healthcare packages and options
              designed around the requirements and offerings
              of ARHAM Medical Centre.
            </p>

            <Link
              href="#contact"
              className="mt-8 inline-block rounded-full bg-[#087F73] px-8 py-4 font-semibold text-white transition hover:bg-[#06665D]"
            >
              Enquire About Packages ↗
            </Link>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm md:p-12">

            <div className="flex items-center justify-between border-b border-slate-100 pb-6">
              <h3 className="text-xl font-bold text-[#173A40]">
                Healthcare Packages
              </h3>

              <span className="text-3xl text-[#087F73]">◇</span>
            </div>

            <div className="space-y-5 pt-7">

              <div className="rounded-xl bg-[#F3F8F6] p-5">
                <h4 className="font-bold text-[#173A40]">
                  Tailored Packages
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Details of tailored packages will be added
                  after client approval.
                </p>
              </div>

              <div className="rounded-xl bg-[#F3F8F6] p-5">
                <h4 className="font-bold text-[#173A40]">
                  Customised Packages
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Approved package details and pricing will
                  be displayed here.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP AND CORPORATE WELLNESS */}

      <section
        id="partnership"
        className="bg-white/40 px-6 py-24 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-7xl text-center">

          <p className="font-semibold tracking-widest text-[#087F73]">
            WORK WITH US
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#173A40]">
            Building Healthcare Partnerships
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Learn about partnership opportunities, affiliated
            centres and corporate health and wellness initiatives.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {[
              {
                title: "Affiliated Centres",
                description: "Discover our affiliated centre network.",
              },
              {
                title: "Partnership",
                description: "Learn about partnership opportunities and benefits.",
              },
              {
                title: "Corporate Wellness",
                description: "Explore corporate health and wellness programmes.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#F1F7F5] p-8 text-left"
              >
                <h3 className="text-xl font-bold text-[#173A40]">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>

                <Link
                  href="#contact"
                  className="mt-6 inline-block font-semibold text-[#087F73]"
                >
                  Know More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPOINTMENT SECTION */}

      <section id="appointment" className="px-6 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#123F42] px-8 py-14 text-white md:px-16 md:py-20">

          <div className="grid gap-8 md:grid-cols-2 md:items-center">

            <div>
              <p className="font-semibold tracking-widest text-[#A5DED0]">
                CONNECT WITH US
              </p>

              <h2 className="mt-4 text-4xl font-bold leading-tight">
                Looking to book an appointment?
              </h2>

              <p className="mt-5 leading-8 text-slate-200">
                Contact ARHAM Medical Centre for appointment
                enquiries and further information.
              </p>
            </div>

            <div className="md:text-right">
              <Link
                href="#contact"
                className="inline-block rounded-full bg-white px-9 py-4 font-bold text-[#087F73] transition hover:bg-[#E5F3EF]"
              >
                Make an Enquiry ↗
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS AND BLOGS */}

      <section className="bg-white/40 px-6 py-24 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">

          <div className="rounded-3xl bg-[#F1F7F5] p-9">
            <p className="font-semibold tracking-widest text-[#087F73]">
              CLIENT EXPERIENCES
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#173A40]">
              Clients & Testimonials
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Approved client feedback and testimonials
              will be presented in this section.
            </p>
          </div>

          <div
            id="blogs"
            className="rounded-3xl bg-[#E8F3EF] p-9"
          >
            <p className="font-semibold tracking-widest text-[#087F73]">
              LATEST UPDATES
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#173A40]">
              Our Blogs
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Read healthcare articles, updates and
              information published by ARHAM Medical Centre.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}

      <section
        id="contact"
        className="bg-white/25 px-6 py-24 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-7xl text-center">

          <p className="font-semibold tracking-widest text-[#087F73]">
            GET IN TOUCH
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#173A40]">
            Contact ARHAM Medical Centre
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Have an enquiry regarding services, packages,
            appointments, partnerships or careers?
            Connect with our team.
          </p>

          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-8">

            <h3 className="text-xl font-bold text-[#173A40]">
              How can we help you?
            </h3>

            <p className="mt-4 text-slate-600">
              Official contact details and enquiry form
              will be added after receiving them from the client.
            </p>

          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bg-[#102F35] px-6 py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>
            <h2 className="text-2xl font-bold tracking-wider">
              ARHAM
            </h2>

            <p className="mt-2 text-xs tracking-[0.25em] text-[#A5DED0]">
              MEDICAL CENTRE
            </p>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              Explore our facilities, services, healthcare
              packages and opportunities to connect.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>

            <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-slate-300">

              <Link href="#about" className="hover:text-white">
                About Us
              </Link>

              <Link href="#services" className="hover:text-white">
                Services
              </Link>

              <Link href="#packages" className="hover:text-white">
                Packages
              </Link>

              <Link href="#partnership" className="hover:text-white">
                Partnership
              </Link>

              <Link href="#blogs" className="hover:text-white">
                Blogs
              </Link>

              <Link href="#contact" className="hover:text-white">
                Contact
              </Link>

              <Link href="/admin/login" className="hover:text-[#A5DED0]">
                Admin Login
              </Link>

            </div>
          </div>

          <div>
            <h3 className="font-bold">Connect With Us</h3>

            <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-300">
              <span>YouTube</span>
              <span>Facebook</span>
              <span>LinkedIn</span>
              <span>Instagram</span>
              <span>X</span>
            </div>

            <div className="mt-7">
              <Link
                href="#appointment"
                className="inline-block rounded-full bg-[#087F73] px-6 py-3 font-semibold text-white transition hover:bg-[#06665D]"
              >
                Appointment Enquiry
              </Link>
            </div>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-slate-400">
          © 2026 ARHAM Medical Centre. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
