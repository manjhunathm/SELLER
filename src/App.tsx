import React, { useState } from "react";
import { sendSmsOtp } from "./utils/sendSmsOtp";
import svgPaths from "./imports/svg-bj4ujb8uof";
import logoImage from "figma:asset/0088be9efc0c96526b27ba62153d7bb30d8c87e2.png";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { Progress } from "./components/ui/progress";
import { Checkbox } from "./components/ui/checkbox";
import {
  FileUpload,
  FileUploadState,
} from "./components/ui/file-upload";
import { StepProgress } from "./components/ui/step-progress";
import { ToastProvider, useToast } from "./components/ui/toast";
import { Autocomplete } from "./components/ui/autocomplete";
import {
  StateCitySelector,
  extendedStateCityData,
} from "./components/ui/state-city-selector";
import { StateCitySearchableSelector } from "./components/ui/state-city-searchable-selector";
import { IndiaStateCitySelector } from "./components/ui/india-state-city-selector";
import { StateCityDemo } from "./components/ui/state-city-demo";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  ChevronDown,
  Upload,
  CheckCircle,
  FileText,
  Shield,
  CreditCard,
} from "lucide-react";

// Background Component with Bubbles
const BubbleBackground = () => (
  <div className="absolute inset-0 bg-[#ffb2c4] overflow-hidden">
    <div className="absolute contents left-[-158.44px] top-[-171.68px]">
      <div className="absolute flex h-[492.033px] items-center justify-center left-[87.19px] top-[449.48px] w-[536.404px]">
        <div className="flex-none rotate-[108deg]">
          <div className="h-[442.65px] relative w-[373.531px]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 374 443"
            >
              <path d={svgPaths.p2c5a2d80} fill="#8EB5D2" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[194.019px] items-center justify-center left-[281.77px] top-[239.24px] w-[187.13px]">
        <div className="flex-none rotate-[204deg]">
          <div className="h-[151.143px] relative w-[137.561px]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 138 152"
            >
              <path d={svgPaths.p2a3e9671} fill="#D9E4FF" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[550.337px] items-center justify-center left-[-136.68px] top-[-171.68px] w-[512.148px]">
        <div className="flex-none rotate-[158deg]">
          <div className="h-[442.65px] relative w-[373.531px]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 374 443"
            >
              <path d={svgPaths.p2c5a2d80} fill="#D9E4FF" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute h-[442.65px] left-[-158.44px] top-[-171px] w-[402.871px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 403 443"
        >
          <path d={svgPaths.p36b3a180} fill="#8EB5D2" />
        </svg>
      </div>
    </div>
  </div>
);

// Status Bar Component
const StatusBar = () => (
  <div className="absolute top-0 left-0 right-0 h-12 safe-area-top bg-transparent z-10" />
);

// Back Button Component
const BackButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="fixed flex items-center justify-center size-11 sm:size-12 hover:opacity-70 active:scale-95 transition-all"
    style={{
      left: "max(env(safe-area-inset-left, 0px) + 8px, 8px)",
      top: "max(env(safe-area-inset-top, 0px) + 8px, 8px)",
      zIndex: 9999,
      position: "fixed",
      WebkitTapHighlightColor: "transparent",
      WebkitTransform: "translateZ(0)",
      transform: "translateZ(0)",
      backfaceVisibility: "hidden",
      willChange: "transform",
    }}
  >
    <ArrowLeft className="size-5 sm:size-6 text-black" />
  </button>
);

// State City Demo Screen
const StateCityDemoScreen = ({
  onBack,
}: {
  onBack: () => void;
}) => {
  const screenInfo = useMobileDetection();

  return (
    <div className="relative min-h-screen w-full bg-white overflow-y-auto">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right">
        <StateCityDemo />
      </div>
    </div>
  );
};

