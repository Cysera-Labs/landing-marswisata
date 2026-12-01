import { buildWaLink, company, copy, socialLinks } from "../data/content";
import { Icon } from "./Icons";

export function Footer() {
  return (
    <footer
      id="kontak"
      className="scroll-mt-24 border-t border-slate-100 bg-white pb-24 pt-12 sm:pb-10 sm:pt-14"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_0.9fr_1.2fr] lg:px-10">
        <div>
          <a href="#beranda" className="inline-block leading-none">
            <span className="block -rotate-2 text-2xl font-extrabold italic tracking-tight text-logo">
              {company.logo}
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.23em] text-slate-500">
              {company.tagline}
            </span>
          </a>
          <p className="mt-5 max-w-xs text-base leading-7 text-slate-600">
            {company.shortDescription}
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-700">
            {company.legalName}
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold text-slate-900">
            {copy.footer.contactHeading}
          </h2>
          <dl className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            <div>
              <dt className="font-semibold text-slate-800">
                {copy.footer.addressLabel}
              </dt>
              <dd>{company.address}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">
                {copy.footer.phoneLabel}
              </dt>
              <dd>
                <a
                  href={buildWaLink(copy.whatsapp.generalMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {company.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">
                {copy.footer.hoursLabel}
              </dt>
              <dd>{company.hours}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold text-slate-900">
            {copy.footer.socialHeading}
          </h2>
          <ul className="mt-4 space-y-3">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-base text-slate-600 transition hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold text-slate-900">
            {copy.footer.mapHeading}
          </h2>
          <div
            role="img"
            aria-label={company.mapLabel}
            className="mt-4 flex min-h-40 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.4103767011125!2d112.78517550000001!3d-7.3077084999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7faf4e096b507%3A0x7810eb8d7338f0b7!2sMars%20Wisata%20Tour%20and%20Travel!5e0!3m2!1sid!2sid!4v1796118888230!5m2!1sid!2sid"
              width="300"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-100 px-5 pt-5 text-center sm:px-8 lg:px-10">
        <p className="text-sm text-slate-500">{copy.footer.designNote}</p>
      </div>
    </footer>
  );
}
