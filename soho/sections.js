// Local drawing space is the photographed SoHo profile, 600 × 372.
// The section is an illustration. The photographed perimeter, welt and heel
// remain outside its window, so they retain the pair's actual finish.
function bootSection(s, id, [x,y,w,h], withTree) {
  const [light,mid,dark]=(get("lining",s)||linings[0]).lining;
  const opening="M31 254C31 191 99 117 171 103C205 96 218 109 232 144C259 207 329 253 402 271C453 284 511 281 534 305C545 317 507 323 466 325C387 330 305 332 258 322C181 304 170 297 73 289Q29 285 31 254Z";
  const half=s.sock==="half";
  const bed="M30 264C51 228 119 233 183 249C224 259 256 277 307 281C389 286 466 272 535 308L542 311C493 318 345 328 284 320C239 314 191 294 130 288L30 279Z";
  return `<g transform="translate(${x} ${y}) scale(${w/600} ${h/372})" data-section="${withTree?'trees':'lining'}">
    <defs>
      <clipPath id="${id}-window"><path d="${opening}"/></clipPath>
      <radialGradient id="${id}-lining" cx=".32" cy=".37" r=".56" gradientTransform="translate(.12 -.06) skewX(14) scale(.53 1.33)">
        <stop stop-color="${light}"/><stop offset=".62" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/>
      </radialGradient>
      <clipPath id="${id}-liner-end"><path d="M15 216H275V277Q294 299 263 324L15 321Z"/></clipPath>
      <linearGradient id="${id}-insole" x1=".28" y1="0" x2=".36" y2="1">
        <stop stop-color="#996132"/><stop offset=".54" stop-color="#bc8350"/><stop offset=".8" stop-color="#dba96e"/><stop offset="1" stop-color="#a26938"/>
      </linearGradient>
      <linearGradient id="${id}-sock" x1=".18" x2=".26" y1="0" y2="1">
        <stop stop-color="${dark}"/><stop offset=".37" stop-color="${light}"/><stop offset=".7" stop-color="${mid}"/><stop offset=".98" stop-color="${light}"/>
      </linearGradient>
      <linearGradient id="${id}-depth">
        <stop stop-color="#100704" stop-opacity=".55"/><stop offset=".15" stop-color="#20110c" stop-opacity="0"/>
        <stop offset=".54" stop-color="#20100c" stop-opacity="0"/><stop offset="1" stop-color="#100904" stop-opacity=".72"/>
      </linearGradient>
      <filter id="${id}-hide" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="2"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
    </defs>
    <g clip-path="url(#${id}-window)">
      <g opacity=".88">
        <path d="${opening}" fill="url(#${id}-lining)"/>
        <path d="M68 101C75 152 58 217 75 254L21 286V97Z" fill="#1b0f08" opacity=".2"/>
        <path d="M71 103C78 155 61 218 78 249M209 101C209 165 243 197 243 277" fill="none" stroke="${dark}" stroke-width="1.8"/>
        <path d="M75 103C82 155 65 218 82 249M213 101C213 165 247 197 247 277" fill="none" stroke="${light}" stroke-dasharray="3 2" opacity=".8"/>
      </g>
      <path d="${bed}" transform="translate(0 -5)" fill="#210e08" opacity=".33"/>
      <path d="${bed}" transform="translate(0 9)" fill="#cf9967" stroke="#81552e" stroke-width="2"/>
      <path data-insole="" d="${bed}" fill="url(#${id}-insole)" stroke="#85512e" stroke-width="1.8"/>
      <g data-liner="${s.sock}" ${half?'clip-path="url(#'+id+'-liner-end)"':''}>
      <path d="${bed}" fill="url(#${id}-sock)" stroke="${dark}" stroke-width="1.8"/>
      <path d="M38 264C64 233 116 237 182 253C225 264 256 282 308 285C389 291 470 279 524 307" fill="none" stroke="${light}" stroke-width="1.1" stroke-dasharray="3 2"/>
      <path d="M41 277C167 282 182 294 255 311C322 328 484 317 535 309" fill="none" stroke="${light}" stroke-width="1.3"/>
      </g>
      ${half?`<path d="M274 277Q292 298 268 317" stroke="#3a200f" stroke-width="3.4" opacity=".58" fill="none"/>
      <path d="M270 277Q288 298 264 316" stroke="${light}" stroke-width="2" fill="none"/>`:""}
      <image href="assets/yearn-logo.png" transform="matrix(1 .138 -.52 .6 98 248)" width="78" height="44" opacity=".81" style="filter:${s.lining && s.lining!=="natural"?"invert(1) ":""}sepia(1) brightness(.86)"/>
      <path d="${opening}" filter="url(#${id}-hide)" opacity=".13"/>
      <path d="${opening}" fill="url(#${id}-depth)"/>
      ${withTree?lastedTree(id):''}
      ${[26,13,6,3].map(n=>`<path d="${opening}" fill="none" stroke="#160e0b" stroke-width="${n}" opacity=".14"/>`).join("")}
    </g>
    <path d="${opening}" fill="none" stroke="#190f08" stroke-width="2.7" opacity=".65"/>
    <path d="${opening}" fill="none" stroke="#f3d7a6" stroke-width="1.4" opacity=".84"/>
  </g>`;
}

