import { useState } from "react";
import { useSelector } from "react-redux";
import { Button } from "../../components/common/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/common/card";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "../../components/common/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "../../components/common/input-otp";
import { useSetotpMutation } from "../../features/auth/authApi";
import { useNavigate } from "react-router-dom";

export function InputOTPForm() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [setotpApi, { isLoading }] = useSetotpMutation();

  // ✅ get email from redux OR fallback to localStorage
  const registeruser1 = useSelector((state) => state.auth.registeruser);
  const email = registeruser1 || "";

  // ✅ submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (otp.length < 6) {
      alert("Please enter complete OTP");
      return;
    }

    try {
      const res = await setotpApi({ email, otp }).unwrap();

      alert(res.message || "OTP Verified");

      navigate("/login");
    } catch (err) {
      alert(err?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#111827]">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Verify your login</CardTitle>
          <CardDescription>
            Enter the verification code sent to:{" "}
            <span className="font-medium">{email}</span>
          </CardDescription>
        </CardHeader>

        {/* ✅ FORM WRAPPER */}
        <form onSubmit={handleSubmit}>
          <CardContent>
            <Field>
              <div className="flex items-center justify-between">
                <FieldLabel className="text-lg">Verification code</FieldLabel>
              </div>

              {/* ✅ CAPTURE OTP */}
              <InputOTP
                maxLength={6}
                value={otp}
                onChange={(value) => setOtp(value)}
                required
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>

                <InputOTPSeparator />

                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>

              <FieldDescription className="text-sm mt-2">
                <a href="#">I no longer have access to this email address.</a>
              </FieldDescription>
            </Field>
          </CardContent>

          <CardFooter>
            <Field className="w-full">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 mt-4 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold rounded-md"
              >
                {isLoading ? "Verifying..." : "Verify"}
              </Button>

              <div className="text-sm text-muted-foreground mt-6 text-center">
                Having trouble signing in?{" "}
                <a className="underline hover:text-primary">Contact support</a>
              </div>
            </Field>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
