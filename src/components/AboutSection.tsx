import { useState } from 'react';
import { profile } from '../data/profile';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-20 px-4 sm:px-10 max-w-5xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 dark:text-gray-100 mb-12">
        关于我
      </h2>

      {/* 桌面端双栏 + 移动端单栏 */}
      <div className="flex flex-col md:grid md:grid-cols-[320px_1fr] gap-8 md:gap-12 items-start">
        {/* 左侧照片 */}
        <div className="w-80 max-w-xs mx-auto md:mx-0 flex-shrink-0">
          {imgError ? (
            <div className="aspect-square rounded-2xl bg-gray-200 dark:bg-gray-700 flex items-center justify-center shadow-lg">
              <svg className="w-24 h-24 text-gray-400 dark:text-gray-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v1.2c0 .66.54 1.2 1.2 1.2h16.8c.66 0 1.2-.54 1.2-1.2v-1.2c0-3.2-6.4-4.8-9.6-4.8z"/>
              </svg>
            </div>
          ) : (
            <img
              src={profile.photo}
              alt="张三的个人照片"
              loading="lazy"
              className="aspect-square rounded-2xl shadow-lg object-cover w-full"
              onError={() => setImgError(true)}
            />
          )}
        </div>

        {/* 右侧简介 */}
        <div className="space-y-4">
          {profile.about.length > 0 ? (
            profile.about.map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
              >
                {paragraph}
              </p>
            ))
          ) : (
            <p className="text-gray-500 dark:text-gray-500 italic">
              暂无简介
            </p>
          )}
        </div>
      </div>

      {/* 品牌标签 */}
      <div className="mt-10 text-center">
        <span className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold text-sm shadow-md">
          # {profile.brandTag}
        </span>
      </div>
    </section>
  );
}