function lastedTree(id) {
  const shape="M49 252Q51 225 82 193L117 152Q125 141 140 142L155 145Q164 149 159 158Q134 178 128 209Q125 223 147 229L171 234L164 274C137 268 107 266 77 267Q47 268 49 252ZM214 284C201 278 201 266 211 250L236 196Q241 188 250 197C290 239 327 268 389 277C436 285 484 287 504 302Q511 309 495 310C430 318 316 318 281 311Q249 300 214 284Z";
  return `<g data-tree="wood">
    <defs>
      <clipPath id="${id}-wood"><path d="${shape}"/></clipPath>
      <linearGradient id="${id}-maple" x1=".28" y1=".2" x2=".18" y2="1">
        <stop stop-color="#b47b4c"/><stop offset=".31" stop-color="#f3d5ac"/><stop offset=".54" stop-color="#e6b782"/><stop offset=".89" stop-color="#bd8958"/><stop offset="1" stop-color="#71482d"/>
      </linearGradient>
      <linearGradient id="${id}-spring" x2="0" y2="1"><stop stop-color="#533722"/><stop offset=".28" stop-color="#fff4d2"/><stop offset=".65" stop-color="#a5753f"/><stop offset="1" stop-color="#382517"/></linearGradient>
    </defs>
    <path d="${shape}" transform="translate(0 7)" fill="#291409" opacity=".52"/>
    <g transform="translate(151 241) rotate(13)">
      <rect width="81" height="15" fill="url(#${id}-spring)"/>
      <path d="M17 0H62V15H17Z" fill="#372715" opacity=".75"/>
      ${Array.from({length:11},(_,i)=>`<rect x="${18+i*4}" width="3.2" height="15" rx="1.3" fill="url(#${id}-spring)" transform="skewX(-8)"/>`).join('')}
    </g>
    <path d="${shape}" fill="url(#${id}-maple)" stroke="#775338" stroke-width="1.4"/>
    <g clip-path="url(#${id}-wood)" fill="none">
      ${Array.from({length:34},(_,i)=>`<path d="M42 ${220+i*2}Q80 ${182+i*4} 176 ${149+i*4}M189 ${163+i*4}Q251 ${197+i*2.1} 307 ${236+i*3}T516 ${270+i*2}" stroke="${i%3?'#623718':'#fff1dd'}" stroke-width=".85" opacity=".23"/>`).join('')}
      <path d="${shape}" stroke="#ffeac3" stroke-width="6" opacity=".3"/>
    </g>
    <path d="M126 147Q139 142 156 149L144 162Q129 163 116 157Z" fill="#ffe3bc" opacity=".72"/>
    <circle cx="144" cy="246" r="5" fill="#834f2a"/><circle cx="144" cy="246" r="3.5" fill="#dcba75"/>
  </g>`;
}

