import React from "react";
import Field from "../Field";
import BottomBar from "../BottomBar";
import Button from "../Button";

export default function Step2({ data, setField, markTouched, errors, showError, continueNext, goBack }) {
  return (
    <>
      <Field
        label="Email"
        required
        placeholder="Your email"
        value={data.email}
        onChange={(e) => {
          setField("email", e.target.value);
          markTouched("email");
        }}
        error={showError("email") ? errors.email : ""}
        type="email"
        autoComplete="email"
      />

      <Field
        label="Phone number"
        required
        placeholder="Your phone number"
        value={data.phone}
        onChange={(e) => {
          setField("phone", e.target.value);
          markTouched("phone");
        }}
        error={showError("phone") ? errors.phone : ""}
        inputMode="numeric"
        autoComplete="tel"
      />

      <Field
        label="Password"
        required
        placeholder="Your password"
        value={data.password}
        onChange={(e) => {
          setField("password", e.target.value);
          markTouched("password");
        }}
        error={showError("password") ? errors.password : ""}
        type="password"
        autoComplete="new-password"
      />

      <Field
        label="Confirm password"
        required
        placeholder="Confirm password"
        value={data.confirmPassword}
        onChange={(e) => {
          setField("confirmPassword", e.target.value);
          markTouched("confirmPassword");
        }}
        error={showError("confirmPassword") ? errors.confirmPassword : ""}
        type="password"
        autoComplete="new-password"
      />

      <BottomBar
        left={
          <Button variant="ghost" onClick={goBack}>
            <span className="mr-2">‹</span> Back
          </Button>
        }
        right={
          <Button onClick={continueNext}>
            Continue 2/3 <span className="ml-2">›</span>
          </Button>
        }
      />
    </>
  );
}