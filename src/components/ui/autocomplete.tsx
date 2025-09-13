import React, { useState, useRef, useEffect } from 'react';
import { Input } from './input';
import { Label } from './label';

// Global focus manager to ensure only one autocomplete is open at a time
let globalActiveAutocomplete: string | null = null;
const globalAutocompleteInstances = new Map<string, () => void>();

interface AutocompleteOption {
  value: string;
  label: string;
}

interface AutocompleteProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: AutocompleteOption[];
  required?: boolean;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  autoComplete?: string;
  id?: string; // Add unique identifier
}

export const Autocomplete: React.FC<AutocompleteProps> = ({
  label,
  placeholder,
  value,
  onChange,
  options,
  required = false,
  className = "",
  labelClassName = "",
  inputClassName = "",
  autoComplete,
  id
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState<AutocompleteOption[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Generate unique IDs to prevent conflicts between multiple autocomplete instances
  const instanceId = id || React.useId();
  const dropdownId = `autocomplete-dropdown-${instanceId}`;
  const inputId = `autocomplete-input-${instanceId}`;
  
  // Register this instance and cleanup function
  useEffect(() => {
    const closeThis = () => {
      setIsOpen(false);
      setHighlightedIndex(-1);
    };
    
    globalAutocompleteInstances.set(instanceId, closeThis);
    
    return () => {
      globalAutocompleteInstances.delete(instanceId);
      if (globalActiveAutocomplete === instanceId) {
        globalActiveAutocomplete = null;
      }
    };
  }, [instanceId]);

  // Filter options based on input value
  useEffect(() => {
    if (value.length > 0) {
      const filtered = options.filter(option =>
        option.label.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8); // Show top 8 matches
      setFilteredOptions(filtered);
      setIsOpen(filtered.length > 0);
      setHighlightedIndex(-1);
    } else {
      setFilteredOptions([]);
      setIsOpen(false);
      setHighlightedIndex(-1);
    }
  }, [value, options]);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  // Handle option selection
  const handleOptionSelect = (option: AutocompleteOption) => {
    onChange(option.label);
    setIsOpen(false);
    setHighlightedIndex(-1);
    // Small delay to ensure state is updated before focusing
    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || filteredOptions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < filteredOptions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev > 0 ? prev - 1 : filteredOptions.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
          handleOptionSelect(filteredOptions[highlightedIndex]);
        }
        break;
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };

  // Handle input focus
  const handleInputFocus = () => {
    // Close any other open autocomplete instances
    if (globalActiveAutocomplete && globalActiveAutocomplete !== instanceId) {
      const closeOther = globalAutocompleteInstances.get(globalActiveAutocomplete);
      if (closeOther) {
        closeOther();
      }
    }
    
    // Set this as the active instance
    globalActiveAutocomplete = instanceId;
    
    // Only show dropdown if this field has content and matching options
    if (value.length > 0) {
      const filtered = options.filter(option =>
        option.label.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8);
      
      if (filtered.length > 0) {
        setFilteredOptions(filtered);
        setIsOpen(true);
        setHighlightedIndex(-1);
      }
    }
  };

  // Handle input blur
  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    // Get the element that is receiving focus
    const relatedTarget = e.relatedTarget as Element;
    
    // If focus is moving to our own dropdown, don't close
    if (dropdownRef.current?.contains(relatedTarget)) {
      return;
    }
    
    // Clear global active if this was the active instance
    if (globalActiveAutocomplete === instanceId) {
      globalActiveAutocomplete = null;
    }
    
    // Delay hiding to allow for option selection
    setTimeout(() => {
      const activeElement = document.activeElement;
      const isClickingOnThisDropdown = dropdownRef.current?.contains(activeElement);
      
      // Only close if not clicking on this dropdown
      if (!isClickingOnThisDropdown) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    }, 100);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      
      // Check if click is outside both input and dropdown for this specific instance
      const isOutsideInput = inputRef.current && !inputRef.current.contains(target);
      const isOutsideDropdown = dropdownRef.current && !dropdownRef.current.contains(target);
      
      if (isOutsideInput && isOutsideDropdown) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    // Only add listener when dropdown is open
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  return (
    <div className={`relative ${className}`}>
      <Label className={labelClassName}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <Input
        ref={inputRef}
        id={inputId}
        placeholder={placeholder}
        value={value}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        className={inputClassName}
        autoComplete={autoComplete}
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-autocomplete="list"
        aria-controls={dropdownId}
      />
      
      {isOpen && filteredOptions.length > 0 && (
        <div
          ref={dropdownRef}
          id={dropdownId}
          className="absolute top-full left-0 right-0 bg-white border-2 border-gray-200 rounded-2xl mt-1 shadow-lg z-[60] max-h-48 overflow-y-auto"
          role="listbox"
          aria-labelledby={inputId}
          onMouseDown={(e) => {
            // Prevent the input from losing focus when clicking in dropdown
            e.preventDefault();
          }}
        >
          {filteredOptions.map((option, index) => (
            <div
              key={`${instanceId}-${option.value}`}
              role="option"
              aria-selected={highlightedIndex === index}
              className={`px-4 py-3 cursor-pointer border-b border-gray-100 last:border-b-0 text-sm transition-colors select-none ${
                highlightedIndex === index 
                  ? 'bg-pink-100 text-pink-900' 
                  : 'hover:bg-pink-50 text-gray-900'
              }`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleOptionSelect(option);
              }}
              onMouseDown={(e) => {
                // Prevent blur event from firing before click
                e.preventDefault();
                e.stopPropagation();
              }}
              onMouseEnter={() => setHighlightedIndex(index)}
              onMouseLeave={() => setHighlightedIndex(-1)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};