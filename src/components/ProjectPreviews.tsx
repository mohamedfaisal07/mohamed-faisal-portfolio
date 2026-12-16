import React, { useState } from 'react';
import { ArrowUpRight, Clock, Dumbbell, Eye } from 'lucide-react';

export const NiyazOpticalPreview: React.FC = () => {
  const [activeShot, setActiveShot] = useState<'storefront' | 'story'>('storefront');

  const imageSrc =
    activeShot === 'storefront'
      ? '/images/niyaz-opticals-hero.jpg'
      : '/images/niyaz-opticals-story.jpg';
  const imageAlt =
    activeShot === 'storefront'
      ? 'Niyaz Opticals live storefront hero showing Premium Eyewear Factory Direct Prices'
      : 'Niyaz Opticals workshop craftsmanship page featuring Sathiq Hussain';

  return (
    <div className="relative overflow-hidden border border-[var(--work-rule)] bg-[#111214] text-[#F2EFE9] shadow-xl">
      {/* Top Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0B0B0D] px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9E998E]">
        <div className="flex items-center gap-2">
          <Eye className="h-3.5 w-3.5 text-[#C9A46B]" />
          <span className="text-[#F2EFE9]">NIYAZ OPTICALS · LIVE STOREFRONT</span>
        </div>
        <a
          href="https://www.niyazopticals.me/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[#C9A46B] transition-colors hover:text-[#F2EFE9]"
        >
          <span>niyazopticals.me</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      {/* Overflow-Hidden Parallax Image Frame */}
      <a
        href="https://www.niyazopticals.me/"
        target="_blank"
        rel="noreferrer"
        className="group relative block overflow-hidden border-b border-white/10 bg-[#0F1012]"
        aria-label="Open Niyaz Opticals live website"
      >
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <img
            data-h-img=""
            src={imageSrc}
            alt={imageAlt}
            className="aspect-[16/9.6] w-full scale-[1.08] object-cover object-top will-change-transform"
          />
        </div>
      </a>

      {/* Interactive View Switcher (Storefront vs Craftsmanship Story) */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#121316] px-4 py-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9E998E]">
          {activeShot === 'storefront' ? 'Storefront Hero View' : 'Workshop Craft Story'}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setActiveShot('storefront')}
            className={`border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
              activeShot === 'storefront'
                ? 'border-[#C9A46B] bg-[#C9A46B] text-[#0A0A0B]'
                : 'border-white/15 text-[#C9C3B8] hover:border-white/35'
            }`}
          >
            Storefront
          </button>
          <button
            type="button"
            onClick={() => setActiveShot('story')}
            className={`border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
              activeShot === 'story'
                ? 'border-[#C9A46B] bg-[#C9A46B] text-[#0A0A0B]'
                : 'border-white/15 text-[#C9C3B8] hover:border-white/35'
            }`}
          >
            Our Story
          </button>
        </div>
      </div>
    </div>
  );
};

