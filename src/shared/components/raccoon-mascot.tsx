export type RaccoonPose = "waving" | "typing" | "thinking" | "talking" | "writing";

type RaccoonMascotProps = {
  pose?: RaccoonPose;
  className?: string;
};

const VIEW_BOX: Record<RaccoonPose, string> = {
  waving: "0 0 64 58",
  typing: "0 0 96 60",
  thinking: "0 0 64 58",
  talking: "0 0 108 58",
  writing: "0 0 64 58",
};

export function RaccoonMascot({ pose = "waving", className }: RaccoonMascotProps) {
  return (
    <svg
      className={`raccoon-mascot${className ? ` ${className}` : ""}`}
      viewBox={VIEW_BOX[pose]}
      aria-hidden="true"
      role="presentation"
      shapeRendering="crispEdges"
    >
      {pose === "waving" && <WavingScene />}
      {pose === "typing" && <TypingScene />}
      {pose === "thinking" && <ThinkingScene />}
      {pose === "talking" && <TalkingScene />}
      {pose === "writing" && <WritingScene />}
    </svg>
  );
}

type EyesProps = {
  alt?: boolean;
};

function Eyes({ alt }: EyesProps) {
  return (
    <g className={`raccoon-eyes${alt ? " raccoon-eyes--alt" : ""}`}>
      <rect className="raccoon-cream" x="6" y="11" width="5" height="4" />
      <rect className="raccoon-cream" x="21" y="11" width="5" height="4" />
      <rect className="raccoon-mask" x="8" y="12" width="2" height="3" />
      <rect className="raccoon-mask" x="23" y="12" width="2" height="3" />
      <rect className="raccoon-cream" x="8" y="12" width="1" height="1" />
      <rect className="raccoon-cream" x="23" y="12" width="1" height="1" />
    </g>
  );
}

function Head({ altEyes }: { altEyes?: boolean }) {
  return (
    <g className="raccoon-head">
      <g className="raccoon-ear raccoon-ear--left">
        <rect className="raccoon-fur-dark" x="3" y="1" width="6" height="4" />
        <rect className="raccoon-cream" x="5" y="2" width="2" height="2" />
      </g>
      <g className="raccoon-ear raccoon-ear--right">
        <rect className="raccoon-fur-dark" x="23" y="1" width="6" height="4" />
        <rect className="raccoon-cream" x="25" y="2" width="2" height="2" />
      </g>
      <rect className="raccoon-fur" x="8" y="3" width="16" height="2" />
      <rect className="raccoon-fur" x="5" y="5" width="22" height="2" />
      <rect className="raccoon-fur" x="3" y="7" width="26" height="11" />
      <rect className="raccoon-fur" x="5" y="18" width="22" height="3" />
      <rect className="raccoon-fur" x="8" y="21" width="16" height="2" />
      <rect className="raccoon-cream" x="1" y="13" width="3" height="5" />
      <rect className="raccoon-cream" x="28" y="13" width="3" height="5" />
      <rect className="raccoon-mask" x="4" y="10" width="24" height="6" />
      <rect className="raccoon-fur" x="15" y="5" width="2" height="7" />
      <rect className="raccoon-cream" x="6" y="8" width="7" height="1" />
      <rect className="raccoon-cream" x="19" y="8" width="7" height="1" />
      <Eyes alt={altEyes} />
      <rect className="raccoon-cream" x="11" y="16" width="10" height="7" />
      <rect className="raccoon-mask" x="14" y="17" width="4" height="3" />
      <rect className="raccoon-mask" x="15" y="21" width="1" height="1" />
      <rect className="raccoon-mask" x="16" y="22" width="2" height="1" />
      <rect className="raccoon-mask" x="18" y="21" width="1" height="1" />
    </g>
  );
}

function Torso() {
  return (
    <g className="raccoon-torso">
      <rect className="raccoon-fur" x="4" y="0" width="14" height="16" />
      <rect className="raccoon-cream" x="7" y="3" width="8" height="11" />
      <rect className="raccoon-scarf" x="4" y="0" width="14" height="2" />
      <rect className="raccoon-scarf" x="14" y="2" width="2" height="5" />
      <rect className="raccoon-scarf" x="15" y="7" width="2" height="1" />
    </g>
  );
}

function Tail() {
  return (
    <g className="raccoon-tail">
      <rect className="raccoon-fur-dark" x="0" y="9" width="4" height="4" />
      <rect className="raccoon-fur" x="3" y="6" width="4" height="4" />
      <rect className="raccoon-fur-dark" x="5" y="3" width="4" height="4" />
      <rect className="raccoon-fur" x="7" y="0" width="3" height="3" />
      <rect className="raccoon-fur-dark" x="9" y="-2" width="3" height="3" />
    </g>
  );
}

