import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Legal } from './pages/Legal';
import { RoutesPath } from './types';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path={RoutesPath.HOME} element={<Home />} />
          <Route path={RoutesPath.ABOUT} element={<About />} />
          <Route path={RoutesPath.PROJECTS} element={<Projects />} />
          <Route path={RoutesPath.LEGAL} element={<Legal />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;