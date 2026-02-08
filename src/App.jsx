import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Initiatives from "./pages/Initiatives"
import NotFound from "./pages/NotFound";
import './App.css';

function App() {
    const router = createBrowserRouter(createRoutesFromElements(
        <Route element={ <Layout /> } errorElement={ <ErrorPage /> } >
            <Route index element={ <Home /> } />
            <Route path="about" element={ <About /> } />
            <Route path="services" element={ <Services /> } />
            <Route path="initiatives" element={ <Initiatives /> } />
            <Route path="gallery" element={ <Gallery /> } />
            <Route path="contact" element={ <Contact /> } />
            <Route path="*" element={ <NotFound /> } />
        </Route>
    ));

    return (
        <RouterProvider router={ router } />
    )
};

export default App
