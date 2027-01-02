// The logo as vector pieces, traced from public/images/logo.png (same pixel
// coordinates), so the intro can draw and assemble it part by part.
const N = 'M513 521.5V347Q513 320 546 320Q561 320 573 329L700 441V321H755.5V496Q755.5 522 725 522Q711 522 702 514L569.5 400V521.5Z';
const X_LEG = 'M927.5 453.5L966.5 416L1076 521.5H1000Z';
const X_ARM = 'M784 321H864L926.5 379L886 416.5Z';
const ARROW = 'M777.5 521.5L926.5 379L982.5 327.5L1084 257.5L1069 246L1147.5 218.5L1114 288L1103 275.5L855.5 521.5Z';
const T = 'M1097.5 321H1338.5L1300 372H1212.5V521.5H1156.5V372H1055Z';
const L = 'M512.5 564.5H543V644.5H627L610 669.5H512.5Z';
const E = 'M678 564.5H801L782.5 589.5H708V605.5H794.5L778 628H708V644.5H802L785 669.5H678Z';
const V = 'M846.5 564.5H881L925 638.5L969 564.5H1002L939.5 669.5H910Z';
const E2 = 'M1051 564.5H1174L1155.5 589.5H1081V605.5H1167.5L1151 628H1081V644.5H1175L1158 669.5H1051Z';
const L2 = 'M1219 564.5H1249.5V644.5H1333.5L1316.5 669.5H1219Z';
const UP = 'M314.7 290L388.7 384.3Q372 386 362.3 391V669.3H259.3V428.3H206Z';
const BAND = 'M181 544L362.3 429.3V496L259.3 562.3V520.7L181 570.7Z';
const SIDE = 'M363.7 405L446 365.7V456.7L397 669.3H363.7Z';
const BUILDS = 'M680 735H658.5V715H680Q692 715 692 725T680 735Q693 735 693 745.5T680 755.5H658.5V735M757 710.5V741Q757 756 775 756T793 741V710.5M860 710.5V760M929 710.5V755.5H961M1019.5 715V755.5H1033Q1055.5 755.5 1055.5 735T1033 715ZM1153 724Q1152 714.5 1135.5 714.5T1118 724.5Q1118 732 1135.5 735T1153.5 746Q1153.5 756 1135.5 756T1117.5 745';

const LEVEL = [L, E, V, E2, L2];
const OUTLINES = [N, X_ARM, X_LEG, ARROW, T, ...LEVEL];

// `live` adds the blueprint layer. The static copy is the finished logo, used
// for the lower half of the screen once the intro splits in two.
export default function IntroMark({ live = false }: { live?: boolean }) {
  const id = live ? 'intro-live' : 'intro-still';
  const blue = `url(#${id}-blue)`;
  const white = `url(#${id}-white)`;
  return (
    <svg className="intro-mark" viewBox="177 218 1161 545" focusable="false">
      <defs>
        <linearGradient id={`${id}-blue`} gradientUnits="userSpaceOnUse" x1="780" y1="521" x2="1147" y2="218">
          <stop offset="0" stopColor="#0057e8" /><stop offset=".55" stopColor="#0068ff" /><stop offset="1" stopColor="#1f93ff" />
        </linearGradient>
        <linearGradient id={`${id}-white`} gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="670">
          <stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#e6ebf2" />
        </linearGradient>
      </defs>

      {live && (
        <g className="intro-guides">
          {[321, 521.5, 564.5, 669.5].map(y => <path key={y} d={`M-2600 ${y}H4400`} />)}
          {[513, 1338.5].map(x => <path key={x} className="intro-v" d={`M${x} -2200V3200`} />)}
        </g>
      )}

      <g className="intro-icon">
        {live && <g className="intro-draw">{[UP, BAND].map(d => <path key={d} d={d} pathLength={1} />)}</g>}
        <g className="intro-p intro-p-up">
          <path d={SIDE} fill="#1b212c" />
          <path d={UP} fill={white} />
        </g>
        <path className="intro-p intro-p-band" d={BAND} fill="#0a66f5" />
        <path d="M177 678.7H430V713.3H177Z" fill="#fff" fillOpacity=".08" />
        <path className="intro-load" d="M177 678.7H430V713.3H177Z" fill="#0a66f5" />
      </g>

      {live && <g className="intro-draw">{OUTLINES.map(d => <path key={d} d={d} pathLength={1} />)}</g>}
      <path className="intro-p intro-p-n" d={N} fill={white} />
      <path className="intro-p intro-p-t" d={T} fill={white} />
      <path className="intro-p intro-p-leg" d={X_LEG} fill={white} />
      <path className="intro-p intro-p-arm" d={X_ARM} fill="#0a7bff" />
      {LEVEL.map((d, i) => <path key={d} className="intro-p intro-p-level" style={{ animationDelay: `${0.62 + i * 0.05}s` }} d={d} fill={white} />)}
      <g className="intro-p intro-p-builds">
        <path d={BUILDS} fill="none" stroke="#1a6eff" strokeWidth="9" />
        <path d="M512.5 735H615.5M1212.5 735H1329" stroke="#1a6eff" strokeWidth="6.5" />
      </g>
      <path className="intro-arrow" d={ARROW} fill={blue} />
    </svg>
  );
}
