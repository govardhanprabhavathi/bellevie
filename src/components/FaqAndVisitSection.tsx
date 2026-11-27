import { Calendar, CheckCircle2, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { BELLEVIE_INFO, FAQS } from '../data/bellevieData';

interface FaqAndVisitSectionProps {
  preselectedWing: 'girls' | 'boys';
  preselectedRoom: string;
}

export function FaqAndVisitSection({
  preselectedWing,
  preselectedRoom,
}: FaqAndVisitSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [wing, setWing] = useState<'girls' | 'boys'>(preselectedWing);
  const [roomType, setRoomType] = useState<string>(preselectedRoom);
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setWing(preselectedWing);
    setRoomType(preselectedRoom);
    setSubmitted(false);
  }, [preselectedWing, preselectedRoom]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!visitorName.trim() || !visitorPhone.trim()) return;
    setSubmitted(true);
  };

  const whatsappQueryUrl = `https://wa.me/919008485999?text=${encodeURIComponent(
    `Hello Belle Vie PG, I am ${visitorName || 'enquiring'} (${visitorPhone || 'contact pending'}) regarding ${
      wing === 'girls' ? 'Girls PG Wing' : 'Boys PG Wing'
    } — ${roomType}${visitDate ? ` for a visit on ${visitDate}` : ''}.`
  )}`;

  return (
    <section id="visit" className="bg-[#faf7f2] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="min-w-0 lg:col-span-6">
          <p className="font-mono text-[12px] text-[#b85335]">Questions & clarity</p>
          <h2 className="mt-2 font-serif text-[30px] leading-[1.12] tracking-[-0.02em] text-[#1f1b16] sm:text-[38px] lg:text-[40px]">
            Common questions from students & parents
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#5e554a]">
            Everything to know before visiting No 12 & 13/1 above Vishal Mega Mart in HMT Layout.
          </p>

          <div className="mt-8 space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-[12px] border border-[#1f1b16]/10 bg-[#fdfbf7]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-[#f2ece1]/60"
                  >
                    <span className="text-[15px] font-medium text-[#1f1b16]">{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5e554a] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#1f1b16]/8 px-5 py-4 text-[14px] leading-[1.6] text-[#5e554a]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div className="rounded-[16px] border border-[#1f1b16]/12 bg-[#fdfbf7] p-5 shadow-[0_8px_24px_rgba(31,27,22,0.05)] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[#1f1b16]/8 pb-5">
              <div>
                <p className="font-mono text-[12px] text-[#2e5244]">Walkthrough & tariff enquiry</p>
                <h3 className="mt-1 font-serif text-[26px] leading-tight text-[#1f1b16] sm:text-[28px]">
                  Schedule a residence visit
                </h3>
              </div>
              <Calendar className="h-5 w-5 shrink-0 text-[#b85335]" strokeWidth={1.5} />
            </div>

            {submitted ? (
              <div className="mt-6 rounded-[12px] border border-[#2e5244]/25 bg-[#2e5244]/6 p-4 sm:p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2e5244]" strokeWidth={1.5} />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[16px] font-semibold text-[#1f1b16]">
                      Visit brief ready to send
                    </h4>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#5e554a]">
                      Thank you, {visitorName}. Send this walkthrough request directly on WhatsApp or call our 24-hour desk to confirm your arrival slot.
                    </p>
                    <div className="mt-4 rounded-[8px] border border-[#1f1b16]/10 bg-[#fdfbf7] p-3.5 font-mono text-[12px] text-[#1f1b16]">
                      <div>Wing: {wing === 'girls' ? 'Girls PG' : 'Boys PG'}</div>
                      <div>Room: {roomType}</div>
                      {visitDate && <div>Preferred date: {visitDate}</div>}
                    </div>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                      <a
                        href={whatsappQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-[#1f1b16] px-4 text-[13px] font-medium text-[#faf7f2] transition-colors duration-150 hover:bg-[#b85335] sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                        Send via WhatsApp
                      </a>
                      <a
                        href={BELLEVIE_INFO.phoneHref}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-[#1f1b16]/15 bg-[#faf7f2] px-4 font-mono text-[13px] text-[#1f1b16] sm:w-auto"
                      >
                        <Phone className="h-4 w-4" strokeWidth={1.5} />
                        {BELLEVIE_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="py-1 text-left text-[13px] text-[#5e554a] underline underline-offset-4 hover:text-[#1f1b16] sm:text-center"
                      >
                        Edit details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-[13px] font-medium text-[#1f1b16]">
                    Residence wing
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(['girls', 'boys'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setWing(option)}
                        className={`h-10 rounded-[8px] border text-[13px] font-medium transition-colors duration-150 ${
                          wing === option
                            ? 'border-[#1f1b16] bg-[#1f1b16] text-[#faf7f2]'
                            : 'border-[#1f1b16]/12 bg-[#faf7f2] text-[#5e554a] hover:text-[#1f1b16]'
                        }`}
                      >
                        {option === 'girls' ? 'Girls PG wing' : 'Boys PG wing'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="room-select" className="block text-[13px] font-medium text-[#1f1b16]">
                      Room preference
                    </label>
                    <select
                      id="room-select"
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-[8px] border border-[#1f1b16]/15 bg-[#faf7f2] px-3 text-[16px] text-[#1f1b16] focus:border-[#b85335] focus:outline-none sm:text-[14px]"
                    >
                      <option value="Private Single Suite">Private Single Suite</option>
                      <option value="Twin Sharing Residence">Twin Sharing Residence</option>
                      <option value="Triple Sharing Residence">Triple Sharing Residence</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="visit-date" className="block text-[13px] font-medium text-[#1f1b16]">
                      Preferred visit date
                    </label>
                    <input
                      id="visit-date"
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-[8px] border border-[#1f1b16]/15 bg-[#faf7f2] px-3 text-[16px] text-[#1f1b16] focus:border-[#b85335] focus:outline-none sm:text-[14px]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="visitor-name" className="block text-[13px] font-medium text-[#1f1b16]">
                      Student or parent name
                    </label>
                    <input
                      id="visitor-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-[8px] border border-[#1f1b16]/15 bg-[#faf7f2] px-3 text-[16px] text-[#1f1b16] placeholder:text-[#7b7266] focus:border-[#b85335] focus:outline-none sm:text-[14px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="visitor-phone" className="block text-[13px] font-medium text-[#1f1b16]">
                      Phone number
                    </label>
                    <input
                      id="visitor-phone"
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-[8px] border border-[#1f1b16]/15 bg-[#faf7f2] px-3 font-mono text-[16px] text-[#1f1b16] placeholder:font-sans placeholder:text-[#7b7266] focus:border-[#b85335] focus:outline-none sm:text-[14px]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex h-11 flex-1 items-center justify-center rounded-[8px] bg-[#1f1b16] px-5 text-[14px] font-medium text-[#faf7f2] transition-colors duration-150 hover:bg-[#b85335]"
                  >
                    Prepare visit request
                  </button>
                  <a
                    href={whatsappQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-[#1f1b16]/15 bg-[#faf7f2] px-4 text-[13px] font-medium text-[#1f1b16] transition-colors duration-150 hover:bg-[#efe9df]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#2e5244]" strokeWidth={1.5} />
                    WhatsApp directly
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
