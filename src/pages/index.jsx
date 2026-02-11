import React, { useEffect, useMemo, useState } from "react";
import Logo from "../components/Logo";
import Step1 from "../components/steps/Steps1";
import Step2 from "../components/steps/Steps2";
import Step3 from "../components/steps/Steps3"

import Button from "../components/Button";
import { isEmail, onlyDigits, yearsDiff } from "../utils/validators";
import { loadForm, saveForm, clearForm } from "../utils/storage";

const initial = {
  firstName: "",
  lastName: "",
  username: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  dob: "",
  profileImage: null,
  profileImageUrl: "",
};

export default function App() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [data, setData] = useState(initial);
  const [touched, setTouched] = useState({});

  const markTouched = (name) => setTouched((p) => ({ ...p, [name]: true }));
  const setField = (name, value) => setData((p) => ({ ...p, [name]: value }));
  const showError = (name) => Boolean(touched[name] && errors[name]);

  // localStorage restore
  useEffect(() => {
    const saved = loadForm();
    if (!saved) return;
    setData((p) => ({ ...p, ...saved, profileImage: null }));
  }, []);

  // localStorage save
  useEffect(() => {
    saveForm({ ...data, profileImage: null });
  }, [data]);

  const errors = useMemo(() => {
    const e = {};

    if (step === 1) {
      if (!data.firstName.trim()) e.firstName = "Нэрээ оруулна уу";
      if (!data.lastName.trim()) e.lastName = "Овгоо оруулна уу.";
      if (!data.username.trim()) e.username = "Хэрэглэгчийн нэрээ оруулна уу";
    }

    if (step === 2) {
      if (!data.email.trim() || !isEmail(data.email))
        e.email = "Зөв мэйл хаяг оруулна уу";

      const phoneDigits = onlyDigits(data.phone);
      if (phoneDigits.length !== 8) e.phone = "8 оронтой дугаар оруулна уу.";

      if (!data.password || data.password.length < 6)
        e.password = "6 оронтой тоо оруулна уу";

      if (!data.confirmPassword) e.confirmPassword = "Нууц үгээ давтан оруулна уу";
      if (data.confirmPassword && data.password !== data.confirmPassword)
        e.confirmPassword = "Нууц үг таарахгүй байна";
    }

    if (step === 3) {
      const age = yearsDiff(data.dob);
      if (!data.dob) e.dob = "Төрсөн огноогоо оруулна уу";
      else if (age < 18) e.dob = "Та 18 ба түүнээс дээш настай байх ёстой.";

      if (!data.profileImageUrl) e.profileImage = "Профайл зургаа оруулна уу";
    }

    return e;
  }, [data, step]);

  const canContinue = useMemo(() => Object.keys(errors).length === 0, [errors]);

  const continueNext = () => {
    if (step === 1) ["firstName", "lastName", "username"].forEach(markTouched);
    if (step === 2) ["email", "phone", "password", "confirmPassword"].forEach(markTouched);
    if (step === 3) ["dob", "profileImage"].forEach(markTouched);

    if (!canContinue) return;

    if (step < 3) setStep((s) => s + 1);
    else {
      setDone(true);
      clearForm();
    }
  };

  const goBack = () => setStep((s) => Math.max(1, s - 1));

  if (done) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-xl mx-auto px-6 py-10">
          <div className="mt-24">
            <Logo />
            <h1 className="mt-6 text-5xl font-extrabold text-slate-900 tracking-tight">
              You're All Set! 🔥
            </h1>
            <p className="mt-4 text-2xl text-slate-400">
              We've received your submission. Thank you!
            </p>

            <div className="mt-10">
              <Button
                variant="ghost"
                onClick={() => {
                  setDone(false);
                  setStep(1);
                  setData(initial);
                  setTouched({});
                }}
              >
                Submit again
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-xl mx-auto px-6 py-10">
        <div className="mt-4">
          <Logo />
          <h1 className="mt-6 text-5xl font-extrabold text-slate-900 tracking-tight">
            Join Us! 😎
          </h1>
          <p className="mt-4 text-2xl text-slate-400">
            Please provide all current information accurately.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {step === 1 ? (
            <Step1
              data={data}
              setField={setField}
              markTouched={markTouched}
              errors={errors}
              showError={showError}
              continueNext={continueNext}
            />
          ) : null}

          {step === 2 ? (
            <Step2
              data={data}
              setField={setField}
              markTouched={markTouched}
              errors={errors}
              showError={showError}
              continueNext={continueNext}
              goBack={goBack}
            />
          ) : null}

          {step === 3 ? (
            <Step3
              data={data}
              setField={setField}
              markTouched={markTouched}
              errors={errors}
              showError={showError}
              continueNext={continueNext}
              goBack={goBack}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}