// Welcome Screen
const WelcomeScreen = ({
  onNext,
}: {
  onNext: (screen: string) => void;
}) => {
  const screenInfo = useMobileDetection();

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden flex flex-col">
      <BubbleBackground />
      <StatusBar />

      {/* Main Content Container */}
      <div className="relative z-10 flex-1 flex flex-col justify-between px-6 py-4 safe-area-left safe-area-right w-full max-w-lg mx-auto">
        {/* Top Spacer - Enhanced responsive spacing */}
        <div
          className={`${
            screenInfo.isVerySmall
              ? "h-8"
              : screenInfo.height <= 600
                ? "h-12"
                : screenInfo.height <= 700
                  ? "h-16"
                  : "h-20"
          }`}
        />

        {/* Content Area - Better centered layout */}
        <div className="flex-1 flex flex-col justify-center items-center text-center w-full">
          {/* Logo Section - Enhanced spacing */}
          <div
            className={`flex justify-center ${screenInfo.isVerySmall ? "mb-6" : "mb-8"}`}
          >
            <img
              src={logoImage}
              alt="Sareeful Logo"
              className={`absolute z-20 ${
                screenInfo.isVerySmall
                  ? "w-12 h-12"
                  : screenInfo.width >= 400
                    ? "w-16 h-16"
                    : "w-14 h-14"
              } object-contain`}
              style={{
                top: "calc(env(safe-area-inset-top, 0px) + 16px)",
                left: "max(env(safe-area-inset-left, 0px) + 16px, 16px)",
                WebkitTapHighlightColor: "transparent",
              }}
            />
          </div>

          {/* Title Section - Better responsive text and spacing */}
          <div
            className={`${screenInfo.isVerySmall ? "mb-8" : "mb-10"} w-full max-w-md px-2`}
          >
            <h1
              className={`${
                screenInfo.isVerySmall
                  ? "text-xl"
                  : screenInfo.height <= 600
                    ? "text-2xl"
                    : screenInfo.width >= 400
                      ? "text-3xl"
                      : "text-2xl"
              } font-bold text-black mb-4 leading-tight tracking-tight`}
            >
              Welcome to Sareeful Seller
            </h1>
            <p
              className={`${
                screenInfo.isVerySmall
                  ? "text-sm"
                  : screenInfo.height <= 600
                    ? "text-base"
                    : screenInfo.width >= 400
                      ? "text-lg"
                      : "text-base"
              } font-semibold text-black leading-relaxed tracking-normal`}
            >
              Manage your business and reach millions of
              customers on Sareeful.
            </p>
          </div>

          {/* Buttons Section - Enhanced responsive layout */}
          <div
            className={`w-full max-w-sm ${
              screenInfo.isVerySmall ? "space-y-3" : "space-y-4"
            } px-2`}
          >
            <Button
              onClick={(e) => {
                e.preventDefault();
                onNext("login");
              }}
              className={`w-full ${
                screenInfo.isVerySmall ? "h-12" : "h-14"
              } bg-[#ff5790] hover:bg-[#ff4580] active:bg-[#ff3570] text-black font-bold ${
                screenInfo.isVerySmall ? "text-base" : "text-lg"
              } rounded-3xl touch-target active:scale-95 transition-all duration-200 shadow-lg border-2 border-transparent hover:border-[#ff3570]/20`}
              style={{
                fontSize: screenInfo.isVerySmall
                  ? "16px"
                  : "18px",
              }}
            >
              Log In
            </Button>

            <Button
              onClick={(e) => {
                e.preventDefault();
                onNext("register");
              }}
              className={`w-full ${
                screenInfo.isVerySmall ? "h-12" : "h-14"
              } bg-[#ff5790] hover:bg-[#ff4580] active:bg-[#ff3570] text-black font-bold ${
                screenInfo.isVerySmall ? "text-base" : "text-lg"
              } rounded-3xl touch-target active:scale-95 transition-all duration-200 shadow-lg border-2 border-transparent hover:border-[#ff3570]/20`}
              style={{
                fontSize: screenInfo.isVerySmall
                  ? "16px"
                  : "18px",
              }}
            >
              Register as Seller
            </Button>
          </div>
        </div>

        {/* Bottom Section - Enhanced mobile spacing */}
        <div
          className={`${screenInfo.isVerySmall ? "pb-2" : "pb-4"} safe-area-bottom w-full`}
        >
          <p
            className={`${
              screenInfo.isVerySmall ? "text-xs" : "text-sm"
            } text-center text-[#5f4a4a] leading-relaxed mb-2 px-2 max-w-md mx-auto`}
          >
            By continuing, you agree to our{" "}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onNext("terms-service");
              }}
              className="text-pink-600 underline font-medium hover:text-pink-700 active:text-pink-800 transition-colors"
            >
              Terms of Service
            </button>{" "}
            and{" "}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onNext("privacy-policy");
              }}
              className="text-pink-600 underline font-medium hover:text-pink-700 active:text-pink-800 transition-colors"
            >
              Privacy Policy
            </button>
            .
          </p>

          {/* Home Indicator - Enhanced responsive sizing */}
          <div className="flex justify-center">
            <div
              className={`${
                screenInfo.isVerySmall ? "w-24 h-1" : "w-32 h-1"
              } bg-black/20 rounded-full`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Login Screen
const LoginScreen = ({
  onNext,
  onBack,
}: {
  onNext: (screen?: string) => void;
  onBack: () => void;
}) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const { addToast } = useToast();
  const screenInfo = useMobileDetection();

  const handleLogin = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Validate required fields
    if (!formData.username.trim()) {
      addToast({
        type: "error",
        title: "Username Required",
        description: "Please enter your username",
      });
      return;
    }

    if (!formData.password) {
      addToast({
        type: "error",
        title: "Password Required",
        description: "Please enter your password",
      });
      return;
    }

    // Mock login - in real app, validate credentials
    addToast({
      type: "success",
      title: "Login Successful",
      description: "Welcome back!",
    });
    onNext("welcome");
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-6" : "mb-8"} pt-8`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-4`}
          >
            Welcome Back
          </h1>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black leading-relaxed`}
          >
            Please sign in to your account
          </p>
        </div>

        {/* Form Section */}
        <div
          className={`${screenInfo.isVerySmall ? "space-y-3" : "space-y-4"} max-w-sm mx-auto px-2`}
        >
          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Username <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter your username"
              value={formData.username}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  username: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="username"
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Password <span className="text-red-500">*</span>
            </Label>
            <Input
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="current-password"
            />
          </div>

          <div className="text-center py-2">
            <button
              type="button"
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-500 touch-target active:text-gray-700 py-2 hover:text-pink-600 transition-colors`}
              onClick={(e) => {
                e.preventDefault();
                onNext("forgot-password");
              }}
            >
              Forgot Password?
            </button>
          </div>

          <Button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              handleLogin(e);
            }}
            className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 text-white font-bold rounded-3xl mt-6 shadow-lg transition-all duration-200 touch-target active:scale-95`}
          >
            Log In
          </Button>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// Create Account Screen
const CreateAccountScreen = ({
  onNext,
  onBack,
  formData,
  updateFormData,
}: {
  onNext: () => void;
  onBack: () => void;
  formData: any;
  updateFormData: (data: any) => void;
}) => {
  const [localFormData, setLocalFormData] = useState({
    email: formData.email || "",
    name: formData.name || "",
    mobile: formData.mobile || "",
    password: formData.password || "",
    confirmPassword: formData.confirmPassword || "",
  });
  const [emailError, setEmailError] = useState<string>("");
  const [mobileError, setMobileError] = useState<string>("");
  const [passwordError, setPasswordError] =
    useState<string>("");
  const [confirmPasswordError, setConfirmPasswordError] =
    useState<string>("");

  // Always call the hook at the top level
  const { addToast } = useToast();
  const screenInfo = useMobileDetection();

  // Email validation function
  const validateEmail = (
    email: string,
  ): { isValid: boolean; message?: string } => {
    // Check if email is provided
    if (!email || !email.trim()) {
      return {
        isValid: false,
        message: "Email address is required",
      };
    }

    // Remove whitespace
    const trimmedEmail = email.trim();

    // Basic format check - must contain @ and .
    if (!trimmedEmail.includes("@")) {
      return {
        isValid: false,
        message: "Email must contain @ symbol",
      };
    }

    // Comprehensive email regex
    const emailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    if (!emailRegex.test(trimmedEmail)) {
      return {
        isValid: false,
        message: "Please enter a valid email address format",
      };
    }

    // Split email into local and domain parts
    const [localPart, domainPart] = trimmedEmail.split("@");

    // Check local part length (max 64 characters)
    if (localPart.length > 64) {
      return {
        isValid: false,
        message: "Email address is too long",
      };
    }

    // Check domain part
    if (!domainPart || domainPart.length === 0) {
      return {
        isValid: false,
        message: "Email must have a domain (e.g., @gmail.com)",
      };
    }

    // Check for valid domain format
    if (!domainPart.includes(".")) {
      return {
        isValid: false,
        message:
          "Email domain must include a dot (e.g., .com, .org)",
      };
    }

    // Check domain length
    if (domainPart.length > 253) {
      return {
        isValid: false,
        message: "Email domain is too long",
      };
    }

    // Check for consecutive dots
    if (trimmedEmail.includes("..")) {
      return {
        isValid: false,
        message: "Email cannot contain consecutive dots",
      };
    }

    // Check for dots at start or end
    if (
      trimmedEmail.startsWith(".") ||
      trimmedEmail.endsWith(".")
    ) {
      return {
        isValid: false,
        message: "Email cannot start or end with a dot",
      };
    }

    // Check for spaces
    if (trimmedEmail.includes(" ")) {
      return {
        isValid: false,
        message: "Email cannot contain spaces",
      };
    }

    return { isValid: true };
  };

  // Mobile number validation function
  const validateMobile = (
    mobile: string,
  ): { isValid: boolean; message?: string } => {
    // Check if mobile is provided
    if (!mobile || !mobile.trim()) {
      return {
        isValid: false,
        message: "Mobile number is required",
      };
    }

    // Remove spaces, dashes, and parentheses
    const cleanMobile = mobile.replace(/[\s\-\(\)]/g, "");

    // Check if it contains only digits (after removing +91 or 91 prefix)
    const mobileDigits = cleanMobile.replace(/^(\+91|91)/, "");

    if (!/^\d+$/.test(mobileDigits)) {
      return {
        isValid: false,
        message: "Mobile number should contain only digits",
      };
    }

    // Check length - Indian mobile numbers are 10 digits
    if (mobileDigits.length !== 10) {
      return {
        isValid: false,
        message: "Mobile number should be 10 digits",
      };
    }

    // Check if it starts with valid digits (6, 7, 8, 9 for Indian mobile numbers)
    if (!/^[6-9]/.test(mobileDigits)) {
      return {
        isValid: false,
        message:
          "Mobile number should start with 6, 7, 8, or 9",
      };
    }

    return { isValid: true };
  };

  // Password validation function
  const validatePassword = (
    password: string,
  ): { isValid: boolean; message?: string } => {
    if (!password || !password.trim()) {
      return {
        isValid: false,
        message: "Password is required",
      };
    }

    if (password.length < 6) {
      return {
        isValid: false,
        message: "Password must be at least 6 characters long",
      };
    }

    if (password.length > 50) {
      return {
        isValid: false,
        message: "Password must be less than 50 characters",
      };
    }

    // Check for at least one number
    if (!/\d/.test(password)) {
      return {
        isValid: false,
        message: "Password must contain at least one number",
      };
    }

    // Check for at least one letter
    if (!/[a-zA-Z]/.test(password)) {
      return {
        isValid: false,
        message: "Password must contain at least one letter",
      };
    }

    return { isValid: true };
  };

  // Confirm password validation function
  const validateConfirmPassword = (
    password: string,
    confirmPassword: string,
  ): { isValid: boolean; message?: string } => {
    if (!confirmPassword || !confirmPassword.trim()) {
      return {
        isValid: false,
        message: "Please confirm your password",
      };
    }

    if (password !== confirmPassword) {
      return {
        isValid: false,
        message: "Passwords do not match",
      };
    }

    return { isValid: true };
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    if (
      !localFormData.email ||
      !localFormData.name ||
      !localFormData.mobile ||
      !localFormData.password ||
      !localFormData.confirmPassword
    ) {
      addToast({
        type: "error",
        title: "Required Fields Missing",
        description: "Please fill in all required fields",
      });
      return;
    }

    // Validate email with comprehensive checks
    const emailValidation = validateEmail(localFormData.email);
    if (!emailValidation.isValid) {
      addToast({
        type: "error",
        title: "Invalid Email",
        description:
          emailValidation.message ||
          "Please enter a valid email address",
      });
      return;
    }

    // Validate mobile number
    const mobileValidation = validateMobile(
      localFormData.mobile,
    );
    if (!mobileValidation.isValid) {
      addToast({
        type: "error",
        title: "Invalid Mobile Number",
        description:
          mobileValidation.message ||
          "Please enter a valid mobile number",
      });
      return;
    }

    // Validate password
    const passwordValidation = validatePassword(
      localFormData.password,
    );
    if (!passwordValidation.isValid) {
      addToast({
        type: "error",
        title: "Invalid Password",
        description:
          passwordValidation.message ||
          "Please enter a valid password",
      });
      return;
    }

    // Validate confirm password
    const confirmPasswordValidation = validateConfirmPassword(
      localFormData.password,
      localFormData.confirmPassword,
    );
    if (!confirmPasswordValidation.isValid) {
      addToast({
        type: "error",
        title: "Password Confirmation Error",
        description:
          confirmPasswordValidation.message ||
          "Passwords do not match",
      });
      return;
    }

    // Clear any validation errors
    setEmailError("");
    setMobileError("");
    setPasswordError("");
    setConfirmPasswordError("");

    // Update global form data
    updateFormData({
      email: localFormData.email.trim(),
      name: localFormData.name.trim(),
      mobile: localFormData.mobile.trim(),
      password: localFormData.password,
      confirmPassword: localFormData.confirmPassword,
    });

    addToast({
      type: "success",
      title: "Account Created",
      description: "Proceeding to mobile verification",
    });

    onNext();
  };

  return (
    <div className="relative min-h-screen w-full min-w-0 max-w-md mx-auto bg-white">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right h-full overflow-y-auto">
        {/* Header Section - Enhanced mobile responsive */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-6" : "mb-8"}`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-4`}
          >
            Create Account
          </h1>
          <h2
            className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black mb-2`}
          >
            "Welcome to Sareeful! Let's get you started."
          </h2>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black leading-relaxed`}
          >
            Let's create an account using your Email Id
          </p>
        </div>

        {/* Form Section - Enhanced mobile styling and spacing */}
        <div
          className={`${screenInfo.isVerySmall ? "space-y-3" : "space-y-4"} px-2`}
        >
          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Email Address{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              type="email"
              placeholder="Enter Your Email Id"
              value={localFormData.email}
              onChange={(e) => {
                const email = e.target.value;
                setLocalFormData({
                  ...localFormData,
                  email,
                });

                // Clear previous error when user starts typing
                if (emailError) {
                  setEmailError("");
                }

                // Validate email on blur or when field has content and user pauses
                if (email.trim() && email.includes("@")) {
                  const validation = validateEmail(email);
                  if (!validation.isValid) {
                    setEmailError(
                      validation.message ||
                        "Invalid email format",
                    );
                  }
                }
              }}
              onBlur={() => {
                // Validate on blur if field has content
                if (localFormData.email.trim()) {
                  const validation = validateEmail(
                    localFormData.email,
                  );
                  if (!validation.isValid) {
                    setEmailError(
                      validation.message ||
                        "Invalid email format",
                    );
                  } else {
                    setEmailError("");
                  }
                }
              }}
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target ${
                emailError
                  ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100"
                  : ""
              }`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="email"
            />
            {emailError && (
              <p
                className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-red-500 mt-1 px-1`}
              >
                {emailError}
              </p>
            )}
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Full Name <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="First and last name"
              value={localFormData.name}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  name: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="name"
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Mobile Number{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              type="tel"
              inputMode="numeric"
              placeholder="Enter 10-digit mobile number"
              value={localFormData.mobile}
              onChange={(e) => {
                const mobile = e.target.value;
                setLocalFormData({
                  ...localFormData,
                  mobile,
                });

                // Clear previous error when user starts typing
                if (mobileError) {
                  setMobileError("");
                }
              }}
              onBlur={() => {
                // Validate on blur if field has content
                if (localFormData.mobile.trim()) {
                  const validation = validateMobile(
                    localFormData.mobile,
                  );
                  if (!validation.isValid) {
                    setMobileError(
                      validation.message ||
                        "Invalid mobile number",
                    );
                  } else {
                    setMobileError("");
                  }
                }
              }}
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target ${
                mobileError
                  ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100"
                  : ""
              }`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="tel"
            />
            {mobileError && (
              <p
                className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-red-500 mt-1 px-1`}
              >
                {mobileError}
              </p>
            )}
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              New Password{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              type="password"
              placeholder="Enter new password (at least 6 characters)"
              value={localFormData.password}
              onChange={(e) => {
                const password = e.target.value;
                setLocalFormData({
                  ...localFormData,
                  password,
                });

                // Clear previous error when user starts typing
                if (passwordError) {
                  setPasswordError("");
                }

                // Also clear confirm password error if passwords now match
                if (
                  confirmPasswordError &&
                  localFormData.confirmPassword &&
                  password === localFormData.confirmPassword
                ) {
                  setConfirmPasswordError("");
                }
              }}
              onBlur={() => {
                // Validate on blur if field has content
                if (localFormData.password.trim()) {
                  const validation = validatePassword(
                    localFormData.password,
                  );
                  if (!validation.isValid) {
                    setPasswordError(
                      validation.message || "Invalid password",
                    );
                  } else {
                    setPasswordError("");
                  }
                }
              }}
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target ${
                passwordError
                  ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100"
                  : ""
              }`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="new-password"
            />
            {passwordError && (
              <p
                className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-red-500 mt-1 px-1`}
              >
                {passwordError}
              </p>
            )}
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Confirm Password{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              type="password"
              placeholder="Re-enter your password"
              value={localFormData.confirmPassword}
              onChange={(e) => {
                const confirmPassword = e.target.value;
                setLocalFormData({
                  ...localFormData,
                  confirmPassword,
                });

                // Clear previous error when user starts typing
                if (confirmPasswordError) {
                  setConfirmPasswordError("");
                }

                // Real-time validation to show when passwords match
                if (localFormData.password && confirmPassword) {
                  const validation = validateConfirmPassword(
                    localFormData.password,
                    confirmPassword,
                  );
                  if (!validation.isValid) {
                    setConfirmPasswordError(
                      validation.message ||
                        "Passwords do not match",
                    );
                  }
                }
              }}
              onBlur={() => {
                // Validate on blur if field has content
                if (localFormData.confirmPassword.trim()) {
                  const validation = validateConfirmPassword(
                    localFormData.password,
                    localFormData.confirmPassword,
                  );
                  if (!validation.isValid) {
                    setConfirmPasswordError(
                      validation.message ||
                        "Passwords do not match",
                    );
                  } else {
                    setConfirmPasswordError("");
                  }
                }
              }}
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target ${
                confirmPasswordError
                  ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100"
                  : localFormData.password &&
                      localFormData.confirmPassword &&
                      localFormData.password ===
                        localFormData.confirmPassword
                    ? "border-green-400 bg-green-50 focus:border-green-400 focus:ring-green-100"
                    : ""
              }`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="new-password"
            />
            {confirmPasswordError && (
              <p
                className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-red-500 mt-1 px-1`}
              >
                {confirmPasswordError}
              </p>
            )}
            {!confirmPasswordError &&
              localFormData.password &&
              localFormData.confirmPassword &&
              localFormData.password ===
                localFormData.confirmPassword && (
                <p
                  className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-green-600 mt-1 px-1`}
                >
                  ✓ Passwords match
                </p>
              )}
          </div>

          <Button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              handleSubmit(e);
            }}
            className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 text-white font-bold rounded-3xl mt-6 shadow-lg transition-all duration-200 touch-target active:scale-95`}
          >
            Verify mobile number
          </Button>

          <div className="mt-4 mb-2">
            <p
              className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-gray-700 text-center leading-relaxed p-3 rounded-3xl break-words max-w-full overflow-hidden`}
            >
              To verify your number, we will send you a text
              message with a temporary code. Message and data
              rates may apply.
            </p>
          </div>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// OTP Verification Screen
const OTPScreen = ({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(45);
  const [canResend, setCanResend] = useState(false);
  const { addToast } = useToast();
  const screenInfo = useMobileDetection();

  React.useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  // WebOTP API support for auto-filling OTP from SMS
  React.useEffect(() => {
    if ("OTPCredential" in window) {
      const abortController = new AbortController();

      navigator.credentials
        .get({
          otp: { transport: ["sms"] },
          signal: abortController.signal,
        } as any)
        .then((otp: any) => {
          if (otp?.code) {
            const otpCode = otp.code;
            if (
              otpCode &&
              otpCode.length === 6 &&
              /^\d{6}$/.test(otpCode)
            ) {
              const newOtp = otpCode.split("");
              setOtp(newOtp);

              // Show success message
              addToast({
                type: "success",
                title: "OTP Auto-filled",
                description:
                  "OTP has been automatically filled from SMS",
              });

              // Auto-verify after a short delay
              setTimeout(() => {
                handleVerify();
              }, 500);
            }
          }
        })
        .catch((error) => {
          // Ignore errors - this is just a progressive enhancement
          console.log(
            "WebOTP API not available or failed:",
            error,
          );
        });

      return () => {
        abortController.abort();
      };
    }
  }, []);

  // Listen for paste events to auto-fill OTP
  React.useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const pastedData = e.clipboardData?.getData("text");
      if (pastedData && /^\d{6}$/.test(pastedData.trim())) {
        e.preventDefault();
        const otpArray = pastedData.trim().split("");
        setOtp(otpArray);

        addToast({
          type: "success",
          title: "OTP Pasted",
          description: "OTP has been filled from clipboard",
        });

        // Focus the last input after pasting
        setTimeout(() => {
          const lastInput = document.querySelector(
            `input[data-index="5"]`,
          ) as HTMLInputElement;
          if (lastInput) lastInput.focus();
        }, 100);
      }
    };

    // Add paste listener to the document
    document.addEventListener("paste", handlePaste);

    return () => {
      document.removeEventListener("paste", handlePaste);
    };
  }, []);

  const formatTimer = React.useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }, []);

  const handleResend = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Reset timer and clear OTP
    setTimer(45);
    setCanResend(false);
    setOtp(["", "", "", "", "", ""]);

    // Show success toast
    addToast({
      type: "success",
      title: "OTP Resent",
      description:
        "A new OTP has been sent to your registered phone number",
    });

    // Focus on first input
    setTimeout(() => {
  // Generate a random 6-digit OTP
  const generatedOtp = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join("");
    // Send OTP via backend POST request
    fetch('http://localhost:4000/api/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile: "8010551055", otp: generatedOtp })
    })
      .then(res => res.json())
      .then(data => console.log('OTP API response:', data))
      .catch(err => console.error('OTP API error:', err));
  // Optionally, you can store the generated OTP in state if needed for verification
  // setOtp(generatedOtp.split(""));
      const firstInput = document.querySelector(
        `input[data-index="0"]`,
      ) as HTMLInputElement;
      if (firstInput) firstInput.focus();
    }, 100);
  };

  const handleOtpChange = (index: number, value: string) => {
    // Handle pasting multiple digits
    if (value.length > 1) {
      // If user pastes a 6-digit OTP
      if (/^\d{6}$/.test(value)) {
        const otpArray = value.split("");
        setOtp(otpArray);

        // Focus the last input after pasting
        setTimeout(() => {
          const lastInput = document.querySelector(
            `input[data-index="5"]`,
          ) as HTMLInputElement;
          if (lastInput) lastInput.focus();
        }, 100);
        return;
      }

      // If user pastes remaining digits (e.g., pastes "234567" in second field)
      const remainingDigits = value.slice(0, 6 - index);
      if (/^\d+$/.test(remainingDigits)) {
        const newOtp = [...otp];
        for (
          let i = 0;
          i < remainingDigits.length && index + i < 6;
          i++
        ) {
          newOtp[index + i] = remainingDigits[i];
        }
        setOtp(newOtp);

        // Focus the appropriate next input
        const nextIndex = Math.min(
          index + remainingDigits.length,
          5,
        );
        setTimeout(() => {
          const nextInput = document.querySelector(
            `input[data-index="${nextIndex}"]`,
          ) as HTMLInputElement;
          if (nextInput) nextInput.focus();
        }, 100);
        return;
      }
    }

    // Handle single digit input
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.querySelector(
          `input[data-index="${index + 1}"]`,
        ) as HTMLInputElement;
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.querySelector(
        `input[data-index="${index - 1}"]`,
      ) as HTMLInputElement;
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerify = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Check if all OTP digits are filled
    if (otp.some((digit) => !digit)) {
      addToast({
        type: "error",
        title: "Incomplete OTP",
        description: "Please enter all 6 digits of the OTP",
      });
      return;
    }

    addToast({
      type: "success",
      title: "OTP Verified",
      description: "Proceeding to KYC verification",
    });
    onNext();
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-6" : "mb-8"} pt-4`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black mb-6`}
          >
            Verify OTP
          </h1>
          <h2
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-3`}
          >
            Enter OTP
          </h2>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black px-2 leading-relaxed`}
          >
            We have sent an OTP to your registered phone number
            +91-XXXXXX
          </p>
        </div>

        {/* OTP Input Section */}
        <div
          className={`flex justify-center gap-2 ${screenInfo.isVerySmall ? "mb-4" : "mb-6"} px-2`}
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              data-index={index}
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete={
                index === 0 ? "one-time-code" : "off"
              }
              maxLength={6}
              value={digit}
              onChange={(e) =>
                handleOtpChange(index, e.target.value)
              }
              onKeyDown={(e) => handleKeyDown(index, e)}
              onFocus={(e) => e.target.select()}
              className={`w-10 ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-xl text-center font-semibold focus:border-pink-400 focus:ring-4 focus:ring-pink-100 focus:outline-none transition-all duration-200 touch-target`}
              style={{
                fontSize: screenInfo.isVerySmall
                  ? "16px"
                  : "18px",
              }}
            />
          ))}
        </div>

        {/* Helper Text */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <p
            className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-gray-600 px-2`}
          >
            You can paste your 6-digit OTP or it will auto-fill
            from SMS
          </p>
        </div>

        {/* Timer Section */}
        <div
          className={`flex justify-center ${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 px-4 py-3 rounded-3xl">
            <span
              className={`${screenInfo.isVerySmall ? "text-base" : "text-lg"} font-bold text-black`}
            >
              {formatTimer(timer)}
            </span>
          </div>
        </div>

        {/* Resend Section */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-6" : "mb-8"}`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              handleResend(e);
            }}
            disabled={!canResend}
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} touch-target py-2 transition-colors ${canResend ? "text-pink-600 hover:text-pink-700 active:text-pink-800 font-medium" : "text-gray-400"} disabled:cursor-not-allowed`}
          >
            Resend OTP
          </button>
        </div>

        {/* Verify Button */}
        <Button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            handleVerify(e);
          }}
          disabled={otp.some((digit) => !digit)}
          className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold rounded-3xl shadow-lg transition-all duration-200 touch-target active:scale-95`}
        >
          Verify
        </Button>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// KYC Step 1 - Business Information
