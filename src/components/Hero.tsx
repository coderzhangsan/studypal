import ParticleCanvas from './ParticleCanvas';
import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-dvh flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 dark:from-blue-950 dark:via-purple-950 dark:to-cyan-950">
      {/* 粒子背景层 */}
      <ParticleCanvas />

      {/* 内容层 */}
      <div className="relative z-20 text-center px-4">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white dark:text-gray-100 mb-4 text-balance">
          {profile.name}
        </h1>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-white/85 dark:text-gray-300 mb-3 text-balance">
          {profile.title}
        </h2>
        <p className="text-base sm:text-lg text-white/70 dark:text-gray-400 mb-8 text-balance">
          {profile.intro}
        </p>
        <a
          href={profile.cta.href}
          className="inline-block px-8 py-3 rounded-full bg-white dark:bg-gray-800 text-blue-600 dark:text-cyan-400 font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
          style={{ minWidth: '44px', minHeight: '44px' }}
        >
          {profile.cta.text}
        </a>
      </div>
    </section>
  );
}
