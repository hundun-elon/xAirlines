import React, { useState } from "react";
import {
  Plane,
  Mail,
  Lock,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  MapPin,
  Users,
  Star,
  Globe,
  Compass,
  Cloud,
} from "lucide-react";

export default function AirlineLoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "Email is required";
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    if (!/(?=.*[a-z])/.test(password))
      return "Password must contain a lowercase letter";
    if (!/(?=.*[A-Z])/.test(password))
      return "Password must contain an uppercase letter";
    if (!/(?=.*\d)/.test(password)) return "Password must contain a number";
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error =
        name === "email" ? validateEmail(value) : validatePassword(value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error =
      name === "email" ? validateEmail(value) : validatePassword(value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    setErrors({ email: emailError, password: passwordError });
    setTouched({ email: true, password: true });

    if (!emailError && !passwordError) {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsLoading(false);
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 3000);
      console.log("Form submitted:", formData);
    }
  };

  const isValid = (field) =>
    touched[field] && !errors[field] && formData[field];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div
          className="absolute top-40 right-20 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/2 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="relative w-full max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Column - Animated Advertisement GIF */}
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
              {/* Advertisement Container with animated scene that looks like a GIF */}
              <div className="relative h-[600px] bg-gradient-to-b from-sky-400 via-blue-300 to-blue-500 rounded-2xl overflow-hidden shadow-inner">
                {/* Sun */}
                <div className="absolute top-12 right-12 w-20 h-20 bg-yellow-300 rounded-full shadow-lg animate-pulse"></div>

                {/* Animated Clouds */}
                <div className="absolute top-16 left-10 animate-[slideCloud_20s_linear_infinite]">
                  <Cloud className="w-24 h-24 text-white/80 fill-white/80" />
                </div>
                <div
                  className="absolute top-32 right-20 animate-[slideCloud_25s_linear_infinite]"
                  style={{ animationDelay: "5s" }}
                >
                  <Cloud className="w-20 h-20 text-white/70 fill-white/70" />
                </div>
                <div
                  className="absolute top-48 left-1/3 animate-[slideCloud_30s_linear_infinite]"
                  style={{ animationDelay: "10s" }}
                >
                  <Cloud className="w-28 h-28 text-white/60 fill-white/60" />
                </div>

                {/* Multiple Animated Planes flying across */}
                <div className="absolute top-1/4 left-0 animate-[flyAcross_12s_linear_infinite]">
                  <Plane className="w-16 h-16 text-white drop-shadow-2xl transform -rotate-12" />
                </div>
                <div
                  className="absolute top-1/2 right-0 animate-[flyAcrossReverse_15s_linear_infinite]"
                  style={{ animationDelay: "4s" }}
                >
                  <Plane className="w-12 h-12 text-white/90 drop-shadow-xl transform rotate-12 scale-x-[-1]" />
                </div>
                <div
                  className="absolute top-1/3 left-0 animate-[flyAcross_18s_linear_infinite]"
                  style={{ animationDelay: "8s" }}
                >
                  <Plane className="w-14 h-14 text-white/80 drop-shadow-lg transform -rotate-12" />
                </div>

                {/* Globe Icon rotating */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <Globe
                      className="w-32 h-32 text-white/30 animate-spin"
                      style={{ animationDuration: "20s" }}
                    />
                    <Compass className="w-20 h-20 text-cyan-300 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                  </div>
                </div>

                {/* Destination Cards - Animated */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 via-black/30 to-transparent">
                  <div className="space-y-3">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 transform hover:scale-105 transition-all cursor-pointer animate-[slideUp_1s_ease-out] shadow-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-md">
                          <MapPin className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800 text-lg">
                            Cape Town
                          </h3>
                          <p className="text-sm text-gray-600">
                            Starting from just R 1000
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-blue-600">
                            8h 45m
                          </div>
                          <div className="text-xs text-gray-500">Direct</div>
                        </div>
                      </div>
                    </div>

                    <div
                      className="bg-white/95 backdrop-blur-sm rounded-xl p-4 transform hover:scale-105 transition-all cursor-pointer animate-[slideUp_1s_ease-out] shadow-lg"
                      style={{ animationDelay: "0.2s" }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-green-500 rounded-lg flex items-center justify-center shadow-md">
                          <Globe className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800 text-lg">
                            OR-TAMBO - KING SHAKA
                          </h3>
                          <p className="text-sm text-gray-600">
                            Starting from R600
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-teal-600">
                            1h 20m
                          </div>
                          <div className="text-xs text-gray-500">1 Stop</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Badges - Animated */}
                <div className="absolute top-6 left-6 right-6 flex gap-3">
                  <div className="flex-1 bg-white/95 backdrop-blur-sm rounded-xl p-3 text-center shadow-lg animate-[fadeIn_1s_ease-out]">
                    <Users className="w-7 h-7 mx-auto mb-1 text-blue-600" />
                    <div className="text-2xl font-bold text-gray-800">X+</div>
                    <div className="text-xs text-gray-600">Travelers</div>
                  </div>
                  <div
                    className="flex-1 bg-white/95 backdrop-blur-sm rounded-xl p-3 text-center shadow-lg animate-[fadeIn_1s_ease-out]"
                    style={{ animationDelay: "0.2s" }}
                  >
                    <Star className="w-7 h-7 mx-auto mb-1 text-cyan-600" />
                    <div className="text-2xl font-bold text-gray-800">4.9★</div>
                    <div className="text-xs text-gray-600">Rating</div>
                  </div>
                  <div
                    className="flex-1 bg-white/95 backdrop-blur-sm rounded-xl p-3 text-center shadow-lg animate-[fadeIn_1s_ease-out]"
                    style={{ animationDelay: "0.4s" }}
                  >
                    <MapPin className="w-7 h-7 mx-auto mb-1 text-teal-600" />
                    <div className="text-2xl font-bold text-gray-800">250+</div>
                    <div className="text-xs text-gray-600">Destinations</div>
                  </div>
                </div>
              </div>

              {/* Bottom Marketing Text */}
              <div className="mt-6 text-center animate-[fadeIn_1.5s_ease-out]">
                <h2 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
                  fly with xAirlines
                </h2>
                <p className="text-white/90 text-lg">
                  Your journey to 250+ destinations starts here
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Login Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-white/50">
              {/* Logo & Title */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl mb-4 shadow-lg">
                  <Plane className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                  xAirlines
                </h1>
                <p className="text-gray-600">
                  Welcome back! Sign in to continue
                </p>
              </div>

              {submitSuccess && (
                <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-xl flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-green-800">
                    <div className="font-semibold">Login successful! </div>
                    <div>Redirecting to your dashboard...</div>
                  </div>
                </div>
              )}

              <div className="space-y-5">
                {/* Email Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                        errors.email && touched.email
                          ? "border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50"
                          : isValid("email")
                          ? "border-green-400 focus:border-green-500 focus:ring-green-200 bg-green-50"
                          : "border-gray-200 focus:border-blue-500 focus:ring-blue-200"
                      }`}
                      placeholder="you@example.com"
                    />
                    {isValid("email") && (
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      </div>
                    )}
                  </div>
                  {errors.email && touched.email && (
                    <div className="flex items-start gap-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                        errors.password && touched.password
                          ? "border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50"
                          : isValid("password")
                          ? "border-green-400 focus:border-green-500 focus:ring-green-200 bg-green-50"
                          : "border-gray-200 focus:border-blue-500 focus:ring-blue-200"
                      }`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && touched.password && (
                    <div className="flex items-start gap-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{errors.password}</span>
                    </div>
                  )}
                  {formData.password && !errors.password && (
                    <div className="text-xs text-gray-600 mt-2 space-y-1 bg-blue-50 p-3 rounded-lg border border-blue-100">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            formData.password.length >= 8
                              ? "bg-green-500"
                              : "bg-gray-300"
                          }`}
                        ></div>
                        <span>At least 8 characters</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            /(?=.*[a-z])(?=.*[A-Z])/.test(formData.password)
                              ? "bg-green-500"
                              : "bg-gray-300"
                          }`}
                        ></div>
                        <span>Upper & lowercase letters</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            /(?=.*\d)/.test(formData.password)
                              ? "bg-green-500"
                              : "bg-gray-300"
                          }`}
                        ></div>
                        <span>At least one number</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between pt-2">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
                      Remember me
                    </span>
                  </label>
                  <button
                    type="button"
                    className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold py-4 px-6 rounded-xl hover:shadow-xl hover:from-blue-700 hover:to-cyan-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Signing in...</span>
                    </div>
                  ) : (
                    "Sign In to Your Account"
                  )}
                </button>

                {/* Divider */}
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">
                      New to xAirLines?
                    </span>
                  </div>
                </div>

                {/* Sign Up Link */}
                <button className="w-full border-2 border-blue-200 text-blue-600 font-semibold py-3.5 px-6 rounded-xl hover:bg-blue-50 hover:border-blue-300 transition-all">
                  Create Free Account
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 flex items-center justify-center gap-4 text-white text-sm">
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Secure Login</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>X+ Users</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes flyAcross {
          0% { transform: translateX(-100px) translateY(0) rotate(-12deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(calc(100% + 600px)) translateY(-30px) rotate(-12deg); opacity: 0; }
        }
        @keyframes flyAcrossReverse {
          0% { transform: translateX(100px) translateY(0) rotate(12deg) scaleX(-1); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(calc(-100% - 600px)) translateY(-20px) rotate(12deg) scaleX(-1); opacity: 0; }
        }
        @keyframes slideCloud {
          0% { transform: translateX(-150px); opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% { transform: translateX(calc(100% + 150px)); opacity: 0; }
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
