'use client'

import type { LucideIcon } from 'lucide-react'
import type { Media as PayloadMedia, Portfolio } from '@/payload-types'

import {
  Award,
  Brain,
  BriefcaseBusiness,
  ChartNoAxesColumnIncreasing,
  Code2,
  Database,
  ExternalLink,
  Github,
  Grid2X2,
  Home,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Send,
  Shapes,
  UserRound,
  X,
} from 'lucide-react'
import React, { useEffect, useMemo, useState } from 'react'

import { Media } from '@/components/Media'
import './portfolio.css'

type Props = {
  data: Portfolio
}

const iconMap: Record<string, LucideIcon> = {
  brain: Brain,
  briefcase: BriefcaseBusiness,
  certificate: Award,
  chart: ChartNoAxesColumnIncreasing,
  code: Code2,
  database: Database,
  external: ExternalLink,
  github: Github,
  grid: Grid2X2,
  home: Home,
  layers: Layers3,
  linkedin: Linkedin,
  mail: Mail,
  shapes: Shapes,
  user: UserRound,
}

const mediaObject = (media: number | PayloadMedia | null | undefined): PayloadMedia | null =>
  media && typeof media === 'object' ? media : null

const mediaURL = (media: number | PayloadMedia | null | undefined): string | null =>
  mediaObject(media)?.url || null

const Icon = ({ name, size = 17 }: { name?: null | string; size?: number }) => {
  const IconComponent = iconMap[name || 'code'] || Code2
  return <IconComponent aria-hidden="true" size={size} strokeWidth={1.8} />
}

const SectionHeading = ({
  eyebrow,
  heading,
  highlight,
  icon,
}: {
  eyebrow?: null | string
  heading?: null | string
  highlight?: null | string
  icon: string
}) => (
  <header className="portfolio-section-header">
    <p className="portfolio-eyebrow">
      <Icon name={icon} size={14} />
      {eyebrow}
    </p>
    <h2>
      {heading} <span>{highlight}</span>
    </h2>
  </header>
)

