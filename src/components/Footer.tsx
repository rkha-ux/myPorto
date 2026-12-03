import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { Dango, Fuji, Lantern, MarginWord, Neko, Scribble, Shelf, Tea, Torii } from './Doodle';

const { profile, socials, navigation } = portfolioData;
const phone = socials.find((s) => s.icon === 'phone');

/** The closing on every page: the call to write, two photographs from the road, then the legal row. */
export default function Footer() {
  return (
    <footer className="closing screen relative bg-ink text-bg" style={{ ['--h' as string]: 1 }}>
      <div className="wrap relative z-[1] flex h-full flex-col">
        <div className="grid flex-1 grid-cols-1 gap-10 lg:min-h-0 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
            <MarginWord word="連絡" dark />
            <h2 className="t-h2 !text-bg">Hiring a UI/UX intern? Email Rakha</h2>
            <p className="lead mt-6 max-w-[40ch] !text-bg/85">
              {profile.availability}: internships, lab projects and freelance screens. Email is the surest way to
              reach me.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`mailto:${profile.email}`} className="btn btn-primary ring-1 ring-bg/25">
                Email Rakha
              </a>
            </div>
            <dl className="mt-10 grid grid-cols-1 gap-4 text-[15px] sm:grid-cols-2">
              <div>
                <dt className="text-sky">Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`} className="link-draw break-all text-bg/90">
                    {profile.email}
                  </a>
                </dd>
              </div>
              {phone && (
                <div>
                  <dt className="text-sky">Phone</dt>
                  <dd>
                    <a href={phone.href} className="link-draw text-bg/90">
                      {phone.value}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
                      <Shelf dark items={[[Dango, 'だんご'], [Tea, 'お茶'], [Neko, '招き猫']]} />
</div>

          <div className="relative hidden lg:col-span-6 lg:col-start-7 lg:block lg:min-h-0">
            {/* Two cut-outs from Japan, stuck on like stickers over a scribble, under Fuji and a torii. */}
            <Scribble className="absolute inset-x-[4%] top-0 bottom-0 h-full w-[92%] text-[#2c4f66]" />
            <img
              src="/images/cutouts/rakha-fushimi.webp"
              alt="Rakha at Fushimi Inari in Kyoto"
              loading="lazy"
              className="sticker absolute bottom-0 left-[20%] h-[78%] max-h-[466px] w-auto"
            />
            <img
              src="/images/cutouts/rakha-snow.webp"
              alt="Rakha in the snow in Japan"
              loading="lazy"
              className="sticker absolute top-0 right-[22%] h-[min(100%,509px)] w-auto"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
              <Fuji className="absolute top-[2%] left-[6%] w-[150px] text-sky" />
              <Torii late className="absolute top-[0%] right-[6%] w-[100px] text-shu" />
              <span className="kana absolute top-[16%] right-[8%] -rotate-2 text-[20px] !text-sky">鳥居</span>
              <Lantern className="absolute top-[38%] right-[6%] w-[52px] text-shu" />
            </div>
                      </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-bg/15 pt-6 text-sm text-bg/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}, {profile.location}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navigation.map((n) => (
                <li key={n.path}>
                  <Link to={n.path} className="link-draw inline-flex min-h-11 items-center hover:text-bg">
                    {n.path === '/' ? 'Home' : n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
