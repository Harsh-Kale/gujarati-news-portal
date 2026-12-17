import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = { title: 'પાનું મળ્યું નથી', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="container py-16">
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <p className="font-serif text-6xl font-bold text-primary">404</p>
        <h1 className="text-xl font-bold">આ પાનું મળ્યું નથી</h1>
        <p className="text-muted-foreground" lang="en">The story or page you were looking for doesn&apos;t exist or has moved.</p>
        <Button asChild>
          <Link href="/">મુખ્ય પાના પર જાઓ</Link>
        </Button>
      </div>
    </div>
  );
}
