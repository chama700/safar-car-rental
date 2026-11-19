import { Img } from '../components/ui/Img'
import { ButtonLink } from '../components/ui/Button'
import { SplitLines } from '../components/ui/Reveal'
import { useDocumentTitle } from '../lib/hooks'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="nf">
      <div className="nf__bg">
        <Img id="photo-1553259714-d20fde477247" alt="" sizes="100vw" priority />
      </div>
      <div className="container nf__inner">
        <span className="eyebrow">Error 404</span>
        <SplitLines as="h1" className="h-display" trigger="mount" delay={0.6} lines={['Off the', <em key="m">map.</em>]} />
        <p className="lead">This road doesn’t lead anywhere — yet. Let us take you back to somewhere beautiful.</p>
        <div className="nf__btns">
          <ButtonLink to="/" arrow>
            Return home
          </ButtonLink>
          <ButtonLink to="/fleet" variant="ghost">
            Explore the fleet
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
