import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './layout';
import './index.css';

//Pages
import Home from './pages/home/Home';
import NotFound from './pages/notFound/PageNotFound';
import Books from './pages/books/Books';

const router = createBrowserRouter([
  { element: <Layout/>,
    children: [
      {path: '/', element: <Home />},
      {path: '/books', element: <Books />},
    ],
    errorElement: <NotFound />
   },
  
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div>
      <RouterProvider router={router}/>
    </div>   
  </StrictMode>,
)