function WavingScene() {
  return (
    <>
      <rect className="raccoon-shadow" x="18" y="52" width="28" height="2" />
      <g transform="translate(44 32)">
        <Tail />
      </g>
      <g className="raccoon-idle">
        <g transform="translate(24 34)">
          <Torso />
        </g>
        <g transform="translate(18 8)">
          <Head />
        </g>
        <rect className="raccoon-fur" x="24" y="38" width="4" height="8" />
        <rect className="raccoon-cream" x="23" y="46" width="6" height="3" />
        <rect className="raccoon-fur-dark" x="23" y="46" width="6" height="1" />
        <g className="raccoon-arm-wave">
          <rect className="raccoon-fur" x="42" y="28" width="4" height="12" />
          <rect className="raccoon-cream" x="41" y="25" width="6" height="3" />
          <rect className="raccoon-fur-dark" x="41" y="25" width="6" height="1" />
        </g>
        <rect className="raccoon-accent" x="50" y="22" width="2" height="2" />
        <rect className="raccoon-accent" x="54" y="19" width="1" height="1" />
      </g>
    </>
  );
}

function TypingScene() {
  return (
    <>
      <rect className="raccoon-shadow" x="6" y="56" width="84" height="2" />
      <g transform="translate(64 32)">
        <Tail />
      </g>
      <g className="raccoon-idle">
        <g transform="translate(36 34)">
          <Torso />
        </g>
        <g transform="translate(32 6)">
          <Head />
        </g>
        <rect className="raccoon-fur" x="42" y="36" width="4" height="8" />
        <rect className="raccoon-fur" x="58" y="36" width="4" height="8" />
      </g>
      <g className="raccoon-screen-frame">
        <rect className="raccoon-screen" x="4" y="12" width="34" height="28" />
        <rect className="raccoon-screen-inner" x="7" y="15" width="28" height="22" />
        <rect className="raccoon-code" x="10" y="19" width="18" height="2" />
        <rect className="raccoon-code" x="10" y="24" width="22" height="2" />
        <rect className="raccoon-code-warm" x="10" y="29" width="14" height="2" />
        <rect className="raccoon-cursor" x="24" y="32" width="2" height="3" />
        <rect className="raccoon-screen" x="18" y="40" width="6" height="8" />
        <rect className="raccoon-screen" x="12" y="48" width="18" height="3" />
      </g>
      <rect className="raccoon-screen" x="38" y="49" width="30" height="4" />
      <rect className="raccoon-key" x="40" y="50" width="2" height="2" />
      <rect className="raccoon-key raccoon-key--press" x="44" y="50" width="2" height="2" />
      <rect className="raccoon-key" x="48" y="50" width="2" height="2" />
      <rect className="raccoon-key" x="52" y="50" width="2" height="2" />
      <rect className="raccoon-key raccoon-key--press raccoon-key--press-2" x="56" y="50" width="2" height="2" />
      <rect className="raccoon-key" x="60" y="50" width="2" height="2" />
      <g className="raccoon-paw raccoon-paw--left">
        <rect className="raccoon-cream" x="43" y="45" width="5" height="4" />
        <rect className="raccoon-fur-dark" x="43" y="45" width="5" height="1" />
      </g>
      <g className="raccoon-paw raccoon-paw--right">
        <rect className="raccoon-cream" x="56" y="45" width="5" height="4" />
        <rect className="raccoon-fur-dark" x="56" y="45" width="5" height="1" />
      </g>
      <rect className="raccoon-cream" x="72" y="44" width="7" height="7" />
      <rect className="raccoon-cream" x="79" y="46" width="2" height="3" />
      <rect className="raccoon-mask" x="73" y="45" width="5" height="1" />
      <rect className="raccoon-muted" x="74" y="40" width="1" height="2" />
      <rect className="raccoon-muted" x="76" y="38" width="1" height="2" />
    </>
  );
}

