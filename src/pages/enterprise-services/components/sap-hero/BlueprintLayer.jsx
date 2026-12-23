import { forwardRef } from "react";

const BlueprintLayer = forwardRef(function BlueprintLayer(_props, ref) {
  return (
    <div
      ref={ref}
      className="sap-eo-layer sap-eo-blueprint-layer"
      aria-hidden="true"
    >
      <svg
        className="sap-eo-svg"
        viewBox="0 0 1344 756"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Outer isometric campus road axes */}
        <path
          className="bp-line"
          d="M 105 385 L 620 125 L 1225 365 L 745 695 Z"
          stroke="#8CBBD8"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          opacity="0.7"
        />
        <path
          className="bp-line"
          d="M 275 495 L 870 165"
          stroke="#8CBBD8"
          strokeWidth="1"
          opacity="0.55"
        />
        <path
          className="bp-line"
          d="M 415 190 L 1060 515"
          stroke="#8CBBD8"
          strokeWidth="1"
          opacity="0.55"
        />

        {/* Road roundabouts */}
        <ellipse
          className="bp-line"
          cx="435"
          cy="192"
          rx="42"
          ry="21"
          stroke="#8CBBD8"
          strokeWidth="1.2"
          opacity="0.8"
        />
        <ellipse
          className="bp-line"
          cx="355"
          cy="562"
          rx="44"
          ry="22"
          stroke="#8CBBD8"
          strokeWidth="1.2"
          opacity="0.8"
        />

        {/* Manufacturing Facility foundation & saw-tooth structural bays */}
        <path
          className="bp-line bp-struct"
          d="M 225 362 L 420 262 L 690 388 L 548 492 L 385 430 L 225 362 Z"
          stroke="#0085B5"
          strokeWidth="1.35"
          opacity="0.8"
        />
        <path
          className="bp-line bp-struct"
          d="M 225 362 L 225 398 L 385 466 L 548 522 L 690 422 L 690 388"
          stroke="#8CBBD8"
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          className="bp-line"
          d="M 285 332 L 445 404 M 325 312 L 485 384 M 365 292 L 525 364 M 405 272 L 565 344"
          stroke="#8CBBD8"
          strokeWidth="0.9"
          opacity="0.7"
        />

        {/* Warehouse & Distribution Centre structural blueprint */}
        <path
          className="bp-line bp-struct"
          d="M 575 218 L 845 136 L 998 212 L 732 342 Z"
          stroke="#0085B5"
          strokeWidth="1.35"
          opacity="0.8"
        />
        <path
          className="bp-line bp-struct"
          d="M 575 218 L 575 268 L 732 372 L 998 242 L 998 212"
          stroke="#8CBBD8"
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          className="bp-line"
          d="M 635 200 L 792 312 M 695 182 L 852 282 M 755 164 L 912 252"
          stroke="#8CBBD8"
          strokeWidth="0.85"
          opacity="0.65"
        />

        {/* Corporate Headquarters L-shaped footprint & floor datum lines */}
        <path
          className="bp-line bp-struct"
          d="M 698 462 L 916 346 L 1110 442 L 942 562 L 852 518 L 802 544 Z"
          stroke="#0085B5"
          strokeWidth="1.35"
          opacity="0.85"
        />
        <path
          className="bp-line bp-struct"
          d="M 698 462 L 698 518 L 802 574 L 852 548 L 942 592 L 1110 478 L 1110 442"
          stroke="#8CBBD8"
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          className="bp-line"
          d="M 702 486 L 802 536 L 942 558 L 1106 462"
          stroke="#8CBBD8"
          strokeWidth="0.8"
          opacity="0.6"
        />
      </svg>
    </div>
  );
});

export default BlueprintLayer;
