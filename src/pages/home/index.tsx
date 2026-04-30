import { About } from '../about';
import { Contact } from '../contact';
import { Experiences } from '../experiences';
import { FAQ } from '../FAQs';
import { Projects } from '../projects';
import { Skills } from '../skills'
import { Testimonials } from '../testimonials';
import { Hero } from './components/Hero'
import { SkillsTicker } from './components/SkillsTicker';

export default function Home() {
  return (
    <>
      <Hero />
      <SkillsTicker />
      {/* <Skills /> */}
      {/* <Experiences/> */}
      <Projects isHome={true}/>
      <Testimonials/>
      <About isHome={true}/>
      <FAQ/>
      <Contact/>
    </>
  );
}