const KYCStep1 = ({
  onNext,
  onBack,
  formData,
  updateFormData,
}: {
  onNext: () => void;
  onBack: () => void;
  formData: any;
  updateFormData: (data: any) => void;
}) => {
  const [localFormData, setLocalFormData] = useState({
    businessName: formData.businessName || "",
    ownerName: formData.ownerName || "",
    businessType: formData.businessType || "",
    panNumber: formData.panNumber || "",
    gstNumber: formData.gstNumber || "",
    udyamNumber: formData.udyamNumber || "",
    msmeNumber: formData.msmeNumber || "",
    documents: formData.documents || null,
  });
  const [uploadState, setUploadState] =
    useState<FileUploadState>("idle");
  const { addToast } = useToast();
  const screenInfo = useMobileDetection();

  const steps = [
    {
      title: "Business Info",
      description: "Vendor & Business Details",
    },
    { title: "Address", description: "Shipping Address" },
    {
      title: "Bank Details",
      description: "Payment Information",
    },
  ];

  const handleFileSelect = (file: File) => {
    if (!file) return;

    setUploadState("uploading");
    // Simulate upload
    setTimeout(() => {
      setUploadState("success");
      setLocalFormData((prev) => ({
        ...prev,
        documents: file as any,
      }));
    }, 2000);
  };

  const validateAndProceed = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Check only mandatory fields (marked with *)
    const requiredFields = [
      { field: "businessName", label: "Business Name" },
      { field: "ownerName", label: "Owner's Name" },
      { field: "businessType", label: "Business Type" },
      { field: "panNumber", label: "PAN Number" },
      { field: "gstNumber", label: "GST Number" },
    ];

    for (const { field, label } of requiredFields) {
      if (
        !localFormData[field as keyof typeof localFormData] ||
        (
          localFormData[
            field as keyof typeof localFormData
          ] as string
        ).trim() === ""
      ) {
        addToast({
          type: "error",
          title: "Required Field Missing",
          description: `Please enter ${label}`,
        });
        return;
      }
    }

    // Validate PAN format only if provided
    if (localFormData.panNumber) {
      const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
      if (
        !panRegex.test(localFormData.panNumber.toUpperCase())
      ) {
        addToast({
          type: "error",
          title: "Invalid PAN Number",
          description:
            "PAN number should be in format ABCDE1234F",
        });
        return;
      }
    }

    // Validate GST format only if provided
    if (localFormData.gstNumber) {
      const gstRegex =
        /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
      if (
        !gstRegex.test(localFormData.gstNumber.toUpperCase())
      ) {
        addToast({
          type: "error",
          title: "Invalid GST Number",
          description:
            "GST number should be a valid 15-character GSTIN",
        });
        return;
      }
    }

    // Check if required document is uploaded
    if (!localFormData.documents) {
      addToast({
        type: "error",
        title: "Document Required",
        description: "Please upload GST/UDYAM/MSME certificate",
      });
      return;
    }

    // Update global form data
    updateFormData({
      businessName: localFormData.businessName,
      ownerName: localFormData.ownerName,
      businessType: localFormData.businessType,
      panNumber: localFormData.panNumber,
      gstNumber: localFormData.gstNumber,
      udyamNumber: localFormData.udyamNumber,
      msmeNumber: localFormData.msmeNumber,
      documents: localFormData.documents,
    });

    addToast({
      type: "success",
      title: "Business Information Saved",
      description: "Proceeding to address details",
    });
    onNext();
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section - Fixed spacing for better mobile layout */}
        <div
          className={`mb-6 ${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <StepProgress
            steps={steps}
            currentStep={0}
            className={`${screenInfo.isVerySmall ? "mb-3" : "mb-4"}`}
          />
          <h1
            className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-medium text-black mb-2`}
          >
            Vendor & Business Information
          </h1>
          <h2
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-3`}
          >
            Complete KYC
          </h2>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black leading-relaxed`}
          >
            Please provide the following details to complete
            your KYC verification and set up your profile.
          </p>
        </div>

        {/* Form Section - Better mobile spacing and responsive inputs */}
        <div
          className={`${screenInfo.isVerySmall ? "space-y-3" : "space-y-4"}`}
        >
          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Business Name{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter Business Name"
              value={localFormData.businessName}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  businessName: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="organization"
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Owner's Name{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter Owner's Name"
              value={localFormData.ownerName}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  ownerName: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="name"
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Business Type{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Select
              value={localFormData.businessType}
              onValueChange={(value) =>
                setLocalFormData({
                  ...localFormData,
                  businessType: value,
                })
              }
            >
              <SelectTrigger
                className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              >
                <SelectValue placeholder="Select Business Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="retail">Retail</SelectItem>
                <SelectItem value="wholesale">
                  Wholesale
                </SelectItem>
                <SelectItem value="manufacturing">
                  Manufacturing
                </SelectItem>
                <SelectItem value="services">
                  Services
                </SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              PAN Number <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter PAN Number (e.g., ABCDE1234F)"
              value={localFormData.panNumber}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  panNumber: e.target.value.toUpperCase(),
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              maxLength={10}
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              GST Number <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter GST Number"
              value={localFormData.gstNumber}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  gstNumber: e.target.value.toUpperCase(),
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              maxLength={15}
            />
            <p
              className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-gray-500 mt-1 px-1`}
            >
              GSTIN is a 15-character alphanumeric code.
            </p>
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              UDYAM NUMBER (Optional)
            </Label>
            <Input
              placeholder="Enter Udyam Number (if applicable)"
              value={localFormData.udyamNumber}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  udyamNumber: e.target.value.toUpperCase(),
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              MSME NUMBER (Optional)
            </Label>
            <Input
              placeholder="Enter MSME Number (if applicable)"
              value={localFormData.msmeNumber}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  msmeNumber: e.target.value.toUpperCase(),
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div className="pt-2">
            <FileUpload
              label="Upload GST / UDYAM / MSME Certificate or Receipt"
              description="Upload supporting documents (PDF, JPG, PNG - max 5MB)"
              required
              accept=".pdf,.jpg,.jpeg,.png"
              maxSize={5}
              state={uploadState}
              onFileSelect={handleFileSelect}
              onFileRemove={() => {
                setUploadState("idle");
                setLocalFormData((prev) => ({
                  ...prev,
                  documents: null,
                }));
              }}
            />
          </div>

          <Button
            onClick={(e) => {
              e.preventDefault();
              validateAndProceed(e);
            }}
            className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 text-white font-bold rounded-3xl mt-6 shadow-lg transition-all duration-200 touch-target active:scale-95`}
          >
            Continue to Address Details
          </Button>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>

      <div className="h-20"></div>
    </div>
  );
};

