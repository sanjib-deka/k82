import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import Agence from './pages/Agence';
import Projects from './pages/Projects';
import About from './pages/About';
import Studio from './pages/Studio';
import Contact from './pages/Contact';
import Experiments from './pages/Experiments';
import Gaming from './pages/Gaming';
import ProjectDetails from './pages/ProjectDetails';
import Layout from './components/common/Layout';

const App = () => {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path='/' element={<Home />} />
          <Route path='/agence' element={<Agence />} />
          <Route path='/projects' element={<Projects />} />
          <Route path='/projects/:id' element={<ProjectDetails />} />
          <Route path='/about' element={<About />} />
          <Route path='/studio' element={<Studio />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/experiments' element={<Experiments />} />
          <Route path='/gaming' element={<Gaming />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
};

export default App;