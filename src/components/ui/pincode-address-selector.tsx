import React, { useState, useEffect } from 'react';
import { Input } from './input';
import { Label } from './label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

interface PincodeData {
  pincode: string;
  state: string;
  cities: string[];
}

interface PincodeAddressSelectorProps {
  areaLocalityValue: string;
  pincodeValue: string;
  stateValue: string;
  cityValue: string;
  landmarkValue: string;
  onAreaLocalityChange: (value: string) => void;
  onPincodeChange: (value: string) => void;
  onStateChange: (value: string) => void;
  onCityChange: (value: string) => void;
  onLandmarkChange: (value: string) => void;
  required?: boolean;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  disabled?: boolean;
  labelPrefix?: string; // e.g., "Billing " for billing address
}

// Sample pincode data for Indian postal codes
const pincodeDatabase: PincodeData[] = [
  // Tamil Nadu
  { pincode: "625020", state: "Tamil Nadu", cities: ["Madurai"] },
  { pincode: "600001", state: "Tamil Nadu", cities: ["Chennai"] },
  { pincode: "600002", state: "Tamil Nadu", cities: ["Chennai"] },
  { pincode: "600004", state: "Tamil Nadu", cities: ["Chennai"] },
  { pincode: "600008", state: "Tamil Nadu", cities: ["Chennai"] },
  { pincode: "620001", state: "Tamil Nadu", cities: ["Tiruchirappalli"] },
  { pincode: "620002", state: "Tamil Nadu", cities: ["Tiruchirappalli"] },
  { pincode: "627001", state: "Tamil Nadu", cities: ["Tirunelveli"] },
  { pincode: "627002", state: "Tamil Nadu", cities: ["Tirunelveli"] },
  { pincode: "641001", state: "Tamil Nadu", cities: ["Coimbatore"] },
  { pincode: "641002", state: "Tamil Nadu", cities: ["Coimbatore"] },
  
  // Maharashtra
  { pincode: "400001", state: "Maharashtra", cities: ["Mumbai"] },
  { pincode: "400002", state: "Maharashtra", cities: ["Mumbai"] },
  { pincode: "400004", state: "Maharashtra", cities: ["Mumbai"] },
  { pincode: "400020", state: "Maharashtra", cities: ["Mumbai"] },
  { pincode: "411001", state: "Maharashtra", cities: ["Pune"] },
  { pincode: "411002", state: "Maharashtra", cities: ["Pune"] },
  { pincode: "411004", state: "Maharashtra", cities: ["Pune"] },
  { pincode: "440001", state: "Maharashtra", cities: ["Nagpur"] },
  { pincode: "440002", state: "Maharashtra", cities: ["Nagpur"] },
  { pincode: "422001", state: "Maharashtra", cities: ["Nashik"] },
  { pincode: "422002", state: "Maharashtra", cities: ["Nashik"] },
  
  // Karnataka
  { pincode: "560001", state: "Karnataka", cities: ["Bengaluru"] },
  { pincode: "560002", state: "Karnataka", cities: ["Bengaluru"] },
  { pincode: "560004", state: "Karnataka", cities: ["Bengaluru"] },
  { pincode: "560008", state: "Karnataka", cities: ["Bengaluru"] },
  { pincode: "570001", state: "Karnataka", cities: ["Mysuru"] },
  { pincode: "570002", state: "Karnataka", cities: ["Mysuru"] },
  { pincode: "575001", state: "Karnataka", cities: ["Mangaluru"] },
  { pincode: "575002", state: "Karnataka", cities: ["Mangaluru"] },
  { pincode: "580001", state: "Karnataka", cities: ["Hubli"] },
  { pincode: "580002", state: "Karnataka", cities: ["Hubli"] },
  
  // Delhi
  { pincode: "110001", state: "Delhi", cities: ["New Delhi"] },
  { pincode: "110002", state: "Delhi", cities: ["New Delhi"] },
  { pincode: "110003", state: "Delhi", cities: ["New Delhi"] },
  { pincode: "110004", state: "Delhi", cities: ["New Delhi"] },
  { pincode: "110005", state: "Delhi", cities: ["New Delhi"] },
  { pincode: "110006", state: "Delhi", cities: ["New Delhi"] },
  
  // West Bengal
  { pincode: "700001", state: "West Bengal", cities: ["Kolkata"] },
  { pincode: "700002", state: "West Bengal", cities: ["Kolkata"] },
  { pincode: "700004", state: "West Bengal", cities: ["Kolkata"] },
  { pincode: "700020", state: "West Bengal", cities: ["Kolkata"] },
  { pincode: "713101", state: "West Bengal", cities: ["Asansol"] },
  { pincode: "713102", state: "West Bengal", cities: ["Asansol"] },
  
  // Telangana
  { pincode: "500001", state: "Telangana", cities: ["Hyderabad"] },
  { pincode: "500002", state: "Telangana", cities: ["Hyderabad"] },
  { pincode: "500004", state: "Telangana", cities: ["Hyderabad"] },
  { pincode: "500020", state: "Telangana", cities: ["Hyderabad"] },
  { pincode: "506001", state: "Telangana", cities: ["Warangal"] },
  { pincode: "506002", state: "Telangana", cities: ["Warangal"] },
  
  // Gujarat
  { pincode: "380001", state: "Gujarat", cities: ["Ahmedabad"] },
  { pincode: "380002", state: "Gujarat", cities: ["Ahmedabad"] },
  { pincode: "380004", state: "Gujarat", cities: ["Ahmedabad"] },
  { pincode: "395001", state: "Gujarat", cities: ["Surat"] },
  { pincode: "395002", state: "Gujarat", cities: ["Surat"] },
  { pincode: "390001", state: "Gujarat", cities: ["Vadodara"] },
  { pincode: "390002", state: "Gujarat", cities: ["Vadodara"] },
  
  // Rajasthan
  { pincode: "302001", state: "Rajasthan", cities: ["Jaipur"] },
  { pincode: "302002", state: "Rajasthan", cities: ["Jaipur"] },
  { pincode: "302004", state: "Rajasthan", cities: ["Jaipur"] },
  { pincode: "342001", state: "Rajasthan", cities: ["Jodhpur"] },
  { pincode: "342002", state: "Rajasthan", cities: ["Jodhpur"] },
  { pincode: "313001", state: "Rajasthan", cities: ["Udaipur"] },
  { pincode: "313002", state: "Rajasthan", cities: ["Udaipur"] },
  
  // Uttar Pradesh
  { pincode: "226001", state: "Uttar Pradesh", cities: ["Lucknow"] },
  { pincode: "226002", state: "Uttar Pradesh", cities: ["Lucknow"] },
  { pincode: "226004", state: "Uttar Pradesh", cities: ["Lucknow"] },
  { pincode: "208001", state: "Uttar Pradesh", cities: ["Kanpur"] },
  { pincode: "208002", state: "Uttar Pradesh", cities: ["Kanpur"] },
  { pincode: "282001", state: "Uttar Pradesh", cities: ["Agra"] },
  { pincode: "282002", state: "Uttar Pradesh", cities: ["Agra"] },
  
  // Punjab
  { pincode: "141001", state: "Punjab", cities: ["Ludhiana"] },
  { pincode: "141002", state: "Punjab", cities: ["Ludhiana"] },
  { pincode: "143001", state: "Punjab", cities: ["Amritsar"] },
  { pincode: "143002", state: "Punjab", cities: ["Amritsar"] },
  { pincode: "147001", state: "Punjab", cities: ["Patiala"] },
  { pincode: "147002", state: "Punjab", cities: ["Patiala"] },
  
  // Haryana
  { pincode: "122001", state: "Haryana", cities: ["Gurgaon"] },
  { pincode: "122002", state: "Haryana", cities: ["Gurgaon"] },
  { pincode: "121001", state: "Haryana", cities: ["Faridabad"] },
  { pincode: "121002", state: "Haryana", cities: ["Faridabad"] },
  { pincode: "134001", state: "Haryana", cities: ["Ambala"] },
  { pincode: "134002", state: "Haryana", cities: ["Ambala"] },
  { pincode: "132001", state: "Haryana", cities: ["Panipat"] },
  { pincode: "132002", state: "Haryana", cities: ["Panipat"] },
  
  // Kerala
  { pincode: "682001", state: "Kerala", cities: ["Kochi"] },
  { pincode: "682002", state: "Kerala", cities: ["Kochi"] },
  { pincode: "695001", state: "Kerala", cities: ["Thiruvananthapuram"] },
  { pincode: "695002", state: "Kerala", cities: ["Thiruvananthapuram"] },
  { pincode: "673001", state: "Kerala", cities: ["Kozhikode"] },
  { pincode: "673002", state: "Kerala", cities: ["Kozhikode"] },
  
  // Examples with multiple cities for same pincode
  { pincode: "400050", state: "Maharashtra", cities: ["Mumbai", "Navi Mumbai"] },
  { pincode: "110025", state: "Delhi", cities: ["New Delhi", "Delhi"] },
  { pincode: "560025", state: "Karnataka", cities: ["Bengaluru", "Bangalore Rural"] },
];

