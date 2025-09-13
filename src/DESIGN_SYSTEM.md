# Sareeful Seller App - Design System & Developer Handoff

## 🎨 Design System

### Color Palette

#### Brand Colors
- **Primary Pink**: `#ffb2c4` (Background gradient)
- **Secondary Pink**: `#ff5790` (Buttons, accents)
- **Pink Dark**: `#ff4580` (Button hover states)
- **Primary Blue**: `#8EB5D2` (Bubble backgrounds)
- **Blue Light**: `#D9E4FF` (Secondary bubble backgrounds)

#### UI Colors
```css
--gray-50: #f9fafb
--gray-100: #f3f4f6
--gray-200: #e5e7eb
--gray-300: #d1d5db
--gray-400: #9ca3af
--gray-500: #6b7280
--gray-600: #4b5563
--gray-700: #374151
--gray-800: #1f2937
--gray-900: #111827
```

#### Input Colors
- **Input Background**: `#ededed`
- **Input Border**: `#dbdbdb`
- **Input Focus**: `#ff5790`

#### Status Colors
- **Success**: `#10b981`
- **Success Light**: `#d1fae5`
- **Error**: `#ef4444`
- **Error Light**: `#fee2e2`
- **Warning**: `#f59e0b`
- **Warning Light**: `#fef3c7`

### Typography

#### Font Weights
- **Normal**: 400
- **Medium**: 500

#### Font Sizes (using system defaults)
- **Headings**: h1 (text-2xl), h2 (text-xl), h3 (text-lg), h4 (text-base)
- **Body Text**: text-base (16px)
- **Small Text**: text-sm (14px)
- **Extra Small**: text-xs (12px)

### Component Library

#### Buttons

**Primary Button**
```tsx
<Button className="w-full h-12 bg-[#ff5790] hover:bg-[#ff4580] text-black font-bold rounded-2xl">
  Button Text
</Button>
```

**Secondary Button**
```tsx
<Button className="w-full h-12 bg-black hover:bg-gray-800 text-white font-bold rounded-3xl">
  Button Text
</Button>
```

**Disabled Button**
```tsx
<Button disabled className="w-full h-12 bg-gray-400 text-white font-bold rounded-3xl cursor-not-allowed">
  Button Text
</Button>
```

#### Inputs

**Default Input**
```tsx
<Input 
  placeholder="Enter text"
  className="h-14 bg-[#ededed] border-0 rounded-xl"
/>
```

**Input with Label**
```tsx
<div>
  <Label className="text-base font-medium text-black">
    Field Label <span className="text-red-500">*</span>
  </Label>
  <Input 
    placeholder="Enter text"
    className="mt-2 h-14 bg-[#ededed] border-0 rounded-xl"
  />
</div>
```

**Password Input**
```tsx
<div className="relative">
  <Input 
    type={showPassword ? "text" : "password"}
    placeholder="Enter password"
    className="h-14 bg-[#ededed] border-0 rounded-xl pr-12"
  />
  <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
    {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
  </button>
</div>
```

#### OTP Input

**6-Digit OTP**
```tsx
<div className="flex justify-center gap-4">
  {otp.map((digit, index) => (
    <input
      key={index}
      data-index={index}
      type="text"
      maxLength={1}
      value={digit}
      onChange={(e) => handleOtpChange(index, e.target.value)}
      className="w-12 h-14 bg-[#ededed] border border-[#dbdbdb] rounded text-center text-lg font-semibold focus:border-pink-400 focus:outline-none"
    />
  ))}
</div>
```

#### File Upload

**Basic File Upload**
```tsx
<FileUpload
  label="Upload Document"
  accept=".pdf,.jpg,.jpeg,.png"
  maxSize={5}
  state="idle"
  onFileSelect={handleFileSelect}
/>
```

#### Toast Notifications

**Success Toast**
```tsx
addToast({
  type: 'success',
  title: 'Success',
  description: 'Operation completed successfully'
});
```

**Error Toast**
```tsx
addToast({
  type: 'error',
  title: 'Error',
  description: 'Something went wrong'
});
```

#### Step Progress

