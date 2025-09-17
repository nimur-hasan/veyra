"use client"; // if you’re using Next.js 13+ with App Router

import { useRive, useStateMachineInput } from "@rive-app/react-canvas";

export default function MyRive({
  src,
  className,
}: {
  src: string;
  className: string;
}) {
  // Load the .riv file
  const { rive, RiveComponent } = useRive({
    src, // put your .riv file in public/animations
    autoplay: true,
    // stateMachines: "State Machine 1", // optional if your file has state machines
  });

  // Optional: control state machine inputs
//   const onClickInput = useStateMachineInput(rive, "State Machine 1", "onClick");

  return (
    <RiveComponent
      className={className}
    //   onClick={() => onClickInput && (onClickInput.value = true)}
    />
  );
}
