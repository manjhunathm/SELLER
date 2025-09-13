import React, { useState, useEffect, useRef } from 'react';
import { Label } from './label';
import { ChevronDown, MapPin, Search } from 'lucide-react';
import {
  indiaStateCityData,
  getAllStates,
  searchCitiesInState
} from './india-state-city-data';

interface IndiaStateCitySelectorProps {
  stateValue: string;
  cityValue: string;
  onStateChange: (value: string) => void;
  onCityChange: (value: string) => void;
  required?: boolean;
  className?: string;
  disabled?: boolean;
}

export const IndiaStateCitySelector: React.FC<IndiaStateCitySelectorProps> = ({
  stateValue,
  cityValue,
  onStateChange,
  onCityChange,
  required = false,
  className = "",
  disabled = false
}) => {
  // State dropdown states
  const [stateDropdownOpen, setStateDropdownOpen] = useState(false);
  const [allStates] = useState(getAllStates());

  // City autocomplete states
  const [cityQuery, setCityQuery] = useState("");
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [cityResults, setCityResults] = useState<string[]>([]);
  const [cityInputFocused, setCityInputFocused] = useState(false);

  // Refs for dropdown management
  const stateContainerRef = useRef<HTMLDivElement>(null);
  const cityContainerRef = useRef<HTMLDivElement>(null);
  const cityInputRef = useRef<HTMLInputElement>(null);

  // Initialize city query with selected value
  useEffect(() => {
    if (cityValue && !cityInputFocused) {
      setCityQuery(cityValue);
    }
  }, [cityValue, cityInputFocused]);

  // Handle city search when state is selected and user types
  useEffect(() => {
    if (stateValue && cityQuery.trim() && cityInputFocused) {
      const results = searchCitiesInState(stateValue, cityQuery, 8);
      setCityResults(results);
      setCityDropdownOpen(results.length > 0);
    } else {
      setCityResults([]);
      setCityDropdownOpen(false);
    }
  }, [cityQuery, cityInputFocused, stateValue]);

  // Handle clicks outside dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (stateContainerRef.current && !stateContainerRef.current.contains(event.target as Node)) {
        setStateDropdownOpen(false);
      }

      if (cityContainerRef.current && !cityContainerRef.current.contains(event.target as Node)) {
        setCityDropdownOpen(false);
        setCityInputFocused(false);
        // Reset query to selected value if no selection was made
        if (!cityValue) {
          setCityQuery("");
        } else {
          setCityQuery(cityValue);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [cityValue]);

  // Handle state selection
  const handleStateSelect = (selectedState: string) => {
    onStateChange(selectedState);
    setStateDropdownOpen(false);
    
    // Clear city when state changes
    onCityChange("");
    setCityQuery("");
    
    // Focus city input after state selection
    setTimeout(() => {
      if (cityInputRef.current) {
        cityInputRef.current.focus();
      }
    }, 100);
  };

  // Handle city selection
  const handleCitySelect = (selectedCity: string) => {
    onCityChange(selectedCity);
    setCityQuery(selectedCity);
    setCityDropdownOpen(false);
    setCityInputFocused(false);
    
    // Blur the input to show the final selected value
    if (cityInputRef.current) {
      cityInputRef.current.blur();
    }
  };

  // Handle city input focus
  const handleCityInputFocus = () => {
    if (!stateValue) return; // Don't focus if no state selected
    
    setCityInputFocused(true);
    if (cityValue) {
      setCityQuery(""); // Clear to show search results
    }
  };

  // Handle city input blur
  const handleCityInputBlur = () => {
    // Delay to allow for dropdown selection
    setTimeout(() => {
      if (!cityDropdownOpen) {
        setCityInputFocused(false);
        setCityQuery(cityValue || "");
      }
    }, 200);
  };

  // Get display name for selected state
  const getStateDisplayName = (stateKey: string) => {
    return stateKey || "";
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* State Dropdown */}
      <div ref={stateContainerRef} className="relative">
        <Label className={`text-base font-medium text-gray-900 mb-3 block ${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''}`}>
          Select State
        </Label>
        
        <div className="relative">
          <button
            type="button"
            onClick={() => !disabled && setStateDropdownOpen(!stateDropdownOpen)}
            disabled={disabled}
            className={`w-full h-14 px-5 bg-white border-2 border-gray-200 rounded-2xl shadow-sm transition-all duration-200 flex items-center justify-between text-left ${
              disabled 
                ? 'cursor-not-allowed bg-gray-50 text-gray-400' 
                : 'hover:border-blue-300 hover:shadow-md focus:border-blue-400 focus:ring-4 focus:ring-blue-100 cursor-pointer'
            } ${stateDropdownOpen ? 'border-blue-400 ring-4 ring-blue-100' : ''}`}
            style={{ fontSize: '16px' }}
          >
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-gray-400 mr-3" />
              <span className={stateValue ? 'text-gray-900 font-medium' : 'text-gray-500'}>
                {stateValue ? getStateDisplayName(stateValue) : 'Choose your state'}
              </span>
            </div>
            <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${stateDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* State Dropdown Menu */}
          {stateDropdownOpen && !disabled && (
            <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-lg max-h-64 overflow-y-auto">
              <div className="p-2">
                {allStates.map((state, index) => (
                  <button
                    key={index}
                    type="button"
                    className="w-full px-4 py-3 text-left hover:bg-blue-50 focus:bg-blue-50 focus:outline-none rounded-xl transition-colors duration-150 text-gray-900"
                    onClick={() => handleStateSelect(state)}
                  >
                    <div className="font-medium">{state}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* City Input / Autocomplete */}
      <div ref={cityContainerRef} className="relative">
        <Label className={`text-base font-medium text-gray-900 mb-3 block ${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''}`}>
          Enter City
        </Label>
        
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              ref={cityInputRef}
              type="text"
              placeholder={stateValue ? "Start typing city name..." : "Please select a state first"}
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              onFocus={handleCityInputFocus}
              onBlur={handleCityInputBlur}
              disabled={!stateValue || disabled}
              className={`w-full h-14 pl-12 pr-5 bg-white border-2 border-gray-200 rounded-2xl shadow-sm transition-all duration-200 text-gray-900 ${
                !stateValue || disabled
                  ? 'cursor-not-allowed bg-gray-50 text-gray-400 placeholder-gray-300'
                  : 'hover:border-blue-300 hover:shadow-md focus:border-blue-400 focus:ring-4 focus:ring-blue-100'
              } ${cityInputFocused && cityDropdownOpen ? 'border-blue-400 ring-4 ring-blue-100' : ''}`}
              style={{ fontSize: '16px', WebkitAppearance: 'none' }}
              autoComplete="address-level2"
            />
          </div>

          {/* City Dropdown Results */}
          {cityDropdownOpen && cityResults.length > 0 && stateValue && (
            <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-lg max-h-56 overflow-y-auto">
              <div className="p-2">
                {cityResults.map((city, index) => (
                  <button
                    key={index}
                    type="button"
                    className="w-full px-4 py-3 text-left hover:bg-blue-50 focus:bg-blue-50 focus:outline-none rounded-xl transition-colors duration-150"
                    onClick={() => handleCitySelect(city)}
                  >
                    <div className="font-medium text-gray-900">{city}</div>
                    <div className="text-sm text-gray-500">{stateValue}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No results found */}
          {cityDropdownOpen && cityResults.length === 0 && cityQuery.trim() && stateValue && (
            <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-lg">
              <div className="p-4 text-center">
                <div className="text-gray-500 text-sm">
                  No cities found matching "{cityQuery}" in {stateValue}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Helper Text */}
        {!stateValue && (
          <p className="mt-2 text-sm text-gray-500 px-1">
            Please select a state first to enable city search
          </p>
        )}
        {stateValue && !cityValue && (
          <p className="mt-2 text-sm text-blue-600 px-1">
            Start typing to search cities in {stateValue}
          </p>
        )}
        {stateValue && cityValue && (
          <p className="mt-2 text-sm text-green-600 px-1 flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Selected: {cityValue}, {stateValue}
          </p>
        )}
      </div>
    </div>
  );
};

export default IndiaStateCitySelector;