import { useEffect, useMemo, useState } from 'react';
import { Box, GlobalStyles } from '@mui/material';
import { About } from '../about';
import { Contact } from '../contact';
import { Experiences } from '../experiences';
import { FAQ } from '../FAQs';
import { Projects } from '../projects';
import { Skills } from '../skills';
import { Testimonials } from '../testimonials';
import { Hero } from './components/Hero';
import { SkillsTicker } from './components/SkillsTicker';

export default function Home() {
  const [showBottomShadow, setShowBottomShadow] = useState(false);
  const pageClassName = useMemo(() => 'home-scrollbar-hidden', []);

  useEffect(() => {
    document.documentElement.classList.add(pageClassName);
    document.body.classList.add(pageClassName);

    const updateBottomShadow = () => {
      const doc = document.documentElement;
      const canScroll = doc.scrollHeight > window.innerHeight + 1;
      const hasMoreBelow = window.scrollY + window.innerHeight < doc.scrollHeight - 1;
      setShowBottomShadow(canScroll && hasMoreBelow);
    };

    updateBottomShadow();
    window.addEventListener('scroll', updateBottomShadow, { passive: true });
    window.addEventListener('resize', updateBottomShadow);

    return () => {
      document.documentElement.classList.remove(pageClassName);
      document.body.classList.remove(pageClassName);
      window.removeEventListener('scroll', updateBottomShadow);
      window.removeEventListener('resize', updateBottomShadow);
    };
  }, [pageClassName]);

  return (
    <>
      <GlobalStyles
        styles={{
          'html.home-scrollbar-hidden, body.home-scrollbar-hidden': {
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          },
          'html.home-scrollbar-hidden::-webkit-scrollbar, body.home-scrollbar-hidden::-webkit-scrollbar':
            {
            width: 0,
            height: 0
            },
          'html.home-scrollbar-hidden::-webkit-scrollbar-thumb, body.home-scrollbar-hidden::-webkit-scrollbar-thumb':
            {
              background: 'transparent'
            },
          'html.home-scrollbar-hidden::-webkit-scrollbar-track, body.home-scrollbar-hidden::-webkit-scrollbar-track':
            {
              background: 'transparent'
            }
        }}
      />
      <Hero />
      <SkillsTicker />
      {/* <Skills /> */}
      {/* <Experiences/> */}
      <Projects isHome={true} />
      
      <About isHome={true} />
      <FAQ />
      <Testimonials />
      <Contact />
      {showBottomShadow && (
        <Box
          sx={{
            position: 'fixed',
            left: 0,
            right: 0,
            bottom: 0,
            height: { xs: 20, md: 28 },
            pointerEvents: 'none',
            zIndex: (theme) => theme.zIndex.appBar - 1,
            background:
              'linear-gradient(to top, rgba(9, 9, 10, 0.22), rgba(9, 9, 10, 0))'
          }}
        />
      )}
    </>
  );
}
