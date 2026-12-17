import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const jsPath = path.join(root, 'app.js');
const htmlPath = path.join(root, 'index.html');
const cssPath = path.join(root, 'styles.css');
const js = fs.readFileSync(jsPath, 'utf8');
const html = fs.readFileSync(htmlPath, 'utf8');
const css = fs.readFileSync(cssPath, 'utf8');
const failures = [];

const syntax = spawnSync(process.execPath, ['--check', jsPath], { encoding: 'utf8' });
if (syntax.status !== 0) failures.push(`JavaScript parse: ${(syntax.stderr || syntax.stdout).trim()}`);

const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]));
const allIds = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
const duplicates = allIds.filter((id, i, a) => a.indexOf(id) !== i);
if (duplicates.length) failures.push(`Duplicate HTML IDs: ${[...new Set(duplicates)].join(', ')}`);


if ((css.match(/\{/g) || []).length !== (css.match(/\}/g) || []).length) failures.push('CSS brace count is unbalanced.');
const localRefs = [...html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)].map(m => m[1]).filter(v => !/^(?:https?:|data:|#|mailto:|tel:|javascript:)/i.test(v));
for (const ref of localRefs) if (!fs.existsSync(path.join(root, ref))) failures.push(`Local HTML asset missing: ${ref}`);
const assetRefs = [...new Set([...js.matchAll(/assets\/[A-Za-z0-9_./-]+/g)].map(m => m[0]))];
for (const ref of assetRefs) if (!fs.existsSync(path.join(root, ref))) failures.push(`Local JS asset missing: ${ref}`);

const required = [
  'welcome','workspace','appTopbar','siteFooter','connection','googleLogin','viewContent',
  'viewTitle','viewEyebrow','downloadModal','closeDownload','acceptPolicy','acceptLegal',
  'legalModal','legalScroll','legalAgreementHint','legalSignOut','joinModal','joinForm',
  'tourDetailModal','publicProfileModal'
];
for (const id of required) if (!ids.has(id)) failures.push(`Required DOM id missing: #${id}`);

const cases = [...js.matchAll(/case\s*['"]([^'"]+)['"]\s*:/g)].map(m => m[1]);
for (const view of ['overview','tournaments','profile','wallet','history','notifications','inbox','community','support','operations']) {
  if (!cases.includes(view)) failures.push(`View route missing: ${view}`);
}

const workflows = [
  'publishTournamentResult','reviewDepositDirectWeb','reviewWithdrawalDirectWeb',
  'adjustWalletDirectWeb','sendCommunity','markAllRead','renderAdminOverview',
  'openStaffTournamentManage','uploadCloudinaryImage','ensureCommunityMember'
];
for (const fn of workflows) if (!js.includes(`function ${fn}(`) && !js.includes(`${fn} =`)) failures.push(`Core workflow missing: ${fn}`);

const endpoints = [...new Set([...js.matchAll(/['"](\/api\/[A-Za-z0-9_/?=&.-]+)['"]/g)].map(m => m[1].split('?')[0]))];
const expectedEndpoints = [
  '/api/cloudinary/sign','/api/tournaments/join','/api/withdrawals/submit',
  '/api/notifications/send','/api/mod/queue','/api/deposits/review',
  '/api/withdrawals/review','/api/tournaments/registration/review',
  '/api/tournaments/prize/payout','/api/admin/wallet-adjust'
];
for (const endpoint of expectedEndpoints) if (!endpoints.includes(endpoint)) failures.push(`Worker endpoint not referenced: ${endpoint}`);

if (/BEGIN PRIVATE KEY|FIREBASE_SERVICE_ACCOUNT_JSON|CLOUDINARY_API_SECRET/.test(js + html)) {
  failures.push('A private service credential pattern was found in frontend source.');
}
if (!/\.apk(?:["'?#]|$)/i.test(html)) failures.push('APK download link is not a direct .apk URL.');

console.log(`HTML IDs: ${ids.size}; routed views: ${cases.length}; Worker endpoints: ${endpoints.length}`);
if (failures.length) {
  console.error('\nFAIL'); failures.forEach(x => console.error(`- ${x}`)); process.exitCode = 1;
} else {
  console.log('PASS: JavaScript parses; required shell IDs, routes, workflows and Worker references are present.');
}
