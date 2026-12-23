const find = selector => document.querySelector(selector);
// Shared SoHo product data and drawings from product.js
const variants = {
  "5-E": "46890158293170",
  "5-F": "46890158325938",
  "5.5-E": "46890158358706",
  "5.5-F": "46890158391474",
  "6-E": "46890158424242",
  "6-F": "46890158457010",
  "6.5-E": "46890158489778",
  "6.5-F": "46890158522546",
  "7-E": "46890158555314",
  "7-F": "46890158588082",
  "7.5-E": "46890158620850",
  "7.5-F": "46890158653618",
  "8-E": "46890158686386",
  "8-F": "46890158719154",
  "8.5-E": "46890158751922",
  "8.5-F": "46890158784690",
  "9-E": "46890158817458",
  "9-F": "46890158850226",
  "9.5-E": "46890158882994",
  "9.5-F": "46890158915762",
  "10-E": "46890158948530",
  "10-F": "46890158981298",
  "10.5-E": "46890159014066",
  "10.5-F": "46890159046834",
  "11-E": "46890159079602",
  "11-F": "46890159112370",
  "11.5-E": "46890159145138",
  "11.5-F": "46890159177906",
  "12-E": "46890159210674",
  "12-F": "46890159243442"
};

const gallery = [
  { label: "Profile", alt: "Side profile of the SoHo Chelsea boot in tobacco suede" },
  { label: "Pair from above", alt: "Both tobacco suede SoHo boots from above, showing the softly squared toes" },
  { label: "Outsole", alt: "SoHo Chelsea boots showing the leather-colored outsole and heel" },
  { label: "Opposite profiles", alt: "SoHo boots arranged to show both side profiles and the elastic gussets" },
  { label: "Suede close-up", alt: "Close-up of the tobacco suede, softly squared toe, and sole-edge stitching" },
];

const finishes = [
  { value: "tobacco", title: "Tobacco Suede", image: "soho-1.webp" },
  { value: "brown", title: "Brown Suede", image: "soho-brown.webp" },
  { value: "black", title: "Black Calf", image: "soho-black.webp" },
  { value: "museum", title: "Brown Museum", image: "soho-museum.webp" },
  { value: "patina", title: "Patina Calf", description: "Choose a patina color", palette: ["#593628", "#95613e", "#2b211c"] },
];

const linings = [
  { value: "natural", title: "Natural", lining: ["#e7c49d", "#bc9167", "#73563d"] },
  { value: "brown", title: "Dark brown", lining: ["#92664e", "#654334", "#3b2924"] },
  { value: "black", title: "Black", lining: ["#5d5750", "#383531", "#22211e"] },
  { value: "burgundy", title: "Burgundy", lining: ["#a85c61", "#76404b", "#40262f"] },
];

const lasts = [
  { value: "y05", title: "Y05 · Soft square", description: "The SoHo’s current last", drawing: "last" },
  { value: "y02", title: "Y02 · Classic almond", drawing: "last" },
  { value: "n2", title: "N2 · Fuller round toe", drawing: "last" },
  { value: "y10", title: "Y10 · Rounded loafer last", drawing: "last" },
  { value: "y03", title: "Y03 · Subtle chisel", drawing: "last" },
  { value: "y07", title: "Y07 · Sharp chisel", drawing: "last" },
];

const soles = [
  { value: "leather", title: "Leather sole", description: "Plain leather outsole", drawing: "leather" },
  { value: "topy", title: "Vibram Topy", description: "Fine rubber over a leather forepart", drawing: "topy" },
  { value: "vibram", title: "Vibram rubber sole", description: "Round studs at the heel and forefoot", drawing: "vibram" },
  { value: "jr", title: "JR leather sole", description: "Oak-bark tanned leather", drawing: "jr" },
];

const waists = [
  { value: "fiddleback", title: "Fiddleback waist", description: "A raised ridge down the centre", waist: "fiddleback" },
  { value: "round", title: "Round waist", description: "A smooth curve from side to side", waist: "round" },
];

