import React, { useState, useEffect } from 'react';
import { Autocomplete } from './autocomplete';

interface City {
  id?: string;
  name: string;
  value: string;
}

interface State {
  id: number;
  code: string;
  name: string;
  cities: string[];
}

interface StateCityData {
  states: State[];
}

interface StateCitySelectorProps {
  stateValue: string;
  cityValue: string;
  onStateChange: (value: string) => void;
  onCityChange: (value: string) => void;
  data?: StateCityData;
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

// Default dataset for testing - matches the provided structure
const defaultData: StateCityData = {
  states: [
    {
      id: 4007,
      code: "HR",
      name: "Haryana",
      cities: ["Ambala", "Gurgaon", "Panipat", "Faridabad"]
    },
    {
      id: 4010,
      code: "KA",
      name: "Karnataka",
      cities: ["Bengaluru", "Mysuru", "Mangaluru", "Hubli"]
    },
    {
      id: 4012,
      code: "MH",
      name: "Maharashtra",
      cities: ["Mumbai", "Pune", "Nagpur", "Nashik"]
    }
  ]
};

export const StateCitySelector: React.FC<StateCitySelectorProps> = ({
  stateValue,
  cityValue,
  onStateChange,
  onCityChange,
  data = defaultData,
  required = false,
  className = "",
  labelClassName = "",
  inputClassName = "",
  disabled = false,
  stateLabel = "State",
  cityLabel = "City/Town",
  statePlaceholder = "Select State",
  cityPlaceholder = "Select City/Town"
}) => {
  const [availableCities, setAvailableCities] = useState<{ value: string; label: string }[]>([]);
  const [isCityDisabled, setIsCityDisabled] = useState(true);

  // Convert states to autocomplete options
  const stateOptions = data.states.map(state => ({
    value: state.code.toLowerCase(),
    label: state.name
  }));

  // Update available cities when state changes
  useEffect(() => {
    if (stateValue) {
      // Find the selected state
      const selectedState = data.states.find(state => 
        state.code.toLowerCase() === stateValue.toLowerCase() ||
        state.name.toLowerCase() === stateValue.toLowerCase()
      );

      if (selectedState) {
        // Convert cities to autocomplete options
        const cityOptions = selectedState.cities.map(city => ({
          value: city.toLowerCase().replace(/\s+/g, '-'),
          label: city
        }));
        
        setAvailableCities(cityOptions);
        setIsCityDisabled(false);
      } else {
        setAvailableCities([]);
        setIsCityDisabled(true);
      }
    } else {
      // No state selected, disable city dropdown
      setAvailableCities([]);
      setIsCityDisabled(true);
      // Clear city value if state is cleared
      if (cityValue) {
        onCityChange('');
      }
    }
  }, [stateValue, data.states, cityValue, onCityChange]);

  // Handle state selection
  const handleStateChange = (value: string) => {
    onStateChange(value);
    // Clear city selection when state changes
    if (cityValue) {
      onCityChange('');
    }
  };

  // Handle city selection
  const handleCityChange = (value: string) => {
    onCityChange(value);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* State Dropdown */}
      <Autocomplete
        id="state-selector"
        label={stateLabel}
        placeholder={statePlaceholder}
        value={stateValue}
        onChange={handleStateChange}
        options={stateOptions}
        required={required}
        className="w-full"
        labelClassName={labelClassName}
        inputClassName={inputClassName}
        autoComplete="address-level1"
      />

      {/* City/Town Dropdown */}
      <div className={`relative ${isCityDisabled ? 'opacity-50' : ''}`}>
        <Autocomplete
          id="city-selector"
          label={cityLabel}
          placeholder={isCityDisabled ? "Select State first" : cityPlaceholder}
          value={cityValue}
          onChange={handleCityChange}
          options={availableCities}
          required={required}
          className="w-full"
          labelClassName={labelClassName}
          inputClassName={`${inputClassName} ${isCityDisabled ? 'cursor-not-allowed bg-gray-100' : ''}`}
          autoComplete="address-level2"
        />
        
        {/* Disabled overlay to prevent interaction */}
        {isCityDisabled && (
          <div 
            className="absolute inset-0 cursor-not-allowed z-10" 
            style={{ pointerEvents: 'all' }}
            onClick={(e) => e.preventDefault()}
          />
        )}
      </div>
    </div>
  );
};

