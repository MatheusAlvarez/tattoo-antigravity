import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import ProcessoCriativo from '../pages/ProcessoCriativo/ProcessoCriativo';
import Portfolio from '../pages/Portfolio/Portfolio';
import Sobre from '../pages/Sobre/Sobre';
import Contato from '../pages/Contato/Contato';
import Agendamento from '../pages/Agendamento/Agendamento';
import Blog from '../pages/Blog/Blog';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/processo-criativo" element={<ProcessoCriativo />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="/agendamento" element={<Agendamento />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