const heels = [
  { value: "straight", title: "Straight heel", description: "Near-vertical heel stack", heel: "straight" },
  { value: "slight", title: "Slightly tapered heel", description: "Gentle inward lean", heel: "slight" },
  { value: "tapered", title: "Tapered heel", description: "More pronounced inward lean", heel: "tapered" },
];

const edges = [
  { value: "natural", title: "Natural edge", edge: ["#d3aa7b", "#ae7d51", "#755035"] },
  { value: "brown", title: "Dark brown edge", edge: ["#8c644b", "#563b2d", "#37251e"] },
  { value: "black", title: "Black edge", edge: ["#65605a", "#35322f", "#211f1d"] },
];

// Toe outlines traced against Yearn’s 540 px overhead Last Guide photos.
// The available forepart is shown at a consistent image scale, with the toe tips aligned.
const lastProfiles = {
  y05: { x: 258, y: 122, path: "M172 312C174 290 178 262 184 237C190 208 196 180 203 165C210 146 215 135 225 129C234 123 246 122 258 122C274 122 288 125 297 136C309 150 318 170 326 191C335 216 345 237 351 250C359 270 364 291 371 312Z" },
  y02: { x: 252, y: 122, path: "M170 312C171 289 174 266 178 242C183 215 190 185 199 161C208 139 220 126 234 124C240 123 246 122 252 122C267 122 279 127 289 138C301 151 310 170 318 187C328 210 342 235 347 253C355 273 361 294 365 312Z" },
  n2: { x: 268, y: 149, path: "M186 339C187 312 190 287 196 258C202 234 211 207 223 180C229 166 241 154 253 151C258 150 263 149 268 149C280 149 289 152 297 158C313 170 322 191 332 218C343 247 352 273 357 299C360 313 363 326 365 339Z" },
  y10: { x: 270, y: 146, path: "M187 336C188 312 190 289 193 270C199 237 209 202 222 173C230 158 242 150 253 148C261 146 265 146 270 146C286 146 299 152 309 161C322 173 331 197 340 218C349 241 357 264 362 284C367 304 370 322 373 336Z" },
  y03: { x: 255, y: 124, path: "M171 314C173 290 177 269 183 244C189 220 197 190 205 164C211 145 216 134 226 129C233 125 244 124 255 124C268 124 281 125 289 133C298 141 303 154 310 168C321 187 330 211 338 230C349 256 359 283 369 314Z" },
  y07: { x: 258, y: 122, path: "M174 312C175 288 180 265 184 246C189 221 197 192 204 168C208 151 215 137 224 129C231 124 243 122 258 122C272 122 285 123 294 132C301 140 308 152 314 166C322 184 330 203 338 224C350 251 361 282 369 312Z" },
};