// City Autocomplete Component with Dropdown
const CityAutocomplete = ({
  stateValue,
  cityValue,
  onCityChange,
  disabled,
  placeholder,
  className,
  screenInfo,
}: {
  stateValue: string;
  cityValue: string;
  onCityChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  screenInfo: any;
}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredCities, setFilteredCities] = useState<
    string[]
  >([]);

  // Comprehensive Indian cities data mapped by state
  const stateCitiesData = {
    "andhra-pradesh": [
      "Visakhapatnam",
      "Vijayawada",
      "Guntur",
      "Nellore",
      "Kurnool",
      "Rajahmundry",
      "Kadapa",
      "Kakinada",
      "Anantapur",
      "Tirupati",
      "Vizianagaram",
      "Eluru",
      "Ongole",
      "Machilipatnam",
      "Adoni",
      "Tenali",
      "Chittoor",
      "Hindupur",
      "Proddatur",
      "Bhimavaram",
      "Madanapalle",
      "Guntakal",
      "Dharmavaram",
      "Gudivada",
      "Narasaraopet",
      "Srikakulam",
      "Tadepalligudem",
      "Amaravati",
    ],
    "arunachal-pradesh": [
      "Itanagar",
      "Naharlagun",
      "Pasighat",
      "Tezpur",
      "Bomdila",
      "Ziro",
      "Along",
      "Changlang",
      "Tezu",
      "Roing",
      "Namsai",
      "Khonsa",
      "Seppa",
      "Anini",
      "Daporijo",
      "Tawang",
      "Yingkiong",
      "Basar",
      "Koloriang",
      "Longding",
    ],
    assam: [
      "Guwahati",
      "Silchar",
      "Dibrugarh",
      "Jorhat",
      "Nagaon",
      "Tinsukia",
      "Tezpur",
      "Bongaigaon",
      "Diphu",
      "North Lakhimpur",
      "Karimganj",
      "Sivasagar",
      "Goalpara",
      "Barpeta",
      "Mangaldoi",
      "Haflong",
      "Hailakandi",
      "Morigaon",
      "Hojai",
      "Lanka",
      "Lumding",
      "Golaghat",
      "Mariani",
      "Digboi",
      "Duliajan",
      "Kokrajhar",
      "Dhubri",
      "Gauripur",
      "Bilasipara",
      "Sarupathar",
    ],
    bihar: [
      "Patna",
      "Gaya",
      "Bhagalpur",
      "Muzaffarpur",
      "Purnia",
      "Darbhanga",
      "Bihar Sharif",
      "Arrah",
      "Begusarai",
      "Katihar",
      "Munger",
      "Chhapra",
      "Danapur",
      "Saharsa",
      "Hajipur",
      "Sasaram",
      "Dehri",
      "Siwan",
      "Motihari",
      "Nawada",
      "Bagaha",
      "Buxar",
      "Kishanganj",
      "Sitamarhi",
      "Jamalpur",
      "Jehanabad",
      "Aurangabad",
      "Lakhisarai",
      "Sheikhpura",
      "Supaul",
      "Madhepura",
      "Gopalganj",
      "Bettiah",
      "Forbesganj",
      "Khagaria",
      "Sultanganj",
      "Raxaul",
    ],
    chhattisgarh: [
      "Raipur",
      "Bhilai",
      "Korba",
      "Bilaspur",
      "Durg",
      "Rajnandgaon",
      "Jagdalpur",
      "Raigarh",
      "Ambikapur",
      "Mahasamund",
      "Dhamtari",
      "Chirmiri",
      "Janjgir",
      "Sakti",
      "Tilda Newra",
      "Mungeli",
      "Manendragarh",
      "Naila Janjgir",
    ],
    goa: [
      "Panaji",
      "Vasco da Gama",
      "Margao",
      "Mapusa",
      "Ponda",
      "Bicholim",
      "Curchorem",
      "Sanquelim",
      "Valpoi",
      "Pernem",
      "Cuncolim",
      "Quepem",
      "Canacona",
      "Sanguem",
      "Aldona",
      "Arambol",
      "Assagao",
      "Benaulim",
      "Calangute",
      "Candolim",
      "Collem",
      "Cortalim",
      "Dona Paula",
      "Saligao",
      "Anjuna",
      "Baga",
      "Chapora",
      "Morjim",
      "Sinquerim",
      "Vagator",
    ],
    gujarat: [
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Bhavnagar",
      "Jamnagar",
      "Junagadh",
      "Gandhinagar",
      "Anand",
      "Navsari",
      "Morbi",
      "Nadiad",
      "Surendranagar",
      "Bharuch",
      "Mehsana",
      "Bhuj",
      "Porbandar",
      "Palanpur",
      "Valsad",
      "Vapi",
      "Gondal",
      "Veraval",
      "Godhra",
      "Patan",
      "Kalol",
      "Dahod",
      "Botad",
      "Amreli",
      "Deesa",
      "Jetpur",
    ],
    haryana: [
      "Faridabad",
      "Gurgaon",
      "Panipat",
      "Ambala",
      "Yamunanagar",
      "Rohtak",
      "Hisar",
      "Karnal",
      "Sonipat",
      "Panchkula",
      "Bhiwani",
      "Sirsa",
      "Bahadurgarh",
      "Jind",
      "Thanesar",
      "Kaithal",
      "Rewari",
      "Narnaul",
      "Pundri",
      "Kosli",
      "Palwal",
      "Hansi",
      "Maham",
      "Assandh",
      "Safidon",
      "Taraori",
      "Mahendragarh",
      "Ratia",
      "Rania",
      "Sohna",
    ],
    "himachal-pradesh": [
      "Shimla",
      "Mandi",
      "Solan",
      "Nahan",
      "Bilaspur",
      "Kullu",
      "Hamirpur",
      "Una",
      "Kangra",
      "Dharamshala",
      "Palampur",
      "Sundernagar",
      "Chamba",
      "Baddi",
      "Nalagarh",
      "Jogindernagar",
      "Nurpur",
      "Manali",
      "Kasauli",
      "Dalhousie",
      "Keylong",
      "Reckong Peo",
      "Kalpa",
      "Tabo",
      "Sarahan",
      "Chitkul",
      "Malana",
      "Tirthan",
      "Barot",
      "Mcleodganj",
    ],
    jharkhand: [
      "Ranchi",
      "Jamshedpur",
      "Dhanbad",
      "Bokaro",
      "Deoghar",
      "Phusro",
      "Hazaribagh",
      "Giridih",
      "Ramgarh",
      "Medininagar",
      "Chirkunda",
      "Pakaur",
      "Chaibasa",
      "Mihijam",
      "Chatra",
      "Gumla",
      "Dumka",
      "Sahibganj",
      "Chakradharpur",
      "Koderma",
      "Jhumri Telaiya",
      "Saunda",
      "Godda",
      "Simdega",
      "Kharsawan",
      "Bundu",
      "Tamar",
      "Lohardaga",
      "Tenu dam-cum-Kathhara",
    ],
    karnataka: [
      "Bengaluru",
      "Mysuru",
      "Hubli-Dharwad",
      "Mangaluru",
      "Belgaum",
      "Gulbarga",
      "Davanagere",
      "Bellary",
      "Bijapur",
      "Shimoga",
      "Tumkur",
      "Raichur",
      "Bidar",
      "Hospet",
      "Hassan",
      "Gadag-Betigeri",
      "Udupi",
      "Bhadravati",
      "Chitradurga",
      "Kolar",
      "Mandya",
      "Chikmagalur",
      "Gangavati",
      "Bagalkot",
      "Ranebennuru",
      "Karwar",
      "Tiptur",
      "Harihar",
      "Sirsi",
      "Robertsonpet",
    ],
    kerala: [
      "Thiruvananthapuram",
      "Kochi",
      "Kozhikode",
      "Kollam",
      "Thrissur",
      "Alappuzha",
      "Palakkad",
      "Kannur",
      "Payyanur",
      "Kanhangad",
      "Kottayam",
      "Pathanamthitta",
      "Idukki",
      "Malappuram",
      "Wayanad",
      "Kasaragod",
      "Nedumangad",
      "Attingal",
      "Varkala",
      "Neyyattinkara",
      "Kayamkulam",
      "Punalur",
      "Nilambur",
      "Cherthala",
      "Perinthalmanna",
      "Chalakudy",
      "Paravur",
      "Kodungallur",
      "Chittur-Thathamangalam",
    ],
    "madhya-pradesh": [
      "Indore",
      "Bhopal",
      "Jabalpur",
      "Gwalior",
      "Ujjain",
      "Sagar",
      "Dewas",
      "Satna",
      "Ratlam",
      "Rewa",
      "Murwara",
      "Singrauli",
      "Burhanpur",
      "Khandwa",
      "Bhind",
      "Chhindwara",
      "Guna",
      "Shivpuri",
      "Vidisha",
      "Chhatarpur",
      "Damoh",
      "Mandsaur",
      "Khargone",
      "Neemuch",
      "Pithampur",
      "Narmadapuram",
      "Itarsi",
      "Sehore",
      "Betul",
      "Seoni",
    ],
    maharashtra: [
      "Mumbai",
      "Pune",
      "Nagpur",
      "Thane",
      "Nashik",
      "Kalyan-Dombivali",
      "Vasai-Virar",
      "Aurangabad",
      "Navi Mumbai",
      "Solapur",
      "Mira-Bhayandar",
      "Bhiwandi",
      "Amravati",
      "Nanded",
      "Kolhapur",
      "Ulhasnagar",
      "Sangli-Miraj-Kupwad",
      "Malegaon",
      "Akola",
      "Latur",
      "Dhule",
      "Ahmednagar",
      "Chandrapur",
      "Parbhani",
      "Ichalkaranji",
      "Jalgaon",
      "Ambarnath",
      "Bhusawal",
      "Panvel",
      "Badlapur",
      "Beed",
      "Gondia",
      "Satara",
      "Barshi",
      "Yavatmal",
      "Achalpur",
      "Osmanabad",
      "Nandurbar",
      "Wardha",
      "Udgir",
      "Hinganghat",
    ],
    manipur: [
      "Imphal",
      "Thoubal",
      "Lilong",
      "Mayang Imphal",
      "Kakching",
      "Bishnupur",
      "Churachandpur",
      "Senapati",
      "Ukhrul",
      "Tamenglong",
      "Jiribam",
      "Moreh",
      "Noney",
      "Pherzawl",
      "Tengnoupal",
      "Kangpokpi",
      "Kamjong",
      "Chandel",
      "Sugnu",
      "Pallel",
    ],
    meghalaya: [
      "Shillong",
      "Tura",
      "Cherrapunji",
      "Jowai",
      "Baghmara",
      "Williamnagar",
      "Nongpoh",
      "Mawkyrwat",
      "Resubelpara",
      "Ampati",
      "Mairang",
      "Nongstoin",
      "Khliehriat",
      "Amlarem",
      "Ranikor",
      "Mawsynram",
      "Dawki",
      "Bholaganj",
      "Sohra",
      "Nartiang",
    ],
    mizoram: [
      "Aizawl",
      "Lunglei",
      "Saiha",
      "Champhai",
      "Kolasib",
      "Serchhip",
      "Mamit",
      "Lawngtlai",
      "Saitual",
      "Khawzawl",
      "Hnahthial",
      "Tlabung",
      "Bairabi",
      "Vairengte",
      "Thenzawl",
      "Darlawn",
      "Khawhai",
      "Tlungvel",
      "Zawlnuam",
      "Bualpui",
    ],
    nagaland: [
      "Kohima",
      "Dimapur",
      "Mokokchung",
      "Tuensang",
      "Wokha",
      "Mon",
      "Zunheboto",
      "Phek",
      "Kiphire",
      "Longleng",
      "Peren",
      "Chumukedima",
      "Jalukie",
      "Tuli",
      "Tseminyu",
      "Aboi",
      "Akuluto",
      "Angetyongpang",
      "Arkakong",
      "Chizami",
    ],
    odisha: [
      "Bhubaneswar",
      "Cuttack",
      "Rourkela",
      "Brahmapur",
      "Sambalpur",
      "Puri",
      "Balasore",
      "Bhadrak",
      "Baripada",
      "Jharsuguda",
      "Jeypore",
      "Barbil",
      "Khordha",
      "Sunabeda",
      "Rayagada",
      "Kendujhar",
      "Jagatsinghpur",
      "Paradeep",
      "Talcher",
      "Kendrapara",
      "Bhawanipatna",
      "Dhenkanal",
      "Koraput",
      "Jajpur",
      "Angul",
      "Nayagarh",
      "Phulbani",
      "Subarnapur",
      "Balangir",
      "Titlagarh",
    ],
    punjab: [
      "Ludhiana",
      "Amritsar",
      "Jalandhar",
      "Patiala",
      "Bathinda",
      "Mohali",
      "Firozpur",
      "Batala",
      "Pathankot",
      "Moga",
      "Abohar",
      "Malerkotla",
      "Khanna",
      "Phagwara",
      "Muktsar",
      "Barnala",
      "Rajpura",
      "Hoshiarpur",
      "Kapurthala",
      "Faridkot",
      "Sunam",
      "Sangrur",
      "Nawanshahr",
      "Gurdaspur",
      "Kharar",
      "Gobindgarh",
      "Mansa",
      "Malout",
      "Zirakpur",
      "Kot Kapura",
    ],
    rajasthan: [
      "Jaipur",
      "Jodhpur",
      "Kota",
      "Bikaner",
      "Ajmer",
      "Udaipur",
      "Bhilwara",
      "Alwar",
      "Bharatpur",
      "Sikar",
      "Pali",
      "Sri Ganganagar",
      "Kishangarh",
      "Baran",
      "Dhaulpur",
      "Tonk",
      "Beawar",
      "Hanumangarh",
      "Gangapur City",
      "Banswara",
      "Makrana",
      "Sujangarh",
      "Sardarshahar",
      "Ladnu",
      "Nokha",
      "Suratgarh",
      "Ratangarh",
      "Chittorgarh",
      "Rajsamand",
      "Lachhmangarh",
    ],
    sikkim: [
      "Gangtok",
      "Namchi",
      "Gyalshing",
      "Mangan",
      "Singtam",
      "Jorethang",
      "Nayabazar",
      "Soreng",
      "Rangpo",
      "Rabangla",
      "Pakyong",
      "Ranipool",
      "Tadong",
      "Majitar",
      "Chungthang",
      "Lachung",
      "Lachen",
      "Yuksom",
      "Pelling",
      "Ravangla",
    ],
    "tamil-nadu": [
      "Chennai",
      "Coimbatore",
      "Madurai",
      "Tiruchirappalli",
      "Salem",
      "Tirunelveli",
      "Tiruppur",
      "Vellore",
      "Erode",
      "Thoothukkudi",
      "Dindigul",
      "Thanjavur",
      "Ranipet",
      "Sivakasi",
      "Karur",
      "Udhagamandalam",
      "Hosur",
      "Nagercoil",
      "Kanchipuram",
      "Kumarakonam",
      "Karaikkudi",
      "Neyveli",
      "Cuddalore",
      "Kumbakonam",
      "Tiruvannamalai",
      "Pollachi",
      "Rajapalayam",
      "Gudiyatham",
      "Pudukkottai",
      "Vaniyambadi",
      "Ambur",
      "Nagapattinam",
    ],
    telangana: [
      "Hyderabad",
      "Warangal",
      "Nizamabad",
      "Khammam",
      "Karimnagar",
      "Ramagundam",
      "Mahabubnagar",
      "Nalgonda",
      "Adilabad",
      "Suryapet",
      "Miryalaguda",
      "Jagtial",
      "Mancherial",
      "Siddipet",
      "Sircilla",
      "Wanaparthy",
      "Kothagudem",
      "Sangareddy",
      "Palwancha",
      "Bodhan",
      "Kyathampally",
      "Mandamarri",
      "Koratla",
      "Tandur",
      "Badangpet",
      "Kodad",
      "Armoor",
      "Gadwal",
      "Wanaparthy",
      "Kalwakurthy",
    ],
    tripura: [
      "Agartala",
      "Dharmanagar",
      "Udaipur",
      "Kailasahar",
      "Belonia",
      "Khowai",
      "Pratapgarh",
      "Ranirbazar",
      "Kumarghat",
      "Sonamura",
      "Panisagar",
      "Amarpur",
      "Jirania",
      "Kamalpur",
      "Sabroom",
      "Bishalgarh",
      "Teliamura",
      "Mohanpur",
      "Kakraban",
      "Melaghar",
    ],
    "uttar-pradesh": [
      "Lucknow",
      "Kanpur",
      "Ghaziabad",
      "Agra",
      "Varanasi",
      "Meerut",
      "Allahabad",
      "Bareilly",
      "Aligarh",
      "Moradabad",
      "Saharanpur",
      "Gorakhpur",
      "Noida",
      "Firozabad",
      "Jhansi",
      "Muzaffarnagar",
      "Mathura",
      "Rampur",
      "Shahjahanpur",
      "Farrukhabad",
      "Mau",
      "Hapur",
      "Etawah",
      "Mirzapur",
      "Bulandshahr",
      "Sambhal",
      "Amroha",
      "Hardoi",
      "Fatehpur",
      "Raebareli",
      "Orai",
      "Sitapur",
      "Bahraich",
      "Modinagar",
      "Unnao",
      "Jaunpur",
      "Lakhimpur",
      "Hathras",
      "Banda",
      "Pilibhit",
    ],
    uttarakhand: [
      "Dehradun",
      "Haridwar",
      "Roorkee",
      "Rudrapur",
      "Kashipur",
      "Rishikesh",
      "Haldwani",
      "Muzaffarnagar",
      "Tehri",
      "Pauri",
      "Almora",
      "Pithoragarh",
      "Bageshwar",
      "Champawat",
      "Nainital",
      "Udham Singh Nagar",
      "Chamoli",
      "Uttarkashi",
      "Kotdwar",
      "Manglaur",
      "Laksar",
      "Vikasnagar",
      "Herbertpur",
      "Doiwala",
      "Ramnagar",
      "Jaspur",
      "Kichha",
      "Sitarganj",
      "Tanakpur",
      "Bajpur",
    ],
    "west-bengal": [
      "Kolkata",
      "Howrah",
      "Durgapur",
      "Asansol",
      "Siliguri",
      "Malda",
      "Bardhaman",
      "Baharampur",
      "Habra",
      "Kharagpur",
      "Shantipur",
      "Dankuni",
      "Dhulian",
      "Ranaghat",
      "Haldia",
      "Raiganj",
      "Krishnanagar",
      "Nabadwip",
      "Medinipur",
      "Jalpaiguri",
      "Balurghat",
      "Basirhat",
      "Bankura",
      "Chakdaha",
      "Darjeeling",
      "Alipurduar",
      "Purulia",
      "Jangipur",
      "Bolpur",
      "Bangaon",
      "Cooch Behar",
    ],
    "andaman-nicobar": [
      "Port Blair",
      "Diglipur",
      "Mayabunder",
      "Rangat",
      "Carnicobar",
      "Nancowry",
      "Campbell Bay",
      "Hut Bay",
      "Car Nicobar",
      "Kamorta",
      "Katchal",
      "Little Andaman",
      "Neil Island",
      "Havelock Island",
      "Baratang",
      "Long Island",
      "Bamboo Flat",
      "Ferrargunj",
      "Garacharma",
      "Prothrapur",
    ],
    chandigarh: [
      "Chandigarh",
      "Panchkula",
      "Mohali",
      "Zirakpur",
      "Derabassi",
      "Kharar",
      "Kurali",
      "Rajpura",
      "Banur",
      "Lalru",
      "Dera Bassi",
      "Morinda",
      "Dhakoli",
      "Mullanpur",
      "New Chandigarh",
      "Manimajra",
      "Burail",
      "Maloya",
      "Dhanas",
      "Hallomajra",
    ],
    "dadra-nagar-haveli-daman-diu": [
      "Daman",
      "Diu",
      "Silvassa",
      "Naroli",
      "Rampore",
      "Dudhani",
      "Samarvarni",
      "Khanvel",
      "Vasona",
      "Amli",
      "Rudana",
      "Velugam",
      "Masat",
      "Zari",
      "Bedpa",
      "Dabhel",
      "Moti Daman",
      "Nani Daman",
      "Magarvada",
      "Bhimpore",
    ],
    delhi: [
      "New Delhi",
      "Delhi",
      "North Delhi",
      "South Delhi",
      "East Delhi",
      "West Delhi",
      "Central Delhi",
      "North East Delhi",
      "North West Delhi",
      "South East Delhi",
      "South West Delhi",
      "Shahdara",
      "Dwarka",
      "Rohini",
      "Janakpuri",
      "Lajpat Nagar",
      "Karol Bagh",
      "Connaught Place",
      "Chandni Chowk",
      "Paharganj",
      "Sarojini Nagar",
      "Khan Market",
      "Hauz Khas",
      "Vasant Kunj",
      "Mayur Vihar",
      "Preet Vihar",
      "Laxmi Nagar",
      "Tilak Nagar",
      "Rajouri Garden",
      "Pitampura",
    ],
    "jammu-kashmir": [
      "Srinagar",
      "Jammu",
      "Baramulla",
      "Anantnag",
      "Sopore",
      "KathuaKupwara",
      "Handwara",
      "Punch",
      "Rajouri",
      "Udhampur",
      "Kathua",
      "Samba",
      "Reasi",
      "Ramban",
      "Kishtwar",
      "Doda",
      "Banihal",
      "Qazigund",
      "Bijbehara",
      "Pulwama",
      "Shopian",
      "Kulgam",
      "Ganderbal",
      "Bandipora",
      "Gurez",
      "Tangmarg",
      "Gulmarg",
      "Pahalgam",
      "Sonamarg",
      "Leh",
      "Kargil",
    ],
    ladakh: [
      "Leh",
      "Kargil",
      "Diskit",
      "Nubra",
      "Turtuk",
      "Panamik",
      "Hunder",
      "Sumur",
      "Khardung",
      "Tangtse",
      "Durbuk",
      "Shyok",
      "Chushul",
      "Nyoma",
      "Hanle",
      "Tso Moriri",
      "Tso Kar",
      "Sarchu",
      "Zanskar",
      "Padum",
    ],
    lakshadweep: [
      "Kavaratti",
      "Agatti",
      "Minicoy",
      "Amini",
      "Androth",
      "Kalpeni",
      "Kadmat",
      "Kiltan",
      "Chetlat",
      "Bitra",
      "Bangaram",
      "Thinnakara",
      "Parali I",
      "Parali II",
      "Suheli Par",
      "Cheriyam",
      "Valiyakara",
      "Tilakkam",
      "Pitti",
      "Katti",
    ],
    puducherry: [
      "Puducherry",
      "Karaikal",
      "Mahe",
      "Yanam",
      "Villianur",
      "Ariyankuppam",
      "Bahour",
      "Nettapakkam",
      "Mannadipet",
      "Thirubuvanai",
      "Ousteri",
      "Seliamedu",
      "Pillaichavadi",
      "Murungapakkam",
      "Kirumampakkam",
      "Embalam",
      "Korkadu",
      "Keezhaiyur",
      "Mailam",
      "Bahour",
    ],
  };

  React.useEffect(() => {
    if (!stateValue || !cityValue || cityValue.length < 1) {
      setFilteredCities([]);
      setShowDropdown(false);
      return;
    }

    const stateCities =
      stateCitiesData[
        stateValue as keyof typeof stateCitiesData
      ] || [];
    const filtered = stateCities
      .filter((city) =>
        city.toLowerCase().includes(cityValue.toLowerCase()),
      )
      .slice(0, 10); // Limit to 10 results for better UX

    setFilteredCities(filtered);
    setShowDropdown(
      filtered.length > 0 && cityValue.length >= 1,
    );
  }, [stateValue, cityValue]);

  const handleCitySelect = (city: string) => {
    onCityChange(city);
    setShowDropdown(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    onCityChange(e.target.value);
  };

  const handleInputFocus = () => {
    if (filteredCities.length > 0 && cityValue.length >= 1) {
      setShowDropdown(true);
    }
  };

  const handleInputBlur = () => {
    // Delay hiding dropdown to allow click on options
    setTimeout(() => setShowDropdown(false), 150);
  };

  return (
    <div className="relative">
      <Input
        placeholder={placeholder}
        value={cityValue}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        disabled={disabled}
        className={className}
        style={{ fontSize: "16px", WebkitAppearance: "none" }}
        autoComplete="address-level2"
      />

      {showDropdown && filteredCities.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white border-2 border-gray-200 rounded-2xl shadow-lg max-h-60 overflow-y-auto">
          {filteredCities.map((city, index) => (
            <button
              key={`${city}-${index}`}
              type="button"
              onClick={() => handleCitySelect(city)}
              className={`w-full text-left px-4 ${screenInfo.isVerySmall ? "py-2" : "py-3"} hover:bg-pink-50 focus:bg-pink-50 focus:outline-none transition-colors duration-150 ${
                index === 0 ? "rounded-t-2xl" : ""
              } ${
                index === filteredCities.length - 1
                  ? "rounded-b-2xl"
                  : "border-b border-gray-100"
              } touch-target`}
            >
              <span
                className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black font-medium`}
              >
                {city}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// KYC Step 2 - Shipping Address
const KYCStep2 = ({
  onNext,
  onBack,
  formData,
  updateFormData,
}: {
  onNext: () => void;
  onBack: () => void;
  formData: any;
  updateFormData: (data: any) => void;
}) => {
  const [localFormData, setLocalFormData] = useState({
    recipientName: formData.recipientName || "",
    streetAddress: formData.streetAddress || "",
    areaLocality: formData.areaLocality || "",
    cityTown: formData.cityTown || "",
    stateProvince: formData.stateProvince || "",
    postalCode: formData.postalCode || "",
    landmark: formData.landmark || "",
    country: formData.country || "",
    sameAsBilling: formData.sameAsBilling || false,
  });
  const { addToast } = useToast();
  const screenInfo = useMobileDetection();

  // Indian cities data for search
  const indianCities = [
    { value: "mumbai", label: "Mumbai" },
    { value: "delhi", label: "Delhi" },
    { value: "bengaluru", label: "Bengaluru" },
    { value: "hyderabad", label: "Hyderabad" },
    { value: "chennai", label: "Chennai" },
    { value: "kolkata", label: "Kolkata" },
    { value: "pune", label: "Pune" },
    { value: "ahmedabad", label: "Ahmedabad" },
    { value: "jaipur", label: "Jaipur" },
    { value: "surat", label: "Surat" },
    { value: "lucknow", label: "Lucknow" },
    { value: "kanpur", label: "Kanpur" },
    { value: "nagpur", label: "Nagpur" },
    { value: "indore", label: "Indore" },
    { value: "thane", label: "Thane" },
    { value: "bhopal", label: "Bhopal" },
    { value: "visakhapatnam", label: "Visakhapatnam" },
    { value: "pimpri-chinchwad", label: "Pimpri-Chinchwad" },
    { value: "patna", label: "Patna" },
    { value: "vadodara", label: "Vadodara" },
    { value: "ghaziabad", label: "Ghaziabad" },
    { value: "ludhiana", label: "Ludhiana" },
    { value: "agra", label: "Agra" },
    { value: "nashik", label: "Nashik" },
    { value: "faridabad", label: "Faridabad" },
    { value: "meerut", label: "Meerut" },
    { value: "rajkot", label: "Rajkot" },
    { value: "kalyan-dombivli", label: "Kalyan-Dombivli" },
    { value: "vasai-virar", label: "Vasai-Virar" },
    { value: "varanasi", label: "Varanasi" },
    { value: "srinagar", label: "Srinagar" },
    { value: "aurangabad", label: "Aurangabad" },
    { value: "dhanbad", label: "Dhanbad" },
    { value: "amritsar", label: "Amritsar" },
    { value: "navi-mumbai", label: "Navi Mumbai" },
    { value: "allahabad", label: "Allahabad" },
    { value: "ranchi", label: "Ranchi" },
    { value: "howrah", label: "Howrah" },
    { value: "coimbatore", label: "Coimbatore" },
    { value: "jabalpur", label: "Jabalpur" },
    { value: "gwalior", label: "Gwalior" },
    { value: "vijayawada", label: "Vijayawada" },
    { value: "jodhpur", label: "Jodhpur" },
    { value: "madurai", label: "Madurai" },
    { value: "raipur", label: "Raipur" },
    { value: "kota", label: "Kota" },
    { value: "guwahati", label: "Guwahati" },
    { value: "chandigarh", label: "Chandigarh" },
    { value: "solapur", label: "Solapur" },
    { value: "hubli-dharwad", label: "Hubli-Dharwad" },
    { value: "bareilly", label: "Bareilly" },
    { value: "moradabad", label: "Moradabad" },
    { value: "mysore", label: "Mysore" },
    { value: "gurgaon", label: "Gurgaon" },
    { value: "aligarh", label: "Aligarh" },
    { value: "jalandhar", label: "Jalandhar" },
    { value: "tiruchirappalli", label: "Tiruchirappalli" },
    { value: "bhubaneswar", label: "Bhubaneswar" },
    { value: "salem", label: "Salem" },
    { value: "mira-bhayandar", label: "Mira-Bhayandar" },
    { value: "warangal", label: "Warangal" },
    {
      value: "thiruvananthapuram",
      label: "Thiruvananthapuram",
    },
    { value: "guntur", label: "Guntur" },
    { value: "bhiwandi", label: "Bhiwandi" },
    { value: "saharanpur", label: "Saharanpur" },
    { value: "gorakhpur", label: "Gorakhpur" },
    { value: "bikaner", label: "Bikaner" },
    { value: "amravati", label: "Amravati" },
    { value: "noida", label: "Noida" },
    { value: "jamshedpur", label: "Jamshedpur" },
    { value: "bhilai", label: "Bhilai" },
    { value: "cuttack", label: "Cuttack" },
    { value: "firozabad", label: "Firozabad" },
    { value: "kochi", label: "Kochi" },
    { value: "nellore", label: "Nellore" },
    { value: "bhavnagar", label: "Bhavnagar" },
    { value: "dehradun", label: "Dehradun" },
    { value: "durgapur", label: "Durgapur" },
    { value: "asansol", label: "Asansol" },
    { value: "rourkela", label: "Rourkela" },
    { value: "nanded", label: "Nanded" },
    { value: "kolhapur", label: "Kolhapur" },
    { value: "ajmer", label: "Ajmer" },
    { value: "akola", label: "Akola" },
    { value: "gulbarga", label: "Gulbarga" },
    { value: "jamnagar", label: "Jamnagar" },
    { value: "ujjain", label: "Ujjain" },
    { value: "loni", label: "Loni" },
    { value: "siliguri", label: "Siliguri" },
    { value: "jhansi", label: "Jhansi" },
    { value: "ulhasnagar", label: "Ulhasnagar" },
    { value: "jammu", label: "Jammu" },
    {
      value: "sangli-miraj-kupwad",
      label: "Sangli-Miraj-Kupwad",
    },
    { value: "mangalore", label: "Mangalore" },
    { value: "erode", label: "Erode" },
    { value: "belgaum", label: "Belgaum" },
    { value: "ambattur", label: "Ambattur" },
    { value: "tirunelveli", label: "Tirunelveli" },
    { value: "malegaon", label: "Malegaon" },
    { value: "gaya", label: "Gaya" },
    { value: "jalgaon", label: "Jalgaon" },
    { value: "udaipur", label: "Udaipur" },
    { value: "maheshtala", label: "Maheshtala" },
  ];

  // Indian states and union territories data for search
  const indianStates = [
    { value: "andhra-pradesh", label: "Andhra Pradesh" },
    { value: "arunachal-pradesh", label: "Arunachal Pradesh" },
    { value: "assam", label: "Assam" },
    { value: "bihar", label: "Bihar" },
    { value: "chhattisgarh", label: "Chhattisgarh" },
    { value: "goa", label: "Goa" },
    { value: "gujarat", label: "Gujarat" },
    { value: "haryana", label: "Haryana" },
    { value: "himachal-pradesh", label: "Himachal Pradesh" },
    { value: "jharkhand", label: "Jharkhand" },
    { value: "karnataka", label: "Karnataka" },
    { value: "kerala", label: "Kerala" },
    { value: "madhya-pradesh", label: "Madhya Pradesh" },
    { value: "maharashtra", label: "Maharashtra" },
    { value: "manipur", label: "Manipur" },
    { value: "meghalaya", label: "Meghalaya" },
    { value: "mizoram", label: "Mizoram" },
    { value: "nagaland", label: "Nagaland" },
    { value: "odisha", label: "Odisha" },
    { value: "punjab", label: "Punjab" },
    { value: "rajasthan", label: "Rajasthan" },
    { value: "sikkim", label: "Sikkim" },
    { value: "tamil-nadu", label: "Tamil Nadu" },
    { value: "telangana", label: "Telangana" },
    { value: "tripura", label: "Tripura" },
    { value: "uttar-pradesh", label: "Uttar Pradesh" },
    { value: "uttarakhand", label: "Uttarakhand" },
    { value: "west-bengal", label: "West Bengal" },
    {
      value: "andaman-nicobar",
      label: "Andaman and Nicobar Islands",
    },
    { value: "chandigarh", label: "Chandigarh" },
    {
      value: "dadra-nagar-haveli-daman-diu",
      label: "Dadra and Nagar Haveli and Daman and Diu",
    },
    { value: "delhi", label: "Delhi" },
    { value: "jammu-kashmir", label: "Jammu and Kashmir" },
    { value: "ladakh", label: "Ladakh" },
    { value: "lakshadweep", label: "Lakshadweep" },
    { value: "puducherry", label: "Puducherry" },
  ];

  const steps = [
    {
      title: "Business Info",
      description: "Vendor & Business Details",
    },
    { title: "Address", description: "Shipping Address" },
    {
      title: "Bank Details",
      description: "Payment Information",
    },
  ];

  const validateAndProceed = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Check only mandatory fields (marked with *)
    const requiredFields = [
      { field: "recipientName", label: "Recipient Name" },
      { field: "streetAddress", label: "Street Address" },
      { field: "areaLocality", label: "Area/Locality" },
      { field: "cityTown", label: "City/Town" },
      { field: "stateProvince", label: "State/Province" },
      { field: "postalCode", label: "Postal Code" },
      { field: "landmark", label: "Landmark" },
      { field: "country", label: "Country" },
    ];

    for (const { field, label } of requiredFields) {
      if (
        !localFormData[field as keyof typeof localFormData] ||
        (
          localFormData[
            field as keyof typeof localFormData
          ] as string
        ).trim() === ""
      ) {
        addToast({
          type: "error",
          title: "Required Field Missing",
          description: `Please enter ${label}`,
        });
        return;
      }
    }

    // Validate postal code format only if provided
    if (localFormData.postalCode) {
      const postalCodeRegex = /^[1-9][0-9]{5}$/;
      if (!postalCodeRegex.test(localFormData.postalCode)) {
        addToast({
          type: "error",
          title: "Invalid Postal Code",
          description:
            "Please enter a valid 6-digit postal code",
        });
        return;
      }
    }

    // Update global form data
    updateFormData({
      recipientName: localFormData.recipientName,
      streetAddress: localFormData.streetAddress,
      areaLocality: localFormData.areaLocality,
      cityTown: localFormData.cityTown,
      stateProvince: localFormData.stateProvince,
      postalCode: localFormData.postalCode,
      landmark: localFormData.landmark,
      country: localFormData.country,
      sameAsBilling: localFormData.sameAsBilling,
    });

    addToast({
      type: "success",
      title: "Address Details Saved",
      description: "Proceeding to bank details",
    });
    onNext();
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <StepProgress
            steps={steps}
            currentStep={1}
            className={`${screenInfo.isVerySmall ? "mb-3" : "mb-4"}`}
          />
          <h1
            className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-medium text-black mb-2`}
          >
            Shipping Address Details
          </h1>
          <h2
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-3`}
          >
            Address Information
          </h2>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black leading-relaxed`}
          >
            Please provide your complete shipping address for
            order delivery.
          </p>
        </div>

        <div
          className={`${screenInfo.isVerySmall ? "space-y-3" : "space-y-4"}`}
        >
          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Recipient Name{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter recipient name"
              value={localFormData.recipientName}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  recipientName: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="name"
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Street Address/Building Name{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter street address"
              value={localFormData.streetAddress}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  streetAddress: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="street-address"
            />
          </div>

          {/* Area/Locality Input */}
          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Area / Locality{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter area/locality"
              value={localFormData.areaLocality}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  areaLocality: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="address-level2"
            />
          </div>

          {/* State Dropdown + City Autocomplete */}
          <div className="space-y-4">
            {/* State Dropdown */}
            <div>
              <Label
                className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
              >
                State / Province{" "}
                <span className="text-red-500">*</span>
              </Label>
              <Select
                value={localFormData.stateProvince}
                onValueChange={(value) => {
                  setLocalFormData({
                    ...localFormData,
                    stateProvince: value,
                    cityTown: "", // Clear city when state changes
                  });
                }}
              >
                <SelectTrigger
                  className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
                >
                  <SelectValue placeholder="Select your state" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  <SelectItem value="andhra-pradesh">
                    Andhra Pradesh
                  </SelectItem>
                  <SelectItem value="arunachal-pradesh">
                    Arunachal Pradesh
                  </SelectItem>
                  <SelectItem value="assam">Assam</SelectItem>
                  <SelectItem value="bihar">Bihar</SelectItem>
                  <SelectItem value="chhattisgarh">
                    Chhattisgarh
                  </SelectItem>
                  <SelectItem value="goa">Goa</SelectItem>
                  <SelectItem value="gujarat">
                    Gujarat
                  </SelectItem>
                  <SelectItem value="haryana">
                    Haryana
                  </SelectItem>
                  <SelectItem value="himachal-pradesh">
                    Himachal Pradesh
                  </SelectItem>
                  <SelectItem value="jharkhand">
                    Jharkhand
                  </SelectItem>
                  <SelectItem value="karnataka">
                    Karnataka
                  </SelectItem>
                  <SelectItem value="kerala">Kerala</SelectItem>
                  <SelectItem value="madhya-pradesh">
                    Madhya Pradesh
                  </SelectItem>
                  <SelectItem value="maharashtra">
                    Maharashtra
                  </SelectItem>
                  <SelectItem value="manipur">
                    Manipur
                  </SelectItem>
                  <SelectItem value="meghalaya">
                    Meghalaya
                  </SelectItem>
                  <SelectItem value="mizoram">
                    Mizoram
                  </SelectItem>
                  <SelectItem value="nagaland">
                    Nagaland
                  </SelectItem>
                  <SelectItem value="odisha">Odisha</SelectItem>
                  <SelectItem value="punjab">Punjab</SelectItem>
                  <SelectItem value="rajasthan">
                    Rajasthan
                  </SelectItem>
                  <SelectItem value="sikkim">Sikkim</SelectItem>
                  <SelectItem value="tamil-nadu">
                    Tamil Nadu
                  </SelectItem>
                  <SelectItem value="telangana">
                    Telangana
                  </SelectItem>
                  <SelectItem value="tripura">
                    Tripura
                  </SelectItem>
                  <SelectItem value="uttar-pradesh">
                    Uttar Pradesh
                  </SelectItem>
                  <SelectItem value="uttarakhand">
                    Uttarakhand
                  </SelectItem>
                  <SelectItem value="west-bengal">
                    West Bengal
                  </SelectItem>
                  <SelectItem value="andaman-nicobar">
                    Andaman and Nicobar Islands
                  </SelectItem>
                  <SelectItem value="chandigarh">
                    Chandigarh
                  </SelectItem>
                  <SelectItem value="dadra-nagar-haveli-daman-diu">
                    Dadra and Nagar Haveli and Daman and Diu
                  </SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="jammu-kashmir">
                    Jammu and Kashmir
                  </SelectItem>
                  <SelectItem value="ladakh">Ladakh</SelectItem>
                  <SelectItem value="lakshadweep">
                    Lakshadweep
                  </SelectItem>
                  <SelectItem value="puducherry">
                    Puducherry
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* City Autocomplete with Dropdown - Only enabled after state selection */}
            <div>
              <Label
                className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
              >
                City / Town{" "}
                <span className="text-red-500">*</span>
              </Label>
              <CityAutocomplete
                stateValue={localFormData.stateProvince}
                cityValue={localFormData.cityTown}
                onCityChange={(value) =>
                  setLocalFormData({
                    ...localFormData,
                    cityTown: value,
                  })
                }
                disabled={!localFormData.stateProvince}
                placeholder={
                  localFormData.stateProvince
                    ? "Type city name (e.g., Mumbai, Delhi...)"
                    : "Select state first"
                }
                className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target disabled:opacity-50 disabled:cursor-not-allowed`}
                screenInfo={screenInfo}
              />
              {localFormData.stateProvince &&
                !localFormData.cityTown && (
                  <p
                    className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-gray-500 mt-1 px-1`}
                  >
                    Start typing your city name to see
                    suggestions
                  </p>
                )}
            </div>
          </div>

          {/* Postal Code Input */}
          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Postal / ZIP Code{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              type="tel"
              inputMode="numeric"
              placeholder="Enter postal/zip code"
              value={localFormData.postalCode}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, ""); // Only allow digits
                if (value.length <= 6) {
                  setLocalFormData({
                    ...localFormData,
                    postalCode: value,
                  });
                }
              }}
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="postal-code"
              maxLength={6}
            />
          </div>

          {/* Landmark Input */}
          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Landmark <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter landmark"
              value={localFormData.landmark}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  landmark: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Country <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter country"
              value={localFormData.country}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  country: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="country"
            />
          </div>

          <div className="flex items-center space-x-3 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 p-4 rounded-3xl">
            <Checkbox
              id="sameAsBilling"
              checked={localFormData.sameAsBilling}
              onCheckedChange={(checked) =>
                setLocalFormData({
                  ...localFormData,
                  sameAsBilling: checked as boolean,
                })
              }
              className="border-2 border-gray-300 data-[state=checked]:bg-pink-500 data-[state=checked]:border-pink-500"
            />
            <Label
              htmlFor="sameAsBilling"
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black font-medium leading-relaxed`}
            >
              Billing Address same as Office/Dispatch Address
            </Label>
          </div>

          {!localFormData.sameAsBilling && (
            <div>
              <Label
                className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
              >
                Billing Address
              </Label>
              <div
                className={`mt-2 ${screenInfo.isVerySmall ? "space-y-3" : "space-y-4"}`}
              >
                <div>
                  <Label
                    className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
                  >
                    Billing Recipient Name{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    placeholder="Enter billing recipient name"
                    value={
                      localFormData.billingRecipientName || ""
                    }
                    onChange={(e) =>
                      setLocalFormData({
                        ...localFormData,
                        billingRecipientName: e.target.value,
                      })
                    }
                    className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
                    style={{
                      fontSize: "16px",
                      WebkitAppearance: "none",
                    }}
                    autoComplete="name"
                  />
                </div>

                <div>
                  <Label
                    className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
                  >
                    Billing Street Address/Building Name{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    placeholder="Enter billing street address"
                    value={
                      localFormData.billingStreetAddress || ""
                    }
                    onChange={(e) =>
                      setLocalFormData({
                        ...localFormData,
                        billingStreetAddress: e.target.value,
                      })
                    }
                    className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
                    style={{
                      fontSize: "16px",
                      WebkitAppearance: "none",
                    }}
                    autoComplete="street-address"
                  />
                </div>

                {/* Billing Area/Locality Input */}
                <div>
                  <Label
                    className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
                  >
                    Billing Area / Locality{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    placeholder="Enter billing area/locality"
                    value={
                      localFormData.billingAreaLocality || ""
                    }
                    onChange={(e) =>
                      setLocalFormData({
                        ...localFormData,
                        billingAreaLocality: e.target.value,
                      })
                    }
                    className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
                    style={{
                      fontSize: "16px",
                      WebkitAppearance: "none",
                    }}
                    autoComplete="address-level2"
                  />
                </div>

                {/* Billing State Dropdown + City Autocomplete */}
                <div className="space-y-4">
                  {/* Billing State Dropdown */}
                  <div>
                    <Label
                      className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
                    >
                      Billing State / Province{" "}
                      <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={
                        localFormData.billingStateProvince || ""
                      }
                      onValueChange={(value) => {
                        setLocalFormData({
                          ...localFormData,
                          billingStateProvince: value,
                          billingCityTown: "", // Clear city when state changes
                        });
                      }}
                    >
                      <SelectTrigger
                        className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
                      >
                        <SelectValue placeholder="Select billing state" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60">
                        <SelectItem value="andhra-pradesh">
                          Andhra Pradesh
                        </SelectItem>
                        <SelectItem value="arunachal-pradesh">
                          Arunachal Pradesh
                        </SelectItem>
                        <SelectItem value="assam">
                          Assam
                        </SelectItem>
                        <SelectItem value="bihar">
                          Bihar
                        </SelectItem>
                        <SelectItem value="chhattisgarh">
                          Chhattisgarh
                        </SelectItem>
                        <SelectItem value="goa">Goa</SelectItem>
                        <SelectItem value="gujarat">
                          Gujarat
                        </SelectItem>
                        <SelectItem value="haryana">
                          Haryana
                        </SelectItem>
                        <SelectItem value="himachal-pradesh">
                          Himachal Pradesh
                        </SelectItem>
                        <SelectItem value="jharkhand">
                          Jharkhand
                        </SelectItem>
                        <SelectItem value="karnataka">
                          Karnataka
                        </SelectItem>
                        <SelectItem value="kerala">
                          Kerala
                        </SelectItem>
                        <SelectItem value="madhya-pradesh">
                          Madhya Pradesh
                        </SelectItem>
                        <SelectItem value="maharashtra">
                          Maharashtra
                        </SelectItem>
                        <SelectItem value="manipur">
                          Manipur
                        </SelectItem>
                        <SelectItem value="meghalaya">
                          Meghalaya
                        </SelectItem>
                        <SelectItem value="mizoram">
                          Mizoram
                        </SelectItem>
                        <SelectItem value="nagaland">
                          Nagaland
                        </SelectItem>
                        <SelectItem value="odisha">
                          Odisha
                        </SelectItem>
                        <SelectItem value="punjab">
                          Punjab
                        </SelectItem>
                        <SelectItem value="rajasthan">
                          Rajasthan
                        </SelectItem>
                        <SelectItem value="sikkim">
                          Sikkim
                        </SelectItem>
                        <SelectItem value="tamil-nadu">
                          Tamil Nadu
                        </SelectItem>
                        <SelectItem value="telangana">
                          Telangana
                        </SelectItem>
                        <SelectItem value="tripura">
                          Tripura
                        </SelectItem>
                        <SelectItem value="uttar-pradesh">
                          Uttar Pradesh
                        </SelectItem>
                        <SelectItem value="uttarakhand">
                          Uttarakhand
                        </SelectItem>
                        <SelectItem value="west-bengal">
                          West Bengal
                        </SelectItem>
                        <SelectItem value="andaman-nicobar">
                          Andaman and Nicobar Islands
                        </SelectItem>
                        <SelectItem value="chandigarh">
                          Chandigarh
                        </SelectItem>
                        <SelectItem value="dadra-nagar-haveli-daman-diu">
                          Dadra and Nagar Haveli and Daman and
                          Diu
                        </SelectItem>
                        <SelectItem value="delhi">
                          Delhi
                        </SelectItem>
                        <SelectItem value="jammu-kashmir">
                          Jammu and Kashmir
                        </SelectItem>
                        <SelectItem value="ladakh">
                          Ladakh
                        </SelectItem>
                        <SelectItem value="lakshadweep">
                          Lakshadweep
                        </SelectItem>
                        <SelectItem value="puducherry">
                          Puducherry
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Billing City Autocomplete with Dropdown - Only enabled after state selection */}
                  <div>
                    <Label
                      className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
                    >
                      Billing City / Town{" "}
                      <span className="text-red-500">*</span>
                    </Label>
                    <CityAutocomplete
                      stateValue={
                        localFormData.billingStateProvince || ""
                      }
                      cityValue={
                        localFormData.billingCityTown || ""
                      }
                      onCityChange={(value) =>
                        setLocalFormData({
                          ...localFormData,
                          billingCityTown: value,
                        })
                      }
                      disabled={
                        !localFormData.billingStateProvince
                      }
                      placeholder={
                        localFormData.billingStateProvince
                          ? "Type billing city name..."
                          : "Select billing state first"
                      }
                      className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target disabled:opacity-50 disabled:cursor-not-allowed`}
                      screenInfo={screenInfo}
                    />
                    {localFormData.billingStateProvince &&
                      !localFormData.billingCityTown && (
                        <p
                          className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-gray-500 mt-1 px-1`}
                        >
                          Start typing your billing city name to
                          see suggestions
                        </p>
                      )}
                  </div>
                </div>

                {/* Billing Postal Code Input */}
                <div>
                  <Label
                    className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
                  >
                    Billing Postal / ZIP Code{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    type="tel"
                    inputMode="numeric"
                    placeholder="Enter billing postal/zip code"
                    value={
                      localFormData.billingPostalCode || ""
                    }
                    onChange={(e) => {
                      const value = e.target.value.replace(
                        /\D/g,
                        "",
                      ); // Only allow digits
                      if (value.length <= 6) {
                        setLocalFormData({
                          ...localFormData,
                          billingPostalCode: value,
                        });
                      }
                    }}
                    className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
                    style={{
                      fontSize: "16px",
                      WebkitAppearance: "none",
                    }}
                    autoComplete="postal-code"
                    maxLength={6}
                  />
                </div>

                {/* Billing Landmark Input */}
                <div>
                  <Label
                    className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
                  >
                    Billing Landmark{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    placeholder="Enter billing landmark"
                    value={localFormData.billingLandmark || ""}
                    onChange={(e) =>
                      setLocalFormData({
                        ...localFormData,
                        billingLandmark: e.target.value,
                      })
                    }
                    className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
                    style={{
                      fontSize: "16px",
                      WebkitAppearance: "none",
                    }}
                  />
                </div>

                <div>
                  <Label
                    className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
                  >
                    Billing Country{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    placeholder="Enter billing country"
                    value={localFormData.billingCountry || ""}
                    onChange={(e) =>
                      setLocalFormData({
                        ...localFormData,
                        billingCountry: e.target.value,
                      })
                    }
                    className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
                    style={{
                      fontSize: "16px",
                      WebkitAppearance: "none",
                    }}
                    autoComplete="country"
                  />
                </div>
              </div>
            </div>
          )}

          <Button
            onClick={(e) => {
              e.preventDefault();
              validateAndProceed(e);
            }}
            className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 text-white font-bold rounded-3xl mt-6 shadow-lg transition-all duration-200 touch-target active:scale-95`}
          >
            Continue to Bank Details
          </Button>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// KYC Step 3 - Bank Details
const KYCStep3 = ({
  onNext,
  onBack,
  formData,
  updateFormData,
}: {
  onNext: () => void;
  onBack: () => void;
  formData: any;
  updateFormData: (data: any) => void;
}) => {
  const [localFormData, setLocalFormData] = useState({
    accountHolderName: formData.accountHolderName || "",
    bankName: formData.bankName || "",
    branchName: formData.branchName || "",
    accountNumber: formData.accountNumber || "",
    confirmAccountNumber: formData.confirmAccountNumber || "",
    accountType: formData.accountType || "",
    ifscCode: formData.ifscCode || "",
    upiId: formData.upiId || "",
    gpay: formData.gpay || "",
    phonepe: formData.phonepe || "",
    chequeFile: formData.chequeFile || null,
  });
  const [chequeUploadState, setChequeUploadState] =
    useState<FileUploadState>("idle");
  const { addToast } = useToast();
  const screenInfo = useMobileDetection();

  const steps = [
    {
      title: "Business Info",
      description: "Vendor & Business Details",
    },
    { title: "Address", description: "Shipping Address" },
    {
      title: "Bank Details",
      description: "Payment Information",
    },
  ];

  const handleChequeUpload = (file: File) => {
    if (!file) return;

    setChequeUploadState("uploading");
    setTimeout(() => {
      setChequeUploadState("success");
      setLocalFormData((prev) => ({
        ...prev,
        chequeFile: file as any,
      }));
    }, 2000);
  };

  const validateAndProceed = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Check only mandatory fields (marked with *)
    const requiredFields = [
      {
        field: "accountHolderName",
        label: "Account Holder's Name",
      },
      { field: "bankName", label: "Bank Name" },
      { field: "branchName", label: "Branch Name" },
      { field: "accountNumber", label: "Account Number" },
      {
        field: "confirmAccountNumber",
        label: "Confirm Account Number",
      },
      { field: "accountType", label: "Account Type" },
      { field: "ifscCode", label: "IFSC Code" },
    ];

    for (const { field, label } of requiredFields) {
      if (
        !localFormData[field as keyof typeof localFormData] ||
        (
          localFormData[
            field as keyof typeof localFormData
          ] as string
        ).trim() === ""
      ) {
        addToast({
          type: "error",
          title: "Required Field Missing",
          description: `Please enter ${label}`,
        });
        return;
      }
    }

    // Validate account numbers match
    if (
      localFormData.accountNumber !==
      localFormData.confirmAccountNumber
    ) {
      addToast({
        type: "error",
        title: "Account Numbers Do Not Match",
        description:
          "Please ensure both account numbers are identical",
      });
      return;
    }

    // Validate account number length only if provided (typically 9-18 digits)
    if (localFormData.accountNumber) {
      if (
        localFormData.accountNumber.length < 9 ||
        localFormData.accountNumber.length > 18
      ) {
        addToast({
          type: "error",
          title: "Invalid Account Number",
          description:
            "Account number should be between 9-18 digits",
        });
        return;
      }
    }

    // Validate IFSC code format only if provided
    if (localFormData.ifscCode) {
      const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
      if (
        !ifscRegex.test(localFormData.ifscCode.toUpperCase())
      ) {
        addToast({
          type: "error",
          title: "Invalid IFSC Code",
          description:
            "Please enter a valid IFSC code (e.g., HDFC0001234)",
        });
        return;
      }
    }

    // Update global form data
    updateFormData({
      accountHolderName: localFormData.accountHolderName,
      bankName: localFormData.bankName,
      branchName: localFormData.branchName,
      accountNumber: localFormData.accountNumber,
      confirmAccountNumber: localFormData.confirmAccountNumber,
      accountType: localFormData.accountType,
      ifscCode: localFormData.ifscCode,
      upiId: localFormData.upiId,
      gpay: localFormData.gpay,
      phonepe: localFormData.phonepe,
      chequeFile: localFormData.chequeFile,
    });

    addToast({
      type: "success",
      title: "Bank Details Saved",
      description: "Proceeding to review",
    });
    onNext();
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <StepProgress
            steps={steps}
            currentStep={2}
            className={`${screenInfo.isVerySmall ? "mb-3" : "mb-4"}`}
          />
          <h1
            className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-medium text-black mb-2`}
          >
            Bank & Payment Details
          </h1>
          <h2
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-3`}
          >
            Payment Information
          </h2>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black leading-relaxed`}
          >
            Please provide your bank details for payment
            processing and settlements.
          </p>
        </div>

        <div
          className={`${screenInfo.isVerySmall ? "space-y-3" : "space-y-4"}`}
        >
          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Account Holder's Name{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter Account Holder's Name"
              value={localFormData.accountHolderName}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  accountHolderName: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="name"
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Bank Name <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter Bank Name"
              value={localFormData.bankName}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  bankName: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Branch Name{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter Branch Name"
              value={localFormData.branchName}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  branchName: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Account Number{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter Account Number"
              value={localFormData.accountNumber}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  accountNumber: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Re-Enter Account Number{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Re-Enter Account Number"
              value={localFormData.confirmAccountNumber}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  confirmAccountNumber: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Account Type{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Select
              value={localFormData.accountType}
              onValueChange={(value) =>
                setLocalFormData({
                  ...localFormData,
                  accountType: value,
                })
              }
            >
              <SelectTrigger
                className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              >
                <SelectValue placeholder="Select Account Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="savings">Savings</SelectItem>
                <SelectItem value="current">Current</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              IFSC Code <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter IFSC Code"
              value={localFormData.ifscCode}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  ifscCode: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <h3
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black`}
            >
              Other Payment Methods
            </h3>
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              UPI ID
            </Label>
            <Input
              placeholder="Enter UPI ID"
              value={localFormData.upiId}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  upiId: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              GPAY
            </Label>
            <Input
              placeholder="Enter GPAY Number"
              value={localFormData.gpay}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  gpay: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Enter PHONE PE ID
            </Label>
            <Input
              placeholder="Enter PHONE PE Number"
              value={localFormData.phonepe}
              onChange={(e) =>
                setLocalFormData({
                  ...localFormData,
                  phonepe: e.target.value,
                })
              }
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div>
            <h3
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black ${screenInfo.isVerySmall ? "mb-3" : "mb-4"}`}
            >
              Cancelled Cheque Upload (Optional)
            </h3>
            <FileUpload
              label="Upload Cancelled Cheque"
              description="Upload a cancelled cheque for verification (max 5MB)"
              accept=".pdf,.jpg,.jpeg,.png"
              maxSize={5}
              state={chequeUploadState}
              onFileSelect={handleChequeUpload}
              onFileRemove={() => {
                setChequeUploadState("idle");
                setLocalFormData((prev) => ({
                  ...prev,
                  chequeFile: null,
                }));
              }}
            />
          </div>

          <Button
            onClick={(e) => {
              e.preventDefault();
              validateAndProceed(e);
            }}
            className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 text-white font-bold rounded-3xl mt-6 shadow-lg transition-all duration-200 touch-target active:scale-95`}
          >
            Continue to Review
          </Button>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// Registration Complete Screen
