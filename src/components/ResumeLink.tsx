export default function ResumeLink({ className = 'button button-quiet' }: { className?: string }) {
  return <a className={className} href={`${import.meta.env.BASE_URL}assets/Hossein_Heydari_Resume.pdf`} download>Download resume <span className="arrow arrow-down" aria-hidden="true" /></a>
}
