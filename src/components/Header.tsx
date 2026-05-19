// components/Header.tsx
import React from 'react';

interface HeaderProps {
  overallProgress: number;
  streak: number;
}

export default function Header({ overallProgress, streak }: HeaderProps) {
  return (
    <header className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f2d1f 0%, #1b4332 50%, #0f2d1f 100%)' }}>
      {/* Geometric overlay */}
      <div className="absolute inset-0 star-pattern opacity-60 pointer-events-none" />
      
      {/* Top border accent */}
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #c9a000, #e6b800, #f4d03f, #e6b800, #c9a000)' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        {/* Arabic header */}
        <p className="font-arabic text-center text-2xl mb-1" style={{ color: '#e6b800', direction: 'rtl' }}>
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ
        </p>
        <p className="text-center text-xs tracking-widest mb-6" style={{ color: 'rgba(230,184,0,0.6)', letterSpacing: '0.3em' }}>
          IN THE NAME OF ALLAH, THE MOST GRACIOUS, THE MOST MERCIFUL
        </p>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="font-display text-5xl md:text-6xl font-light text-white mb-1" style={{ letterSpacing: '-0.01em' }}>
            10 Days of
          </h1>
          <h1 className="font-display text-5xl md:text-6xl font-semibold" style={{ color: '#e6b800', letterSpacing: '-0.01em' }}>
            Dhul Hijjah
          </h1>
          <p className="font-arabic text-xl mt-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
            ذو الحجة
          </p>
          <p className="text-sm mt-3 tracking-wider" style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em' }}>
            THE BEST DAYS OF THE YEAR — BELOVED TO ALLAH
          </p>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {/* Streak */}
          <div className="flex items-center gap-3 rounded-2xl px-5 py-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(230,184,0,0.2)' }}>
            <span className="text-2xl streak-flame">🔥</span>
            <div>
              <p className="font-display text-2xl font-semibold text-white leading-none">{streak}</p>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}>DAY STREAK</p>
            </div>
          </div>

          {/* Overall progress */}
          <div className="flex items-center gap-3 rounded-2xl px-5 py-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(230,184,0,0.2)' }}>
            <span className="text-2xl">📿</span>
            <div>
              <p className="font-display text-2xl font-semibold" style={{ color: '#e6b800' }}>{overallProgress}%</p>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}>OVERALL</p>
            </div>
          </div>
        </div>

        {/* Overall progress bar */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs tracking-widest" style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em' }}>JOURNEY PROGRESS</span>
            <span className="font-display text-lg font-semibold" style={{ color: '#e6b800' }}>{overallProgress}%</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <div
              className="h-full rounded-full progress-fill"
              style={{ width: `${overallProgress}%` }}
            />
          </div>

          {/* Milestones */}
          <div className="flex justify-between mt-2">
            {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((m) => (
              <div
                key={m}
                className="w-1.5 h-1.5 rounded-full transition-colors duration-500"
                style={{ background: overallProgress >= m ? '#e6b800' : 'rgba(255,255,255,0.2)' }}
              />
            ))}
          </div>
        </div>

        {/* Hadith */}
        <div className="mt-8 text-center rounded-2xl px-6 py-5" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(230,184,0,0.15)' }}>
          <p className="font-arabic text-lg leading-relaxed mb-2" style={{ color: 'rgba(230,184,0,0.9)', direction: 'rtl' }}>
            مَا مِنْ أَيَّامٍ الْعَمَلُ الصَّالِحُ فِيهَا أَحَبُّ إِلَى اللَّهِ مِنْ هَذِهِ الْأَيَّامِ
          </p>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
            "There are no days in which righteous deeds are more beloved to Allah than these days."
          </p>
          <p className="text-xs mt-1" style={{ color: 'rgba(230,184,0,0.5)', letterSpacing: '0.1em' }}>— PROPHET MUHAMMAD ﷺ</p>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="h-8" style={{ background: 'linear-gradient(to bottom, transparent, #fdfaf4)' }} />
    </header>
  );
}