export const BorrowIoPreview: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'items' | 'money'>('all');

  const entries = [
    {
      id: '1',
      type: 'items' as const,
      title: '65W USB-C Charger',
      person: 'Arjun K.',
      agreed: 'Return Dec 22',
      privateCheckIn: 'Private ping: Dec 19',
      amount: 'ITEM',
    },
    {
      id: '2',
      type: 'money' as const,
      title: 'Team Lunch Split',
      person: 'Rohan M.',
      agreed: 'Settle Dec 24',
      privateCheckIn: 'Private ping: Dec 20',
      amount: 'INR 420',
    },
  ].filter((item) => (filter === 'all' ? true : item.type === filter));

  return (
    <div className="relative overflow-hidden border border-[var(--work-rule)] bg-[#F6EFE5] text-[#1A2D23] shadow-xl">
      {/* Top Window Chrome */}
      <div className="flex items-center justify-between border-b border-black/10 bg-[#EFE6D8] px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.16em]">
        <span className="font-semibold text-[#1A2D23]">BORROW.IO · PERSONAL LEDGER</span>
        <a
          href="https://borrow-io.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[#C45529] transition-colors hover:text-[#1A2D23]"
        >
          <span>borrow-io.vercel.app</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      {/* Overflow-Hidden Parallax Hero Image Frame */}
      <a
        href="https://borrow-io.vercel.app/"
        target="_blank"
        rel="noreferrer"
        className="group relative block overflow-hidden border-b border-black/10"
        aria-label="Open borrow.io live web app"
      >
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <img
            data-h-img=""
            src="/images/borrow-io-hero.jpg"
            alt="borrow.io landing interface showing Who has your stuff? and interlocking coral and sage rings"
            className="aspect-[16/8] w-full scale-[1.08] object-cover object-center will-change-transform"
          />
        </div>
      </a>

      {/* Compact Interactive Ledger Bar */}
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#4C5C52]">
            Live Ledger Preview
          </span>
          <div className="flex gap-1.5">
            {(['all', 'items', 'money'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
                  filter === tab
                    ? 'bg-[#1A2D23] text-[#F6EFE5]'
                    : 'bg-black/5 text-[#4C5C52] hover:bg-black/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="flex flex-wrap items-center justify-between gap-2 border border-black/10 bg-white/80 px-3 py-2"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-xs font-semibold text-[#1A2D23]">
                    {entry.title}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#4C5C52]">· {entry.person}</span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-2.5 font-mono-tech text-[10px] text-[#4C5C52]">
                  <span>{entry.agreed}</span>
                  <span className="inline-flex items-center gap-1 text-[#C45529]">
                    <Clock className="h-3 w-3" />
                    {entry.privateCheckIn}
                  </span>
                </div>
              </div>
              <span className="rounded bg-[#1A2D23]/8 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[#1A2D23]">
                {entry.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const StayStrongePreview: React.FC = () => {
  const [activeView, setActiveView] = useState<'dashboard' | 'training' | 'nutrition'>('dashboard');

  const viewMap = {
    dashboard: {
      src: '/images/staystronge-dashboard.jpg',
      alt: 'StayStronge Today daily energy and protein, carbs, fat macro tracking dashboard',
      caption: 'Today Macro & Energy Tracker',
    },
    training: {
      src: '/images/staystronge-training.jpg',
      alt: 'StayStronge Every Rep Adds Up strength training hero',
      caption: 'Training & Weekly Volume',
    },
    nutrition: {
      src: '/images/staystronge-nutrition.jpg',
      alt: 'StayStronge Plan Once Eat Well personalized meal planning',
      caption: 'Weekly Meal Planner',
    },
  }[activeView];

  return (
    <div className="relative overflow-hidden border border-[var(--work-rule)] bg-[#0C0D0E] text-[#F2EFE9] shadow-xl">
      {/* Top Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#08090A] px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9E998E]">
        <div className="flex items-center gap-2">
          <Dumbbell className="h-3.5 w-3.5 text-[#B8FF2A]" />
          <span className="text-[#F2EFE9]">STAYSTRONGE · AI COACH &amp; MACROS</span>
        </div>
        <a
          href="https://staystronge-delta.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[#B8FF2A] transition-colors hover:text-[#F2EFE9]"
        >
          <span>staystronge-delta.vercel.app</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      {/* Overflow-Hidden Parallax Image Frame */}
      <a
        href="https://staystronge-delta.vercel.app/"
        target="_blank"
        rel="noreferrer"
        className="group relative block overflow-hidden border-b border-white/10 bg-[#08090A]"
        aria-label="Open StayStronge live web app"
      >
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <img
            data-h-img=""
            src={viewMap.src}
            alt={viewMap.alt}
            className="aspect-[16/9.6] w-full scale-[1.08] object-cover object-top will-change-transform"
          />
        </div>
      </a>

      {/* Interactive 3-View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#111214] px-4 py-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9E998E]">
          {viewMap.caption}
        </span>
        <div className="flex gap-1.5">
          {(['dashboard', 'training', 'nutrition'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveView(tab)}
              className={`border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
                activeView === tab
                  ? 'border-[#B8FF2A] bg-[#B8FF2A] text-[#0A0A0B]'
                  : 'border-white/15 text-[#C9C3B8] hover:border-white/35'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
