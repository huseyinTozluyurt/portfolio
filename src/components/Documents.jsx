import { useEffect, useRef } from 'react'

// The CV is served as a static file from /public so it keeps its file name
// and opens in the browser's own PDF viewer. __CV_VERSION__ is a hash of the
// file set in vite.config.js, so a replaced CV always gets a fresh URL.
export const CV_URL = `${import.meta.env.BASE_URL}Huseyin_Tozluyurt_CV.pdf?v=${__CV_VERSION__}`
export const CV_FILE_NAME = 'Huseyin_Tozluyurt_CV.pdf'

const DIALOG_ID = 'cover-letter'

const coverLetter = {
  re: 'Computer Vision, Machine Learning and Robotics Software Engineering',
  paragraphs: [
    'I am applying for Computer Vision, Machine Learning and Robotics Software Engineering roles. My journey started in my early childhood and high school years, when I was interested in logic, math and analytical skills: from solving math problems, derivatives, integrals and geometry to statistical analysis and chess. I then moved towards a Computer Science degree, where I met the C++ programming language, engineering, electronics and machine learning concepts. In my second year, after taking courses on electronics and C++ programming, I decided to purchase an Arduino development kit and began experimenting with sensors and microcontrollers. This enriched my C++ and algorithmic knowledge through hands-on implementations with circuits and gave me a hardware-level understanding of programming, while I was also exploring Data Science and Machine Learning.',
    'At that time, I could not yet see where all those interests intersect. I found it when I constructed my first simple Autonomous Mobile Robot from those kits and began adding intelligence to it: robotics and autonomous systems, which bring hardware with intelligence. I then explored the ROS 2 development environment and Computer Vision, made simulations in Gazebo and began using Computer Vision and Machine Learning in my projects. I learned that I am interested in all of these areas for constructing intelligent systems that touch the real world: driving DC motors with PID control, navigating indoor environments with SLAM, computer vision, and calculating the shortest path to reach the goal. That is the intersection of Embodied AI, Machine Learning and Computer Vision, where you give intelligence to hardware.',
    'Since then, I have built an Indoor Autonomous Robot for Delivery with landmark-based EKF-SLAM and pose-graph map correction that reduced landmark errors from up to 72 m to 0.07 m under 15% wheel slip, and a vision-guided pick-and-place robot cell at the ENRO Team (ITU) with a 7-DOF robot arm and a 3-camera OpenCV perception pipeline that is robust against different lighting conditions.',
    'I would like to bring this experience to your team, constructing intelligent systems that touch the real world. My CV and project code are linked above. Thank you for your time and consideration.',
  ],
}

export function openCoverLetter() {
  const dialog = document.getElementById(DIALOG_ID)
  if (dialog && !dialog.open) dialog.showModal()
}

/** Button that opens the cover letter dialog. */
export function CoverLetterButton({ className, children = 'Read cover letter' }) {
  return (
    <button type="button" className={className} onClick={openCoverLetter} aria-haspopup="dialog">
      {children}
    </button>
  )
}

/** The cover letter as readable text in a native modal dialog. */
export function CoverLetterDialog() {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    // Close when the backdrop (the dialog element itself) is clicked.
    const onClick = (e) => {
      if (e.target === dialog) dialog.close()
    }
    // Keep the page behind from scrolling while the letter is open.
    const lock = () => document.documentElement.classList.add('has-dialog')
    const unlock = () => document.documentElement.classList.remove('has-dialog')
    const observer = new MutationObserver(() => (dialog.open ? lock() : unlock()))
    observer.observe(dialog, { attributes: true, attributeFilter: ['open'] })
    dialog.addEventListener('click', onClick)
    return () => {
      dialog.removeEventListener('click', onClick)
      observer.disconnect()
      unlock()
    }
  }, [])

  return (
    <dialog id={DIALOG_ID} ref={ref} className="letter" aria-labelledby="letter-title">
      <div className="letter__sheet">
        <header className="letter__head">
          <div>
            <p className="eyebrow mono">Cover letter</p>
            <h2 id="letter-title" className="letter__name">Huseyin Tozluyurt</h2>
          </div>
          <form method="dialog">
            <button type="submit" className="letter__close mono" aria-label="Close cover letter">
              Close ✕
            </button>
          </form>
        </header>

        <div className="letter__links mono">
          <a href={CV_URL} target="_blank" rel="noreferrer">View CV ↗</a>
          <a href="https://github.com/huseyinTozluyurt" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/h%C3%BCseyin-tozluyurt-8167a6224/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>

        <div className="letter__body">
          <p>Dear Recruitment Team,</p>
          <p className="letter__re">
            <strong>Re:</strong> {coverLetter.re}
          </p>
          {coverLetter.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="letter__sign">
            Sincerely,
            <br />
            <strong>Huseyin Tozluyurt</strong>
          </p>
        </div>
      </div>
    </dialog>
  )
}

/** CV + cover letter actions shown in the Contact section. */
export function DocumentLinks() {
  return (
    <div className="docs">
      <p className="docs__label mono">CV &amp; cover letter</p>
      <div className="docs__row">
        <a href={CV_URL} target="_blank" rel="noreferrer" className="btn btn--ghost">
          View CV ↗
        </a>
        <a href={CV_URL} download={CV_FILE_NAME} className="btn btn--ghost">
          Download CV (PDF) ↓
        </a>
        <CoverLetterButton className="btn btn--ghost" />
      </div>
    </div>
  )
}
