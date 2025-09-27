import clsx from 'clsx';
import Navbar from './components/Navbar';
import { UnitsProvider } from './contexts/UnitsContext';
import Form from './components/Form';

export default function App() {
  return (
    <UnitsProvider>
      <div
        className={clsx(
          'flex flex-col items-center gap-y-16',
          'max-w-6xl w-full mx-auto'
        )}
      >
        <Navbar />
        <h1 className="typography-2">How's the sky looking today?</h1>
        <main className="w-full flex flex-col">
          <Form />
        </main>
      </div>
    </UnitsProvider>
  );
}
