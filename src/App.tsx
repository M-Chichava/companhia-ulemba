import { RouterProvider } from 'react-router';
import LanguageProvider from '@/components/common/LanguageProvider';
import ThemeProvider from '@/components/common/ThemeProvider';
import { router } from '@/routes';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RouterProvider router={router} />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
