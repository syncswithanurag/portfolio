import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { home } from './config';
import Main from '../components/layouts/Main';
import Home from '../pages/home';
import { About } from '../pages/about';
import { Projects } from '../pages/projects';
import { Contact } from '../pages/contact';
import ProjectDetail from '../pages/projects/components/ProjectDetails';
import { Github } from '../pages/github';

export default function MainRoutes() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route
          path={home.index}
          element={
            <Main>
              <Home />
            </Main>
          }
        />
        <Route
          path={home.about}
          element={
            <Main>
              <About />
            </Main>
          }
        />
        <Route
          path={home.projects}
          element={
            <Main>
              <Projects />
            </Main>
          }
        />
        <Route
          path={home.project}
          element={
            <Main>
              <ProjectDetail />
            </Main>
          }
        />
        <Route
          path={home.skills}
          element={
            <Main>
              <About />
            </Main>
          }
        />
        <Route
          path={home.experience}
          element={
            <Main>
              <About />
            </Main>
          }
        />
        <Route
          path={home.github}
          element={
            <Main>
              <Github />
            </Main>
          }
        />
        <Route
          path={home.contact}
          element={
            <Main>
              <Contact />
            </Main>
          }
        />
      </Routes>
    </Suspense>
  );
}