function alignedToePath(code){
  const p=lastProfiles[code];
  return '<path data-last-profile="'+code+'" d="'+p.path+'" transform="translate('+(127-p.x)+' '+(16-p.y)+')"';
}

 function toeDrawing(id,code,m={},textured=!!(m.swatch||m.image||m.palette)){
   const path=alignedToePath(code);
   const shine=materials.get(m).toeShine;
   const patina=textured&&m.palette;
   // Feather the boundary on the chosen last and catch a second,
   // narrower reflection across the mirror-polished tip.
   const reflection=patina?`<g filter="url(#${id}soft)" opacity="${m.polish*.53}">
     <path d="M102 40 Q116 30 137 33 Q148 34 153 48 L147 56 Q137 40 102 40Z" fill="#f6f6ff"/>
     <path d="M158 62 Q175 84 179 114" stroke="#fffffc" stroke-width="3.4" fill="none"/>
   </g>`:'';
   const rim=patina?path+' fill="none" stroke="#0e0b12" stroke-opacity=".63" stroke-width="13" filter="url(#'+id+'rim)"/>':
     [26,16,10,6].map(w=>path+' fill="none" stroke="#0e0b06" stroke-opacity=".11" stroke-width="'+w+'"/>').join('');
   const crop=m.value==="museum"?[460,472,56,56]:[360,440,75,75];
   const pattern=!m.swatch&&m.image?'<svg width="254" height="254" viewBox="'+crop.join(' ')+'"><image href="assets/'+m.image+'" width="900" height="766"/></svg>':m.swatch||m.palette?materials.image(m,'toe'):'<rect width="254" height="222" fill="#999"/>';
   return `<svg viewBox="0 0 254 222" aria-hidden="true">
    <defs><clipPath id="${id}cut">${path}/></clipPath>
    ${patina?`<filter id="${id}rim"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="${id}soft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="3.5"/></filter>`:''}
    <linearGradient id="${id}light"><stop stop-opacity=".53"/><stop offset=".28" stop-opacity=".03"/><stop offset=".47" stop-color="#ffeed4" stop-opacity=".07"/><stop offset=".72" stop-opacity=".03"/><stop offset="1" stop-opacity=".58"/></linearGradient>
    <radialGradient id="${id}gloss"><stop stop-color="#fff9ef" stop-opacity="${shine}"/><stop offset="1" stop-color="#fff9ef" stop-opacity="0"/></radialGradient></defs>
    <g clip-path="url(#${id}cut)"><g ${textured?`class="lit-study" ${materials.attributes(m)} data-frame="0 0 254 222" data-top="true"`:''}>
    <g id="${id}-light-source" data-light-source>${textured?pattern+'<rect width="254" height="222" fill="url(#'+id+'light)"/><ellipse cx="152" cy="86" rx="31" ry="83" transform="rotate(-19 152 86)" fill="url(#'+id+'gloss)"/>':'<rect width="254" height="222" fill="#b9a389"/>'}
    ${textured?reflection+rim:''}</g>
    </g>${path} fill="none" stroke="#191610" stroke-width="6"/>
    ${path} fill="none" stroke="#e9dac1" stroke-opacity=".75" stroke-width="1.8"/>
    </g></svg>`;
 }
function toePlateArtwork(id) {
  // Traced from the close-up, including the two bevels on the inset edge.
  const cap = "M310 33C332 40 351 51 361 74C370 93 373 118 367 138C362 158 349 175 333 187L303 164L289 62Z";
  const screws = [[311, 69, -28], [346, 108, 16], [323, 153, -18]];
  return `<g data-toe-plate>
    <defs>
      <linearGradient id="${id}-brass" gradientUnits="userSpaceOnUse" x1="299" y1="44" x2="362" y2="158">
        <stop stop-color="#f6e8b8"/><stop offset=".30" stop-color="#dbc07a"/>
        <stop offset=".61" stop-color="#a0814b"/><stop offset="1" stop-color="#786341"/>
      </linearGradient>
      <radialGradient id="${id}-screw" cx=".33" cy=".28" r=".68">
        <stop stop-color="#b69a57"/><stop offset=".62" stop-color="#867043"/><stop offset="1" stop-color="#59482d"/>
      </radialGradient>
    </defs>
    <path data-plate-outline d="${cap}" fill="url(#${id}-brass)" stroke="#917448" stroke-width="1.1"/>
    <path d="M309 37L292 62L306 162L332 183" fill="none" stroke="#f6e4ae" stroke-width="1.4" opacity=".7"/>
    ${screws.map(([x, y, angle]) => `<g data-plate-screw transform="translate(${x} ${y}) rotate(${angle})">
      <ellipse rx="8.5" ry="9" fill="#685435" opacity=".56"/>
      <ellipse rx="7.1" ry="7.5" fill="url(#${id}-screw)" stroke="#e6ce8b" stroke-width="1"/>
      <path d="M-3.8 0H3.8" stroke="#44351f" stroke-width="1.6" stroke-linecap="round"/>
    </g>`).join("")}
  </g>`;
}

// One studio light shared by every underfoot view. Anchor reflections to the
// last, so a crop or a change of material never moves the apparent light.
function soleRelief(id,sole,heel,outline,{sole:style,waist}){
  const rubber=style==="vibram", ridge=waist==="fiddleback", round=waist==="round";
  const breast=ridge?"M315 517Q278 599 301 669":"M304 525Q258 622 294 691";
  // Elliptical pools of light and shade, all in the drawing's coordinates.
  const accents=[
    ["bend",365,560,176,round?46:32,5,"#fff3dc",round?(rubber?.18:.31):ridge?.12:.19],
    ["hollow",389,round?654:668,183,round?62:42,3,"#110a07",round?.52:.46],
    ["rake",670,457,303,99,-14,"#fff4e4",rubber?.13:style==="topy"?.21:.12],
    ["toe",822,651,250,141,-24,"#130d0a",.46],
    ["heel-sheen",210,537,106,72,-29,"#ffe8cd",rubber?.11:.23],
    ["heel-turn",191,685,142,105,8,"#170d08",.43]
  ];
  const paint=(path,names)=>names.map(name=>`<path d="${path}" fill="url(#${id}-${name})"/>`).join("");
  return `<defs>
    ${accents.map(([name,x,y,w,h,angle,color,alpha])=>`<radialGradient id="${id}-${name}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${x} ${y}) rotate(${angle}) scale(${w} ${h})">
      <stop stop-color="${color}" stop-opacity="${alpha}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/>
    </radialGradient>`).join("")}
    <linearGradient id="${id}-roll" x1=".39" y1="0" x2=".61" y2="1">
      <stop stop-color="#fff2d6" stop-opacity=".51"/><stop offset=".29" stop-color="#fff2d6" stop-opacity=".09"/>
      <stop offset=".55" stop-color="#1d1511" stop-opacity=".15"/><stop offset="1" stop-color="#0f0905" stop-opacity=".74"/>
    </linearGradient>
    <clipPath id="${id}-foot"><path d="${outline}"/></clipPath>
    <clipPath id="${id}-block"><path d="${heel}"/></clipPath>
  </defs>
  <g data-relief="" clip-path="url(#${id}-foot)">
    ${paint(sole,["bend","hollow","rake","toe"])}
    ${paint(heel,["heel-sheen","heel-turn"])}
    <g fill="none" clip-path="url(#${id}-leather-clip)">
      <path d="${breast}" stroke="#100904" stroke-width="45" opacity=".48" filter="url(#${id}-waist-blend)"/>
      <path d="${breast}" stroke="#0b0604" stroke-width="19" opacity=".64" filter="url(#${id}-soft)"/>
      <path d="${sole}" stroke="url(#${id}-roll)" stroke-width="21" opacity=".66" filter="url(#${id}-soft)"/>
    </g>
    <g fill="none" stroke="url(#${id}-roll)">
      <path d="${heel}" stroke-width="18" clip-path="url(#${id}-block)" filter="url(#${id}-soft)"/>
      <path d="${breast}" stroke="#100906" stroke-width="4" opacity=".76"/>
      <path d="${heel}" stroke-width="2.6"/>
      <path d="${sole}" stroke-width="2.8"/>
      <path d="${outline}" stroke-width="5"/>
    </g>
  </g>`;
}

function soleDrawing(s, id, view="sole") {
  if(!workshop.canBuild(s))return "";
  const {sole:style,plate,waist}=s;
  const edge=get("edge",s).edge;
  const rubber = style === "vibram";
  const topy = style === "topy";
  const jr = style === "jr";
  const fiddleback = waist === "fiddleback";
  const [edgeLight, edgeMiddle, edgeDark] = edge;
  // Contours follow the three-quarter underside reference, with the heel on the left.
  const outline = fiddleback
    ? "M109 611C114 568 142 529 177 515C211 501 253 500 293 498C309 497 324 495 338 497C387 503 446 487 497 475C540 465 570 450 596 437C612 429 628 427 649 428C720 428 788 437 837 448C895 461 924 480 935 507C948 539 933 568 905 591C871 619 822 646 780 670C726 701 665 728 622 738C602 743 587 742 570 736C548 728 528 721 506 717C472 712 440 711 406 711C356 710 313 715 266 711C219 710 167 704 138 683C111 663 104 637 109 611Z"
    : "M109 594C114 554 144 525 183 514C222 503 267 504 309 506C411 511 474 488 554 457C577 444 592 432 624 430C682 425 743 431 798 440C855 449 897 461 918 486C941 509 942 540 922 569C904 596 868 616 834 636C761 678 678 721 614 740C585 750 560 743 532 733C488 718 438 709 392 709C333 708 291 716 244 716C192 717 156 708 132 686C113 668 103 628 109 594Z";
  const leather = fiddleback
    ? "M316 517C351 528 383 538 422 538C474 541 520 519 553 485C574 463 583 448 599 438C613 430 632 429 654 429C724 429 790 438 840 450C891 462 922 481 933 509C945 537 930 566 903 588C868 615 822 642 779 666C727 696 666 723 622 734C604 738 591 738 577 732C552 723 529 709 502 700C460 686 433 680 399 681C368 682 338 686 313 689C304 670 299 637 300 608C301 573 306 541 316 517Z"
    : "M305 525C343 537 386 546 421 543C473 538 517 511 547 473C565 451 586 432 625 430C692 426 756 434 807 443C858 452 897 463 918 487C939 509 940 538 921 565C906 590 871 611 835 632C762 674 678 717 613 738C588 746 566 744 546 732C500 706 461 687 412 681C367 675 330 681 297 690C281 658 277 625 281 596C284 570 292 545 305 525Z";
  const heel = fiddleback
    ? "M315 517C287 511 252 506 221 510C197 513 176 522 161 536C144 552 135 573 135 593C132 618 139 639 156 650C177 666 209 673 243 674C262 675 282 674 301 669C295 648 292 628 294 606C296 573 304 539 315 517Z"
    : "M304 525C267 517 231 510 200 516C168 521 143 536 129 555C114 575 109 597 111 618C114 647 132 666 153 674C180 684 219 680 260 681L294 691C279 666 275 632 280 600C284 569 292 543 304 525Z";
  // Keep a continuous line along the sculpted waist. The protector stops
  // short of both wings. All finishes share a camera for the same view.
  const waistShape="M310 510C344 521 386 538 429 529C477 520 523 495 556 461C570 446 587 432 600 430C607 449 609 471 602 495C591 529 572 553 544 577C532 588 518 596 505 603C525 617 543 633 557 654C575 679 586 708 587 737C569 738 549 728 532 721C494 704 464 694 428 690C383 685 342 687 310 690C293 671 281 642 281 611C281 567 294 529 310 510Z";
  const topyPatch = fiddleback
    ? "M617 435C699 425 800 444 844 456C912 474 951 510 920 559C881 615 710 704 624 730Q608 735 598 734C595 680 554 621 524 604C575 570 631 499 617 435Z"
    : "M594 438C611 434 626 433 643 433C698 432 754 438 806 447C854 455 895 466 914 489C935 512 935 539 917 564C899 589 866 609 833 629C761 672 678 714 614 735C604 738 596 739 588 739C558 724 535 696 521 673C503 645 496 616 498 590C498 560 510 533 529 502C545 475 570 448 594 438Z";
  const box={sole:"86 409 877 376",plate:"598 411 359 260",waist:"86 409 877 376",waistTile:"233 468 400 258"}[view];
  return `<svg viewBox="${box}" overflow="hidden" role="img" aria-label="${value('sole',s)}, ${value('waist',s)}, ${topLayer(s).title}${plate?', brass toe plate':''}">
    <defs>
      <linearGradient id="${id}-edge" x1="0" y1="0" x2=".28" y2="1">
        <stop stop-color="${edgeLight}"/><stop offset=".37" stop-color="${edgeMiddle}"/><stop offset=".84" stop-color="${edgeDark}"/><stop offset="1" stop-color="${edgeMiddle}"/>
      </linearGradient>
      <linearGradient id="${id}-leather" x1=".31" y1="0" x2=".57" y2="1">
        ${jr?`<stop stop-color="#edaf64"/><stop offset=".29" stop-color="#c4762b"/><stop offset=".68" stop-color="#9f4317"/><stop offset=".85" stop-color="#b25d25"/><stop offset="1" stop-color="#793613"/>`:`
        <stop stop-color="${fiddleback ? "#eedcc3" : "#e4b78e"}"/><stop offset=".3" stop-color="${fiddleback ? "#d7a47c" : "#cc9159"}"/>
        <stop offset=".62" stop-color="${fiddleback ? "#a96e45" : "#a96d3c"}"/><stop offset=".84" stop-color="${fiddleback ? "#b2815a" : "#bc875d"}"/><stop offset="1" stop-color="${fiddleback ? "#ae8d70" : "#936040"}"/>`}
      </linearGradient>
      <radialGradient id="${id}-crown" cx=".59" cy=".1" r=".55" gradientTransform="translate(0 .04) scale(1 .71)">
        <stop stop-color="#ffe8cf" stop-opacity=".72"/><stop offset="1" stop-color="#f4d8ba" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}-waist" x1=".54" y1=".14" x2=".35" y2=".9">
        <stop stop-color="#f3d6b8" stop-opacity=".56"/><stop offset=".52" stop-color="#814722" stop-opacity=".43"/><stop offset="1" stop-color="#3f261b" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${id}-rounded-waist" cx=".41" cy=".38" r=".55">
        <stop stop-color="${rubber ? "#847e77" : "#f9dec0"}" stop-opacity=".72"/>
        <stop offset=".45" stop-color="${rubber ? "#625e58" : "#e3b88f"}" stop-opacity=".46"/>
        <stop offset="1" stop-color="${rubber ? "#322f29" : "#9b603e"}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}-fiddleback-relief" gradientUnits="userSpaceOnUse" x1="420" y1="489" x2="403" y2="738">
        <stop stop-color="#2d2926"/>
        <stop offset=".36" stop-color="#5c5651"/>
        <stop offset=".50" stop-color="#3a3531"/>
        <stop offset=".61" stop-color="#1f1c1a"/>
        <stop offset=".78" stop-color="#34302f"/>
        <stop offset="1" stop-color="#4b4443"/>
      </linearGradient>
      <radialGradient id="${id}-fiddleback-light" gradientUnits="userSpaceOnUse" cx="390" cy="560" r="168" gradientTransform="translate(0 324) scale(1 .42)">
        <stop stop-color="#e2d2bb" stop-opacity=".34"/>
        <stop offset=".54" stop-color="#b29a81" stop-opacity=".15"/>
        <stop offset="1" stop-color="#a88d75" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}-heel" x1=".1" y1="0" x2=".63" y2="1">
        <stop stop-color="#ddaa76"/><stop offset=".7" stop-color="#b87c4b"/><stop offset="1" stop-color="#926240"/>
      </linearGradient>
      <linearGradient id="${id}-rubber" x1=".22" y1=".04" x2=".77" y2="1">
        <stop stop-color="${rubber?'#504d4a':'#48433f'}"/><stop offset=".4" stop-color="${rubber?'#3c3937':'#332f2b'}"/><stop offset="1" stop-color="#252220"/>
      </linearGradient>
      <clipPath id="${id}-leather-clip"><path d="${leather}"/></clipPath>
      <filter id="${id}-soft" filterUnits="userSpaceOnUse" x="88" y="408" width="880" height="374"><feGaussianBlur stdDeviation="4.2"/></filter>
      <filter id="${id}-waist-blend" filterUnits="userSpaceOnUse" x="80" y="400" width="900" height="395"><feGaussianBlur stdDeviation="12"/></filter>
      <filter id="${id}-shadow" x="-20%" y="-150%" width="140%" height="400%"><feGaussianBlur stdDeviation="12"/></filter>
      <filter id="${id}-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".45" numOctaves="2" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComposite in2="SourceGraphic" operator="in"/>
      </filter>
    </defs>
    <g class="lit-study"><g id="${id}-light-source" data-light-source>
    <path d="M125 690C231 705 303 704 387 699C449 697 505 716 589 736C669 738 742 712 838 709" fill="none" stroke="#2b211a" opacity=".35" stroke-width="22" stroke-linecap="round" filter="url(#${id}-shadow)"/>
    <path d="${outline}" fill="url(#${id}-edge)" stroke="#524031" stroke-width="1.6"/>
    ${exposedUpper(s,id,outline)}
    <path d="M108 600Q103 705 214 713Q402 695 532 727L590 743" fill="none" stroke="#170f0b" stroke-width="45" opacity=".52" clip-path="url(#${id}-foot)" filter="url(#${id}-waist-blend)"/>
    ${fiddleback ? "" : `<path d="M113 592C117 556 144 529 185 518C225 507 269 508 309 510C411 514 477 492 553 460" fill="none" stroke="#eee4d8" stroke-width="2.5" opacity=".45"/>
    <path d="M118 652C140 691 189 707 239 708C288 708 337 702 393 702C441 702 490 711 531 725" fill="none" stroke="${edgeLight}" stroke-width="2.2" opacity=".5"/>`}
    <path d="${leather}" fill="url(#${id}-${rubber ? "rubber" : "leather"})" stroke="#5f402e" stroke-width="1.65"/>
    ${rubber ? "" : `<path d="${leather}" fill="url(#${id}-crown)" opacity="${jr?.38:1}"/>
      ${jr?`<filter id="${id}-bloom" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".019" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 .36 0 0 0 0 .12 0 0 0 0 .04 1 0 0 0 -.32"/><feComposite in2="SourceGraphic" operator="in"/></filter>
        <path d="${leather}" filter="url(#${id}-bloom)" opacity=".48"/>`:""}
      ${fiddleback ? "" : `<g clip-path="url(#${id}-leather-clip)"><path d="M307 528C363 550 414 556 451 539C482 526 514 512 548 476L504 579C468 613 447 654 418 681C371 674 331 681 297 690C275 638 281 568 307 528Z" fill="url(#${id}-waist)" filter="url(#${id}-waist-blend)"/></g>`}
      <path d="${leather}" fill="#994c27" filter="url(#${id}-grain)" opacity=".12"/>`}
    ${waist === "round" ? `<path data-waist="round" d="M303 543C347 549 385 563 428 553C471 543 506 518 568 477C565 554 544 613 504 661C463 691 414 672 375 672C340 673 320 675 300 681C288 639 289 583 303 543Z" fill="url(#${id}-rounded-waist)" clip-path="url(#${id}-leather-clip)" filter="url(#${id}-waist-blend)"/>` : ""}
    ${fiddleback ? `<g data-waist="fiddleback" clip-path="url(#${id}-leather-clip)">
      <path d="${waistShape}" fill="url(#${id}-fiddleback-relief)"/>
      <path d="${waistShape}" fill="url(#${id}-fiddleback-light)"/>
      <path d="M296 604Q405 581 505 603Q406 598 296 611Z" fill="#f7e6ce" opacity=".34" filter="url(#${id}-soft)"/>
      <path d="M296 609Q403 593 505 603Q413 606 296 629Z" fill="#0b0603" opacity=".57" filter="url(#${id}-soft)"/>
      <path d="M298 608Q396 590 505 603Q398 596 298 608Z" fill="#dbcdb8" opacity=".34"/>
    </g>` : ""}
    ${topy?vibramTopy(id,topyPatch,fiddleback):""}
    <path d="${heel}" fill="url(#${id}-${rubber ? "rubber" : "heel"})" stroke="#59402f" stroke-width="1.8"/>
    ${rubber ? studdedSole(id,leather,heel) : `<path d="${fiddleback ? "M161 536C144 552 135 573 135 593C132 618 139 639 156 650C170 660 187 667 204 671Z" : "M136 546C120 564 108 594 112 620C115 646 130 664 152 673C165 678 181 678 201 677L136 546Z"}" fill="url(#${id}-rubber)" stroke="#5d534a" stroke-width="1.4"/>`}
    ${fiddleback ? `<path d="M314 518C302 550 294 579 294 607C292 631 296 650 301 669" fill="none" stroke="#63432f" stroke-width="2.3" opacity=".52"/>` : `<path d="M305 526C292 550 284 573 280 600C275 630 281 663 296 689" stroke="#482e21" stroke-opacity=".62" stroke-width="4" fill="none"/>
    <path d="M311 529C296 557 289 580 287 603C285 633 288 658 299 679" stroke="#ffe1b8" stroke-opacity=".2" stroke-width="2.6" fill="none"/>`}
    ${jr ? jrStamp(id) : ""}
    ${soleRelief(id,leather,heel,outline,s)}
    ${plate ? `<g clip-path="url(#${id}-leather-clip)">
      <g transform="matrix(.82 0 0 .86 636 427)">${toePlateArtwork(`${id}-plate`)}</g>
    </g>` : ""}
    </g></g>
  </svg>`;
}

const catalogue = {tobacco:{handle:"soho-boots-black",edge:"natural",ids:variants},
brown:{
  "handle": "soho-boots-brown-suede-1",
  "edge": "brown",
  "ids": {
    "5-E": "68531042812082",
    "5-F": "68531042844850",
    "5.5-E": "68531042877618",
    "5.5-F": "68531042910386",
    "6-E": "68531042943154",
    "6-F": "68531042975922",
    "6.5-E": "68531043008690",
    "6.5-F": "68531043041458",
    "7-E": "68531043074226",
    "7-F": "68531043106994",
    "7.5-E": "68531043139762",
    "7.5-F": "68531043172530",
    "8-E": "68531043205298",
    "8-F": "68531043238066",
    "8.5-E": "68531043270834",
    "8.5-F": "68531043303602",
    "9-E": "68531043336370",
    "9-F": "68531043369138",
    "9.5-E": "68531043401906",
    "9.5-F": "68531043434674",
    "10-E": "68531043467442",
    "10-F": "68531043500210",
    "10.5-E": "68531043532978",
    "10.5-F": "68531043565746",
    "11-E": "68531043598514",
    "11-F": "68531043631282",
    "11.5-E": "68531043664050",
    "11.5-F": "68531043696818",
    "12-E": "68531043729586",
    "12-F": "68531043762354"
  }
},
black:{
  "handle": "soho-boots-bourbon-grain-cognac",
  "edge": "black",
  "ids": {
    "5-E": "46890160718002",
    "5-F": "46890160750770",
    "5.5-E": "46890160783538",
    "5.5-F": "46890160816306",
    "6-E": "46890160849074",
    "6-F": "46890160881842",
    "6.5-E": "46890160914610",
    "6.5-F": "46890160947378",
    "7-E": "46890160980146",
    "7-F": "46890161012914",
    "7.5-E": "46890161045682",
    "7.5-F": "46890161078450",
    "8-E": "46890161111218",
    "8-F": "46890161143986",
    "8.5-E": "46890161176754",
    "8.5-F": "46890161209522",
    "9-E": "46890161242290",
    "9-F": "46890161275058",
    "9.5-E": "46890161307826",
    "9.5-F": "46890161340594",
    "10-E": "46890161373362",
    "10-F": "46890161406130",
    "10.5-E": "46890161438898",
    "10.5-F": "46890161471666",
    "11-E": "46890161504434",
    "11-F": "46890161537202",
    "11.5-E": "46890161569970",
    "11.5-F": "46890161602738",
    "12-E": "46890161635506",
    "12-F": "46890161668274"
  }
},
museum:{
  "handle": "soho-boots-sand-suede",
  "edge": "brown",
  "ids": {
    "5-E": "46890117202098",
    "5-F": "46890117234866",
    "5.5-E": "46890117267634",
    "5.5-F": "46890117300402",
    "6-E": "46890117333170",
    "6-F": "46890117365938",
    "6.5-E": "46890117398706",
    "6.5-F": "46890117431474",
    "7-E": "46890117464242",
    "7-F": "46890117497010",
    "7.5-E": "46890117529778",
    "7.5-F": "46890117562546",
    "8-E": "46890117595314",
    "8-F": "46890117628082",
    "8.5-E": "46890117660850",
    "8.5-F": "46890117693618",
    "9-E": "46890117726386",
    "9-F": "46890117759154",
    "9.5-E": "46890117791922",
    "9.5-F": "46890117824690",
    "10-E": "46890117857458",
    "10-F": "46890117890226",
    "10.5-E": "46890117922994",
    "10.5-F": "46890117955762",
    "11-E": "46890117988530",
    "11-F": "46890118021298",
    "11.5-E": "46890118054066",
    "11.5-F": "46890118086834",
    "12-E": "46890118119602",
    "12-F": "46890118152370"
  }
},
};
