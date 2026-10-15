import FadeIn from './FadeIn'

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 font-inter text-slate-200 px-6 lg:px-16">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <FadeIn>
          <div className="flex items-center justify-center gap-4 mb-2">
            <span className="h-px w-10 bg-sky-500" />
            <span className="font-inter text-sm font-medium uppercase tracking-[0.3em] text-sky-500">
              Get In Touch
            </span>
            <span className="h-px w-10 bg-sky-500" />
          </div>
          <h2 className="font-outfit font-extrabold text-5xl lg:text-6xl text-white mb-5 leading-tight">
            Let's build<br/>
            <span className="bg-gradient-to-r from-blue-500 to-sky-400 bg-clip-text text-transparent">something great.</span>
          </h2>
          <p className="text-slate-400 mb-10 leading-relaxed max-w-lg mx-auto text-[15px] font-inter">
            I'm actively looking for internship, full-time, or freelance opportunities.
            Whether you have a project or just want to connect — my inbox is always open.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=kallaguntaajaykumar@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <span className="flex items-center gap-2">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                Send an Email
              </span>
            </a>
            <a href="https://linkedin.com/in/kallaguntaajaykumar" target="_blank" rel="noreferrer"
              className="btn-outline w-full sm:w-auto">
              LinkedIn Profile
            </a>
          </div>

        </FadeIn>
      </div>
    </section>
  )
}
