import Link from 'next/link';
import { MarketingHero } from '@/components/marketing/marketing-hero';

export default function LandingPage() {
  return (
    <main>
      <MarketingHero
        actions={
          <>
            <Link className="button button-primary" href="/auth/sign-up">
              Start free →
            </Link>
            <a className="button button-secondary" href="#record">
              See how it works
            </a>
          </>
        }
      />
    </main>
  );
}
