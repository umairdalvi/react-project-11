import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';
import { store } from './app/store/store.ts';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'next-themes';

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <Provider store={store}>
            <ThemeProvider attribute='class' defaultTheme='system'>
                <App />
            </ThemeProvider>
        </Provider>
    </BrowserRouter>
);
