import { BrowserRouter, Routes, Route } from "react-router";

import DefaultLayout from "@layouts/DefaultLayout";

import ScrollToTop from "@components/ScrollToTop";

import Developing from "@pages/Developing";
import NotFound from "@pages/NotFound";
import Home from "@pages/Home";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<DefaultLayout />}>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
          <Route path='assine' element={<Developing />} />
          <Route path='ajuda/*' element={<Developing />} />
          <Route path='area-do-cliente' element={<Developing />} />
          <Route path='residencial' element={<Developing />} />
          <Route path='empresas' element={<Developing />} />
          <Route path='contato' element={<Developing />} />
          <Route path='trabalhe-conosco' element={<Developing />} />
          <Route path='sobre' element={<Developing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
