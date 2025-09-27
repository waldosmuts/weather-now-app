import logo from '../assets/images/logo.svg';
import Units from './Units';

export default function Navbar() {
  return (
    <nav className="flex w-full justify-between items-center">
      <img src={logo} alt="Weather Now" />
      <Units />
    </nav>
  );
}
