'use strict';
// Original lightweight pictograms. They identify equipment, not movement technique.
const EQUIPMENT_ART={
 dumbbell:['Halteres','<path d="M22 32h20"/><rect x="15" y="20" width="7" height="24" rx="2"/><rect x="42" y="20" width="7" height="24" rx="2"/><path d="M10 25v14m44-14v14"/>'],
 barbell:['Barra com anilhas','<path d="M7 32h50"/><rect x="14" y="19" width="6" height="26" rx="1"/><rect x="44" y="19" width="6" height="26" rx="1"/><path d="M10 24v16m44-16v16"/>'],
 bench:['Banco de supino','<path d="M10 53V15m44 38V15M8 22h48m-42-6v12m36-12v12M19 43v10m26-10v10"/><rect x="16" y="36" width="32" height="7" rx="2"/>'],
 incline:['Banco inclinado','<path d="M9 53V13m46 40V13M7 22h50m-42-6v12m35-12v12M20 42v11m24-12v12"/><path d="M19 39l22-13 4 6-22 13z"/><path d="M15 43h10"/>'],
 decline:['Banco declinado','<path d="M9 53V13m46 40V13M7 22h50m-42-6v12m35-12v12M20 36v17m24-11v11"/><path d="M18 30l28 13-3 6-28-13z"/>'],
 smith:['Smith / barra guiada','<path d="M10 55V10h44v45M17 12v42m30-42v42M7 55h50M12 30h40m-32 8v13m23-13v13"/><rect x="20" y="35" width="23" height="6" rx="1"/><path d="M22 25v10m20-10v10"/>'],
 rack:['Suporte para agachamento','<path d="M12 55V12h40v43M7 55h15m20 0h15M7 25h50m-38-7v14m26-14v14M12 40h8m24 0h8"/>'],
 leg45:['Leg press 45°','<path d="M8 54h48M16 49l31-34m-22 38l29-32M13 36l8 10 13-1M12 36l-5 4 13 13h13"/><path d="M38 12l16 14M42 9l16 14M39 29l8 7"/><circle cx="47" cy="32" r="6"/>'],
 legHorizontal:['Leg press horizontal','<path d="M6 53h52M11 22v21h16m-16 0v10m39-33v25m-5-28h10v29H45zM27 43h18m-18 6h18"/><rect x="10" y="39" width="18" height="6" rx="2"/>'],
 hack:['Hack squat','<path d="M7 55h50M19 51L44 10m-17 44l25-42M11 46l18 9M27 30l11 7m-6-12l9 6"/><path d="M30 25l10-16 6 4-10 16z"/><circle cx="47" cy="31" r="7"/>'],
 pendulum:['Agachamento pendular','<path d="M7 55h50M49 55V10H25l-4 24m-6-2h14M11 47l19 6M20 34l7 13"/><circle cx="24" cy="12" r="4"/><circle cx="43" cy="37" r="8"/>'],
 extension:['Cadeira extensora','<path d="M8 53h47M15 18v22h23l9 9M16 42v11m22-12v12"/><rect x="11" y="15" width="7" height="23" rx="2"/><rect x="16" y="36" width="23" height="7" rx="2"/><circle cx="47" cy="46" r="5"/><path d="M53 14v25m-5-23h9m-9 6h9m-9 6h9"/>'],
 seatedCurl:['Cadeira flexora','<path d="M7 54h51M15 18v22h24l10-9M16 42v12m22-13v13"/><rect x="11" y="15" width="7" height="23" rx="2"/><rect x="16" y="36" width="23" height="7" rx="2"/><circle cx="47" cy="32" r="5"/><path d="M27 29h13m-11 0v8"/>'],
 lyingCurl:['Mesa flexora','<path d="M9 53l6-16m28 0l5 16M8 53h12m22 0h12M42 36l9-12"/><path d="M8 33l21-5 17 6-2 7-15-6-20 5z"/><circle cx="53" cy="22" r="5"/>'],
 standingCurl:['Flexora em pé','<path d="M8 54h47M21 53V15h24v18M21 23l-9 3m9 15h14l6 8"/><rect x="18" y="16" width="7" height="21" rx="2"/><circle cx="43" cy="48" r="5"/>'],
 hipMachine:['Cadeira adutora / abdutora','<path d="M14 55h36M32 43v12M20 38l-8 12m32-12l8 12"/><rect x="25" y="10" width="14" height="24" rx="3"/><path d="M22 34h20v9H22zM16 31l8 7m24-7l-8 7"/><rect x="10" y="25" width="7" height="15" rx="2"/><rect x="47" y="25" width="7" height="15" rx="2"/>'],
 hipThrust:['Máquina de elevação pélvica','<path d="M8 53h49M15 34v19m22-24l12 20M7 30h19v8H7zM26 40l17-2M45 47l10 5"/><circle cx="35" cy="28" r="8"/><path d="M33 28h4"/>'],
 glute:['Máquina de glúteos','<path d="M8 54h49M16 54V12h26M16 24h21m-2-7v14M22 43l21-6 9 9"/><rect x="17" y="32" width="19" height="7" rx="2"/><circle cx="49" cy="44" r="5"/>'],
 calfSeated:['Panturrilha sentada','<path d="M8 54h48M16 43v11m13-13v13M29 24h16l2 21M40 51h14"/><rect x="9" y="35" width="25" height="7" rx="2"/><rect x="35" y="23" width="16" height="6" rx="2"/><circle cx="44" cy="35" r="6"/>'],
 calfStanding:['Panturrilha em pé','<path d="M8 55h48M14 55V10h36v45M20 22h24m-22-1v8m20-8v8M24 49h16v6H24"/><rect x="22" y="16" width="20" height="7" rx="2"/><path d="M49 20h7m-7 7h7m-7 7h7"/>'],
 fly:['Peck deck / voador','<path d="M12 54h40M32 44v10M32 11v17M16 13l-6 8v16m38-24l6 8v16M10 37h8m36 0h-8"/><rect x="27" y="23" width="10" height="18" rx="2"/><rect x="22" y="40" width="20" height="6" rx="2"/><path d="M16 13h32"/>'],
 press:['Máquina de supino','<path d="M8 54h48M21 13v40m0-36h22l8 17m-9 1h11M20 42h20l5 12"/><rect x="17" y="22" width="7" height="18" rx="2"/><rect x="22" y="38" width="18" height="6" rx="2"/><circle cx="45" cy="21" r="6"/>'],
 shoulder:['Desenvolvimento na máquina','<path d="M12 54h40M32 44v10M13 27V12h38v15M10 27h10m24 0h10"/><rect x="27" y="23" width="10" height="18" rx="2"/><rect x="22" y="40" width="20" height="6" rx="2"/><circle cx="16" cy="14" r="5"/><circle cx="48" cy="14" r="5"/>'],
 lateral:['Elevação lateral na máquina','<path d="M12 54h40M32 44v10M24 27l-11 6-5-10m32 4l11 6 5-10"/><rect x="27" y="14" width="10" height="25" rx="2"/><rect x="22" y="40" width="20" height="6" rx="2"/><path d="M10 19l8 6m36-6l-8 6"/>'],
 row:['Máquina de remada','<path d="M8 54h48M17 43v11m20-11v11M48 12v42M46 19l-12 9M27 28h12"/><rect x="10" y="37" width="21" height="6" rx="2"/><path d="M32 33l5-8 5 3-5 8z"/><circle cx="48" cy="23" r="7"/>'],
 tbar:['Remada cavalinho','<path d="M7 54h50M13 50l33-25m-6-6l12 16M19 44l7-18m-9-2l18 9M35 50l-7-19"/><circle cx="44" cy="27" r="8"/>'],
 pulldown:['Puxada alta','<path d="M8 54h48M48 54V10H17v9M8 23l9-4 9 4M17 19v-6M23 43v11M48 17l-5 27"/><rect x="12" y="37" width="22" height="6" rx="2"/><path d="M40 43h14m-14 4h14m-14-8h14"/>'],
 cable:['Estação de polia','<path d="M10 54h44M15 54V10h34v44M22 13v33m20-33v33M22 18l11 11 9-11M33 29v9m-5 3l5-3 5 3M18 46h8m12 0h8"/><circle cx="22" cy="16" r="3"/><circle cx="42" cy="16" r="3"/>'],
 crossover:['Crossover / polias','<path d="M6 54h13m26 0h13M12 54V10h40v44M17 16l12 15m18-15L35 31M26 30l5 6m7-6l-5 6M9 40h6m-6 5h6m34-5h6m-6 5h6"/><circle cx="16" cy="14" r="3"/><circle cx="48" cy="14" r="3"/>'],
 scott:['Banco / máquina Scott','<path d="M8 54h48M17 42v12m18-16v16M20 23l22 10M16 28l22 10 4-7-22-10z"/><rect x="10" y="38" width="18" height="6" rx="2"/><path d="M32 18l17 8m-14-13l-5 10m21-2l-5 10"/>'],
 dip:['Paralelas / máquina assistida','<path d="M10 55V13h44v42M10 28h14v8m30-8H40v8M22 49h20M17 55h30M22 13v-4h20v4"/><rect x="25" y="39" width="14" height="6" rx="2"/>'],
 pullup:['Barra fixa','<path d="M11 55V12h42v43M6 12h52M18 7v10m28-10v10M7 55h9m32 0h9"/>'],
 abdominal:['Máquina abdominal','<path d="M9 54h46M18 42v12m21-14v14M21 15l20 10-5 11M32 19l5-7"/><rect x="13" y="36" width="26" height="7" rx="2"/><circle cx="21" cy="16" r="5"/><path d="M35 47h14"/>'],
 roman:['Banco de extensão lombar','<path d="M8 54h48M15 51l24-29m-9 10l14 22M34 18l15 10-4 7-15-10zM12 39l10 7"/><circle cx="13" cy="40" r="4"/>'],
 treadmill:['Esteira','<path d="M6 47h47l5 7H10zM42 46l5-29h10M43 17l-6 9M45 12h13v7H45zM16 48l31 1"/><circle cx="15" cy="54" r="2"/><circle cx="49" cy="54" r="2"/>'],
 bike:['Bicicleta ergométrica','<circle cx="24" cy="40" r="13"/><circle cx="24" cy="40" r="3"/><path d="M24 40l14-13 9 26M12 54h40M21 22h13m-7 0l-3 18m14-13l6-12h10M24 40l8 4m-3 2h8"/>'],
 recumbent:['Bicicleta horizontal','<circle cx="46" cy="41" r="11"/><path d="M8 54h48M11 19l5 19h14M15 39v15m15-13l16 1M41 41l6-7m-3-2h8"/><rect x="16" y="35" width="17" height="6" rx="2"/>'],
 airbike:['Air bike','<circle cx="20" cy="40" r="14"/><path d="M20 27v26M7 40h26m-22-9l19 18m0-18L11 49M21 40l19-9 10 23M39 29l8-15m-9 7h13M9 55h46M33 34l1-17m-4 0h10"/>'],
 elliptical:['Elíptico','<ellipse cx="25" cy="43" rx="17" ry="10"/><path d="M10 55h45M22 46l16-29 4-7M33 47l10-24 10-7M18 45h13m3 1h14M30 42l-5-24"/>'],
 stairs:['Escada ergométrica','<path d="M8 53h45V27H39v8H29v8H19v10M16 42V18l27-8v17M49 27V10h-6M11 54h45"/>'],
 rower:['Remo ergométrico','<circle cx="49" cy="34" r="10"/><path d="M7 48h49M11 48l-3 7m43-7l5 7M18 40h13v7H18zM28 40l9-14M34 24l8 4M39 30l-9-8m-4-2l8 4"/>'],
 mat:['Colchonete / solo','<path d="M9 47l16-28h30L39 47zM9 47v5h30l16-28v-5M17 42h19M21 35h19M25 28h19"/>'],
 pushup:['Exercício no solo','<circle cx="14" cy="25" r="5"/><path d="M20 29l24 8 9 11M23 31l-6 17h10M8 54h48M44 37l-3 11h8"/>'],
 squat:['Agachamento / peso corporal','<circle cx="35" cy="12" r="5"/><path d="M34 20l-8 16 17 5-6 12h11M28 34l-13 7 6 12h-9M32 23l-11 2-9-4M8 58h48"/>'],
 run:['Caminhada / corrida','<circle cx="39" cy="11" r="5"/><path d="M35 20l-9 15 11 7-4 13h10M27 34l-9 12H8M32 22l-12 1-6 8m20-6l10 7 10-4"/>'],
 stretch:['Mobilidade / alongamento','<circle cx="32" cy="13" r="5"/><path d="M32 22v17m0-13L15 18m17 8l17-8M32 39L18 53H9m23-14l14 14h9M8 58h48"/>'],
 machine:['Aparelho de musculação','<path d="M9 54h46M15 54V11h34v43M24 15v16m-5 0h10M23 43v11m16-11v11"/><rect x="21" y="37" width="20" height="6" rx="2"/><path d="M44 35h10m-10 5h10m-10 5h10"/>']
};
function equipmentKey(exercise){const known=typeof allExercises==='function'?allExercises().find(x=>x.id===exercise.sourceId||x.name===exercise.name):null;const equipment=exercise.equipment||known?.equipment||'';const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const n=norm(exercise.name||''),e=norm(equipment);
 if(/esteira/.test(n))return 'treadmill';if(/bicicleta horizontal/.test(n))return 'recumbent';if(/air bike/.test(n))return 'airbike';if(/bicicleta/.test(n))return 'bike';if(/eliptico/.test(n))return 'elliptical';if(n==='escada')return 'stairs';if(/remo ergometrico/.test(n))return 'rower';
 if(/leg press 45/.test(n))return 'leg45';if(/leg press/.test(n))return 'legHorizontal';if(/hack/.test(n))return 'hack';if(/pendular/.test(n))return 'pendulum';if(/smith/.test(n))return 'smith';
 if(/extensora/.test(n))return 'extension';if(/mesa flexora/.test(n))return 'lyingCurl';if(/cadeira flexora/.test(n))return 'seatedCurl';if(/flexora em pe/.test(n))return 'standingCurl';if(/cadeira (adu|abdu)tora/.test(n))return 'hipMachine';if(/panturrilha sentada/.test(n))return 'calfSeated';if(n==='panturrilha em pe')return 'calfStanding';
 if(/scott/.test(n))return 'scott';if(/barra fixa assistida|mergulho assistido/.test(n))return 'dip';if(/barra fixa/.test(n))return 'pullup';if(/paralelas/.test(n))return 'dip';if(/cavalinho/.test(n))return 'tbar';if(/extensao lombar no banco/.test(n))return 'roman';
 if(e==='polia'||/polia|crossover|corda/.test(n)){if(/crossover/.test(n))return 'crossover';if(/puxada|pulldown/.test(n))return 'pulldown';return 'cable'}
 if(e==='maquina'||/maquina|articulad/.test(n)){if(/peck deck|voador|crucifixo inverso/.test(n))return 'fly';if(/supino/.test(n))return 'press';if(/desenvolvimento/.test(n))return 'shoulder';if(/elevacao lateral/.test(n))return 'lateral';if(/remada/.test(n))return 'row';if(/puxada|pullover/.test(n))return 'pulldown';if(/elevacao pelvica/.test(n))return 'hipThrust';if(/gluteo/.test(n))return 'glute';if(/abdominal|extensao lombar/.test(n))return 'abdominal';return 'machine'}
 if(/supino/.test(n)){if(/inclinado/.test(n))return 'incline';if(/declinado/.test(n))return 'decline';return 'bench'}
 if(e==='halteres'||/halteres/.test(n))return 'dumbbell';if(e==='barra'||/com barra/.test(n)){if(/agachamento/.test(n))return 'rack';return 'barbell'}
 if(/mobilidade|alongamento|rotacao toracica/.test(n))return 'stretch';if(/flexao/.test(n))return 'pushup';if(/agachamento|afundo/.test(n))return 'squat';if(/caminhada|corrida|polichinelo/.test(n))return 'run';if(e==='peso corporal')return 'mat';return 'machine';
}
function equipmentIcon(exercise,compact=false){const [label,art]=EQUIPMENT_ART[equipmentKey(exercise)];return `<div class="equipment-icon ${compact?'compact':''}" title="${label}"><svg viewBox="0 0 64 64" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${art}</g></svg></div>`}