const RegistrationCompleteScreen = ({
  onNext,
}: {
  onNext: () => void;
}) => (
  <div className="relative h-screen w-full max-w-sm mx-auto bg-white overflow-hidden">
    <div className="flex flex-col items-center justify-center h-full px-4 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Registration Complete!
        </h1>
        <p className="text-base text-gray-700 text-center mb-4">
          Your application has been successfully submitted and
          is now under review.
        </p>
        <div className="bg-blue-50 rounded-xl p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">
            What happens next?
          </h3>
          <ul className="text-sm text-blue-800 space-y-1 text-left">
            <li>• Our team will review your documents</li>
            <li>• You'll receive updates via SMS and email</li>
            <li>
              • Approval typically takes 2-3 business days
            </li>
            <li>• You can start selling once approved</li>
          </ul>
        </div>
        <p className="text-sm text-gray-500">
          Application ID:{" "}
          <span className="font-mono font-medium">
            SRF-{Date.now().toString().slice(-6)}
          </span>
        </p>
      </div>

      <div className="w-full space-y-3">
        <Button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            window.location.href =
              "mailto:support@sareeful.com";
          }}
          className="w-full h-12 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold rounded-3xl"
        >
          Contact Support
        </Button>
        <Button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onNext();
          }}
          className="w-full h-12 bg-[#ff5790] hover:bg-[#ff4580] text-black font-bold rounded-3xl"
        >
          Done
        </Button>
      </div>
    </div>
  </div>
);

