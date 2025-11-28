import { RouterProvider } from 'react-router/dom';
import { Provider as JotaiProvider } from 'jotai';

import router from './router.tsx';

function App() {
    return (
        <JotaiProvider>
            <RouterProvider router={router} />
        </JotaiProvider>
    );
}

export default App;
