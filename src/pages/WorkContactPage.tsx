import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Upload,
  X,
  AlertCircle,
} from 'lucide-react';
import { CtaLink } from '../components/CtaLink';
import { ResilientImage } from '../components/ResilientImage';
import { useGsapReveal } from '../hooks/useGsapReveal';
import {
  AUTHENTIC_IMAGES,
  BRAND_INFO,
  PORTFOLIO_ITEMS,
  type PageRoute,
  type ProjectMediaItem,
} from '../data/lvResinData';

interface WorkContactPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

type PortfolioFilter = 'All' | 'Resin Floor Art' | 'Garage Coatings' | 'Painting Concepts';

export const WorkContactPage: React.FC<WorkContactPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'work-contact');

  const [filter, setFilter] = useState<PortfolioFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<ProjectMediaItem | null>(null);

  // Form State
  const [csrfToken, setCsrfToken] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectLocation, setProjectLocation] = useState('');
  const [country, setCountry] = useState('United States');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Resin Floor Art']);
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [approximateArea, setApproximateArea] = useState('');
  const [preferredTimeline, setPreferredTimeline] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);
  const [companyWebsite, setCompanyWebsite] = useState(''); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<{
    referenceId: string;
    emailDispatched: boolean;
    message: string;
  } | null>(null);

  const fetchToken = async () => {
    try {
      const res = await fetch('/api/inquiry-token');
      if (res.ok) {
        const data = (await res.json()) as { token?: string };
        if (data.token) setCsrfToken(data.token);
      }
    } catch {
      // Token will be requested again on retry if network hiccupped
    }
  };

  useEffect(() => {
    fetchToken();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredPortfolio =
    filter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  const isInternationalCountry =
    country.trim().length > 0 &&
    !['usa', 'us', 'united states', 'united states of america'].includes(
      country.trim().toLowerCase()
    );

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 4);
    setPhotos(files);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitResult(null);

    if (fullName.trim().length < 2) {
      setSubmitError('Please enter your full name.');
      return;
    }
    if (!/^[+\d()\-\s.]{7,30}$/.test(phone.trim())) {
      setSubmitError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setSubmitError('Please enter a valid email address.');
      return;
    }
    if (projectLocation.trim().length < 2 || country.trim().length < 2) {
      setSubmitError('Please enter your project city/state and country.');
      return;
    }
    if (selectedServices.length === 0) {
      setSubmitError('Please select at least one service required.');
      return;
    }
    if (description.trim().length < 15) {
      setSubmitError('Please describe your project (at least 15 characters).');
      return;
    }

    setSubmitting(true);
    try {
      let tokenToUse = csrfToken;
      if (!tokenToUse) {
        const tokenRes = await fetch('/api/inquiry-token');
        if (tokenRes.ok) {
          const tokenJson = (await tokenRes.json()) as { token?: string };
          tokenToUse = tokenJson.token || '';
        }
      }

      const formData = new FormData();
      formData.append('csrfToken', tokenToUse);
      formData.append('companyWebsite', companyWebsite);
      formData.append('fullName', fullName.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('projectLocation', projectLocation.trim());
      formData.append('country', country.trim());
      formData.append('services', JSON.stringify(selectedServices));
      formData.append('propertyType', propertyType);
      formData.append('approximateArea', approximateArea.trim());
      formData.append('preferredTimeline', preferredTimeline.trim());
      formData.append('description', description.trim());
      photos.forEach((file) => {
        formData.append('photos', file);
      });

      const response = await fetch('/api/inquiries', {
        method: 'POST',
        body: formData,
      });

      const payload = (await response.json()) as {
        accepted?: boolean;
        referenceId?: string;
        emailDispatched?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.accepted) {
        setSubmitError(
          payload.error ||
            'Unable to submit your project details right now. Please call +1 719-507-5901 directly.'
        );
        await fetchToken();
        return;
      }

      setSubmitResult({
        referenceId: payload.referenceId || 'LV-RECEIVED',
        emailDispatched: Boolean(payload.emailDispatched),
        message: payload.message || 'Your project enquiry has been accepted.',
      });

      // Reset inputs on confirmed backend acceptance
      setFullName('');
      setPhone('');
      setEmail('');
      setProjectLocation('');
      setApproximateArea('');
      setPreferredTimeline('');
      setDescription('');
      setPhotos([]);
      await fetchToken();
    } catch {
      setSubmitError(
        'Network error reaching the LV RESIN server. Please call +1 719-507-5901 or email lvresinn@gmail.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* 1. About Luis Villegas — Artist Profile Hero */}
      <section id="about-luis" className="bg-[#17191D] text-[#F8F7F4] pt-32 pb-20 md:pb-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p data-hero-stagger className="text-sm font-semibold text-[#D4B77D]">
                Page 04 · About Luis Villegas · Owner &amp; Resin Floor Artist
              </p>
              <h1
                data-hero-stagger
                className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[0.96]"
              >
                Meet <span className="lv-text-gold-aqua">Luis Villegas.</span>
              </h1>
              <p
                data-hero-stagger
                className="text-base sm:text-lg text-[#D7DBE0] leading-relaxed"
              >
                Founder and creative force behind <strong className="text-[#F8F7F4]">LV RESIN</strong>
                , Luis Villegas is a Denver, Colorado resin floor artist and interior/exterior
                painting professional known for bold metallic pours, mirror-finish garage coatings,
                and bespoke residential and commercial surface transformations.
              </p>
              <div
                data-hero-stagger
                className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#46515D]/50 text-sm"
              >
                <div>
                  <p className="text-[#B9C2CC]">Primary Studio Base</p>
                  <p className="font-display font-bold text-lg text-[#F8F7F4] mt-0.5">
                    {BRAND_INFO.location}
                  </p>
                </div>
                <div>
                  <p className="text-[#B9C2CC]">Confirmed Craft</p>
                  <p className="font-display font-bold text-lg text-[#F8F7F4] mt-0.5">
                    Resin Floor Art &amp; Painting
                  </p>
                </div>
              </div>
              <div data-hero-stagger className="pt-2 flex flex-wrap gap-4">
                <CtaLink
                  label="Book Your Project With Luis"
                  to="/work-contact"
                  hash="project-enquiry"
                  onNavigate={onNavigate}
                  variant="gold"
                  size="lg"
                />
                <CtaLink
                  label="Call Luis"
                  href={BRAND_INFO.phoneHref}
                  variant="light"
                  size="lg"
                />
              </div>
            </div>

            <div data-hero-stagger className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-stretch">
                <div className="col-span-7 relative h-[400px] sm:h-[520px] rounded-3xl overflow-hidden bg-[#46515D]/30 shadow-2xl">
                  <ResilientImage
                    src={AUTHENTIC_IMAGES.ownerStudioWall}
                    alt="Luis Villegas standing in front of the white LV resin studio wall logo and a black-and-pearl swirl resin floor"
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                    fallbackTitle="Luis Villegas Studio"
                  />
                </div>
                <div className="col-span-5 relative h-[400px] sm:h-[520px] rounded-3xl overflow-hidden bg-[#46515D]/30 shadow-2xl">
                  <ResilientImage
                    src={AUTHENTIC_IMAGES.ownerTeamFloor}
                    alt="Luis Villegas in a cobalt blue jacket standing with collaborating artists on a freshly poured metallic resin floor"
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                    fallbackTitle="Luis Villegas Team"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Open Editorial Project Portfolio */}
      <section id="portfolio" className="bg-[#F8F7F4] text-[#17191D] py-20 md:py-28 scroll-mt-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-sm font-semibold text-[#245DB2]">
                Our Projects · Original LV RESIN Installations &amp; Studio Concepts
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02]">
                Crafted on site.{' '}
                <span className="lv-text-emerald-gold">Built to be remembered.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#D7DBE0]/65 rounded-2xl">
                {(
                  ['All', 'Resin Floor Art', 'Garage Coatings', 'Painting Concepts'] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-colors cursor-pointer border-0 ${
                      filter === cat
                        ? 'bg-[#0F5E48] text-[#F8F7F4]'
                        : 'bg-transparent text-[#46515D] hover:text-[#17191D]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[320px]">
            {filteredPortfolio.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`${item.aspectClass} group relative rounded-3xl overflow-hidden bg-[#17191D] text-left cursor-pointer border-0 p-0 shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#245DB2]`}
              >
                <ResilientImage
                  src={item.imageSrc}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  fallbackTitle={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17191D]/90 via-[#17191D]/25 to-transparent p-6 flex flex-col justify-end text-[#F8F7F4]">
                  <p
                    className={`text-xs font-semibold ${
                      item.origin === 'Original LV RESIN Project'
                        ? 'text-[#D4B77D]'
                        : 'text-[#48B8C9]'
                    }`}
                  >
                    {item.origin} · {item.locationLabel}
                  </p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl mt-1">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Global Project Showcase */}
      <section
        id="global-artist"
        className="bg-gradient-to-r from-[#245DB2] via-[#135D94] to-[#17191D] text-[#F8F7F4] py-20 md:py-24 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-sm font-semibold text-[#D4B77D] inline-flex items-center gap-2">
                <Globe className="w-4 h-4" aria-hidden="true" />
                International Resin Floor Art Capability
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.0]">
                Based in Denver.{' '}
                <span className="lv-text-gold-aqua">Creating resin art around the world.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#D7DBE0] leading-relaxed max-w-3xl">
                LV RESIN is based in Denver, Colorado, with Luis Villegas travelling internationally
                for selected custom resin floor art projects. All out-of-state and international
                resin commissions are scheduled subject to advance travel arrangements and project
                availability. Residential and commercial painting services are offered in Denver,
                Colorado.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <CtaLink
                label="Bring LV RESIN to Your Next Project"
                to="/work-contact"
                hash="project-enquiry"
                onNavigate={onNavigate}
                variant="gold"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Direct Contact & Project Enquiry Form */}
      <section
        id="project-enquiry"
        className="bg-[#D7DBE0] text-[#17191D] py-20 md:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Direct Contact Details Column */}
            <div data-reveal className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#245DB2]">
                  Direct Studio Contact · LV RESIN
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.03]">
                  Start your project with <span className="text-[#245DB2]">Luis.</span>
                </h2>
                <p className="text-base text-[#46515D] leading-relaxed">
                  Share your project details, approximate square footage, and location below. For
                  international resin floor art commissions, include your country and preferred
                  timeframe so travel logistics can be coordinated in advance.
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-[#46515D]/25">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#46515D]">Phone</p>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="font-display font-extrabold text-2xl sm:text-3xl text-[#17191D] hover:text-[#245DB2] transition-colors inline-flex items-center gap-3"
                  >
                    <Phone className="w-6 h-6 text-[#245DB2]" aria-hidden="true" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#46515D]">Email</p>
                  <a
                    href={BRAND_INFO.emailHref}
                    className="font-display font-extrabold text-xl sm:text-2xl text-[#17191D] hover:text-[#245DB2] transition-colors inline-flex items-center gap-3 break-all"
                  >
                    <Mail className="w-6 h-6 text-[#BD7951] shrink-0" aria-hidden="true" />
                    <span>{BRAND_INFO.email}</span>
                  </a>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#46515D]">Primary Location</p>
                  <p className="font-display font-bold text-xl text-[#17191D] inline-flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#135D94]" aria-hidden="true" />
                    <span>{BRAND_INFO.location}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#46515D]/25 space-y-4">
                <div className="flex flex-wrap gap-6">
                  <CtaLink label="Call Luis" href={BRAND_INFO.phoneHref} variant="cobalt" />
                  <CtaLink label="Email LV RESIN" href={BRAND_INFO.emailHref} variant="copper" />
                </div>

                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#46515D]">
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#17191D] inline-flex items-center gap-1"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_INFO.facebookPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#17191D] inline-flex items-center gap-1"
                  >
                    <span>Facebook Page</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_INFO.facebookProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#17191D] inline-flex items-center gap-1"
                  >
                    <span>Facebook Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_INFO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#17191D] inline-flex items-center gap-1"
                  >
                    <span>TikTok</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Project Enquiry Form Column */}
            <div
              data-reveal
              className="lg:col-span-7 bg-[#F8F7F4] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1">
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#17191D]">
                    Request a Custom Project
                  </h3>
                  <p className="text-sm text-[#46515D]">
                    All confirmed project enquiries are delivered to {BRAND_INFO.email}.
                  </p>
                </div>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Company Website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#17191D] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl bg-white border border-[#B9C2CC] px-4 py-3 text-sm text-[#17191D] focus:outline-none focus:border-[#0F5E48]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#17191D] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (___) ___-____"
                      className="w-full rounded-xl bg-white border border-[#B9C2CC] px-4 py-3 text-sm text-[#17191D] focus:outline-none focus:border-[#0F5E48]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#17191D] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-white border border-[#B9C2CC] px-4 py-3 text-sm text-[#17191D] focus:outline-none focus:border-[#0F5E48]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="projectLocation"
                      className="block text-xs font-semibold text-[#17191D] mb-1.5"
                    >
                      Project Location (City / State) *
                    </label>
                    <input
                      id="projectLocation"
                      type="text"
                      required
                      value={projectLocation}
                      onChange={(e) => setProjectLocation(e.target.value)}
                      placeholder="e.g. Denver, CO"
                      className="w-full rounded-xl bg-white border border-[#B9C2CC] px-4 py-3 text-sm text-[#17191D] focus:outline-none focus:border-[#0F5E48]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="country"
                      className="block text-xs font-semibold text-[#17191D] mb-1.5"
                    >
                      Country *
                    </label>
                    <input
                      id="country"
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="United States"
                      className="w-full rounded-xl bg-white border border-[#B9C2CC] px-4 py-3 text-sm text-[#17191D] focus:outline-none focus:border-[#0F5E48]"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#17191D] mb-1.5">
                      Residential or Commercial *
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Residential', 'Commercial'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setPropertyType(type)}
                          className={`py-3 text-sm font-semibold border transition-colors cursor-pointer ${
                            propertyType === type
                              ? 'bg-[#17191D] text-[#F8F7F4] border-[#17191D]'
                              : 'bg-white text-[#46515D] border-[#B9C2CC] hover:border-[#17191D]'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {isInternationalCountry && (
                  <div className="bg-[#135D94]/10 border border-[#135D94]/30 p-4 text-xs sm:text-sm text-[#135D94]">
                    <strong>International Resin Floor Art Notice:</strong> Luis Villegas travels
                    globally for custom resin floor art projects subject to advance travel
                    arrangements and scheduling availability. Painting services are focused in
                    Denver, Colorado.
                  </div>
                )}

                <div>
                  <span className="block text-xs font-semibold text-[#17191D] mb-2">
                    Service Required * (Select all that apply)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {BRAND_INFO.confirmedServices.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`px-4 py-3 text-left text-sm font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#245DB2] text-[#F8F7F4] border-[#245DB2]'
                              : 'bg-white text-[#46515D] border-[#B9C2CC] hover:border-[#245DB2]'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="approximateArea"
                      className="block text-xs font-semibold text-[#17191D] mb-1.5"
                    >
                      Approximate Project Area
                    </label>
                    <input
                      id="approximateArea"
                      type="text"
                      value={approximateArea}
                      onChange={(e) => setApproximateArea(e.target.value)}
                      placeholder="e.g. 650 sq ft or 3-car garage"
                      className="w-full rounded-xl bg-white border border-[#B9C2CC] px-4 py-3 text-sm text-[#17191D] focus:outline-none focus:border-[#0F5E48]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTimeline"
                      className="block text-xs font-semibold text-[#17191D] mb-1.5"
                    >
                      Preferred Project Timeline
                    </label>
                    <input
                      id="preferredTimeline"
                      type="text"
                      value={preferredTimeline}
                      onChange={(e) => setPreferredTimeline(e.target.value)}
                      placeholder="e.g. Next 4–6 weeks"
                      className="w-full rounded-xl bg-white border border-[#B9C2CC] px-4 py-3 text-sm text-[#17191D] focus:outline-none focus:border-[#0F5E48]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-semibold text-[#17191D] mb-1.5"
                  >
                    Project Description &amp; Aesthetic Vision *
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tell Luis about your space, current surface condition, desired colors or metallic style, and travel notes if outside Colorado..."
                    className="w-full rounded-xl bg-white border border-[#B9C2CC] px-4 py-3 text-sm text-[#17191D] focus:outline-none focus:border-[#0F5E48]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="photos"
                    className="block text-xs font-semibold text-[#17191D] mb-1.5"
                  >
                    Optional Project Photographs (Up to 4 JPG, PNG, or WebP images · 5 MB max each)
                  </label>
                  <label
                    htmlFor="photos"
                    className="flex items-center justify-between gap-3 bg-white border border-dashed border-[#46515D]/50 px-4 py-3 text-sm text-[#46515D] cursor-pointer hover:border-[#245DB2]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Upload className="w-4 h-4 text-[#245DB2]" aria-hidden="true" />
                      {photos.length > 0
                        ? `${photos.length} photo${photos.length > 1 ? 's' : ''} attached`
                        : 'Select photos of your floor, garage, or space'}
                    </span>
                    <span className="text-xs font-semibold text-[#245DB2]">Browse</span>
                  </label>
                  <input
                    id="photos"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handlePhotoChange}
                    className="sr-only"
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="bg-[#BD7951]/15 border border-[#BD7951] p-4 text-sm text-[#17191D] flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-[#BD7951] shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                {submitResult && (
                  <div
                    role="status"
                    className="bg-[#135D94]/10 border border-[#135D94] p-5 text-sm text-[#17191D] space-y-2"
                  >
                    <div className="flex items-center gap-2 font-display font-bold text-lg text-[#135D94]">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>Project Enquiry Accepted ({submitResult.referenceId})</span>
                    </div>
                    <p>{submitResult.message}</p>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#0F5E48] via-[#1B7F62] to-[#245DB2] px-8 py-4 font-display font-extrabold text-base sm:text-lg tracking-wide text-[#F8F7F4] shadow-[0_12px_30px_rgba(15,94,72,0.3)] hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 border-0 cursor-pointer disabled:opacity-50"
                  >
                    <span>
                      {submitting ? 'Sending Project Details...' : 'Send My Project Details'}
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#17191D]/95 text-[#F8F7F4] flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#17191D] p-5 sm:p-8 border border-[#46515D]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close project preview"
              className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center text-[#F8F7F4] hover:text-[#D4B77D] bg-transparent border-0 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="lg:col-span-7 max-h-[70vh] overflow-hidden bg-[#17191D]">
              <ResilientImage
                src={lightboxItem.imageSrc}
                alt={lightboxItem.alt}
                className="w-full h-full max-h-[70vh] object-contain"
                fallbackTitle={lightboxItem.title}
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#D4B77D]">
                {lightboxItem.origin} · {lightboxItem.locationLabel}
              </p>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                {lightboxItem.title}
              </h3>
              <p className="text-sm sm:text-base text-[#B9C2CC] leading-relaxed">
                {lightboxItem.caption}
              </p>
              {lightboxItem.instagramPostUrl && (
                <a
                  href={lightboxItem.instagramPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#48B8C9] hover:text-[#F8F7F4]"
                >
                  <span>View Original Post on @lvresinn</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <div className="pt-4">
                <CtaLink
                  label="Request a Similar Project"
                  to="/work-contact"
                  hash="project-enquiry"
                  onNavigate={(route, hash) => {
                    setLightboxItem(null);
                    onNavigate(route, hash);
                  }}
                  variant="gold"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
