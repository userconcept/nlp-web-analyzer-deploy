import { createBrowserRouter } from 'react-router';

import Layout from './components/Layout/Layout.tsx';
import Intro from './components/Intro/Intro.tsx';
import NotFound from './components/NotFound/NotFound.tsx';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Intro /> },
            { path: '*', element: <NotFound text="Not Found" /> }
        ]
    }
]);

export default router;
