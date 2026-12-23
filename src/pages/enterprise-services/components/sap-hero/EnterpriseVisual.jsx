import { forwardRef } from "react";
import campusImg from "../../../../assets/images/sap/enterprise-campus.webp";
import BlueprintLayer from "./BlueprintLayer";
import ConnectivityLayer from "./ConnectivityLayer";

const EnterpriseVisual = forwardRef(function EnterpriseVisual(
  { activeModule, activeTransaction, photoRef, blueprintRef, connectivityRef },
  stageRef
) {
  return (
    <div
      ref={stageRef}
      className="sap-eo-stage"
      data-active-module={activeModule || undefined}
    >
      {/* Layer 0: Subtle ambient daylight shadow pad giving real 3D lift */}
      <div className="sap-eo-ground-shadow" aria-hidden="true" />

      {/* Layer 1: Photorealistic Isometric Enterprise Campus */}
      <div ref={photoRef} className="sap-eo-layer sap-eo-photo-layer">
        <img
          src={campusImg}
          alt="Connected enterprise campus featuring manufacturing facility, warehouse distribution centre, and corporate headquarters"
          width={1344}
          height={756}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="sap-eo-campus-img"
        />
        {/* Cinematic daylight light-sweep across architectural glass and steel */}
        <div className="sap-eo-light-sweep" aria-hidden="true" />
      </div>

      {/* Layer 2: Technical Blueprint Architectural Outlines */}
      <BlueprintLayer ref={blueprintRef} />

      {/* Layer 3: Campus Data Highways, 3D Arcs, Pulses & Motion-Tracked Pins */}
      <ConnectivityLayer
        ref={connectivityRef}
        activeTransaction={activeTransaction}
      />
    </div>
  );
});

export default EnterpriseVisual;
