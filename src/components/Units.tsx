import iconCog from '../assets/images/icon-units.svg';
import iconChevronDown from '../assets/images/icon-dropdown.svg';
import iconCheck from '../assets/images/icon-checkmark.svg';
import { useState } from 'react';
import type { Units } from '../types/weather';
import clsx from 'clsx';
import { useUnits } from '../contexts/UnitsContext';

export default function Units() {
  const [showModal, setShowModal] = useState(false);
  const { units, setUnits } = useUnits();

  const setCustomUnit = (property: keyof Omit<Units, 'type'>, value: string) =>
    setUnits((prevState) => ({
      ...prevState,
      type: 'custom',
      [property]: value,
    }));

  const unitMap = {
    temp: {
      ce: 'Celsius (°C)',
      fa: 'Fahrenheit (°F)',
    },
    wind: {
      km: 'km/h',
      mi: 'mph',
    },
    preci: {
      mm: 'Millimeters (mm)',
      in: 'Inches (in)',
    },
  };

  function Button({
    property,
    value,
  }: {
    property: keyof Omit<Units, 'type'>;
    value: string;
  }) {
    const checked = units[property] === value;

    return (
      <button
        className={clsx(
          'flex justify-between items-center py-2.5 px-2 rounded-lg',
          checked && 'bg-neutral-700'
        )}
        onClick={() => setCustomUnit(property, value)}
      >
        <span>{unitMap[property][value]}</span>
        {checked && <img src={iconCheck} />}
      </button>
    );
  }

  const switchUnits = () => {
    if (units.type !== 'metric') {
      setUnits({
        type: 'metric',
        temp: 'ce',
        wind: 'km',
        preci: 'mm',
      });
    } else {
      setUnits({
        type: 'imperial',
        temp: 'fa',
        wind: 'mi',
        preci: 'in',
      });
    }
  };

  return (
    <>
      <div className="relative">
        <button
          className="flex bg-neutral-800 gap-2.5 px-4 py-3 typography-7 rounded-lg"
          onClick={() => setShowModal((prev) => !prev)}
        >
          <img src={iconCog} alt="" />
          Units
          <img
            src={iconChevronDown}
            alt=""
            className={clsx(
              'transition-transform',
              showModal ? '-scale-y-100' : 'scale-y-100'
            )}
          />
        </button>

        {showModal && (
          <div
            className={clsx(
              'absolute top-[calc(100%+10px)] right-0 z-20',
              'flex w-[214px] flex-col gap-y-1 px-2 py-1.5',
              'outline outline-neutral-600 -outline-offset-1',
              'rounded-xl typography-7 bg-neutral-800'
            )}
          >
            <button
              onClick={switchUnits}
              className="px-2 py-2.5 text-left"
            >{`Switch to ${
              units.type !== 'metric' ? 'Metric' : 'Imperial'
            }`}</button>

            <div>
              <span className="typography-8 text-neutral-300 px-2 pt-1.5">
                Temperature
              </span>
              <div className="flex flex-col mt-2">
                <Button property="temp" value="ce" />
                <Button property="temp" value="fa" />
              </div>
            </div>

            <div className="w-full h-px bg-neutral-600" />

            <div>
              <span className="typography-8 text-neutral-300 px-2 pt-1.5">
                Wind Speed
              </span>
              <div className="flex flex-col mt-2">
                <Button property="wind" value="km" />
                <Button property="wind" value="mi" />
              </div>
            </div>

            <div className="w-full h-px bg-neutral-600" />

            <div>
              <span className="typography-8 text-neutral-300 px-2 pt-1.5">
                Precipitation
              </span>
              <div className="flex flex-col mt-2">
                <Button property="preci" value="mm" />
                <Button property="preci" value="in" />
              </div>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div
          className="fixed size-full z-10 inset-0"
          onClick={() => setShowModal(false)}
        />
      )}
    </>
  );
}
