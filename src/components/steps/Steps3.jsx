import React, { useEffect, useRef, useState } from "react";
import BottomBar from "../BottomBar";
import Button from "../Button";
import { formatNiceDate } from "../../utils/validators";

export default function Step3({
  data,
  setField,
  markTouched,
  errors,
  showError,
  continueNext,
  goBack,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  // prevent new tab open on drag-drop
  useEffect(() => {
    const prevent = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("dragover", prevent);
    window.addEventListener("drop", prevent);
    return () => {
      window.removeEventListener("dragover", prevent);
      window.removeEventListener("drop", prevent);
    };
  }, []);

  const handleClicks = () => inputRef.current?.click();

  const handleFiles = (files) => {
    const file = files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    markTouched("profileImage");

    const reader = new FileReader();
    reader.onload = () => {
      setField("profileImageUrl", String(reader.result || ""));
      setField("profileImage", file); 
    };
    reader.readAsDataURL(file);
  };

  const handleChanges = (e) => handleFiles(e.target.files);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const clearImage = (e) => {
    e?.stopPropagation?.();
    setField("profileImage", null);
    setField("profileImageUrl", "");
    markTouched("profileImage");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <>
      {/* Date of birth */}
      <div className="space-y-2">
        <div className="text-lg font-semibold text-slate-800">
          Date of birth <span className="text-red-500">*</span>
        </div>

        <label
          className={`block w-full rounded-xl border px-4 py-4 text-lg bg-white cursor-pointer ${
            showError("dob")
              ? "border-red-500"
              : "border-slate-300 hover:border-slate-400"
          }`}
        >
          <div className="flex items-center justify-center text-slate-800">
            {data.dob ? formatNiceDate(data.dob) : "Select date"}
          </div>
          <input
            type="date"
            value={data.dob}
            onChange={(e) => {
              setField("dob", e.target.value);
              markTouched("dob");
            }}
            className="sr-only"
          />
        </label>

        {showError("dob") ? (
          <div className="text-red-500 text-base">{errors.dob}</div>
        ) : null}
      </div>

      {/* Profile image */}
      <div className="space-y-2">
        <div className="text-lg font-semibold text-slate-800">
          Profile image <span className="text-red-500">*</span>
        </div>

        <div
          onClick={handleClicks}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative w-full h-[180px] rounded-xl cursor-pointer overflow-hidden flex items-center justify-center ${
            isDragging
              ? "border-2 border-dashed border-slate-800 bg-slate-100"
              : showError("profileImage")
              ? "border-2 border-dashed border-red-500 bg-slate-100"
              : "border-2 border-dashed border-slate-300 bg-slate-100"
          }`}
        >
          {!data.profileImageUrl ? (
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-slate-200">
                🖼️
              </div>
              <div className="mt-4 text-xl text-slate-800">
                Browse or Drop Image
              </div>
            </div>
          ) : (
            <>
              <img
                src={data.profileImageImageUrl}
                alt="profile"
                className="w-full h-full object-cover object-center"
              />
              <button
                type="button"
                onClick={clearImage}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center"
              >
                ×
              </button>
            </>
          )}

          <input
            ref={inputRef}
            type="file"
            hidden
            accept="image/*"
            onChange={handleChanges}
          />
        </div>

        {showError("profileImage") ? (
          <div className="text-red-500 text-base">{errors.profileImage}</div>
        ) : null}
      </div>

      <BottomBar
        left={
          <Button variant="ghost" onClick={goBack}>
            <span className="mr-2">‹</span> Back
          </Button>
        }
        right={
          <Button onClick={continueNext}>
            Continue 3/3 <span className="ml-2">›</span>
          </Button>
        }
      />
    </>
  );
}