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

for (const file of files) {
  const source = await readFile(file, 'utf8');
  const needle = '.hero{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:32px 34px;box-shadow:var(--shadow);margin-bottom:22px}.hero-kicker';
  const replacement = '.hero{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:32px 34px;box-shadow:var(--shadow);margin-bottom:22px}.hero h1{color:var(--ink)}.hero p{color:var(--muted)}.hero-kicker';
  if (!source.includes(needle)) throw new Error(`Hero style anchor not found in ${file}`);
  await writeFile(file, source.replace(needle, replacement), 'utf8');
}
console.log(`Fixed light-theme hero contrast in ${files.length} source HTML files.`);