export function PortfolioView({ data }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const design = data.design
  const profile = data.profile
  const background = mediaObject(design?.backgroundMedia)
  const profileImage = mediaObject(design?.profileImage)
  const logo = mediaObject(design?.logo)
  const roundText = mediaObject(design?.roundTextImage)

  const style = useMemo(
    () =>
      ({
        '--portfolio-accent': design?.accentColor || '#fa5252',
        '--portfolio-bg': design?.backgroundColor || '#050505',
        '--portfolio-text': design?.textColor || '#ffffff',
        '--portfolio-muted': design?.mutedColor || '#999999',
        '--portfolio-panel': design?.panelColor || 'rgba(9,9,9,0.78)',
        '--portfolio-border': design?.borderColor || '#565656',
        '--portfolio-media-opacity': design?.backgroundOpacity ?? 0.3,
      }) as React.CSSProperties,
    [design],
  )

  useEffect(() => {
    const ids = (data.navigation || []).map((item) => item.target.replace(/^#/, ''))
    const observers = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .map((element) => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActiveSection(entry.target.id)
          },
          { rootMargin: '-35% 0px -55%', threshold: 0 },
        )
        observer.observe(element as Element)
        return observer
      })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [data.navigation])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="portfolio-shell" style={style}>
      {background?.mimeType?.includes('video') ? (
        <video
          autoPlay
          className="portfolio-background-media"
          key={background.updatedAt}
          loop
          muted
          playsInline
        >
          <source src={mediaURL(background) || undefined} type={background.mimeType || undefined} />
        </video>
      ) : background ? (
        <Media
          htmlElement={null}
          imgClassName="portfolio-background-media"
          priority
          resource={background}
          size="100vw"
        />
      ) : null}
      <div className="portfolio-background-shade" />

      <button
        aria-expanded={menuOpen}
        aria-label={
          menuOpen
            ? data.navigationSettings?.closeMenuLabel || ''
            : data.navigationSettings?.openMenuLabel || ''
        }
        className="portfolio-menu-button"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <aside className="portfolio-profile-card">
        <div className="portfolio-profile-header">
          {logo && <Media htmlElement={null} imgClassName="portfolio-logo" resource={logo} />}
          <span>{profile?.designation}</span>
        </div>
        {profileImage && (
          <Media htmlElement={null} imgClassName="portfolio-profile-image" priority resource={profileImage} />
        )}
        <a className="portfolio-profile-email" href={`mailto:${profile?.email || ''}`}>
          {profile?.email}
        </a>
        <p className="portfolio-profile-address">{profile?.address}</p>
        <p className="portfolio-copyright">{profile?.copyright}</p>
        <div className="portfolio-socials">
          {(data.socialLinks || []).map((item) => (
            <a aria-label={item.label} href={item.url} key={item.id} rel="noreferrer" target="_blank">
              <Icon name={item.icon} size={18} />
            </a>
          ))}
        </div>
        <a className="portfolio-primary-button" href={profile?.buttonUrl || '#'}>
          <Send size={16} /> {profile?.buttonLabel}
        </a>
      </aside>

      <nav className={`portfolio-nav ${menuOpen ? 'is-open' : ''}`}>
        <p className="portfolio-nav-title">{data.navigationSettings?.menuLabel}</p>
        {(data.navigation || []).map((item) => {
          const target = item.target.replace(/^#/, '')
          return (
            <a
              className={activeSection === target ? 'is-active' : ''}
              href={`#${target}`}
              key={item.id}
              onClick={closeMenu}
            >
              <span>{item.label}</span>
              <Icon name={item.icon} size={16} />
            </a>
          )
        })}
      </nav>

      <main className="portfolio-main">
        <section className="portfolio-section portfolio-hero" id="home">
          <div className="portfolio-content">
            <SectionHeading
              eyebrow={data.hero?.eyebrow}
              heading={data.hero?.heading}
              highlight={data.hero?.highlight}
              icon={data.hero?.eyebrowIcon || 'home'}
            />
            <p className="portfolio-lead">{data.hero?.description}</p>
            <a
              aria-label={data.hero?.scrollLabel || ''}
              className="portfolio-round-link"
              href={data.hero?.scrollTarget || '#portfolio'}
            >
              {roundText && <Media htmlElement={null} resource={roundText} />}
              <span>{data.hero?.scrollSymbol}</span>
            </a>
            <div className="portfolio-metrics">
              {(data.hero?.metrics || []).map((metric) => (
                <div key={metric.id}>
                  <strong>{metric.value}</strong>
                  <p>{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section" id="about">
          <div className="portfolio-content">
            <SectionHeading
              eyebrow={data.about?.eyebrow}
              heading={data.about?.heading}
              highlight={data.about?.highlight}
              icon={data.about?.eyebrowIcon || 'user'}
            />
            <div className="portfolio-copy">
              {(data.about?.paragraphs || []).map((paragraph) => (
                <p key={paragraph.id}>{paragraph.text}</p>
              ))}
            </div>
          </div>
        </section>

        <TimelineSection data={data.educationSection} id="resume" />
        <TimelineSection data={data.certificationsSection} id="certifications" />

        <section className="portfolio-section" id="services">
          <div className="portfolio-content">
            <SectionHeading
              eyebrow={data.specializationsSection?.eyebrow}
              heading={data.specializationsSection?.heading}
              highlight={data.specializationsSection?.highlight}
              icon={data.specializationsSection?.eyebrowIcon || 'layers'}
            />
            <div className="portfolio-services">
              {(data.specializationsSection?.items || []).map((item) => (
                <article key={item.id}>
                  <Icon name={item.icon} size={30} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section" id="skills">
          <div className="portfolio-content">
            <SectionHeading
              eyebrow={data.skillsSection?.eyebrow}
              heading={data.skillsSection?.heading}
              highlight={data.skillsSection?.highlight}
              icon={data.skillsSection?.eyebrowIcon || 'shapes'}
            />
            <div className="portfolio-skill-categories">
              {(data.skillsSection?.categories || []).map((category) => (
                <div key={category.id}>
                  <h3>{category.title}</h3>
                  <div className="portfolio-skill-pills">
                    {(category.skills || []).map((skill) => (
                      <span key={skill.id}>
                        <b>{skill.symbol}</b> {skill.label}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section" id="portfolio">
          <div className="portfolio-content">
            <SectionHeading
              eyebrow={data.projectsSection?.eyebrow}
              heading={data.projectsSection?.heading}
              highlight={data.projectsSection?.highlight}
              icon={data.projectsSection?.eyebrowIcon || 'grid'}
            />
            <div className="portfolio-project-grid">
              {(data.projectsSection?.items || []).map((project) => {
                const image = mediaObject(project.image)
                return (
                  <article key={project.id}>
                    {image && (
                      <Media htmlElement={null} resource={image} />
                    )}
                    <div className="portfolio-project-header">
                      <h3>
                        <a href={project.url} rel="noreferrer" target="_blank">
                          {project.title}
                        </a>
                      </h3>
                      <Github size={17} />
                    </div>
                    <p>{project.description}</p>
                    <div className="portfolio-tags">
                      {(project.tags || []).map((tag) => (
                        <span key={tag.id}>{tag.label}</span>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
            <a
              className="portfolio-secondary-button"
              href={data.projectsSection?.buttonUrl || '#'}
              rel="noreferrer"
              target="_blank"
            >
              <Github size={17} /> {data.projectsSection?.buttonLabel}
            </a>
          </div>
        </section>

        <section className="portfolio-section portfolio-contact" id="contact">
          <div className="portfolio-content">
            <SectionHeading
              eyebrow={data.contactSection?.eyebrow}
              heading={data.contactSection?.heading}
              highlight={data.contactSection?.highlight}
              icon={data.contactSection?.eyebrowIcon || 'mail'}
            />
            <p className="portfolio-lead">{data.contactSection?.description}</p>
            <div className="portfolio-contact-links">
              {(data.contactSection?.links || []).map((item) => (
                <a href={item.url} key={item.id} rel="noreferrer" target="_blank">
                  <span className="portfolio-contact-icon">
                    <Icon name={item.icon} size={19} />
                  </span>
                  <span>
                    <small>{item.label}</small>
                    <strong>{item.value}</strong>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function TimelineSection({
  data,
  id,
}: {
  data: Portfolio['educationSection'] | Portfolio['certificationsSection']
  id: string
}) {
  return (
    <section className="portfolio-section" id={id}>
      <div className="portfolio-content">
        <SectionHeading
          eyebrow={data?.eyebrow}
          heading={data?.heading}
          highlight={data?.highlight}
          icon={data?.eyebrowIcon || 'briefcase'}
        />
        <div className="portfolio-timeline">
          {(data?.items || []).map((item) => (
            <article key={item.id}>
              <span>{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