// Forgot Password Flow
const ForgotPasswordScreen = ({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const { addToast } = useToast();
  const screenInfo = useMobileDetection();

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Validate phone number
    if (!phoneNumber.trim()) {
      addToast({
        type: "error",
        title: "Phone Number Required",
        description: "Please enter your phone number",
      });
      return;
    }

    if (phoneNumber.length < 10) {
      addToast({
        type: "error",
        title: "Invalid Phone Number",
        description:
          "Please enter a valid 10-digit phone number",
      });
      return;
    }

    addToast({
      type: "success",
      title: "OTP Sent",
      description:
        "Please check your phone for the verification code",
    });
    onNext();
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-6" : "mb-8"} pt-8`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-4`}
          >
            Reset Password
          </h1>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black leading-relaxed px-2`}
          >
            Enter your phone number and we'll send you an OTP to
            reset your password
          </p>
        </div>

        {/* Form Section */}
        <div
          className={`${screenInfo.isVerySmall ? "space-y-4" : "space-y-6"} max-w-sm mx-auto px-2`}
        >
          <div>
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Phone Number{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              type="tel"
              inputMode="numeric"
              placeholder="Enter your phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className={`mt-2 ${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target`}
              style={{
                fontSize: "16px",
                WebkitAppearance: "none",
              }}
              autoComplete="tel"
            />
          </div>

          <Button
            onClick={(e) => {
              e.preventDefault();
              handleSubmit(e);
            }}
            className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 text-white font-bold rounded-3xl mt-6 shadow-lg transition-all duration-200 touch-target active:scale-95`}
          >
            Send OTP
          </Button>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// Forgot Password OTP Screen
const ForgotPasswordOTPScreen = ({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(45);
  const [canResend, setCanResend] = useState(false);
  const { addToast } = useToast();
  const screenInfo = useMobileDetection();

  React.useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  // WebOTP API support for auto-filling OTP from SMS
  React.useEffect(() => {
    if ("OTPCredential" in window) {
      const abortController = new AbortController();

      navigator.credentials
        .get({
          otp: { transport: ["sms"] },
          signal: abortController.signal,
        } as any)
        .then((otp: any) => {
          if (otp?.code) {
            const otpCode = otp.code;
            if (
              otpCode &&
              otpCode.length === 6 &&
              /^\d{6}$/.test(otpCode)
            ) {
              const newOtp = otpCode.split("");
              setOtp(newOtp);

              // Show success message
              addToast({
                type: "success",
                title: "OTP Auto-filled",
                description:
                  "OTP has been automatically filled from SMS",
              });

              // Auto-verify after a short delay
              setTimeout(() => {
                handleVerify();
              }, 500);
            }
          }
        })
        .catch((error) => {
          // Ignore errors - this is just a progressive enhancement
          console.log(
            "WebOTP API not available or failed:",
            error,
          );
        });

      return () => {
        abortController.abort();
      };
    }
  }, []);

  // Listen for paste events to auto-fill OTP
  React.useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const pastedData = e.clipboardData?.getData("text");
      if (pastedData && /^\d{6}$/.test(pastedData.trim())) {
        e.preventDefault();
        const otpArray = pastedData.trim().split("");
        setOtp(otpArray);

        addToast({
          type: "success",
          title: "OTP Pasted",
          description: "OTP has been filled from clipboard",
        });

        // Focus the last input after pasting
        setTimeout(() => {
          const lastInput = document.querySelector(
            `input[data-index="5"]`,
          ) as HTMLInputElement;
          if (lastInput) lastInput.focus();
        }, 100);
      }
    };

    // Add paste listener to the document
    document.addEventListener("paste", handlePaste);

    return () => {
      document.removeEventListener("paste", handlePaste);
    };
  }, []);

  const formatTimer = React.useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }, []);

  const handleResend = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Reset timer and clear OTP
    setTimer(45);
    setCanResend(false);
    setOtp(["", "", "", "", "", ""]);

    // Show success toast
    addToast({
      type: "success",
      title: "OTP Resent",
      description:
        "A new OTP has been sent to your registered phone number",
    });

    // Focus on first input
    setTimeout(() => {
      const firstInput = document.querySelector(
        `input[data-index="0"]`,
      ) as HTMLInputElement;
      if (firstInput) firstInput.focus();
    }, 100);
  };

  const handleOtpChange = (index: number, value: string) => {
    // Handle pasting multiple digits
    if (value.length > 1) {
      // If user pastes a 6-digit OTP
      if (/^\d{6}$/.test(value)) {
        const otpArray = value.split("");
        setOtp(otpArray);

        // Focus the last input after pasting
        setTimeout(() => {
          const lastInput = document.querySelector(
            `input[data-index="5"]`,
          ) as HTMLInputElement;
          if (lastInput) lastInput.focus();
        }, 100);
        return;
      }

      // If user pastes remaining digits (e.g., pastes "234567" in second field)
      const remainingDigits = value.slice(0, 6 - index);
      if (/^\d+$/.test(remainingDigits)) {
        const newOtp = [...otp];
        for (
          let i = 0;
          i < remainingDigits.length && index + i < 6;
          i++
        ) {
          newOtp[index + i] = remainingDigits[i];
        }
        setOtp(newOtp);

        // Focus the appropriate next input
        const nextIndex = Math.min(
          index + remainingDigits.length,
          5,
        );
        setTimeout(() => {
          const nextInput = document.querySelector(
            `input[data-index="${nextIndex}"]`,
          ) as HTMLInputElement;
          if (nextInput) nextInput.focus();
        }, 100);
        return;
      }
    }

    // Handle single digit input
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.querySelector(
          `input[data-index="${index + 1}"]`,
        ) as HTMLInputElement;
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.querySelector(
        `input[data-index="${index - 1}"]`,
      ) as HTMLInputElement;
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerify = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Check if all OTP digits are filled
    if (otp.some((digit) => !digit)) {
      addToast({
        type: "error",
        title: "Incomplete OTP",
        description: "Please enter all 6 digits of the OTP",
      });
      return;
    }

    addToast({
      type: "success",
      title: "OTP Verified",
      description: "Proceeding to password reset",
    });
    onNext();
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-6" : "mb-8"} pt-4`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black mb-6`}
          >
            Verify OTP
          </h1>
          <h2
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-3`}
          >
            Enter OTP
          </h2>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black px-2 leading-relaxed`}
          >
            Enter the OTP sent to your phone number
          </p>
        </div>

        {/* OTP Input Section */}
        <div
          className={`flex justify-center gap-2 ${screenInfo.isVerySmall ? "mb-4" : "mb-6"} px-2`}
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              data-index={index}
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete={
                index === 0 ? "one-time-code" : "off"
              }
              maxLength={6}
              value={digit}
              onChange={(e) =>
                handleOtpChange(index, e.target.value)
              }
              onKeyDown={(e) => handleKeyDown(index, e)}
              onFocus={(e) => e.target.select()}
              className={`w-10 ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-xl text-center font-semibold focus:border-pink-400 focus:ring-4 focus:ring-pink-100 focus:outline-none transition-all duration-200 touch-target`}
              style={{
                fontSize: screenInfo.isVerySmall
                  ? "16px"
                  : "18px",
              }}
            />
          ))}
        </div>

        {/* Helper Text */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <p
            className={`${screenInfo.isVerySmall ? "text-xs" : "text-sm"} text-gray-600 px-2`}
          >
            You can paste your 6-digit OTP or it will auto-fill
            from SMS
          </p>
        </div>

        {/* Timer Section */}
        <div
          className={`flex justify-center ${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 px-4 py-3 rounded-3xl">
            <span
              className={`${screenInfo.isVerySmall ? "text-base" : "text-lg"} font-bold text-black`}
            >
              {formatTimer(timer)}
            </span>
          </div>
        </div>

        {/* Resend Section */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-6" : "mb-8"}`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              handleResend(e);
            }}
            disabled={!canResend}
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} touch-target py-2 transition-colors ${canResend ? "text-pink-600 hover:text-pink-700 active:text-pink-800 font-medium" : "text-gray-400"} disabled:cursor-not-allowed`}
          >
            Resend OTP
          </button>
        </div>

        {/* Verify Button */}
        <Button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            handleVerify(e);
          }}
          disabled={otp.some((digit) => !digit)}
          className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold rounded-3xl shadow-lg transition-all duration-200 touch-target active:scale-95`}
        >
          Verify
        </Button>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// Reset Password Screen