function ThinkingScene() {
  return (
    <>
      <rect className="raccoon-shadow" x="18" y="52" width="28" height="2" />
      <g transform="translate(44 32)">
        <Tail />
      </g>
      <g className="raccoon-idle">
        <g transform="translate(24 34)">
          <Torso />
        </g>
        <g transform="translate(18 8)">
          <Head />
        </g>
        <rect className="raccoon-fur" x="24" y="38" width="4" height="8" />
        <rect className="raccoon-cream" x="23" y="46" width="6" height="3" />
        <rect className="raccoon-fur-dark" x="23" y="46" width="6" height="1" />
        <g className="raccoon-think-arm">
          <rect className="raccoon-fur" x="42" y="34" width="4" height="8" />
          <rect className="raccoon-fur" x="34" y="31" width="9" height="3" />
          <rect className="raccoon-cream" x="31" y="29" width="4" height="4" />
        </g>
      </g>
      <g className="raccoon-thought">
        <rect className="raccoon-cream" x="46" y="6" width="4" height="4" />
        <rect className="raccoon-cream" x="50" y="8" width="3" height="2" />
        <rect className="raccoon-cream" x="51" y="1" width="11" height="8" />
        <rect className="raccoon-bubble-dot" x="53" y="4" width="1" height="2" />
        <rect className="raccoon-bubble-dot raccoon-bubble-dot--2" x="56" y="4" width="1" height="2" />
        <rect className="raccoon-bubble-dot raccoon-bubble-dot--3" x="59" y="4" width="1" height="2" />
      </g>
    </>
  );
}

function TalkingScene() {
  return (
    <>
      <rect className="raccoon-shadow" x="4" y="52" width="100" height="2" />
      <g className="raccoon-idle">
        <g transform="translate(34 32)">
          <Tail />
        </g>
        <g transform="translate(16 34)">
          <Torso />
        </g>
        <g transform="translate(10 8)">
          <Head />
        </g>
        <rect className="raccoon-fur" x="16" y="38" width="4" height="8" />
        <rect className="raccoon-cream" x="15" y="46" width="6" height="3" />
        <rect className="raccoon-fur-dark" x="15" y="46" width="6" height="1" />
        <g className="raccoon-arm-wave">
          <rect className="raccoon-fur" x="34" y="28" width="4" height="12" />
          <rect className="raccoon-cream" x="33" y="25" width="6" height="3" />
          <rect className="raccoon-fur-dark" x="33" y="25" width="6" height="1" />
        </g>
      </g>
      <g transform="translate(98 0) scale(-1 1)">
        <g className="raccoon-idle raccoon-idle--alt">
          <g transform="translate(34 32)">
            <Tail />
          </g>
          <g transform="translate(16 34)">
            <Torso />
          </g>
          <g transform="translate(10 8)">
            <Head altEyes />
          </g>
          <rect className="raccoon-fur" x="16" y="38" width="4" height="8" />
          <rect className="raccoon-cream" x="15" y="46" width="6" height="3" />
          <rect className="raccoon-fur-dark" x="15" y="46" width="6" height="1" />
          <rect className="raccoon-fur" x="34" y="38" width="4" height="8" />
          <rect className="raccoon-cream" x="33" y="46" width="6" height="3" />
          <rect className="raccoon-fur-dark" x="33" y="46" width="6" height="1" />
        </g>
      </g>
      <g className="raccoon-thought">
        <rect className="raccoon-cream" x="46" y="2" width="16" height="10" />
        <rect className="raccoon-cream" x="49" y="12" width="3" height="2" />
        <rect className="raccoon-bubble-dot" x="49" y="5" width="1" height="2" />
        <rect className="raccoon-bubble-dot raccoon-bubble-dot--2" x="52" y="5" width="1" height="2" />
        <rect className="raccoon-bubble-dot raccoon-bubble-dot--3" x="55" y="5" width="1" height="2" />
      </g>
    </>
  );
}

function WritingScene() {
  return (
    <>
      <rect className="raccoon-shadow" x="18" y="52" width="28" height="2" />
      <g transform="translate(44 32)">
        <Tail />
      </g>
      <g className="raccoon-idle">
        <g transform="translate(24 34)">
          <Torso />
        </g>
        <g transform="translate(18 8)">
          <Head />
        </g>
        <rect className="raccoon-fur" x="24" y="38" width="4" height="8" />
        <rect className="raccoon-cream" x="23" y="46" width="6" height="3" />
        <rect className="raccoon-fur-dark" x="23" y="46" width="6" height="1" />
        <rect className="raccoon-fur" x="42" y="34" width="4" height="8" />
        <g className="raccoon-pen">
          <rect className="raccoon-mask" x="40" y="34" width="2" height="8" />
          <rect className="raccoon-accent" x="40" y="32" width="2" height="2" />
          <rect className="raccoon-cream" x="38" y="38" width="5" height="4" />
        </g>
      </g>
      <rect className="raccoon-paper" x="18" y="41" width="28" height="12" />
      <rect className="raccoon-muted" x="21" y="44" width="18" height="1" />
      <rect className="raccoon-muted" x="21" y="47" width="14" height="1" />
      <rect className="raccoon-muted" x="21" y="50" width="20" height="1" />
    </>
  );
}
