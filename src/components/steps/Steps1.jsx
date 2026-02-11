import React from "react";
import Field from "../Field";
import BottomBar from "../BottomBar";
import Button from "../Button";

export default function Step1({ data, setField, markTouched, errors, showError, continueNext }) {
  return (
    <>
      <Field
        label="First name"
        required
        placeholder="Your first name"
        value={data.firstName}
        onChange={(e) => {
          setField("firstName", e.target.value);
          markTouched("firstName");
        }}
        error={showError("firstName") ? errors.firstName : ""}
        autoComplete="given-name"
      />

      <Field
        label="Last name"
        required
        placeholder="Your last name"
        value={data.lastName}
        onChange={(e) => {
          setField("lastName", e.target.value);
          markTouched("lastName");
        }}
        error={showError("lastName") ? errors.lastName : ""}
        autoComplete="family-name"
      />

      <Field
        label="Username"
        required
        placeholder="Your username"
        value={data.username}
        onChange={(e) => {
          setField("username", e.target.value);
          markTouched("username");
        }}
        error={showError("username") ? errors.username : ""}
        autoComplete="username"
      />

      <BottomBar
        left={<div />}
        right={
          <Button onClick={continueNext}>
            Continue 1/3 <span className="ml-2">›</span>
          </Button>
        }
      />
    </>
  );
}