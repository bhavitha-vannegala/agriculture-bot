
import React, { useState, useEffect } from 'react';
import { UserLocation } from '../types';

interface WeatherWidgetProps {
  location?: UserLocation;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ location }) => {
  const [weather, setWeather] = useState<{ temp: number; icon: string; label: string } | null>(null);

  useEffect(() => {
    // Simulated live weather for UI - in a real app, this would hit an API
    if (location) {
      setWeather({
        temp: 24,
        icon: 'fa-cloud-sun',
        label: 'Scattered Clouds'
      });
    }
  }, [location]);

  if (!location) return (
    <div className="flex items-center space-x-2 text-stone-400 animate-pulse">
      <i className="fas fa-map-marker-alt"></i>
      <span className="text-xs">Finding location...</span>
    </div>
  );

  return (
    <div className="flex items-center space-x-4 bg-stone-100 px-4 py-2 rounded-xl border border-stone-200 shadow-inner">
      <div className="flex items-center space-x-2">
        <i className={`fas ${weather?.icon || 'fa-sun'} text-amber-500 text-lg`}></i>
        <span className="text-lg font-bold text-stone-800">{weather?.temp}°C</span>
      </div>
      <div className="h-6 w-px bg-stone-300"></div>
      <div>
        <p className="text-[10px] font-bold text-emerald-700 uppercase leading-none mb-1">Crop Conditions</p>
        <p className="text-xs text-stone-600 font-medium">{weather?.label || 'Ideal'}</p>
      </div>
    </div>
  );
};

export default WeatherWidget;