export const PincodeAddressSelector: React.FC<PincodeAddressSelectorProps> = ({
  areaLocalityValue,
  pincodeValue,
  stateValue,
  cityValue,
  landmarkValue,
  onAreaLocalityChange,
  onPincodeChange,
  onStateChange,
  onCityChange,
  onLandmarkChange,
  required = false,
  className = "",
  labelClassName = "",
  inputClassName = "",
  disabled = false,
  labelPrefix = ""
}) => {
  const [pincodeError, setPincodeError] = useState<string>("");
  const [availableCities, setAvailableCities] = useState<string[]>([]);
  const [isLoadingPincode, setIsLoadingPincode] = useState(false);
  const [isCityDropdown, setIsCityDropdown] = useState(false);

  // Validate pincode format (Indian pincode: 6 digits, first digit 1-9)
  const validatePincode = (pincode: string): boolean => {
    const pincodeRegex = /^[1-9][0-9]{5}$/;
    return pincodeRegex.test(pincode);
  };

  // Lookup pincode data
  const lookupPincode = async (pincode: string): Promise<PincodeData | null> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const found = pincodeDatabase.find(item => item.pincode === pincode);
    return found || null;
  };

  // Handle pincode change with debouncing
  useEffect(() => {
    if (!pincodeValue || pincodeValue.length !== 6) {
      // Clear state and city when pincode is incomplete
      if (stateValue) onStateChange("");
      if (cityValue) onCityChange("");
      setAvailableCities([]);
      setIsCityDropdown(false);
      setPincodeError("");
      return;
    }

    // Validate pincode format
    if (!validatePincode(pincodeValue)) {
      setPincodeError("Please enter a valid pincode");
      if (stateValue) onStateChange("");
      if (cityValue) onCityChange("");
      setAvailableCities([]);
      setIsCityDropdown(false);
      return;
    }

    // Clear error and lookup pincode
    setPincodeError("");
    setIsLoadingPincode(true);

    const timeoutId = setTimeout(async () => {
      try {
        const pincodeData = await lookupPincode(pincodeValue);
        
        if (pincodeData) {
          // Auto-fill state (always single value)
          onStateChange(pincodeData.state);
          
          // Handle city based on number of options
          if (pincodeData.cities.length === 1) {
            // Single city - auto-fill
            onCityChange(pincodeData.cities[0]);
            setAvailableCities([]);
            setIsCityDropdown(false);
          } else {
            // Multiple cities - show dropdown
            setAvailableCities(pincodeData.cities);
            setIsCityDropdown(true);
            // Clear current city value to force selection
            onCityChange("");
          }
          
          setPincodeError("");
        } else {
          // Pincode not found
          setPincodeError("Please enter a valid pincode");
          onStateChange("");
          onCityChange("");
          setAvailableCities([]);
          setIsCityDropdown(false);
        }
      } catch (error) {
        console.error("Error looking up pincode:", error);
        setPincodeError("Error validating pincode. Please try again.");
        onStateChange("");
        onCityChange("");
        setAvailableCities([]);
        setIsCityDropdown(false);
      } finally {
        setIsLoadingPincode(false);
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(timeoutId);
  }, [pincodeValue, onStateChange, onCityChange, stateValue, cityValue]);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Area / Locality - Manual input */}
      <div>
        <Label className={`${labelClassName} ${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''}`}>
          {labelPrefix}Area / Locality
        </Label>
        <Input
          placeholder={`Enter ${labelPrefix.toLowerCase()}area/locality`}
          value={areaLocalityValue}
          onChange={(e) => onAreaLocalityChange(e.target.value)}
          className={inputClassName}
          style={{ fontSize: '16px', WebkitAppearance: 'none' }}
          autoComplete="address-level2"
          disabled={disabled}
        />
      </div>

      {/* Pincode - Primary trigger field */}
      <div>
        <Label className={`${labelClassName} ${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''}`}>
          {labelPrefix}Pincode
        </Label>
        <div className="relative">
          <Input
            type="tel"
            inputMode="numeric"
            placeholder={`Enter ${labelPrefix.toLowerCase()}6-digit pincode`}
            value={pincodeValue}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, ''); // Only allow digits
              if (value.length <= 6) {
                onPincodeChange(value);
              }
            }}
            className={`${inputClassName} ${pincodeError ? 'border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100' : ''}`}
            style={{ fontSize: '16px', WebkitAppearance: 'none' }}
            autoComplete="postal-code"
            disabled={disabled}
            maxLength={6}
          />
          {isLoadingPincode && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin h-4 w-4 border-2 border-pink-500 border-t-transparent rounded-full"></div>
            </div>
          )}
        </div>
        {pincodeError && (
          <p className="text-sm text-red-500 mt-1 px-1">
            {pincodeError}
          </p>
        )}
      </div>

      {/* State - Auto-filled, non-editable */}
      <div>
        <Label className={`${labelClassName} ${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''}`}>
          {labelPrefix}State
        </Label>
        <Input
          placeholder={`${labelPrefix}State will be auto-filled based on pincode`}
          value={stateValue}
          className={`${inputClassName} cursor-not-allowed bg-gray-100 text-gray-600`}
          style={{ fontSize: '16px', WebkitAppearance: 'none' }}
          autoComplete="address-level1"
          disabled={true}
          readOnly={true}
        />
      </div>

      {/* City / Town - Auto-filled or dropdown based on pincode */}
      <div>
        <Label className={`${labelClassName} ${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''}`}>
          {labelPrefix}City / Town
        </Label>
        {isCityDropdown && availableCities.length > 1 ? (
          <Select
            value={cityValue}
            onValueChange={onCityChange}
            disabled={disabled}
          >
            <SelectTrigger className={inputClassName}>
              <SelectValue placeholder={`Select ${labelPrefix.toLowerCase()}city from available options`} />
            </SelectTrigger>
            <SelectContent>
              {availableCities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Input
            placeholder={`${labelPrefix}City will be auto-filled based on pincode`}
            value={cityValue}
            className={`${inputClassName} cursor-not-allowed bg-gray-100 text-gray-600`}
            style={{ fontSize: '16px', WebkitAppearance: 'none' }}
            autoComplete="address-level2"
            disabled={true}
            readOnly={true}
          />
        )}
        {isCityDropdown && (
          <p className="text-sm text-blue-600 mt-1 px-1">
            Multiple cities found for this pincode. Please select one.
          </p>
        )}
      </div>

      {/* Landmark - Manual input */}
      <div>
        <Label className={`${labelClassName} ${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''}`}>
          {labelPrefix}Landmark
        </Label>
        <Input
          placeholder={`Enter ${labelPrefix.toLowerCase()}landmark`}
          value={landmarkValue}
          onChange={(e) => onLandmarkChange(e.target.value)}
          className={inputClassName}
          style={{ fontSize: '16px', WebkitAppearance: 'none' }}
          disabled={disabled}
        />
      </div>
    </div>
  );
};

export default PincodeAddressSelector;