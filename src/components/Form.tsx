import { useRef, useState } from 'react';
import iconSearch from '../assets/images/icon-search.svg';

export default function Form() {
  const [place, setPlace] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <form
      onSubmit={(e) => handleSubmit(e)}
      className="flex gap-x-4 justify-center"
    >
      <div className="flex gap-x-4 w-full max-w-[526px] bg-neutral-800 rounded-xl px-6 py-4">
        <img src={iconSearch} alt="" />
        <input
          required
          ref={inputRef}
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          className="typography-5-medium focus:outline-none"
          placeholder="Search for a place..."
        />
      </div>
      <button
        type="submit"
        className="bg-blue-500 rounded-xl px-6 py-4 typography-5-medium"
      >
        Search
      </button>
    </form>
  );
}
