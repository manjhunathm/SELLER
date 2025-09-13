import React, { useState } from 'react';
import { IndiaStateCitySelector } from './india-state-city-selector';
import { Button } from './button';
import { Card } from './card';

export const StateCityDemo: React.FC = () => {
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const handleReset = () => {
    setSelectedState("");
    setSelectedCity("");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">
          State & City Selection Component
        </h1>
        <p className="text-gray-600">
          Interactive form component for selecting State and City in India
        </p>
      </div>

      {/* Demo Card */}
      <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-100">
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Try the Component
          </h2>

          {/* The State & City Selector */}
          <IndiaStateCitySelector
            stateValue={selectedState}
            cityValue={selectedCity}
            onStateChange={setSelectedState}
            onCityChange={setSelectedCity}
            required
          />

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleReset}
              variant="outline"
              className="bg-white hover:bg-gray-50"
            >
              Reset Selection
            </Button>
            
            <Button
              disabled={!selectedState || !selectedCity}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300"
            >
              Continue
            </Button>
          </div>
        </div>
      </Card>

      {/* Results Display */}
      {(selectedState || selectedCity) && (
        <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Current Selection
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center">
              <span className="w-20 text-gray-600">State:</span>
              <span className="font-medium text-gray-900">
                {selectedState || "Not selected"}
              </span>
            </div>
            <div className="flex items-center">
              <span className="w-20 text-gray-600">City:</span>
              <span className="font-medium text-gray-900">
                {selectedCity || "Not selected"}
              </span>
            </div>
          </div>
        </Card>
      )}

      {/* Instructions */}
      <Card className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          How to Use
        </h3>
        <div className="space-y-2 text-sm text-gray-700">
          <div className="flex items-start">
            <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</span>
            <span><strong>Select State:</strong> Click the state dropdown and choose from all Indian states and union territories</span>
          </div>
          <div className="flex items-start">
            <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</span>
            <span><strong>Enter City:</strong> Once state is selected, the city input becomes active with autocomplete</span>
          </div>
          <div className="flex items-start">
            <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</span>
            <span><strong>Search Cities:</strong> Type to filter cities from the selected state (e.g., "ma" in Tamil Nadu shows Madurai, Mayiladuthurai)</span>
          </div>
        </div>
      </Card>

      {/* Features */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Component Features
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div className="space-y-2">
            <div className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              <span>All 28 states + 8 union territories</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              <span>4000+ cities and towns</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              <span>State-filtered city search</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              <span>Disabled city input until state selected</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              <span>Modern UI with rounded corners</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              <span>Subtle shadows and hover effects</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              <span>Light blue hover highlights</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              <span>Mobile-friendly touch targets</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StateCityDemo;