import React from 'react';
import { Section } from './Section';
import { MapPin, Phone, Mail, Clock, Bus } from 'lucide-react';

export function Location() {
  return (
    <Section id="location" className="bg-section-gerua-gold border-b border-ink-900/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-900 mb-3">
                07 · Visit & Contact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-ink-900 leading-tight mb-5">
                Find us in Sitalkuchi, Cooch Behar.
              </h2>
              <p className="text-sm sm:text-base text-slate-muted leading-relaxed mb-8">
                Centrally located in Sitalkuchi block, our campus is easily accessible and provides a safe, focused learning environment.
              </p>
            </div>

            <dl className="divide-y divide-ink-900/15 border-t border-b border-ink-900/15 text-sm bg-white/85 rounded-xl px-5 shadow-sm">
              <div className="py-4 flex items-start gap-4">
                <MapPin className="w-4 h-4 text-ink-900 mt-1 shrink-0" />
                <div>
                  <dt className="font-semibold text-ink-900 mb-0.5">Address</dt>
                  <dd className="text-slate-muted leading-relaxed">
                    Sitalkuchi High School, P.O. Sitalkuchi<br />
                    Dist. Cooch Behar, West Bengal – 736158
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <Clock className="w-4 h-4 text-ink-900 mt-1 shrink-0" />
                <div>
                  <dt className="font-semibold text-ink-900 mb-0.5">Office & Visiting Hours</dt>
                  <dd className="text-slate-muted leading-relaxed tabular-nums">
                    Mon – Fri: 10:30 AM – 4:30 PM<br />
                    Saturday: 10:30 AM – 2:00 PM
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <Bus className="w-4 h-4 text-ink-900 mt-1 shrink-0" />
                <div>
                  <dt className="font-semibold text-ink-900 mb-0.5">Transportation</dt>
                  <dd className="text-slate-muted leading-relaxed">
                    Well-connected by local bus routes and auto-rickshaws from Mathabhanga and surrounding areas.
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <Phone className="w-4 h-4 text-ink-900 mt-1 shrink-0" />
                <div>
                  <dt className="font-semibold text-ink-900 mb-0.5">Phone & Email</dt>
                  <dd className="flex flex-col gap-1 text-slate-muted">
                    <a
                      href="tel:7063079183"
                      className="hover:text-ink-900 transition-colors tabular-nums"
                    >
                      7063079183
                    </a>
                    <a
                      href="mailto:sitalkuchihighschoolcoob@gmail.com"
                      className="inline-flex items-center gap-1.5 hover:text-ink-900 transition-colors break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-ink-900 shrink-0" />
                      sitalkuchihighschoolcoob@gmail.com
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Campus Map Column */}
          <div className="lg:col-span-7">
            <div className="h-full min-h-[360px] rounded-xl overflow-hidden border-2 border-white/80 bg-white relative shadow-md">
              <img
                src="/images/270.jpg"
                alt="Sitalkuchi High School Location Map"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover min-h-[360px]"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