// Exposed quarters behind the outsole. Sample the upper separately from
// the edge and sole so changing the edge never repaints the upper.
function exposedUpper(s,id,outline) {
  const m=topLayer(s);
  const crop=m.value==="museum"?"460 472 56 56":"360 440 75 75";
  const dye=m.swatch||m.palette?'':`<pattern id="${id}-quarter" patternUnits="userSpaceOnUse" width="360" height="360" x="242" y="394" viewBox="${crop}">
    <image href="assets/${m.image}" width="900" height="766"/>
  </pattern>`;
  const back="M251 526Q352 469 589 441L576 723C483 700 386 699 299 696Q321 681 303 606Z";
  return `<defs>
    <clipPath id="${id}-outside"><path d="${outline}"/></clipPath>
    <clipPath id="${id}-exposed"><path d="${back}"/></clipPath>
    ${dye}
    <linearGradient id="${id}-turn" x1=".01" x2=".99" y1="0" y2=".1">
      <stop stop-color="#160d08" stop-opacity=".73"/><stop offset=".24" stop-color="#260f06" stop-opacity=".23"/>
      <stop offset=".49" stop-color="#ffedcf" stop-opacity="${materials.get(m).quarterShine}"/>
      <stop offset=".93" stop-color="#130904" stop-opacity=".55"/>
    </linearGradient>
  </defs>
  <g data-quarter="${m.value}" clip-path="url(#${id}-outside)">
    <g data-article="${m.article}" clip-path="url(#${id}-exposed)">
      ${m.swatch||m.palette?materials.image(m,'quarter'):`<path d="${back}" fill="url(#${id}-quarter)"/>`}
    </g>
    <path d="${back}" fill="url(#${id}-turn)"/>
    <path d="M296 499L309 585M301 498L314 585" stroke="#100703" stroke-width="2" opacity=".35"/>
    <path d="M293 695C321 692 409 681 522 713" fill="none" stroke="${get('edge',s).edge[2]}" stroke-width="3" opacity=".68"/>
    <path d="${outline}" stroke="#21140a" stroke-width="4" fill="none" opacity=".58"/>
  </g>`;
}

// Illustrated branding from the supplied JR reference, facing the toe.
function jrStamp(id) {
  const leaf="M0 0C-4-2-3-5-5-8S-4-12-3-11C-7-19-3-17-2-16C-3-23 3-23 2-16C4-19 7-17 3-11C7-14 6-10 4-8C4-4 2-2 0 0Z";
  return `<g data-stamp="jr" transform="translate(690 562) rotate(78) skewX(-4) scale(.94 1)">
    <defs>
      <g id="${id}-brand">
        <path d="M0-51C6-45 10-42 18-44L25-35Q18-24 26-13L19-3Q8-5 0 5Q-8-5-19-3L-26-13Q-18-24-25-35L-18-44Q-10-42 0-51Z"/>
        <path d="M-26 13H-6V15Q-12 15-12 18V41Q-12 53-24 53C-34 53-33 44-29 44C-25 44-26 51-23 51Q-19 51-19 44V18Q-19 15-26 15ZM-7 13H11C31 13 29 32 14 34L23 46Q26 51 31 51V53H19L6 35H5V47Q5 51 11 51V53H-8V51Q-2 51-2 47V18Q-2 15-7 15ZM5 15V33H9C20 33 21 15 10 15Z" fill-rule="evenodd"/>
      </g>
    </defs>
    <use href="#${id}-brand" fill="#f6c27f" transform="translate(-1 1)" opacity=".55"/>
    <use href="#${id}-brand" fill="#321e14" opacity=".88"/>
    <g fill="#c89258" transform="translate(0 -21)">
      <path d="${leaf}"/><path d="${leaf}" transform="rotate(-119) scale(.82)"/><path d="${leaf}" transform="rotate(119) scale(.82)"/>
      <path d="M-1 0H1V9H-1Z"/>
    </g>
  </g>`;
}
