
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function BookAppointment() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const inputStyle =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

  const labelStyle =
    "text-sm font-semibold text-slate-700";

  return (
    <main
  className="min-h-screen text-slate-800"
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

      {/* HEADER */}

      <header className="sticky top-0 z-50 border-b border-white/70 bg-white/75 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/" className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-2xl font-bold text-white">
              A
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide text-teal-900">
                ARHAM
              </h1>

              <p className="text-[10px] font-semibold tracking-[0.2em] text-slate-500">
                MEDICAL CENTRE
              </p>
            </div>

          </Link>

          <Link
            href="/"
            className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-600 hover:text-teal-700"
          >
            ← Back to Home
          </Link>

        </div>
      </header>

      {/* PAGE INTRODUCTION */}

      <section className="mx-auto max-w-4xl px-6 pb-8 pt-14 text-center">

        <p className="font-semibold tracking-[0.2em] text-teal-700">
          ARHAM MEDICAL CENTRE
        </p>

        <h2 className="mt-4 text-3xl font-bold text-[#173A40] md:text-5xl">
          Book an Appointment
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
          Please provide your details and preferred appointment
          information. Our team will contact you to discuss
          availability and confirm your appointment.
        </p>

      </section>

      {/* FORM SECTION */}

      <section className="mx-auto max-w-4xl px-5 pb-20">

        <div className="overflow-hidden rounded-[28px] border border-white/90 bg-white shadow-2xl shadow-teal-900/10 ring-1 ring-slate-200/50">

          <div className="bg-[#123F42] px-7 py-6 text-white md:px-10">

            <h3 className="text-xl font-bold">
              Patient Appointment Details
            </h3>

            <p className="mt-2 text-sm text-slate-200">
              Fields marked with * are compulsory.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-9 p-6 md:p-10"
          >

            {/* PATIENT INFORMATION */}

            <div>

              <div className="mb-6 rounded-xl bg-[#F0F7F4] px-5 py-4">
                <h3 className="text-lg font-bold text-[#173A40]">
                  Patient Information
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Enter the patient's basic contact details.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">

                <div>
                  <label className={labelStyle} htmlFor="fullName">
                    Patient Full Name *
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className={inputStyle}
                    required
                    minLength={2}
                  />
                </div>

                <div>
                  <label className={labelStyle} htmlFor="phone">
                    Mobile Number *
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    autoComplete="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    title="Please enter a 10-digit mobile number"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle} htmlFor="email">
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    autoComplete="email"
                    className={inputStyle}
                  />

                  <p className="mt-2 text-xs text-slate-500">
                    Optional. Enter this if you prefer email contact.
                  </p>
                </div>

                <div>
                  <label className={labelStyle} htmlFor="patientType">
                    Patient Type *
                  </label>

                  <select
                    id="patientType"
                    name="patientType"
                    className={inputStyle}
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select patient type
                    </option>

                    <option value="New Patient">
                      New Patient
                    </option>

                    <option value="Existing Patient">
                      Existing Patient
                    </option>

                    <option value="Booking for someone else">
                      Booking for Someone Else
                    </option>

                  </select>
                </div>

              </div>

            </div>

            <div className="border-t border-slate-100" />

            {/* APPOINTMENT INFORMATION */}

            <div>

              <div className="mb-6 rounded-xl bg-[#F0F7F4] px-5 py-4">
                <h3 className="text-lg font-bold text-[#173A40]">
                Appointment Information
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Select your preferred appointment details.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">

                <div>
                  <label className={labelStyle} htmlFor="service">
                    Appointment / Service Required *
                  </label>

                  <input
                    id="service"
                    name="service"
                    type="text"
                    placeholder="Enter required service or package"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle} htmlFor="date">
                    Preferred Appointment Date *
                  </label>

                  <input
                    id="date"
                    name="date"
                    type="date"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle} htmlFor="time">
                    Preferred Time *
                  </label>

                  <select
                    id="time"
                    name="time"
                    className={inputStyle}
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Choose preferred time
                    </option>

                    <option value="Morning">
                      Morning
                    </option>

                    <option value="Afternoon">
                      Afternoon
                    </option>

                    <option value="Evening">
                      Evening
                    </option>

                    <option value="Any time">
                      Any available time
                    </option>

                  </select>

                  <p className="mt-2 text-xs text-slate-500">
                    These are preferences, not confirmed time slots.
                  </p>
                </div>

                <div>
                  <label className={labelStyle} htmlFor="contactMethod">
                    Preferred Contact Method *
                  </label>

                  <select
                    id="contactMethod"
                    name="contactMethod"
                    className={inputStyle}
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Choose contact method
                    </option>

                    <option value="Phone Call">
                      Phone Call
                    </option>

                    <option value="WhatsApp">
                      WhatsApp
                    </option>

                    <option value="Email">
                      Email
                    </option>

                  </select>
                </div>

              </div>

            </div>

            <div className="border-t border-slate-100" />

            {/* ADDITIONAL INFORMATION */}

            <div>

              <div className="mb-6 rounded-xl bg-[#F0F7F4] px-5 py-4">
                <h3 className="text-lg font-bold text-[#173A40]">
                  Additional Information
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Optional information related to scheduling.
                </p>
              </div>

              <textarea
                name="message"
                rows={4}
                placeholder="Write any additional scheduling requirements here..."
                className={`${inputStyle} resize-none`}
              />

              <p className="mt-2 text-xs text-slate-500">
                Please do not enter diagnoses, medical history or
                other sensitive medical information in this field.
              </p>

            </div>

            {/* CONSENT */}

            <div className="rounded-xl bg-[#F0F7F4] p-5">

              <label className="flex items-start gap-3">

                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-1 h-4 w-4 accent-teal-700"
                />

                <span className="text-sm leading-6 text-slate-600">
                  I agree that ARHAM Medical Centre may contact me
                  using my provided contact details regarding this
                  appointment request.
                  <span className="ml-1 font-semibold text-red-600">
                    *
                  </span>
                </span>

              </label>

            </div>

            {/* SUBMIT */}

            <div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#087F73] px-6 py-4 font-bold text-white shadow-lg shadow-teal-900/10 transition hover:bg-[#06665D] focus:ring-4 focus:ring-teal-100"
              >
                Submit Appointment Request →
              </button>

              <p className="mt-4 text-center text-xs leading-6 text-slate-500">
                Submitting this form does not guarantee an appointment.
                Your requested date and time must be confirmed by
                ARHAM Medical Centre.
              </p>

            </div>

            {/* DEMO SUBMISSION MESSAGE */}

            {submitted && (
              <div
                role="status"
                className="rounded-xl border border-amber-200 bg-amber-50 p-5"
              >
                <h4 className="font-bold text-amber-900">
                  Form validation successful!
                </h4>

                <p className="mt-2 text-sm leading-6 text-amber-800">
                  This is currently a website demonstration.
                  Your appointment details have not been sent
                  or saved. We need to connect a secure database
                  and notification system before accepting real
                  appointment requests.
                </p>
              </div>
            )}

          </form>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="bg-[#102F35] px-6 py-8 text-center text-sm text-slate-300">

        © 2026 ARHAM Medical Centre. All rights reserved.

        <div className="mt-3">
          <Link href="/" className="hover:text-white">
            Return to Homepage
          </Link>
        </div>

      </footer>

    </main>
  );
}