const ResetPasswordScreen = ({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) => {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const { addToast } = useToast();
  const screenInfo = useMobileDetection();

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Validate password
    if (!formData.password) {
      addToast({
        type: "error",
        title: "Password Required",
        description: "Please enter a new password",
      });
      return;
    }

    if (formData.password.length < 6) {
      addToast({
        type: "error",
        title: "Password Too Short",
        description:
          "Password must be at least 6 characters long",
      });
      return;
    }

    if (!formData.confirmPassword) {
      addToast({
        type: "error",
        title: "Confirm Password Required",
        description: "Please confirm your new password",
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      addToast({
        type: "error",
        title: "Passwords Do Not Match",
        description:
          "Please ensure both passwords are identical",
      });
      return;
    }

    addToast({
      type: "success",
      title: "Password Reset Successful",
      description: "Your password has been updated",
    });
    onNext();
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`text-center ${screenInfo.isVerySmall ? "mb-6" : "mb-8"} pt-8`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-4`}
          >
            Reset Password
          </h1>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black leading-relaxed px-2`}
          >
            Please enter your new password
          </p>
        </div>

        {/* Form Section */}
        <div
          className={`${screenInfo.isVerySmall ? "space-y-4" : "space-y-6"} max-w-sm mx-auto px-2`}
        >
          <div className="relative">
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              New Password{" "}
              <span className="text-red-500">*</span>
            </Label>
            <div className="relative mt-2">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    password: e.target.value,
                  })
                }
                className={`${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target pr-12`}
                style={{
                  fontSize: "16px",
                  WebkitAppearance: "none",
                }}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowPassword(!showPassword);
                }}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 touch-target"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 text-gray-400" />
                ) : (
                  <Eye className="h-5 w-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>

          <div className="relative">
            <Label
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} font-medium text-black`}
            >
              Confirm Password{" "}
              <span className="text-red-500">*</span>
            </Label>
            <div className="relative mt-2">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm new password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirmPassword: e.target.value,
                  })
                }
                className={`${screenInfo.isVerySmall ? "h-12" : "h-14"} px-4 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl transition-all duration-200 hover:border-pink-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 touch-target pr-12`}
                style={{
                  fontSize: "16px",
                  WebkitAppearance: "none",
                }}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowConfirmPassword(!showConfirmPassword);
                }}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 touch-target"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-5 w-5 text-gray-400" />
                ) : (
                  <Eye className="h-5 w-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              handleSubmit(e);
            }}
            className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 text-white font-bold rounded-3xl mt-6 shadow-lg transition-all duration-200 touch-target active:scale-95`}
          >
            Reset Password
          </Button>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// Terms of Service Screen
const TermsOfServiceScreen = ({
  onBack,
}: {
  onBack: () => void;
}) => {
  const screenInfo = useMobileDetection();

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-2`}
          >
            Terms of Service
          </h1>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-600 leading-relaxed`}
          >
            Please read our terms of service carefully before
            proceeding with registration.
          </p>
        </div>

        <div
          className={`${screenInfo.isVerySmall ? "space-y-4" : "space-y-6"}`}
        >
          {/* Terms of Use */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black mb-3`}
            >
              Terms of Use
            </h2>
            <div
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-700 space-y-3 leading-relaxed overflow-y-auto`}
            >
              <p>
                Welcome to seller.sareeful.com. Sareeful
                provides this site to you subject to the
                following conditions; by visiting
                seller.sareeful.com (the "site" or "platform"),
                you accept the below conditions.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Electronic Communications
              </h3>
              <p>
                When you visit the platform or send e-mails to
                us, you are communicating with us
                electronically. You consent to receive
                communications from us electronically.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Copyright
              </h3>
              <p>
                The compilation of all content on this platform,
                such as text, graphics, logos, data
                compilations, and software, is the property of
                Sareeful or its affiliates and protected by
                Indian copyright laws.
              </p>

              <h3 className="font-semibold text-black mt-4">
                License and Site Access
              </h3>
              <p>
                Sareeful grants you a limited license to access
                and make personal use of this platform. This
                license does not include any resale or
                commercial use of this site or its contents.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Your Activity
              </h3>
              <p>
                You must not use the platform in any way that
                causes, or is likely to cause, the website or
                access to it to be interrupted, damaged or
                impaired in any way. You must use the platform
                for lawful purposes only.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Governing Law
              </h3>
              <p>
                These Terms of Use are governed by the laws of
                India. Any legal proceeding shall be subject to
                the jurisdiction of the courts at Madurai,
                India.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Contact Us
              </h3>
              <p>
                For any questions or comments regarding this
                Platform, please contact us at
                seller@sareeful.com
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 mt-4">
                <h4 className="font-semibold text-blue-900 mb-2">
                  Grievance Redress
                </h4>
                <div className="text-sm text-blue-800">
                  <p>Sareeful Retail India Pt Ltd</p>
                  <p>
                    366, LIG Colony, Anna Nagar, Madurai –
                    625020
                  </p>
                  <p>Phone: +91 – 7339598741</p>
                  <p>Email: seller@sareeful.com</p>
                  <p>Time: Mon – Fri (9:00 – 18:00)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Seller Terms */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black mb-3`}
            >
              Seller Terms & Conditions
            </h2>
            <div
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-700 space-y-3 leading-relaxed overflow-y-auto`}
            >
              <p>
                This Vendor Policy outlines the roles,
                responsibilities, and obligations of sellers on
                the Sareeful marketplace.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Eligibility & Registration
              </h3>
              <p>
                You must be a legally registered entity in India
                with a valid GST number, PAN, and bank account
                details. Sareeful reserves the right to approve,
                reject, or suspend any vendor based on
                compliance and performance.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Product Listings
              </h3>
              <p>
                Vendors must provide accurate product details,
                including descriptions, images, pricing, and
                specifications. Prices must be inclusive of GST
                and other applicable taxes.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Order Fulfilment
              </h3>
              <p>
                Vendors must confirm and dispatch orders within
                24-48 hours. Sareeful will handle shipping
                through authorized courier partners. Products
                must undergo quality checks before dispatch.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Payment & Settlement
              </h3>
              <p>
                Vendor payments are processed 15 working days
                after successful delivery. Payments are
                transferred after deducting applicable charges.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Penalties
              </h3>
              <div className="bg-red-50 border border-red-200 rounded-2xl p-3">
                <div className="text-sm text-red-800 space-y-1">
                  <p>
                    • Late Dispatch: ₹100 per order or 5%
                    deduction
                  </p>
                  <p>
                    • Order Cancellation: ₹200 per order and
                    listing suspension
                  </p>
                  <p>
                    • Poor Packaging: Refund deducted from
                    payout
                  </p>
                  <p>
                    • Stock Issues: Temporary delisting for 7
                    days
                  </p>
                </div>
              </div>

              <h3 className="font-semibold text-black mt-4">
                Legal Compliance
              </h3>
              <p>
                Vendors must comply with Indian e-commerce laws,
                GST regulations, and consumer protection laws.
                Any disputes shall be subject to the exclusive
                jurisdiction of courts in Madurai, Tamil Nadu.
              </p>
            </div>
          </div>

          {/* Authorization Statement */}
          <div className="bg-gradient-to-r from-pink-50 to-blue-50 border-2 border-pink-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-pink-900 mb-3`}
            >
              Communication Authorization
            </h2>
            <div className="bg-white rounded-2xl p-3 border border-pink-300">
              <p
                className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-800 leading-relaxed font-medium`}
              >
                <span className="text-pink-700 font-semibold">
                  Important:
                </span>{" "}
                By proceeding with registration, I authorize{" "}
                <strong>
                  Sareeful Retail India Private Limited
                </strong>{" "}
                & its representatives to contact me with updates
                and notifications via Email/SMS/WhatsApp/Call.
                This will override DND/NDNC.
              </p>
            </div>
          </div>

          {/* Acknowledgment */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-green-900 mb-3`}
            >
              Acknowledgment
            </h2>
            <p
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-green-800 leading-relaxed`}
            >
              By registering as a vendor on Sareeful, you
              acknowledge that you have read, understood, and
              agreed to abide by these Terms and Conditions.
            </p>
          </div>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// Privacy Policy Screen
const PrivacyPolicyScreen = ({
  onBack,
}: {
  onBack: () => void;
}) => {
  const screenInfo = useMobileDetection();

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-2`}
          >
            Privacy Policy
          </h1>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-600 leading-relaxed`}
          >
            Please read our privacy policy to understand how we
            protect your information.
          </p>
        </div>

        <div
          className={`${screenInfo.isVerySmall ? "space-y-4" : "space-y-6"}`}
        >
          {/* Privacy Policy */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black mb-3`}
            >
              Privacy Policy
            </h2>
            <div
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-700 space-y-3 leading-relaxed overflow-y-auto`}
            >
              <p>
                Your privacy matters to us. We collect, use, and
                protect your information to ensure a secure and
                transparent experience on Sareeful.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Information Collection
              </h3>
              <p>
                When you make a transaction or leave comments on
                the site, we collect the data shown in the
                forms, your IP address and browser user agent
                string for spam detection.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Cookies
              </h3>
              <p>
                We use cookies to determine if your browser
                accepts cookies, save login information, and
                screen display choices. Login cookies last for
                two days, and screen options cookies last for a
                year.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Data Usage
              </h3>
              <p>
                We use Google Analytics to understand site usage
                and improve our services. We also engage
                third‑party marketing tools to send promotional
                communications and measure campaign
                effectiveness.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Your Rights
              </h3>
              <p>
                You can request to receive an exported file of
                the personal data we hold about you, or request
                that we erase any personal data we hold about
                you.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Data Protection
              </h3>
              <p>
                We implement appropriate security measures to
                protect your personal information against
                unauthorized access, alteration, disclosure, or
                destruction.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Third-Party Services
              </h3>
              <p>
                We may use third-party service providers to help
                us operate our business and administer
                activities on our behalf. These third parties
                have access to your personal information only to
                perform these tasks and are obligated not to
                disclose or use it for any other purpose.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Data Retention
              </h3>
              <p>
                We retain your personal information only for as
                long as necessary to provide you with our
                services and as described in this Privacy
                Policy.
              </p>

              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-3 mt-4">
                <h4 className="font-semibold text-yellow-900 mb-2">
                  Marketing Communications
                </h4>
                <p className="text-sm text-yellow-800">
                  When you submit your personal information, we
                  reserve the rights to Call, SMS, Email or
                  WhatsApp about our products and offers, even
                  if your number has DND activated.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 mt-4">
                <h4 className="font-semibold text-blue-900 mb-2">
                  Contact for Privacy Concerns
                </h4>
                <div className="text-sm text-blue-800">
                  <p>Sareeful Retail India Pt Ltd</p>
                  <p>
                    366, LIG Colony, Anna Nagar, Madurai –
                    625020
                  </p>
                  <p>Phone: +91 – 7339598741</p>
                  <p>Email: privacy@sareeful.com</p>
                  <p>Time: Mon – Fri (9:00 – 18:00)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// Terms and Conditions Screen (Combined)
const TermsConditionsScreen = ({
  onBack,
}: {
  onBack: () => void;
}) => {
  const screenInfo = useMobileDetection();

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-2`}
          >
            Terms & Conditions
          </h1>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-600 leading-relaxed`}
          >
            Please read our complete terms and conditions before
            proceeding with registration.
          </p>
        </div>

        <div
          className={`${screenInfo.isVerySmall ? "space-y-4" : "space-y-6"}`}
        >
          {/* Terms of Use */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black mb-3`}
            >
              Terms of Use
            </h2>
            <div
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-700 space-y-3 leading-relaxed max-h-64 overflow-y-auto`}
            >
              <p>
                Welcome to seller.sareeful.com. Sareeful
                provides this site to you subject to the
                following conditions; by visiting
                seller.sareeful.com (the "site" or "platform"),
                you accept the below conditions.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Electronic Communications
              </h3>
              <p>
                When you visit the platform or send e-mails to
                us, you are communicating with us
                electronically. You consent to receive
                communications from us electronically.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Copyright
              </h3>
              <p>
                The compilation of all content on this platform,
                such as text, graphics, logos, data
                compilations, and software, is the property of
                Sareeful or its affiliates and protected by
                Indian copyright laws.
              </p>

              <h3 className="font-semibold text-black mt-4">
                License and Site Access
              </h3>
              <p>
                Sareeful grants you a limited license to access
                and make personal use of this platform. This
                license does not include any resale or
                commercial use of this site or its contents.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Your Activity
              </h3>
              <p>
                You must not use the platform in any way that
                causes, or is likely to cause, the website or
                access to it to be interrupted, damaged or
                impaired in any way. You must use the platform
                for lawful purposes only.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Governing Law
              </h3>
              <p>
                These Terms of Use are governed by the laws of
                India. Any legal proceeding shall be subject to
                the jurisdiction of the courts at Madurai,
                India.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Contact Us
              </h3>
              <p>
                For any questions or comments regarding this
                Platform, please contact us at
                seller@sareeful.com
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 mt-4">
                <h4 className="font-semibold text-blue-900 mb-2">
                  Grievance Redress
                </h4>
                <div className="text-sm text-blue-800">
                  <p>Sareeful Retail India Pt Ltd</p>
                  <p>
                    366, LIG Colony, Anna Nagar, Madurai –
                    625020
                  </p>
                  <p>Phone: +91 – 7339598741</p>
                  <p>Email: seller@sareeful.com</p>
                  <p>Time: Mon – Fri (9:00 – 18:00)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Policy */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black mb-3`}
            >
              Privacy Policy
            </h2>
            <div
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-700 space-y-3 leading-relaxed max-h-64 overflow-y-auto`}
            >
              <p>
                Your privacy matters to us. We collect, use, and
                protect your information to ensure a secure and
                transparent experience on Sareeful.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Information Collection
              </h3>
              <p>
                When you make a transaction or leave comments on
                the site, we collect the data shown in the
                forms, your IP address and browser user agent
                string for spam detection.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Cookies
              </h3>
              <p>
                We use cookies to determine if your browser
                accepts cookies, save login information, and
                screen display choices. Login cookies last for
                two days, and screen options cookies last for a
                year.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Data Usage
              </h3>
              <p>
                We use Google Analytics to understand site usage
                and improve our services. We also engage
                third‑party marketing tools to send promotional
                communications and measure campaign
                effectiveness.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Your Rights
              </h3>
              <p>
                You can request to receive an exported file of
                the personal data we hold about you, or request
                that we erase any personal data we hold about
                you.
              </p>

              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-3 mt-4">
                <h4 className="font-semibold text-yellow-900 mb-2">
                  Marketing Communications
                </h4>
                <p className="text-sm text-yellow-800">
                  When you submit your personal information, we
                  reserve the rights to Call, SMS, Email or
                  WhatsApp about our products and offers, even
                  if your number has DND activated.
                </p>
              </div>
            </div>
          </div>

          {/* Seller Terms */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-black mb-3`}
            >
              Seller Terms & Conditions
            </h2>
            <div
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-700 space-y-3 leading-relaxed max-h-64 overflow-y-auto`}
            >
              <p>
                This Vendor Policy outlines the roles,
                responsibilities, and obligations of sellers on
                the Sareeful marketplace.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Eligibility & Registration
              </h3>
              <p>
                You must be a legally registered entity in India
                with a valid GST number, PAN, and bank account
                details. Sareeful reserves the right to approve,
                reject, or suspend any vendor based on
                compliance and performance.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Product Listings
              </h3>
              <p>
                Vendors must provide accurate product details,
                including descriptions, images, pricing, and
                specifications. Prices must be inclusive of GST
                and other applicable taxes.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Order Fulfilment
              </h3>
              <p>
                Vendors must confirm and dispatch orders within
                24-48 hours. Sareeful will handle shipping
                through authorized courier partners. Products
                must undergo quality checks before dispatch.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Payment & Settlement
              </h3>
              <p>
                Vendor payments are processed 15 working days
                after successful delivery. Payments are
                transferred after deducting applicable charges.
              </p>

              <h3 className="font-semibold text-black mt-4">
                Penalties
              </h3>
              <div className="bg-red-50 border border-red-200 rounded-2xl p-3">
                <div className="text-sm text-red-800 space-y-1">
                  <p>
                    • Late Dispatch: ₹100 per order or 5%
                    deduction
                  </p>
                  <p>
                    • Order Cancellation: ₹200 per order and
                    listing suspension
                  </p>
                  <p>
                    • Poor Packaging: Refund deducted from
                    payout
                  </p>
                  <p>
                    • Stock Issues: Temporary delisting for 7
                    days
                  </p>
                </div>
              </div>

              <h3 className="font-semibold text-black mt-4">
                Legal Compliance
              </h3>
              <p>
                Vendors must comply with Indian e-commerce laws,
                GST regulations, and consumer protection laws.
                Any disputes shall be subject to the exclusive
                jurisdiction of courts in Madurai, Tamil Nadu.
              </p>
            </div>
          </div>

          {/* Authorization Statement */}
          <div className="bg-gradient-to-r from-pink-50 to-blue-50 border-2 border-pink-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-pink-900 mb-3`}
            >
              Communication Authorization
            </h2>
            <div className="bg-white rounded-2xl p-3 border border-pink-300">
              <p
                className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-gray-800 leading-relaxed font-medium`}
              >
                <span className="text-pink-700 font-semibold">
                  Important:
                </span>{" "}
                By proceeding with registration, I authorize{" "}
                <strong>
                  Sareeful Retail India Private Limited
                </strong>{" "}
                & its representatives to contact me with updates
                and notifications via Email/SMS/WhatsApp/Call.
                This will override DND/NDNC.
              </p>
            </div>
          </div>

          {/* Acknowledgment */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-3xl p-4">
            <h2
              className={`${screenInfo.isVerySmall ? "text-lg" : "text-xl"} font-bold text-green-900 mb-3`}
            >
              Acknowledgment
            </h2>
            <p
              className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-green-800 leading-relaxed`}
            >
              By registering as a vendor on Sareeful, you
              acknowledge that you have read, understood, and
              agreed to abide by these Terms and Conditions.
            </p>
          </div>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// Review & Confirm Screen
