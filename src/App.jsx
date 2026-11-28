import React, { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState('en'); // 'en' or 'ja'

  const content = {
    en: {
      name: "Reezan Smith",
      title: "Frontend Engineer",
      navProjects: "Projects",
      navWork: "Portfolio Work",
      navSkills: "Skills",
      navExperience: "Experience",
      tagline: "Frontend engineer building responsive websites, landing pages, and web apps.",
      bio: "Specializing in React, JavaScript, Tailwind CSS, WordPress, and PHP.",
      projectsTitle: "Featured App Projects",
      workTitle: "Professional Client Sites & Web Work",
      viewProject: "View Live &rarr;",
      skillsTitle: "Technical Skills",
      experienceTitle: "Professional Experience",
      projects: [
        {
          id: 1,
          title: "ManageMe App",
          description: "A web app developed with React.js + Tailwind CSS to manage projects and tasks, deployed with Firebase.",
          tech: "React, Tailwind, Firebase",
          link: "https://manage-me-ab15a.web.app/"
        },
        {
          id: 2,
          title: "Japan Jobs",
          description: "A job search application designed for engineering opportunities across Japan, built with Vue, Supabase, and TailwindCSS.",
          tech: "Vue, Supabase, Tailwind",
          link: "https://japanjobs-3e0b5.web.app/"
        }
      ],
      clientWorks: [
        { title: "ナタリーデンタルクリニック", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://www.natalie-dent.com/" },
        { title: "にこにこ餃子", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://nikoniko-gyouza.com/" },
        { title: "矯正歯科 アソオルソ", tools: "HTML, CSS, JavaScript, WordPress, PHP, SCSS", link: "https://www.asortho.jp/" },
        { title: "ひで歯科イベントページ", tools: "HTML, CSS, PHP", link: "https://hide-dent.com/press-release/peridontal.html" },
        { title: "おざわ歯科クリニック", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://ozawa-do.com/" },
        { title: "なかの歯科サイト", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://nakanodent.com/" },
        { title: "ゆたか歯科＆矯正歯科医院", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://www.tamacenter-yutaka-dental.com/" },
        { title: "モンテドールプリントケーキサイト", tools: "HTML, CSS, JavaScript, WordPress, PHP, SCSS, Node.js, NPM", link: "https://www.montedoll.com/monteShop/" },
        { title: "ラングランド マイページ管理", tools: "HTML, CSS, JavaScript, PHP, SCSS, Node.js, Vue.js, Laravel", link: "https://www.langland.co.jp/" },
        { title: "グリーン歯科クリニック倉敷", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://www.green-dc.com/new-graduate.html" },
        { title: "ひで歯科メタルフリーLP", tools: "HTML, CSS, JavaScript, PHP", link: "https://hide-dent.com/metalfree/" },
        { title: "ナタリーデンタルクリニックコラム", tools: "HTML, CSS, WordPress, PHP", link: "https://www.natalie-dental.com/column/" }
      ],
      skills: [
        { category: "Frontend & Languages", items: "HTML, CSS, JavaScript, TypeScript, React, Vue.js, jQuery" },
        { category: "Styling & Frameworks", items: "Tailwind CSS, SASS/SCSS, Bootstrap, Tachyons" },
        { category: "CMS & Tools", items: "WordPress (Theme creation, custom forms), Git, Figma, Photoshop, PHP" }
      ],
      experiences: [
        { role: "Frontend Engineer", company: "Oparts Inc.", period: "Jan 2026 – Present", desc: "Full-remote development, HTML/CSS/JavaScript coding from design comps, and WordPress management." },
        { role: "HTML Coder", company: "Dragon Food Co., Ltd.", period: "Aug 2023 – Dec 2025", desc: "Corporate site and landing page coding, WordPress maintenance, and Vue.js UX improvements." },
        { role: "Marketing & Design Intern", company: "Tsunoda Stylings", period: "Apr 2023 – Jul 2023", desc: "Website creation and CMS support, social media content generation, and SEO blog writing." }
      ]
    },
    ja: {
      name: "榎本 リーザン",
      title: "フロントエンドエンジニア",
      navProjects: "アプリ・ツール",
      navWork: "制作実績",
      navSkills: "スキル",
      navExperience: "職歴",
      tagline: "レスポンシブなウェブサイト、LP、Webアプリを制作するフロントエンドエンジニア。",
      bio: "React、JavaScript、Tailwind CSS、WordPress、PHPを中心とした開発を行っています。",
      projectsTitle: "アプリ・プロジェクト",
      workTitle: "実際の制作実績・クライアントサイト等",
      viewProject: "サイトを見る &rarr;",
      skillsTitle: "テクニカルスキル",
      experienceTitle: "職歴",
      rights: "All rights reserved.",
      projects: [
        {
          id: 1,
          title: "ManageMe App",
          description: "React.js + Tailwind CSSで開発したプロジェクト・タスク管理Webアプリ。Firebaseでデプロイ。",
          tech: "React, Tailwind, Firebase",
          link: "https://manage-me-ab15a.web.app/"
        },
        {
          id: 2,
          title: "Japan Jobs",
          description: "Vue、Supabase、TailwindCSSを活用して構築した、日本国内のエンジニア向け求人検索アプリケーション。",
          tech: "Vue, Supabase, Tailwind",
          link: "https://japanjobs-3e0b5.web.app/"
        }
      ],
      clientWorks: [
        { title: "ナタリーデンタルクリニック", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://www.natalie-dent.com/" },
        { title: "にこにこ餃子", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://nikoniko-gyouza.com/" },
        { title: "矯正歯科 アソオルソ", tools: "HTML, CSS, JavaScript, WordPress, PHP, SCSS", link: "https://www.asortho.jp/" },
        { title: "ひで歯科イベントページ", tools: "HTML, CSS, PHP", link: "https://hide-dent.com/press-release/peridontal.html" },
        { title: "おざわ歯科クリニック", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://ozawa-do.com/" },
        { title: "なかの歯科サイト", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://nakanodent.com/" },
        { title: "ゆたか歯科＆矯正歯科医院", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://www.tamacenter-yutaka-dental.com/" },
        { title: "モンテドールプリントケーキサイト", tools: "HTML, CSS, JavaScript, WordPress, PHP, SCSS, Node.js, NPM", link: "https://www.montedoll.com/monteShop/" },
        { title: "ラングランド マイページ管理", tools: "HTML, CSS, JavaScript, PHP, SCSS, Node.js, Vue.js, Laravel", link: "https://www.langland.co.jp/" },
        { title: "グリーン歯科クリニック倉敷", tools: "HTML, CSS, JavaScript, WordPress, PHP", link: "https://www.green-dc.com/new-graduate.html" },
        { title: "ひで歯科メタルフリーLP", tools: "HTML, CSS, JavaScript, PHP", link: "https://hide-dent.com/metalfree/" },
        { title: "ナタリーデンタルクリニックコラム", tools: "HTML, CSS, JavaScript", link: "https://www.natalie-dental.com/column/" },
        { title: "NEC LAVIE 学生向けキャンペーンページ", tools: "HTML, CSS, JavaScript", link: "https://www.nec-lavie.jp/campaign/lavie-for-student/" },
        { title: "キッズリパブリック ホビー特集ページ", tools: "HTML, CSS, JavaScript", link: "https://www.kidsrepublic.jp/flyer/260605_index_hobby/" },
        { title: "キッズリパブリック ホビー特集ページ", tools: "HTML, CSS, JavaScript", link: "https://www.kidsrepublic.jp/flyer/260429_index_hobby/" },
        { title: "イオンの冷凍食品専門店 @FROZEN(アットフローズン)", tools: "HTML, CSS, JavaScript", link: "https://chirashi.otoku.aeonsquare.net/pc/chirashi/frozen/" },
        { title: "イオンのセルフ式カフェ イオンドリップ", tools: "HTML, CSS, JavaScript", link: "https://chirashi.otoku.aeonsquare.net/pc/chirashi/aeondrip/" }
      ],
      skills: [
        { category: "フロントエンド・言語", items: "HTML, CSS, JavaScript, React, Vue.js, jQuery" },
        { category: "スタイリング・フレームワーク", items: "Tailwind CSS, SASS/SCSS, Bootstrap" },
        { category: "CMS・ツール", items: "WordPress (テーマ作成・編集、フォーム実装), Git, Figma, Photoshop, Illustrator, PHP" }
      ],
      experiences: [
        { role: "フロントエンドエンジニア", company: "株式会社オーパーツ", period: "2026年1月 ～ 現在", desc: "フルリモート勤務。デザインカンプに基づくコーディングおよびWordPress管理・運用。" },
        { role: "HTMLコーダー", company: "ドラゴンフード株式会社", period: "2023年8月 ～ 2025年12月", desc: "企業サイトやLPコーディング、WordPress運用、Vue.jsによるUX改善。" },
        { role: "マーケティング&デザインインターン", company: "ツノダスタイリングス", period: "2023年4月 ～ 2023年7月", desc: "Webサイト制作サポート、SNS運用、SEO記事執筆。" }
      ]
    }
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* Header / Navbar */}
      <header className="max-w-4xl mx-auto px-6 py-6 flex justify-between items-center border-b border-gray-100">
        <div>
          <h1 className="font-bold text-lg">{t.name}</h1>
          <p className="text-xs text-blue-600 font-medium">{t.title}</p>
        </div>

        <div className="flex items-center space-x-6">
          <nav className="hidden sm:flex space-x-6 text-sm text-gray-600">
            <a href="#projects" className="hover:text-black">{t.navProjects}</a>
            <a href="#work" className="hover:text-black">{t.navWork}</a>
            <a href="#experience" className="hover:text-black">{t.navExperience}</a>
            <a href="#skills" className="hover:text-black">{t.navSkills}</a>
          </nav>

          {/* Language Switcher Button */}
          <button
            onClick={() => setLang(lang === 'en' ? 'ja' : 'en')}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer"
          >
            {lang === 'en' ? '日本語に変更' : 'Switch to English'}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 py-12 sm:py-16">
        <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{t.title}</span>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-2 mb-4 leading-tight">
          {t.tagline}
        </h2>
        <p className="text-base text-gray-600 max-w-2xl leading-relaxed">
          {t.bio}
        </p>
      </section>

      {/* App Projects Section */}
      <section id="projects" className="max-w-4xl mx-auto px-6 py-8">
        <h3 className="text-xl font-bold mb-6">{t.projectsTitle}</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {t.projects.map((project) => (
            <div key={project.id} className="border border-gray-200 rounded-xl p-6 flex flex-col justify-between hover:border-gray-400 transition bg-white shadow-xs">
              <div>
                <span className="text-xs font-medium text-blue-600 bg-indigo-50 px-2.5 py-1 rounded-md">{project.tech}</span>
                <h4 className="text-lg font-bold mt-3 mb-2">{project.title}</h4>
                <p className="text-sm text-gray-600 mb-6">{project.description}</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center text-sm font-semibold text-blue-600 hover:underline"
                >
                  <span dangerouslySetInnerHTML={{ __html: t.viewProject }} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Work / Client Sites Section */}
      <section id="work" className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h3 className="text-xl font-bold mb-6">{t.workTitle}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {t.clientWorks.map((work, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-6 flex flex-col justify-between hover:border-gray-400 transition bg-white shadow-xs">
              <div>
                <span className="text-xs font-medium text-blue-600 bg-indigo-50 px-2.5 py-1 rounded-md">{work.tools}</span>
                <h4 className="text-lg font-bold mt-3 mb-2">{work.title}</h4>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <a
                  href={work.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center text-sm font-semibold text-blue-600 hover:underline"
                >
                  <span dangerouslySetInnerHTML={{ __html: t.viewProject }} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h3 className="text-xl font-bold mb-6">{t.experienceTitle}</h3>
        <div className="space-y-6">
          {t.experiences.map((exp, index) => (
            <div key={index} className="border-l-2 border-indigo-500 pl-4 py-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <h4 className="font-bold text-gray-900">{exp.role} <span className="text-blue-600 font-normal">@ {exp.company}</span></h4>
                <span className="text-xs text-gray-500 font-medium">{exp.period}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h3 className="text-xl font-bold mb-6">{t.skillsTitle}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {t.skills.map((skillGroup, index) => (
            <div key={index} className="border border-gray-100 bg-gray-50 p-5 rounded-xl">
              <h4 className="font-semibold text-sm text-blue-600 mb-2">{skillGroup.category}</h4>
              <p className="text-sm text-gray-700 leading-relaxed">{skillGroup.items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100 text-sm text-gray-500 flex flex-col sm:flex-row justify-between items-center">
        <p>© {new Date().getFullYear()} {t.name}</p>
        <div className="space-x-4 mt-4 sm:mt-0">
          <a href="https://github.com/reeaya" target="_blank" rel="noreferrer" className="hover:text-black">GitHub</a>
        </div>
      </footer>

    </div>
  );
}