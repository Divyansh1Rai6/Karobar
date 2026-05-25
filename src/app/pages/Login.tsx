import { useState } from "react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../components/ui/input-otp";

export function Login() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 10) {
      setStep("otp");
    }
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 6) {
      // Handle OTP verification
      console.log("OTP verified:", otp);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#5b4ef9] to-[#7c6fff] flex items-center justify-center">
            <span className="font-bold text-white text-lg">K</span>
          </div>
          <span className="font-bold text-2xl text-gray-900">KarobarOne</span>
        </Link>

        <Card className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600 mb-8">Login to access your dashboard</p>

          {step === "phone" ? (
            <form onSubmit={handleSendOTP}>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="flex gap-2 mt-2">
                    <div className="flex items-center px-3 border border-gray-300 rounded-md bg-gray-50">
                      <span className="text-gray-700">+91</span>
                    </div>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      maxLength={10}
                      className="flex-1"
                      required
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    We'll send you a one-time password
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  style={{ backgroundColor: '#5b4ef9' }}
                  disabled={phone.length !== 10}
                >
                  Send OTP
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP}>
              <div className="space-y-4">
                <div>
                  <Label>Enter OTP</Label>
                  <p className="text-sm text-gray-600 mb-4">
                    Sent to +91 {phone}
                  </p>
                  <div className="flex justify-center">
                    <InputOTP 
                      maxLength={6} 
                      value={otp} 
                      onChange={setOtp}
                    >
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <button
                      type="button"
                      onClick={() => setStep("phone")}
                      className="text-sm text-gray-600 hover:text-[#5b4ef9]"
                    >
                      Change number
                    </button>
                    <button
                      type="button"
                      className="text-sm text-[#5b4ef9] hover:underline"
                    >
                      Resend OTP
                    </button>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  style={{ backgroundColor: '#5b4ef9' }}
                  disabled={otp.length !== 6}
                >
                  Verify & Login
                </Button>
              </div>
            </form>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <a href="#" className="text-[#5b4ef9] hover:underline">
                Sign up
              </a>
            </p>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <Link to="/" className="text-gray-600 hover:text-[#5b4ef9]">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