const ReviewConfirmScreen = ({
  onNext,
  onBack,
  onViewTerms,
  onViewPrivacy,
  formData,
}: {
  onNext: () => void;
  onBack: () => void;
  onViewTerms: () => void;
  onViewPrivacy: () => void;
  formData: any;
}) => {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const screenInfo = useMobileDetection();

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-white overflow-hidden">
      <BubbleBackground />
      <StatusBar />
      <BackButton onClick={onBack} />

      <div className="relative z-10 px-4 pt-16 pb-6 safe-area-left safe-area-right overflow-y-auto">
        {/* Header Section */}
        <div
          className={`${screenInfo.isVerySmall ? "mb-4" : "mb-6"}`}
        >
          <h1
            className={`${screenInfo.isVerySmall ? "text-xl" : "text-2xl"} font-bold text-black mb-4`}
          >
            Review & Confirm
          </h1>
          <p
            className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black leading-relaxed`}
          >
            Please review your information carefully before
            submitting your application.
          </p>
        </div>

        <div
          className={`${screenInfo.isVerySmall ? "space-y-4" : "space-y-6"}`}
        >
          {/* Business Information */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl p-4">
            <div className="flex items-center mb-3">
              <FileText className="h-5 w-5 text-gray-600 mr-2" />
              <h3 className="font-semibold text-black">
                Business Information
              </h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Business Name:
                </span>
                <span className="text-black">
                  {formData.businessName || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Owner Name:
                </span>
                <span className="text-black">
                  {formData.ownerName || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Business Type:
                </span>
                <span className="text-black capitalize">
                  {formData.businessType || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  PAN Number:
                </span>
                <span className="text-black">
                  {formData.panNumber || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  GST Number:
                </span>
                <span className="text-black">
                  {formData.gstNumber || "Not provided"}
                </span>
              </div>
              {formData.udyamNumber && (
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    UDYAM Number:
                  </span>
                  <span className="text-black">
                    {formData.udyamNumber}
                  </span>
                </div>
              )}
              {formData.msmeNumber && (
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    MSME Number:
                  </span>
                  <span className="text-black">
                    {formData.msmeNumber}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Address Information */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl p-4">
            <div className="flex items-center mb-3">
              <Shield className="h-5 w-5 text-gray-600 mr-2" />
              <h3 className="font-semibold text-black">
                Address Information
              </h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Recipient Name:
                </span>
                <span className="text-black">
                  {formData.recipientName || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Street Address:
                </span>
                <span className="text-black">
                  {formData.streetAddress || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Area/Locality:
                </span>
                <span className="text-black">
                  {formData.areaLocality || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">City:</span>
                <span className="text-black capitalize">
                  {formData.cityTown || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">State:</span>
                <span className="text-black capitalize">
                  {formData.stateProvince?.replace("-", " ") ||
                    "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Postal Code:
                </span>
                <span className="text-black">
                  {formData.postalCode || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Landmark:</span>
                <span className="text-black">
                  {formData.landmark || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Country:</span>
                <span className="text-black">
                  {formData.country || "Not provided"}
                </span>
              </div>
            </div>
          </div>

          {/* Bank Information */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-3xl p-4">
            <div className="flex items-center mb-3">
              <CreditCard className="h-5 w-5 text-gray-600 mr-2" />
              <h3 className="font-semibold text-black">
                Bank Information
              </h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Account Holder:
                </span>
                <span className="text-black">
                  {formData.accountHolderName || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Bank Name:
                </span>
                <span className="text-black">
                  {formData.bankName || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Branch Name:
                </span>
                <span className="text-black">
                  {formData.branchName || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Account Number:
                </span>
                <span className="text-black">
                  {formData.accountNumber
                    ? `****${formData.accountNumber.slice(-4)}`
                    : "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Account Type:
                </span>
                <span className="text-black capitalize">
                  {formData.accountType || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  IFSC Code:
                </span>
                <span className="text-black">
                  {formData.ifscCode || "Not provided"}
                </span>
              </div>
              {formData.upiId && (
                <div className="flex justify-between">
                  <span className="text-gray-600">UPI ID:</span>
                  <span className="text-black">
                    {formData.upiId}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="bg-white border-2 border-gray-200 rounded-3xl p-4">
            <div className="flex items-start space-x-3">
              <Checkbox
                id="confirm"
                checked={isConfirmed}
                onCheckedChange={(checked) =>
                  setIsConfirmed(checked as boolean)
                }
                className="mt-1 border-2 border-pink-300 data-[state=checked]:bg-pink-500 data-[state=checked]:border-pink-500"
              />
              <Label
                htmlFor="confirm"
                className={`${screenInfo.isVerySmall ? "text-sm" : "text-base"} text-black leading-relaxed font-medium`}
              >
                I confirm that all the information provided is
                accurate and I agree to the{" "}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onViewTerms();
                  }}
                  className="text-pink-600 underline font-semibold hover:text-pink-700 active:text-pink-800 transition-colors"
                >
                  Terms of Service
                </button>{" "}
                and{" "}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onViewPrivacy();
                  }}
                  className="text-pink-600 underline font-semibold hover:text-pink-700 active:text-pink-800 transition-colors"
                >
                  Privacy Policy
                </button>
                .
              </Label>
            </div>
          </div>

          <Button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onNext();
            }}
            disabled={!isConfirmed}
            className={`w-full ${screenInfo.isVerySmall ? "h-12" : "h-14"} bg-black hover:bg-gray-800 active:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold rounded-3xl mt-6 shadow-lg transition-all duration-200 touch-target active:scale-95`}
          >
            Submit Application
          </Button>
        </div>

        {/* Bottom spacing for safe scrolling */}
        <div className="h-8" />
      </div>
    </div>
  );
};

// Mobile compatibility hook
const useMobileDetection = () => {
  const [screenInfo, setScreenInfo] = useState({
    width:
      typeof window !== "undefined" ? window.innerWidth : 375,
    height:
      typeof window !== "undefined" ? window.innerHeight : 667,
    isVerySmall: false,
    isLandscape: false,
    hasNotch: false,
  });

  React.useEffect(() => {
    const updateScreenInfo = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isLandscape = width > height;
      const isVerySmall = width <= 320;

      // Detect potential notch/safe area
      const hasNotch =
        (window.CSS &&
          window.CSS.supports &&
          window.CSS.supports("padding", "max(0px)")) ||
        false;

      setScreenInfo({
        width,
        height,
        isVerySmall,
        isLandscape,
        hasNotch,
      });
    };

    updateScreenInfo();
    window.addEventListener("resize", updateScreenInfo);
    window.addEventListener(
      "orientationchange",
      updateScreenInfo,
    );

    return () => {
      window.removeEventListener("resize", updateScreenInfo);
      window.removeEventListener(
        "orientationchange",
        updateScreenInfo,
      );
    };
  }, []);

  return screenInfo;
};

// Main App Component
const AppContent = () => {
  const [currentScreen, setCurrentScreen] = useState("welcome");
  const screenInfo = useMobileDetection();
  const [globalFormData, setGlobalFormData] = useState({
    // Create Account
    email: "",
    name: "",
    mobile: "",
    password: "",
    confirmPassword: "",

    // Business Information
    businessName: "",
    ownerName: "",
    businessType: "",
    panNumber: "",
    gstNumber: "",
    udyamNumber: "",
    msmeNumber: "",
    documents: null,

    // Address Information
    recipientName: "",
    streetAddress: "",
    areaLocality: "",
    cityTown: "",
    stateProvince: "",
    postalCode: "",
    landmark: "",
    country: "",
    sameAsBilling: false,

    // Bank Details
    accountHolderName: "",
    bankName: "",
    branchName: "",
    accountNumber: "",
    confirmAccountNumber: "",
    accountType: "",
    ifscCode: "",
    upiId: "",
    gpay: "",
    phonepe: "",
    chequeFile: null,
  });

  const updateFormData = (newData: any) => {
    setGlobalFormData((prev) => ({ ...prev, ...newData }));
  };

  // Debug logging to see current screen (only in development)
  React.useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.log("Current screen:", currentScreen);
    }
  }, [currentScreen]);

  const handleNext = (screen?: string) => {
    if (screen) {
      setCurrentScreen(screen);
      return;
    }

    switch (currentScreen) {
      case "welcome":
        setCurrentScreen("register");
        break;
      case "register":
        setCurrentScreen("otp");
        break;
      case "otp":
        setCurrentScreen("kyc1");
        break;
      case "kyc1":
        setCurrentScreen("kyc2");
        break;
      case "kyc2":
        setCurrentScreen("kyc3");
        break;
      case "kyc3":
        setCurrentScreen("review");
        break;
      case "review":
        setCurrentScreen("complete");
        break;
      case "login":
        setCurrentScreen("welcome");
        break;
      case "forgot-password":
        setCurrentScreen("forgot-otp");
        break;
      case "forgot-otp":
        setCurrentScreen("reset-password");
        break;
      case "reset-password":
        setCurrentScreen("login");
        break;
      case "complete":
        setCurrentScreen("welcome");
        break;
      case "state-city-demo":
        setCurrentScreen("welcome");
        break;
      case "terms":
        setCurrentScreen("welcome");
        break;
      case "terms-service":
        setCurrentScreen("welcome");
        break;
      case "privacy-policy":
        setCurrentScreen("welcome");
        break;
      default:
        setCurrentScreen("welcome");
    }
  };

  const handleBack = () => {
    switch (currentScreen) {
      case "register":
        setCurrentScreen("welcome");
        break;
      case "login":
        setCurrentScreen("welcome");
        break;
      case "otp":
        setCurrentScreen("register");
        break;
      case "kyc1":
        setCurrentScreen("otp");
        break;
      case "kyc2":
        setCurrentScreen("kyc1");
        break;
      case "kyc3":
        setCurrentScreen("kyc2");
        break;
      case "review":
        setCurrentScreen("kyc3");
        break;
      case "forgot-password":
        setCurrentScreen("login");
        break;
      case "forgot-otp":
        setCurrentScreen("forgot-password");
        break;
      case "reset-password":
        setCurrentScreen("forgot-otp");
        break;
      case "state-city-demo":
        setCurrentScreen("welcome");
        break;
      case "terms":
        setCurrentScreen("welcome");
        break;
      case "terms-service":
        setCurrentScreen("welcome");
        break;
      case "privacy-policy":
        setCurrentScreen("welcome");
        break;
      default:
        setCurrentScreen("welcome");
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "welcome":
        return <WelcomeScreen onNext={handleNext} />;
      case "login":
        return (
          <LoginScreen
            onNext={(screen) =>
              screen ? setCurrentScreen(screen) : handleNext()
            }
            onBack={handleBack}
          />
        );
      case "register":
        return (
          <CreateAccountScreen
            onNext={handleNext}
            onBack={handleBack}
            formData={globalFormData}
            updateFormData={updateFormData}
          />
        );
      case "otp":
        return (
          <OTPScreen onNext={handleNext} onBack={handleBack} />
        );
      case "kyc1":
        return (
          <KYCStep1
            onNext={handleNext}
            onBack={handleBack}
            formData={globalFormData}
            updateFormData={updateFormData}
          />
        );
      case "kyc2":
        return (
          <KYCStep2
            onNext={handleNext}
            onBack={handleBack}
            formData={globalFormData}
            updateFormData={updateFormData}
          />
        );
      case "kyc3":
        return (
          <KYCStep3
            onNext={handleNext}
            onBack={handleBack}
            formData={globalFormData}
            updateFormData={updateFormData}
          />
        );
      case "review":
        return (
          <ReviewConfirmScreen
            onNext={handleNext}
            onBack={handleBack}
            onViewTerms={() =>
              setCurrentScreen("terms-service")
            }
            onViewPrivacy={() =>
              setCurrentScreen("privacy-policy")
            }
            formData={globalFormData}
          />
        );
      case "terms":
        return <TermsConditionsScreen onBack={handleBack} />;
      case "terms-service":
        return <TermsOfServiceScreen onBack={handleBack} />;
      case "privacy-policy":
        return <PrivacyPolicyScreen onBack={handleBack} />;
      case "complete":
        return (
          <RegistrationCompleteScreen onNext={handleNext} />
        );
      case "forgot-password":
        return (
          <ForgotPasswordScreen
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case "forgot-otp":
        return (
          <ForgotPasswordOTPScreen
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case "reset-password":
        return (
          <ResetPasswordScreen
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case "state-city-demo":
        return <StateCityDemoScreen onBack={handleBack} />;
      default:
        return <WelcomeScreen onNext={handleNext} />;
    }
  };

  return (
    <div
      className={`min-h-screen bg-gray-100 flex items-center justify-center ${
        screenInfo.isVerySmall ? "compact-spacing" : ""
      } ${screenInfo.isLandscape && screenInfo.height <= 500 ? "landscape-compact" : ""}`}
    >
      {/* Debug panel - only show in development */}
      {process.env.NODE_ENV === "development" && (
        <div className="fixed top-2 left-2 bg-black text-white text-xs p-2 z-50 rounded flex gap-2">
          <span>{currentScreen}</span>
          <span className="text-gray-300">
            {screenInfo.width}x{screenInfo.height}
            {screenInfo.isVerySmall && " (small)"}
            {screenInfo.isLandscape && " (landscape)"}
            {screenInfo.hasNotch && " (notch)"}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setCurrentScreen("welcome");
            }}
            className="bg-white text-black px-1 rounded text-xs hover:bg-gray-200"
          >
            Reset
          </button>
        </div>
      )}
      {renderScreen()}
    </div>
  );
};

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}