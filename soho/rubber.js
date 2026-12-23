// Rubber finishes in the SoHo drawing's coordinate system. Every instance
// receives its own SVG ids, including the two live comparison drawings.
function mouldedMark(x,y,angle=90,scale=1) {
  const border="M-49 -10L-30 -25H30L49 -10V10L30 25H-30L-49 10Z";
  // Outlined lettering keeps the mould impression independent of device fonts.
  const word="M-40 -8L-34 8L-27 -8M-24 -3V8M-24 -8V-7M-19 -9V8M-19 0C-10 -11 -4 9 -14 8Q-17 8 -19 6M-6 -3V8M-6 0Q-3 -4 1 -3M13 -3V8M13 -1C1 -11 -1 13 10 7L13 5M17 -3V8M17 0Q25 -8 27 0V8M27 0Q36 -8 37 0V8";
  const stamp=`<path d="${border}" stroke-width="2.6"/><path d="${word}" stroke-width="2.6"/>`;
  return `<g data-stamp="vibram" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <path d="${border}" fill="#282624" opacity=".39"/>
    <g stroke="#d0c1ac" transform="translate(1.4 -1.3)" opacity=".4">${stamp}</g>
    <g stroke="#100e0c" opacity=".9">${stamp}</g>
  </g>`;
}
function studdedSole(id,sole,heel){
  // Eleven staggered forefoot rings and the three heel rings on the reference.
  const fore=[[845,530],[781,493],[704,488],[625,505],[739,552],[665,572],
    [585,576],[798,588],[728,624],[654,651],[580,662]];
  const rear=[[240,557],[190,600],[233,641]];
  function stud([x,y]){
    return `<g data-stud="" transform="translate(${x} ${y}) skewX(-4) scale(1 .965)">
      <circle cy="1.7" r="26.3" fill="#b5a99b" opacity=".24"/>
      <circle r="26.4" fill="url(#${id}-recess)"/>
      <circle r="23.3" fill="#171513" stroke="#0c0b0b" stroke-width="2.2"/>
      <circle cy="-2" r="21.2" fill="url(#${id}-rim)"/>
      <circle cy="-1.5" r="18.6" fill="url(#${id}-pad)"/>
      <circle r="14.1" fill="#161311" stroke="url(#${id}-recess)" stroke-width="1.5"/>
      <circle cy="-1" r="11.8" fill="url(#${id}-pad)" stroke="url(#${id}-rim)" stroke-width="1.2"/>
    </g>`;
  }
  const stitch="M301 539C415 570 504 567 560 480C584 446 608 442 652 444C815 448 939 481 916 548C904 586 684 704 610 724C559 739 532 687 421 668Q362 658 293 677";
  const cap="M152 540Q177 534 163 558Q134 598 156 641Q164 661 138 657";
  const heelText="M170 637Q138 595 177 548";
  return `<defs>
    <linearGradient id="${id}-recess" x1=".35" y1="0" x2=".6" y2="1">
      <stop stop-color="#0a0908"/><stop offset="1" stop-color="#675f58"/>
    </linearGradient>
    <linearGradient id="${id}-rim" x1=".4" y1="0" x2=".6" y2="1">
      <stop stop-color="#79716a"/><stop offset=".36" stop-color="#433f3c"/><stop offset=".78" stop-color="#37332f"/><stop offset="1" stop-color="#171411"/>
    </linearGradient>
    <linearGradient id="${id}-pad" x1=".27" y1="0" x2=".85" y2="1">
      <stop stop-color="#504c49"/><stop offset=".78" stop-color="#393533"/><stop offset="1" stop-color="#282624"/>
    </linearGradient>
    <radialGradient id="${id}-instep" cx=".11" cy=".44" r=".27" gradientTransform="translate(0 .30) scale(1 .32)">
      <stop stop-color="#e9dbcb" stop-opacity=".14"/><stop offset="1" stop-color="#e9dbcb" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="${id}-heel-cut"><path d="${heel}"/></clipPath>
    <path id="${id}-heel-type" d="${heelText}"/>
  </defs>
  <g data-rubber="forepart" clip-path="url(#${id}-leather-clip)">
    <path d="${sole}" fill="url(#${id}-instep)"/>
    <path d="${sole}" fill="none" stroke="#191513" stroke-width="7" opacity=".6"/>
    <g fill="none" stroke-linecap="round">
      <path d="${stitch}" transform="translate(0 1.8)" stroke="#92867c" stroke-width="5.2" opacity=".57"/>
      <path d="${stitch}" stroke="#14110f" stroke-width="5.1"/>
      <path d="${stitch}" stroke="#554d46" stroke-width="2.6" stroke-dasharray="5 4"/>
    </g>
    ${fore.map(stud).join("")}
    ${mouldedMark(394,606,94,.87)}
    <path d="${sole}" fill="#222" filter="url(#${id}-grain)" opacity=".145"/>
  </g>
  <g data-rubber="heel" clip-path="url(#${id}-heel-cut)">
    <path d="${heel}" fill="url(#${id}-pad)" stroke="#1a1715" stroke-width="6"/>
    <path d="${cap}" fill="none" stroke="#161410" stroke-width="2" opacity=".72"/>
    <text fill="#1a1714" opacity=".8" font-family="Manrope,sans-serif" font-size="10" font-weight="800" letter-spacing="1"><textPath href="#${id}-heel-type" startOffset="50%" text-anchor="middle">VIBRAM</textPath></text>
    ${rear.map(stud).join("")}
    <path d="${heel}" fill="#222" filter="url(#${id}-grain)" opacity=".14"/>
  </g>`;
}

