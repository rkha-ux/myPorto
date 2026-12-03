import { Link } from 'react-router-dom';


export default function NotFound() {
  return (
    <section className="hero screen" style={{ ['--h' as string]: 1 }} data-enter>
      <div className="wrap">
      <div className="hero-text">
        <p className="meta">Error 404</p>
        <h1 className="t-h1 mt-4 max-w-[16ch]">
          This page isn’t{' '}
          <span className="u-squiggle">here</span>
        </h1>
        <p className="lead mt-6">The link may be old. The case studies are one click away.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn btn-primary">Go to the home page</Link>
          <Link to="/projects" className="btn btn-tonal">See the projects</Link>
        </div>
      </div>
      </div>
    </section>
  );
}
