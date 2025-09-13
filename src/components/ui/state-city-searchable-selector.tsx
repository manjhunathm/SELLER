import React, { useState, useEffect, useRef } from 'react';
import { Input } from './input';
import { Label } from './label';
import { ChevronDown, X } from 'lucide-react';
import {
  indiaStateCityData,
  searchCitiesGlobally,
  searchCitiesInState,
  searchStates
} from './india-state-city-data';

interface StateCitySearchableSelectorProps {
  stateValue: string;
  cityValue: string;
  onStateChange: (value: string) => void;
  onCityChange: (value: string) => void;
  required?: boolean;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  disabled?: boolean;
  stateLabel?: string;
  cityLabel?: string;
  statePlaceholder?: string;
  cityPlaceholder?: string;
}

export const StateCitySearchableSelector: React.FC<StateCitySearchableSelectorProps> = ({
  stateValue,
  cityValue,
  onStateChange,
  onCityChange,
  required = false,
  className = "",
  labelClassName = "",
  inputClassName = "",
  disabled = false,
  stateLabel = "State / Province",
  cityLabel = "City / Town",
  statePlaceholder = "Search and select state",
  cityPlaceholder = "Enter City/Town"
}) => {
  // State dropdown states
  const [stateQuery, setStateQuery] = useState("");
  const [stateDropdownOpen, setStateDropdownOpen] = useState(false);
  const [stateResults, setStateResults] = useState<string[]>([]);
  const [stateInputFocused, setStateInputFocused] = useState(false);

  // City dropdown states
  const [cityQuery, setCityQuery] = useState("");
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [cityResults, setCityResults] = useState<Array<{city: string, state: string}> | string[]>([]);
  const [cityInputFocused, setCityInputFocused] = useState(false);

  // Refs for dropdown management
  const stateContainerRef = useRef<HTMLDivElement>(null);
  const cityContainerRef = useRef<HTMLDivElement>(null);
  const stateInputRef = useRef<HTMLInputElement>(null);
  const cityInputRef = useRef<HTMLInputElement>(null);

  // Initialize query values with selected values
  useEffect(() => {
    if (stateValue && !stateInputFocused) {
      setStateQuery(stateValue);
    }
  }, [stateValue, stateInputFocused]);

  useEffect(() => {
    if (cityValue && !cityInputFocused) {
      setCityQuery(cityValue);
    }
  }, [cityValue, cityInputFocused]);

  // Handle state search
  useEffect(() => {
    if (stateQuery.trim() && stateInputFocused) {
      const results = searchStates(stateQuery, 10);
      setStateResults(results);
      setStateDropdownOpen(results.length > 0);
    } else {
      setStateResults([]);
      setStateDropdownOpen(false);
    }
  }, [stateQuery, stateInputFocused]);

  // Handle city search
  useEffect(() => {
    if (cityQuery.trim() && cityInputFocused) {
      if (stateValue) {
        // Search within selected state
        const results = searchCitiesInState(stateValue, cityQuery, 10);
        setCityResults(results);
        setCityDropdownOpen(results.length > 0);
      } else {
        // Search across all India
        const results = searchCitiesGlobally(cityQuery, 10);
        setCityResults(results);
        setCityDropdownOpen(results.length > 0);
      }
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
        setStateInputFocused(false);
        // Reset query to selected value if no selection was made
        if (!stateValue) {
          setStateQuery("");
        } else {
          setStateQuery(stateValue);
        }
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
  }, [stateValue, cityValue]);

  // Handle state selection
  const handleStateSelect = (selectedState: string) => {
    onStateChange(selectedState);
    setStateQuery(selectedState);
    setStateDropdownOpen(false);
    setStateInputFocused(false);
    
    // Clear city when state changes
    onCityChange("");
    setCityQuery("");
  };

  // Handle city selection
  const handleCitySelect = (selectedCity: string, selectedState?: string) => {
    onCityChange(selectedCity);
    setCityQuery(selectedCity);
    setCityDropdownOpen(false);
    setCityInputFocused(false);

    // If selecting from global search and no state is selected, auto-select the state
    if (selectedState && !stateValue) {
      onStateChange(selectedState);
      setStateQuery(selectedState);
    }
  };

  // Handle state clear
  const handleStateClear = () => {
    onStateChange("");
    setStateQuery("");
    setStateInputFocused(false);
    // Don't clear city, let user keep it for global search
  };

  // Handle city clear
  const handleCityClear = () => {
    onCityChange("");
    setCityQuery("");
    setCityInputFocused(false);
  };

  // Handle state input focus
  const handleStateInputFocus = () => {
    setStateInputFocused(true);
    if (stateValue) {
      setStateQuery(""); // Clear to show search results
    }
  };

  // Handle city input focus
  const handleCityInputFocus = () => {
    setCityInputFocused(true);
    if (cityValue) {
      setCityQuery(""); // Clear to show search results
    }
  };

  // Handle state input blur
  const handleStateInputBlur = () => {
    // Delay to allow for dropdown selection
    setTimeout(() => {
      if (!stateDropdownOpen) {
        setStateInputFocused(false);
        setStateQuery(stateValue || "");
      }
    }, 200);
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

  return (
    <div className={`space-y-4 ${className}`}>
      {/* State Dropdown */}
      <div ref={stateContainerRef} className="relative">
        <Label className={`${labelClassName} ${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''}`}>
          {stateLabel}
        </Label>
        <div className="relative">
          <Input
            ref={stateInputRef}
            placeholder={statePlaceholder}
            value={stateQuery}
            onChange={(e) => setStateQuery(e.target.value)}
            onFocus={handleStateInputFocus}
            onBlur={handleStateInputBlur}
            className={`${inputClassName} pr-10`}
            style={{ fontSize: '16px', WebkitAppearance: 'none' }}
            autoComplete="address-level1"
            disabled={disabled}
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
            {stateValue && (
              <button
                type="button"
                onClick={handleStateClear}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                disabled={disabled}
              >
                <X className="h-4 w-4 text-gray-400" />
              </button>
            )}
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </div>
        </div>

        {/* State Dropdown */}
        {stateDropdownOpen && stateResults.length > 0 && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            {stateResults.map((state, index) => (
              <button
                key={index}
                type="button"
                className="w-full px-4 py-2 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none first:rounded-t-lg last:rounded-b-lg"
                onClick={() => handleStateSelect(state)}
              >
                <div className="font-medium text-gray-900">{state}</div>
              </button>
            ))}
          </div>
        )}

        {/* No state results found */}
        {stateDropdownOpen && stateResults.length === 0 && stateQuery.trim() && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
            <div className="px-4 py-2 text-gray-500 text-sm">
              No results found
            </div>
          </div>
        )}
      </div>

      {/* City Dropdown */}
      <div ref={cityContainerRef} className="relative">
        <Label className={`${labelClassName} ${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''}`}>
          {cityLabel}
        </Label>
        <div className="relative">
          <Input
            ref={cityInputRef}
            placeholder={cityPlaceholder}
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
            onFocus={handleCityInputFocus}
            onBlur={handleCityInputBlur}
            className={`${inputClassName} pr-10`}
            style={{ fontSize: '16px', WebkitAppearance: 'none' }}
            autoComplete="address-level2"
            disabled={disabled}
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
            {cityValue && (
              <button
                type="button"
                onClick={handleCityClear}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                disabled={disabled}
              >
                <X className="h-4 w-4 text-gray-400" />
              </button>
            )}
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </div>
        </div>

        {/* City Dropdown */}
        {cityDropdownOpen && cityResults.length > 0 && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            {cityResults.map((result, index) => {
              // Handle both global search results and state-specific results
              const isGlobalResult = typeof result === 'object' && 'city' in result && 'state' in result;
              const cityName = isGlobalResult ? result.city : result as string;
              const stateName = isGlobalResult ? result.state : stateValue;

              return (
                <button
                  key={index}
                  type="button"
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none first:rounded-t-lg last:rounded-b-lg"
                  onClick={() => handleCitySelect(cityName, isGlobalResult ? stateName : undefined)}
                >
                  <div className="font-medium text-gray-900">{cityName}</div>
                  {isGlobalResult && (
                    <div className="text-sm text-gray-500">{stateName}</div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* No city results found */}
        {cityDropdownOpen && cityResults.length === 0 && cityQuery.trim() && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
            <div className="px-4 py-2 text-gray-500 text-sm">
              No results found
            </div>
          </div>
        )}
      </div>


    </div>
  );
};

export default StateCitySearchableSelector;