// Fine protective sheet. The brass pins and miniature marks stay inside
// the forepart when the wings of a fiddleback move its rear boundary.
function vibramTopy(id,patch,sculpted){
  const pins=[[855,477],[869,486],[882,497],[892,510],[897,525],[896,541],[888,556],[876,569],
    ...(sculpted?[[631,454],[612,716]]:[[564,471],[546,693]])];
  const marks=[[831,529,80,.55],[724,516,-6,.50],[735,637,82,.52],
    [sculpted?665:613,492,86,.50],[sculpted?646:619,631,-8,.50],[sculpted?583:536,580,90,.45]];
  return `<defs>
    <pattern id="${id}-diamond" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
      <path d="M0 0H5V5" stroke="#151310" stroke-width="1.65" fill="none"/>
      <path d="M1.1 4V1.1H4" stroke="#968a82" stroke-width=".95" fill="none"/>
    </pattern>
    <radialGradient id="${id}-pin" cx=".3" cy=".28" r=".78">
      <stop stop-color="#fff9db"/><stop offset=".28" stop-color="#edd49f"/><stop offset=".69" stop-color="#ad8246"/><stop offset="1" stop-color="#765126"/>
    </radialGradient>
    <clipPath id="${id}-protector"><path d="${patch}"/></clipPath>
  </defs>
  <g data-protector="topy" clip-path="url(#${id}-leather-clip)">
    <path d="${patch}" transform="translate(-2 3)" fill="#190f09" opacity=".68" filter="url(#${id}-soft)"/>
    <path d="${patch}" stroke="#241c16" stroke-width="3" fill="url(#${id}-rubber)"/>
    <g clip-path="url(#${id}-protector)">
      <path d="${patch}" fill="url(#${id}-diamond)" opacity=".48" stroke="#191715" stroke-width="10"/>
      <path d="${patch}" fill="none" stroke="#877b6d" stroke-width="1.8"/>
      ${marks.map(args=>mouldedMark(...args)).join("")}
      ${pins.map(([x,y])=>`<circle data-pin="" cx="${x}" cy="${y}" r="5.35" stroke="#17110b" stroke-width="2.1" fill="url(#${id}-pin)"/>`).join("")}
    </g>
  </g>`;
}


// Keep the upper, welt and heel pitch from the same photograph. Subtract
// a raised copy of its silhouette to isolate only the bottom of the stack.
function rubberProfile(s,id,[x,,w],by,outline){
  if(s.sole!=="topy"&&s.sole!=="vibram")return "";
  const full=s.sole==="vibram", thickness=full?10:5;
  const left=full?x:x+w*.485;
  return `<defs>
    <mask id="${id}-contact" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="766" style="mask-type:luminance">
      <rect x="${left}" y="${by}" width="${w}" height="165" fill="white"/>
      <g transform="translate(0 -${thickness})" style="filter:brightness(0)">
        ${outline}
      </g>
    </mask>
    <linearGradient id="${id}-rimlight" x1="0" x2="1" y1="0" y2="0">
      <stop stop-color="#191816"/><stop offset=".07" stop-color="#58524d"/>
      <stop offset=".21" stop-color="#302d2a"/><stop offset=".31" stop-color="#151312"/>
      <stop offset=".54" stop-color="#34312e"/><stop offset=".73" stop-color="#504b47"/>
      <stop offset=".97" stop-color="#1d1c1b"/><stop offset="1" stop-color="#38332f"/>
    </linearGradient>
  </defs>
  <g data-contact="${s.sole}" clip-path="url(#${id}-band)" mask="url(#${id}-outline)">
    <rect width="900" height="766" fill="url(#${id}-rimlight)" mask="url(#${id}-contact)" opacity=".85"/>
    <rect width="900" height="766" fill="#151211" opacity=".41" mask="url(#${id}-contact)" transform="translate(0 2)"/>
  </g>`;
}
