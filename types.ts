
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  sources?: GroundingSource[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  location: string;
}

export interface UserLocation {
  lat: number;
  lng: number;
}