// Extended dataset with more Indian states for production use
export const extendedStateCityData: StateCityData = {
  states: [
    {
      id: 4001,
      code: "AP",
      name: "Andhra Pradesh",
      cities: ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Rajahmundry", "Tirupati", "Kadapa"]
    },
    {
      id: 4002,
      code: "AR",
      name: "Arunachal Pradesh",
      cities: ["Itanagar", "Naharlagun", "Pasighat", "Bomdila", "Tawang", "Ziro", "Along", "Tezu"]
    },
    {
      id: 4003,
      code: "AS",
      name: "Assam",
      cities: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Bongaigaon"]
    },
    {
      id: 4004,
      code: "BR",
      name: "Bihar",
      cities: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Bihar Sharif", "Arrah"]
    },
    {
      id: 4005,
      code: "CT",
      name: "Chhattisgarh",
      cities: ["Raipur", "Bhilai", "Korba", "Bilaspur", "Durg", "Rajnandgaon", "Jagdalpur", "Raigarh"]
    },
    {
      id: 4006,
      code: "GA",
      name: "Goa",
      cities: ["Panaji", "Vasco da Gama", "Margao", "Mapusa", "Ponda", "Bicholim", "Curchorem", "Sanquelim"]
    },
    {
      id: 4007,
      code: "GJ",
      name: "Gujarat",
      cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Gandhinagar"]
    },
    {
      id: 4008,
      code: "HR",
      name: "Haryana",
      cities: ["Ambala", "Gurgaon", "Panipat", "Faridabad", "Hisar", "Karnal", "Sonipat", "Yamunanagar"]
    },
    {
      id: 4009,
      code: "HP",
      name: "Himachal Pradesh",
      cities: ["Shimla", "Dharamshala", "Solan", "Mandi", "Kullu", "Hamirpur", "Bilaspur", "Una"]
    },
    {
      id: 4010,
      code: "JH",
      name: "Jharkhand",
      cities: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Phusro", "Hazaribagh", "Giridih"]
    },
    {
      id: 4011,
      code: "KA",
      name: "Karnataka",
      cities: ["Bengaluru", "Mysuru", "Mangaluru", "Hubli", "Belgaum", "Gulbarga", "Davanagere", "Bellary"]
    },
    {
      id: 4012,
      code: "KL",
      name: "Kerala",
      cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam", "Palakkad", "Alappuzha", "Malappuram"]
    },
    {
      id: 4013,
      code: "MP",
      name: "Madhya Pradesh",
      cities: ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar", "Dewas", "Satna"]
    },
    {
      id: 4014,
      code: "MH",
      name: "Maharashtra",
      cities: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Solapur", "Amravati", "Kolhapur"]
    },
    {
      id: 4015,
      code: "MN",
      name: "Manipur",
      cities: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur", "Kakching", "Ukhrul", "Senapati", "Tamenglong"]
    },
    {
      id: 4016,
      code: "ML",
      name: "Meghalaya",
      cities: ["Shillong", "Tura", "Jowai", "Nongpoh", "Baghmara", "Williamnagar", "Nongstoin", "Resubelpara"]
    },
    {
      id: 4017,
      code: "MZ",
      name: "Mizoram",
      cities: ["Aizawl", "Lunglei", "Saiha", "Champhai", "Kolasib", "Serchhip", "Lawngtlai", "Mamit"]
    },
    {
      id: 4018,
      code: "NL",
      name: "Nagaland",
      cities: ["Kohima", "Dimapur", "Mokokchung", "Tuensang", "Wokha", "Zunheboto", "Phek", "Kiphire"]
    },
    {
      id: 4019,
      code: "OR",
      name: "Odisha",
      cities: ["Bhubaneswar", "Cuttack", "Rourkela", "Brahmapur", "Sambalpur", "Puri", "Balasore", "Baripada"]
    },
    {
      id: 4020,
      code: "PB",
      name: "Punjab",
      cities: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Firozpur"]
    },
    {
      id: 4021,
      code: "RJ",
      name: "Rajasthan",
      cities: ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Ajmer", "Udaipur", "Bhilwara", "Alwar"]
    },
    {
      id: 4022,
      code: "SK",
      name: "Sikkim",
      cities: ["Gangtok", "Namchi", "Geyzing", "Mangan", "Jorethang", "Singtam", "Rangpo", "Pakyong"]
    },
    {
      id: 4023,
      code: "TN",
      name: "Tamil Nadu",
      cities: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Erode", "Vellore"]
    },
    {
      id: 4024,
      code: "TG",
      name: "Telangana",
      cities: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Ramagundam", "Mahbubnagar", "Nalgonda"]
    },
    {
      id: 4025,
      code: "TR",
      name: "Tripura",
      cities: ["Agartala", "Dharmanagar", "Udaipur", "Kailasahar", "Belonia", "Khowai", "Ambassa", "Teliamura"]
    },
    {
      id: 4026,
      code: "UP",
      name: "Uttar Pradesh",
      cities: ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi", "Meerut", "Allahabad", "Bareilly"]
    },
    {
      id: 4027,
      code: "UT",
      name: "Uttarakhand",
      cities: ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudrapur", "Kashipur", "Rishikesh", "Kotdwar"]
    },
    {
      id: 4028,
      code: "WB",
      name: "West Bengal",
      cities: ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Malda", "Bardhaman", "Barasat"]
    },
    {
      id: 4029,
      code: "AN",
      name: "Andaman and Nicobar Islands",
      cities: ["Port Blair", "Diglipur", "Mayabunder", "Rangat", "Havelock", "Neil Island", "Baratang", "Car Nicobar"]
    },
    {
      id: 4030,
      code: "CH",
      name: "Chandigarh",
      cities: ["Chandigarh"]
    },
    {
      id: 4031,
      code: "DN",
      name: "Dadra and Nagar Haveli and Daman and Diu",
      cities: ["Daman", "Diu", "Silvassa", "Dadra", "Nagar Haveli"]
    },
    {
      id: 4032,
      code: "DL",
      name: "Delhi",
      cities: ["New Delhi", "Delhi", "Dwarka", "Rohini", "Janakpuri", "Karol Bagh", "Lajpat Nagar", "Connaught Place"]
    },
    {
      id: 4033,
      code: "JK",
      name: "Jammu and Kashmir",
      cities: ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Kupwara", "Pulwama", "Rajouri", "Poonch"]
    },
    {
      id: 4034,
      code: "LA",
      name: "Ladakh",
      cities: ["Leh", "Kargil", "Nubra", "Zanskar", "Drass", "Turtuk", "Diskit", "Padum"]
    },
    {
      id: 4035,
      code: "LD",
      name: "Lakshadweep",
      cities: ["Kavaratti", "Agatti", "Minicoy", "Amini", "Andrott", "Kalpeni", "Kadmat", "Kiltan"]
    },
    {
      id: 4036,
      code: "PY",
      name: "Puducherry",
      cities: ["Puducherry", "Karaikal", "Mahe", "Yanam", "Oulgaret", "Villianur", "Ariyankuppam", "Bahour"]
    }
  ]
};