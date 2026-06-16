import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className="hero-banner">
      <div className="container">
        <Heading as="h1" style={{color: 'white', marginBottom: '16px'}}>
          {siteConfig.title}
        </Heading>
        <p style={{maxWidth: '600px', margin: '0 auto 32px'}}>
          {siteConfig.tagline}
        </p>
        <Link className="button button--secondary button--lg" to="/intro">
          <Translate id="home.cta">开始学习</Translate> →
        </Link>
      </div>
    </header>
  );
}

function FeatureSection() {
  const features = [
    {
      title: translate({message: '交互式可视化', id: 'home.feature.visual'}),
      desc: translate({message: '通过动画直观理解数组、链表、树、图等数据结构的操作过程，每一步都清晰可见。', id: 'home.feature.visual.desc'}),
      icon: '📊',
    },
    {
      title: translate({message: '7种编程语言', id: 'home.feature.langs'}),
      desc: translate({message: '所有算法均提供 Python、C、C++、Rust、Java、Kotlin、Go 七种语言实现，一键切换。', id: 'home.feature.langs.desc'}),
      icon: '💻',
    },
    {
      title: translate({message: '从零开始', id: 'home.feature.beginner'}),
      desc: translate({message: '面向只有基本编程基础的读者，手把手讲解每个概念，配合丰富的图解和实例。', id: 'home.feature.beginner.desc'}),
      icon: '🎯',
    },
    {
      title: translate({message: '中英双语', id: 'home.feature.i18n'}),
      desc: translate({message: '完整支持中文和英文两种语言，切换语言即可阅读对应版本。', id: 'home.feature.i18n.desc'}),
      icon: '🌍',
    },
    {
      title: translate({message: '复杂度分析', id: 'home.feature.complexity'}),
      desc: translate({message: '每个算法都配有时间/空间复杂度对比表格和详细分析，帮你建立算法思维。', id: 'home.feature.complexity.desc'}),
      icon: '⏱️',
    },
    {
      title: translate({message: '实战练习', id: 'home.feature.practice'}),
      desc: translate({message: '每章末尾附有经典练习题和思考题，巩固所学知识，培养解题能力。', id: 'home.feature.practice.desc'}),
      icon: '✅',
    },
  ];

  return (
    <section className="features-section">
      <div className="container">
        <div style={{textAlign: 'center', marginBottom: '40px'}}>
          <Heading as="h2">
            <Translate id="home.features.title">为什么选择这个教程？</Translate>
          </Heading>
        </div>
        <div className="row">
          {features.map((f, i) => (
            <div key={i} className={clsx('col col--4')} style={{marginBottom: '24px'}}>
              <div className="feature-card">
                <div style={{fontSize: '2rem', marginBottom: '12px'}}>{f.icon}</div>
                <Heading as="h3">{f.title}</Heading>
                <p style={{color: 'var(--ifm-color-emphasis-700)', margin: 0, lineHeight: 1.6}}>
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChapterList() {
  const chapters = [
    {num: '01', title: translate({message: '数组', id: 'home.ch.array'}), link: '/chapter01-array'},
    {num: '02', title: translate({message: '链表', id: 'home.ch.linkedlist'}), link: '/chapter02-linked-list'},
    {num: '03', title: translate({message: '栈与队列', id: 'home.ch.stackqueue'}), link: '/chapter03-stack-queue'},
    {num: '04', title: translate({message: '哈希表', id: 'home.ch.hash'}), link: '/chapter04-hash-table'},
    {num: '05', title: translate({message: '树', id: 'home.ch.tree'}), link: '/chapter05-tree'},
    {num: '06', title: translate({message: '堆', id: 'home.ch.heap'}), link: '/chapter06-heap'},
    {num: '07', title: translate({message: '图', id: 'home.ch.graph'}), link: '/chapter07-graph'},
    {num: '08', title: translate({message: '排序算法', id: 'home.ch.sorting'}), link: '/chapter08-sorting'},
    {num: '09', title: translate({message: '搜索算法', id: 'home.ch.searching'}), link: '/chapter09-searching'},
  ];

  return (
    <section style={{padding: '48px 0', background: 'var(--ifm-color-emphasis-100)'}}>
      <div className="container">
        <div style={{textAlign: 'center', marginBottom: '40px'}}>
          <Heading as="h2">
            <Translate id="home.chapters.title">章节总览</Translate>
          </Heading>
          <p style={{color: 'var(--ifm-color-emphasis-700)'}}>
            <Translate id="home.chapters.subtitle">循序渐进，从基础到进阶</Translate>
          </p>
        </div>
        <div className="row">
          {chapters.map((ch) => (
            <div key={ch.num} className="col col--4" style={{marginBottom: '16px'}}>
              <Link to={ch.link} style={{textDecoration: 'none'}}>
                <div className="feature-card" style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                  <span style={{
                    background: 'var(--ifm-color-primary)',
                    color: 'white',
                    borderRadius: '8px',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    flexShrink: 0,
                  }}>
                    {ch.num}
                  </span>
                  <span style={{fontWeight: 600, fontSize: '1.1rem'}}>{ch.title}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <HomepageHeader />
      <main>
        <FeatureSection />
        <ChapterList />
      </main>
    </Layout>
  );
}
