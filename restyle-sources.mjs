import { readFile, writeFile } from 'node:fs/promises';

const files = [
  'bhel_computer_programming_chapter_1_complete_study_notes.html',
  'bhel_data_structures_and_algorithms_chapter_2_complete_study_notes.html',
  'bhel_computer_architecture_chapter_3_complete_study_notes.html',
  'bhel_operating_systems_chapter_4_complete_study_notes.html',
  'bhel_database_and_information_systems_chapter_5_study_notes.html',
  'bhel_ai_machine_learning_chapter_6_study_notes.html',
  'bhel_computer_networks_chapter_7_study_notes.html',
  'bhel_software_engineering_chapter_8_study_notes.html',
  'bhel_cryptography_and_network_security_chapter_9_complete_study_notes.html',
  'bhel_computer_graphics_chapter_10_complete_study_notes.html',
  'bhel_appendix_a_numerical_practice_workbook_50_solved_numericals.html',
  'bhel_appendices_b_f_practice_tests_1_3_quick_revision_tables_last_day_formula_sheet.html',
];

const tasteCss = `
/* TASTE FRONTEND LAYER — visual-only, source content remains unchanged */
:root{
  --bg:#f5f3ed;--panel:#fffdf8;--panel2:#f0eee6;--ink:#242723;--muted:#73766e;
  --line:#d8d6cc;--navy:#26352f;--blue:#4d765f;--cyan:#d27b46;--coral:#bd4b2d;
  --green:#39745d;--gold:#a36b28;--quote:#f4ebe1;--tablehead:#ece8dd;
  --shadow:0 16px 34px rgba(48,48,39,.09);--shadow-sm:0 4px 14px rgba(48,48,39,.07)
}
:root[data-theme="dark"]{
  --bg:#151a18;--panel:#1d2521;--panel2:#27302b;--ink:#eef0e9;--muted:#aeb5ad;
  --line:#3a4640;--navy:#101713;--blue:#8bc5a6;--cyan:#e7a26b;--coral:#f18463;
  --green:#71c5a1;--gold:#e5b777;--quote:#332d27;--tablehead:#29352f;
  --shadow:0 18px 40px rgba(0,0,0,.28);--shadow-sm:0 5px 16px rgba(0,0,0,.22)
}
html{scroll-padding-top:86px}
body{background:var(--bg);color:var(--ink);font-size:15.5px;line-height:1.75}
.progress-track{height:5px;background:transparent}
.progress-bar{background:linear-gradient(90deg,var(--green),var(--cyan),var(--coral))}
.topbar{top:5px;background:rgba(38,53,47,.96);border-bottom:1px solid rgba(255,255,255,.16);box-shadow:0 5px 18px rgba(20,28,24,.13)}
.topbar-inner{max-width:1360px;padding:13px 24px;gap:16px}
.brand-mark{background:var(--cyan);color:var(--navy);border-radius:50%;box-shadow:none}
.brand-title{font-family:Georgia,serif;font-weight:500;letter-spacing:-.01em}
.brand-sub{color:#d3ddd4;letter-spacing:.06em}
.toolbar{gap:8px}.search-wrap{max-width:430px}.search-wrap input{background:rgba(255,255,255,.11);border-color:rgba(255,255,255,.22);color:#fff;border-radius:8px}.search-wrap input::placeholder{color:#c9d2ca}.tool-btn{border-radius:8px;background:transparent;border-color:rgba(255,255,255,.22);color:#edf3ed}.tool-btn:hover{background:rgba(255,255,255,.12);border-color:var(--cyan)}
.layout{max-width:1360px;gap:28px;padding:28px 24px 58px}
.sidebar{top:96px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:18px 15px;box-shadow:var(--shadow-sm)}
.sidebar-head{border-bottom-color:var(--line);padding-bottom:12px}.sidebar-label{color:var(--muted);letter-spacing:.02em;text-transform:none}.sidebar-pct{color:var(--green)}
.toc a{border-left-color:transparent;border-radius:6px;color:var(--muted);padding:8px 9px}.toc a:hover{background:var(--panel2);color:var(--ink)}.toc a.active{background:var(--quote);border-left-color:var(--coral);color:var(--ink)}
.hero{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:32px 34px;box-shadow:var(--shadow);margin-bottom:22px}.hero-kicker{color:var(--coral);letter-spacing:.02em;text-transform:none;font-size:12px;font-weight:750}.hero h1{font-family:Georgia,serif;letter-spacing:-.035em;font-weight:500}.hero-tags{gap:7px}.hero-tags span,.chip{background:var(--panel2);border:1px solid var(--line);color:var(--muted);border-radius:99px}
.chapter{background:var(--panel);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow-sm);margin:14px 0;overflow:hidden}.chapter summary{padding:16px 18px;font-size:16px}.chapter summary:hover{background:var(--panel2)}.chapter[open] summary{border-bottom:1px solid var(--line)}.ch-badge{background:var(--quote);border:1px solid color-mix(in srgb,var(--coral) 28%,var(--line));color:var(--coral);border-radius:6px;min-width:42px}.chapter-body{padding:22px 24px 26px}
.def-box,.analogy-box,.formula-box,.trap-box,.example-box,.proc-box{border-radius:10px;box-shadow:none}.def-box{background:color-mix(in srgb,var(--quote) 74%,var(--panel));border-left-color:var(--coral)}.formula-box{background:color-mix(in srgb,var(--green) 10%,var(--panel));border-left-color:var(--green)}.analogy-box{background:color-mix(in srgb,var(--gold) 10%,var(--panel));border-left-color:var(--gold)}.trap-box{background:color-mix(in srgb,var(--coral) 10%,var(--panel));border-left-color:var(--coral)}
.table-wrap{border:1px solid var(--line);border-radius:9px;box-shadow:none}.table-wrap table{font-size:13px}.table-wrap th{background:var(--tablehead);color:var(--ink)}.table-wrap td,.table-wrap th{border-color:var(--line)}
.diagram-box,.svg-wrap{background:var(--panel2);border:1px solid var(--line);border-radius:10px}.diagram-caption,.fig-cap{color:var(--muted)}
.calc-panel,.quiz-scoreboard,.q-card,.mini-card,.f-card{background:var(--panel);border-color:var(--line);box-shadow:var(--shadow-sm);border-radius:10px}.calc-tab,.quiz-btn,.preset-btn,.hero-btn,.t-btn{border-radius:8px}.quiz-btn,.hero-btn{background:var(--navy);border-color:var(--navy)}.quiz-btn:hover,.hero-btn:hover{background:var(--green)}
.footer{border-top-color:var(--line);color:var(--muted)}
@media(max-width:780px){.layout{padding:17px 12px 36px;display:block}.sidebar{position:relative;top:auto;margin-bottom:16px}.hero{padding:24px 20px}.chapter-body{padding:18px 16px 22px}.topbar-inner{padding:10px 12px}.toolbar{gap:5px}.tool-btn{font-size:11px;padding:6px 7px}.search-wrap{min-width:120px}.brand-sub{display:none}}
@media print{.topbar,.sidebar,.mobile-toc{display:none!important}.layout{display:block;max-width:none;padding:0}.hero,.chapter{box-shadow:none;border-color:#bbb}}
`;

for (const file of files) {
  const source = await readFile(file, 'utf8');
  if (source.includes('TASTE FRONTEND LAYER')) continue;
  const updated = source.replace('</style>', `${tasteCss}</style>`);
  if (updated === source) throw new Error(`No style tag found in ${file}`);
  await writeFile(file, updated, 'utf8');
}
console.log(`Restyled ${files.length} source HTML files without changing body content.`);