```tsx
<StepProgress 
  steps={[
    { title: 'Business Info', description: 'Vendor & Business Details' },
    { title: 'Address', description: 'Shipping Address' },
    { title: 'Bank Details', description: 'Payment Information' }
  ]} 
  currentStep={0} 
/>
```

### Layout & Spacing

#### Container
- **Max Width**: 375px (mobile-first)
- **Padding**: 16px (px-4)

#### Form Spacing
- **Field Spacing**: 24px (space-y-6)
- **Button Margin Top**: 32px (mt-8)

#### Screen Padding
- **Top Padding**: 48px (pt-12) - accounts for status bar
- **Bottom Padding**: 80px (h-20) - safe area for scrollable content

### Screen Flow

```
Welcome → Login/Register
    ↓
Register → OTP Verification → KYC Step 1 → KYC Step 2 → KYC Step 3 → Review & Confirm → Success
    ↓
Login → Dashboard (not implemented)
    ↓
Forgot Password → OTP → Reset Password → Login
```

### File Upload Validation

#### Supported Formats
- **Documents**: PDF, JPG, JPEG, PNG
- **Max File Size**: 5MB
- **Required Files**: GST/UDYAM/MSME Certificate
- **Optional Files**: Cancelled Cheque

#### Upload States
- **Idle**: Default state, ready for upload
- **Uploading**: File is being processed
- **Success**: File uploaded successfully
- **Error**: Upload failed

### Example JSON Payload for KYC Submit

```json
{
  "businessInfo": {
    "businessName": "Sample Business Ltd.",
    "ownerName": "John Doe",
    "businessType": "retail",
    "panNumber": "ABCDE1234F",
    "gstNumber": "27ABCDE1234F1Z5",
    "udyamNumber": "UDYAM-MH-01-0123456",
    "msmeNumber": "MSME-001234",
    "documents": {
      "gstCertificate": "base64_encoded_file_data"
    }
  },
  "addressInfo": {
    "recipientName": "John Doe",
    "streetAddress": "123 Business Street",
    "areaLocality": "Business District",
    "cityTown": "Mumbai",
    "stateProvince": "Maharashtra",
    "postalCode": "400001",
    "landmark": "Near Business Center",
    "country": "India",
    "sameAsBilling": true
  },
  "bankInfo": {
    "accountHolderName": "John Doe",
    "bankName": "HDFC Bank",
    "branchName": "Mumbai Main",
    "accountNumber": "1234567890",
    "accountType": "savings",
    "ifscCode": "HDFC0001234",
    "upiId": "john@paytm",
    "documents": {
      "cancelledCheque": "base64_encoded_file_data"
    }
  }
}
```

### Mobile Responsiveness

#### Breakpoints
- **Mobile**: 375px (primary target)
- **Tablet**: 768px+ (responsive scaling)

#### Key Responsive Rules
- Fixed container width for mobile (max-w-sm)
- Touch-friendly button sizes (minimum 44px height)
- Adequate spacing for finger navigation
- Readable font sizes on small screens

### Accessibility Features

#### Focus States
- Visible focus indicators on all interactive elements
- Custom focus colors using brand pink
- Keyboard navigation support

#### Screen Reader Support
- Proper semantic HTML structure
- Labels for all form inputs
- Error states clearly announced

#### Touch Targets
- Minimum 44px touch targets
- Adequate spacing between interactive elements
- Clear visual feedback for touch interactions

## Component Usage Examples

### Complete Form Section
```tsx
<div className="space-y-6">
  <div>
    <Label className="text-base font-medium text-black">
      Business Name <span className="text-red-500">*</span>
    </Label>
    <Input 
      placeholder="Enter Business Name"
      value={formData.businessName}
      onChange={(e) => setFormData({...formData, businessName: e.target.value})}
      className="mt-2 h-14 bg-[#ededed] border-0 rounded-xl"
    />
  </div>
  
  <Button 
    onClick={handleSubmit}
    className="w-full h-12 bg-black hover:bg-gray-800 text-white font-bold rounded-3xl mt-8"
  >
    Continue
  </Button>
</div>
```

### Logo Usage
```tsx
// Full logo with text
<Logo size="lg" />

// Icon only
<LogoIcon size="md" />
```

This design system ensures consistency across the entire Sareeful Seller onboarding experience while maintaining the distinctive pink/blue aesthetic and mobile-first approach.