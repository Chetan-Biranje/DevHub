import type { Metadata } from 'next';
import { Shell } from '@devhub/ui/shell';
import './styles.css';

export const metadata: Metadata = { title: { default: 'DevHub · ShadeX', template: '%s · DevHub' }, description: 'Your Entire Developer Workspace.' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
