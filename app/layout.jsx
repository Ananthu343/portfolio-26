import './globals.css';
import { CustomCursor } from '@/components/CustomCursor';
import { ThreeBackground } from '@/components/ThreeBackground';
import { SmoothScroll } from '@/components/SmoothScroll';

export const metadata = {
  title: 'Ananthu AP | Full Stack Developer',
  description: 'Portfolio of Ananthu AP, a highly motivated Full Stack Developer specializing in the MERN stack.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <div className="canvas-container">
            <ThreeBackground />
          </div>
          <CustomCursor />
          <div className="layout-container">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
