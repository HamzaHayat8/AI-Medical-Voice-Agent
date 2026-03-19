import React from "react";
import { Button } from "../../common/button";
import { ArrowLeft, Check } from "lucide-react";
import { useRegisterUserMutation } from "../../../features/auth/authApi";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getUseremail } from "../../../features/auth/authSlice";

function Step3({ prevStep, formData }) {
  console.log("form", formData.email);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const handleSubmit = async () => {
    try {
      await registerUser(formData).unwrap();
      dispatch(getUseremail(formData.email));
      toast.success("Registration successful!", {
        duration: 3000,
        position: "top-right",
      });
      navigate("/otp-verification");
    } catch (error) {
      toast.error(error?.data?.message, {
        duration: 3000,
        position: "top-right",
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="border p-4 rounded-lg space-y-2">
        <p>
          <b>Email:</b> {formData.email}
        </p>
        <p>
          <b>Name:</b> {formData.firstName} {formData.lastName}
        </p>
        <p>
          <b>Company:</b> {formData.Company}
        </p>
        <p>
          <b>Role:</b> {formData.role}
        </p>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={prevStep}
          className="flex-1 mt-4 py-6  text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-purple-200"
        >
          <ArrowLeft size={18} strokeWidth={3} /> Back
        </Button>
        <Button
          onClick={handleSubmit}
          className="flex-1 mt-4 py-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-purple-200"
        >
          {isLoading ? "Loading..." : "Confirm"}{" "}
          <Check size={18} strokeWidth={3} />
        </Button>
      </div>
    </div>
  );
}

export default Step3;
