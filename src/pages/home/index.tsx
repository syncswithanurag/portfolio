import { About } from '../about';
import { Contact } from '../contact';
import { Experiences } from '../experiences';
import { FAQ } from '../FAQs';
import { Projects } from '../projects';
import { Skills } from '../skills'
import { Testimonials } from '../testimonials';
import { Hero } from './components/Hero'

export default function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <Experiences/>
      <Projects/>
      <Testimonials/>
      <About/>
      <FAQ/>
      <Contact/>
    </>
  );
}
