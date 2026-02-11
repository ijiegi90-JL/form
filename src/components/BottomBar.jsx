import React from "react";

export default function BottomBar({ left, right }) {
  return (
    <div className="pt-10">
      <div className="flex gap-4 items-center">
        {left}
        <div className="flex-1" />
        {right}
      </div>
    </div>
  );
}