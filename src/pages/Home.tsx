import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import PathGallery from '../components/PathGallery';
import { Arrow, Blob, Dango, Daruma, Gutter, Hanko, Koi, Lantern, MarginWord, Neko, Onigiri, Ramen, Sakura, Scribble, Shelf, Spark, Sushi, Swirl, Tea, Torii, useMoment, Waves } from '../components/Doodle';
import { ratioOf } from '../data/imageSizes';
import { useProjectModal } from '../hooks/useProjectModal';

const { profile, projects, experience, socials } = portfolioData;
const current = experience[0];
const linkedin = socials.find((s) => s.icon === 'linkedin');

export default function Home() {
  const { active, open, close } = useProjectModal();
  const develop = useMoment<HTMLElement>();

  return (
    <>
      {/* 1. Hero, split: the words left, Rakha right. */}
      <section className="hero screen max-lg:!flex max-lg:!h-auto max-lg:!min-h-[100svh] max-lg:flex-col" style={{ ['--h' as string]: 1 }} data-enter>
        <div className="wrap h-full max-lg:flex max-lg:flex-1 max-lg:flex-col">
          <div className="hero-text flex h-full flex-col max-lg:flex-1 gap-8 lg:grid lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-5 lg:h-full">
            <MarginWord word="デザイナー" />
            <p className="text-sm text-muted">Informatics, International Class · Telkom University, Bandung</p>
            <h1 className="t-h1 mt-4">
              UI/UX designer for <span className="u-squiggle">complex</span> products
            </h1>
            <p className="lead mt-6 max-w-[42ch]">
              I’m Rakha Anargya Wibowo. I design screens for a research journal, a multi-bank wallet and a
              study-abroad tool, and I teach operating systems to 60+ students.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                Email Rakha
              </a>
              <a href="#work" className="btn btn-tonal">
                See the case studies
              </a>
            </div>
            <Shelf items={[[Ramen, 'ラーメン'], [Dango, 'だんご'], [Sushi, 'すし']]} />
          </div>
          <Gutter items={[Koi]} word="こんにちは" />

          <div className="relative min-h-[320px] flex-1 lg:col-span-6 lg:col-start-7 lg:h-full">
            {/* The cut-out stands on a pen scribble, a red sun behind him, his favourite things drawn round. */}
            <Scribble className="absolute inset-x-[6%] top-0 bottom-0 h-full w-[88%] text-sky" />
            <span aria-hidden="true" className="absolute top-[10%] right-[16%] aspect-square w-[28%] rounded-full bg-shu/90" />
            <img
              src="/images/cutouts/rakha-sea.webp"
              alt="Rakha Anargya Wibowo, looking down, in a black T-shirt"
              fetchPriority="high"
              className="sticker absolute bottom-0 left-1/2 h-[94%] max-h-[533px] w-auto -translate-x-1/2 object-contain object-bottom"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
              <Onigiri className="absolute top-[2%] left-[8%] w-[84px] -rotate-12 text-accent" />
              <span className="kana absolute top-[16%] left-[9%] rotate-3 text-[20px]">おにぎり</span>
              <Hanko className="absolute top-[3%] left-[34%] -rotate-6" />
              <Torii late className="absolute top-[1%] right-[7%] w-[96px] text-shu" />
              <span className="kana absolute top-[17%] right-[9%] -rotate-2 text-[20px]">鳥居</span>
              <Sakura className="absolute top-[46%] right-[7%] w-[64px] rotate-[20deg] text-shu" />
            </div>
            <div aria-hidden="true" className="absolute hidden items-start gap-1 lg:-left-28 lg:top-[50%] lg:flex">
              <span className="flex -rotate-6 flex-col">
                <span className="jp text-[30px] leading-none">はじめまして！</span>
                <span className="hand text-[24px]">hi, it’s me</span>
              </span>
              <Arrow late className="mt-4 h-14 w-20 text-accent" />
            </div>
            <div className="absolute bottom-6 left-[16%] hidden w-[260px] rounded-2xl border border-line bg-card p-4 sm:block">
              <p className="flex items-center gap-2 text-sm text-muted">
                <span className="breathe h-2 w-2 rounded-full bg-shu" aria-hidden="true" />
                Now, since {current.start}
              </p>
              <p className="mt-1 text-[15px] leading-snug text-ink">{current.role}</p>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* 2. About: the person; the photograph develops as it arrives (the dealt moment). */}
      <section id="about" className="screen" style={{ ['--h' as string]: 1 }}>
        <div className="wrap grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
            <MarginWord word="自己紹介" />
            <h2 className="t-h2">
              About <span className="u-loop">Rakha</span>
            </h2>
            <div className="mt-6 space-y-4 text-ink">
              {profile.bio.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-5">
              <p className="hand text-[26px] leading-tight text-navy">“{profile.motto}”</p>
              <p className="kana mt-1 text-[16px] !text-muted" lang="ja">人生は映画、自分の物語をつくろう</p>
            </blockquote>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} download="CV-Rakha-Anargya-Wibowo.pdf" className="btn btn-tonal">
                  <Download size={17} strokeWidth={1.75} /> Download the CV
                </a>
              )}
              {linkedin && (
                <a href={linkedin.href} target="_blank" rel="noreferrer" className="btn btn-tonal">
                  Open LinkedIn <ArrowUpRight size={17} strokeWidth={1.75} />
                </a>
              )}
            </div>
                      <Shelf items={[[Tea, 'お茶'], [Neko, '招き猫'], [Daruma, 'だるま']]} />
</div>
          <Gutter items={[Spark, Swirl, Lantern]} word="よろしく" />

          <div className="relative flex min-h-[360px] items-start justify-end gap-6 lg:col-span-6 lg:col-start-7 lg:h-full">
            <Blob variant={0} className="absolute bottom-0 left-0 h-[50%] w-[56%] text-sky/70" />
            <figure
              ref={develop as React.RefObject<HTMLElement>}
              data-moment="picture-develops"
              data-moment-opts='{"look":"film","focus":[0.5,0.45]}'
              className="frame relative m-0 w-full max-lg:h-auto lg:h-[max(calc(100svh-var(--pad-t)-var(--pad-b)),560px)] lg:w-auto lg:max-w-full"
              style={{ aspectRatio: String(ratioOf(profile.secondaryAvatar)) }}
            >
              <img src={profile.secondaryAvatar} alt="Rakha with a lecturer and a classmate at Hanyang University, Seoul" loading="lazy" />
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Work: the four case studies. */}
      <section id="work" className="screen" style={{ ['--h' as string]: 1 }}>
        <div className="wrap flex h-full flex-col">
          <MarginWord word="作品" />
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="t-h2 max-w-[24ch]">Science for Humanity Press, WePay, Interlect and EkiHub</h2>
            <Link to="/projects" className="link-draw inline-flex min-h-11 items-center text-[15px] text-navy">
              See all projects
            </Link>
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} onOpen={open} />
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="mt-auto hidden items-end justify-between gap-6 pt-8 lg:flex">
            <Waves className="h-[56px] w-[40%] text-sky" />
            <div className="flex items-end gap-8">
              <span className="kana mb-16 -rotate-[8deg] text-[24px]">いただきます！</span>
              <Shelf items={[[Dango, 'だんご'], [Sushi, 'すし'], [Ramen, 'ラーメン']]} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Path: roles and schools in tabs. */}
      <PathGallery />

      <ProjectModal project={active} onClose={close} />
    </>
  );
}
