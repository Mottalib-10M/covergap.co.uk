import { definePage } from '../../lib/guide-types';
import { DEFAULT_AGE, SICK_DEFAULTS as SD } from '../../lib/cover-defaults';

// Campaign 2027 (2026-11-23): the 2027/28 rates proposed by DWP on 11 November 2026, read on the cover gap
// (what the state pays while you cannot work), not on the SSP rate alone, which is statutorypay.co.uk's subject.
const CASE = { monthlyPay: SD.pay, monthlyNeed: SD.need, fullWeeks: SD.full, halfWeeks: 0, age: DEFAULT_AGE, employee: true };

export default definePage({
  id: 'income-protection-2027-28',
  group: 'income',
  order: 105,
  tool: { kind: 'mini:gap27', props: { pay: SD.pay, need: SD.need, full: SD.full, age: DEFAULT_AGE } },
  related: ['income-protection-insurance', 'statutory-sick-pay-income-protection', 'income-protection-deferred-period', 'self-employed-income-protection'],
  sources: ['gov_rates_2027', 'gov_rates', 'gov_ssp', 'gov_esa'],
  slug: 'income-protection-2027-28',
  published: '2026-11-23',
  nav: 'Sick pay gap in 2027/28',
  card: 'The state money while you cannot work from April 2027: Statutory Sick Pay, New Style ESA and Universal Credit at the new rates, and the gap left.',
  title: 'Income Protection 2027/28: Sick Pay Gap at the New Rates',
  description: 'Income protection in 2027/28: SSP, New Style ESA and Universal Credit at the rates DWP proposed for April 2027, against 2026/27, and the gap a policy fills.',
  h1: 'Income protection in 2027/28: the sick pay gap at the new state rates',
  intro: 'From April 2027 the state minimum while you cannot work rises a little. Enter your pay, what you spend and your company sick pay: the calculator gives the gap over two years at the 2027/28 rates, next to the same case today.',
  resume: (h) => {
    const Y = h.P.y2027, a = h.E.sickGap({ ...CASE, year: '2026/27' }), b = h.E.sickGap({ ...CASE, year: '2027/28' });
    const sspM = (x: number) => (x * h.P.weeksPerYear) / h.P.monthsPerYear;
    return `The Department for Work and Pensions published the benefit rates proposed for ${Y.taxYear} on 11 November 2026, following the written statement of 28 October 2026. From April 2027 Statutory Sick Pay, the minimum an employer pays for up to ${h.P.ssp.maxWeeks} weeks, goes from ${h.m2(h.P.ssp.weekly)} to ${h.m2(Y.ssp.weekly)} a week, about ${h.m(sspM(Y.ssp.weekly))} a month. New Style ESA (Employment and Support Allowance), the state benefit once sick pay ends, goes from ${h.m2(h.P.esa.assessment25)} to ${h.m2(Y.esa.assessment25)} a week at 25 or over. That is a rise of a few pounds a week, while outgoings stay where they are. Take the site's usual case: an employee of ${DEFAULT_AGE} earning ${h.m(SD.pay)} a month, spending ${h.m(SD.need)}, with ${SD.full} weeks of full company pay. Over two years off work, the gap is ${h.m(a.shortfall)} at the ${h.P.taxYear} rates and ${h.m(b.shortfall)} at the ${Y.taxYear} rates. The new rates trim the gap by ${h.m(a.shortfall - b.shortfall)}; income protection is still what fills the rest.`;
  },
  faqs: (h) => {
    const Y = h.P.y2027;
    return [
      { q: 'How much will Statutory Sick Pay be from April 2027?', a: `${h.m2(Y.ssp.weekly)} a week, or ${h.pc(h.P.ssp.earningsShare)} of average weekly pay if that is lower, against ${h.m2(h.P.ssp.weekly)} in ${h.P.taxYear}. The rate is the one DWP proposed on 11 November 2026; it takes effect in April 2027 once the uprating order is approved. It is paid for up to ${h.P.ssp.maxWeeks} weeks and is taxed like wages.` },
      { q: 'Does the new rate change how much income protection to buy?', a: `Hardly. At ${h.m2(Y.ssp.weekly)} a week, sick pay covers a small share of most households' outgoings, and New Style ESA after it pays ${h.m2(Y.esa.wrag)} a week in the work-related activity group. The monthly benefit to aim for still starts from your outgoings minus what would come in. A policy bought now keeps its own fixed or indexed benefit.` },
      { q: 'Is the Bereavement Support Payment going up in 2027/28?', a: `No. The proposed 2027/28 table keeps the lump sum at ${h.m(Y.bsp.higherLump)} with ${h.m(Y.bsp.higherMonthly)} a month for parents, and ${h.m(Y.bsp.standardLump)} with ${h.m(Y.bsp.standardMonthly)} a month otherwise, as in ${h.P.taxYear}. For a family losing an income, it covers a few months at most, which is why life cover is sized on years of income, not on this payment.` },
    ];
  },
  body: (h) => {
    const P = h.P, Y = P.y2027;
    const row = (label: string, a: number, b: number) => [label, h.m2(a), h.m2(b), h.m2(b - a)];
    const a = h.E.sickGap({ ...CASE, year: '2026/27' }), b = h.E.sickGap({ ...CASE, year: '2027/28' });
    const ph = (g: typeof a, lbl: string) => g.timeline.find((p) => p.label === lbl)?.weekly ?? 0;
    return `
<h2>State money while you cannot work: ${P.taxYear} and ${Y.taxYear}</h2>
<p>The weekly and monthly amounts below come from the ${h.src('gov_rates_2027', 'proposed benefit and pension rates for 2027 to 2028')}, set side by side with the ${h.src('gov_rates', '2026 to 2027 table')}. Most working-age benefits rise in line with prices. The support group rate of New Style ESA is the personal allowance plus the support component, added up here as in ${P.taxYear}.</p>
${h.table(['Payment', P.taxYear, Y.taxYear, 'Change'], [
    row('Statutory Sick Pay, a week (flat rate)', P.ssp.weekly, Y.ssp.weekly),
    row('New Style ESA, assessment phase, under 25, a week', P.esa.assessmentUnder25, Y.esa.assessmentUnder25),
    row('New Style ESA, assessment phase, 25 or over, a week', P.esa.assessment25, Y.esa.assessment25),
    row('New Style ESA, work-related activity group, a week', P.esa.wrag, Y.esa.wrag),
    row('New Style ESA, support group, a week', P.esa.support, Y.esa.support),
    row('ESA permitted work earnings, a week', P.esa.permittedWeeklyEarnings, Y.esa.permittedWeeklyEarnings),
    row('Universal Credit, single 25 or over, a month', P.uc.single25, Y.uc.single25),
    row('Universal Credit, single under 25, a month', P.uc.singleUnder25, Y.uc.singleUnder25),
    row('Universal Credit, couple, one or both 25 or over, a month', P.uc.couple25, Y.uc.couple25),
    row('Universal Credit, health element for new claims, a month', P.uc.lcwra, Y.uc.lcwra),
  ], `Rates of ${Y.taxYear} proposed by DWP on 11 November 2026, from April 2027. Before tax.`, ['l', 'r', 'r', 'r'])}
<p>Two lines do not move. The Universal Credit health element (limited capability for work and work-related activity) for claims made from April 2026 stays at ${h.m2(Y.uc.lcwra)} a month: the 2026 reform froze it for new claimants. The Bereavement Support Payment, paid to a surviving partner, stays at ${h.m(Y.bsp.higherLump)} plus ${h.m(Y.bsp.higherMonthly)} a month with children, ${h.m(Y.bsp.standardLump)} plus ${h.m(Y.bsp.standardMonthly)} a month without, as it has been since 2017.</p>

<h2>The same employee, week by week, at both rates</h2>
<p>An employee of ${DEFAULT_AGE} earning ${h.m(SD.pay)} a month before tax, who spends ${h.m(SD.need)} a month and whose contract gives ${SD.full} weeks of full pay, falls ill. After the company pay, ${h.src('gov_ssp', 'Statutory Sick Pay')} runs to week ${P.ssp.maxWeeks}; then ${h.src('gov_esa', 'New Style ESA')} pays the assessment rate for ${P.esa.assessmentWeeks} weeks and the work-related activity rate until it stops after one year. The engine of the calculator above gives these weekly amounts for each rate year.</p>
${h.table(['Phase', P.taxYear, Y.taxYear], [
    ['Statutory Sick Pay, a week', h.m2(ph(a, 'Statutory Sick Pay')), h.m2(ph(b, 'Statutory Sick Pay'))],
    ['New Style ESA, assessment rate, a week', h.m2(ph(a, 'New Style ESA, assessment rate')), h.m2(ph(b, 'New Style ESA, assessment rate'))],
    ['New Style ESA, work-related activity group, a week', h.m2(ph(a, 'New Style ESA, work-related activity group')), h.m2(ph(b, 'New Style ESA, work-related activity group'))],
    ['State and company money over two years', h.m(a.income), h.m(b.income)],
    ['Short of outgoings over two years', h.m(a.shortfall), h.m(b.shortfall)],
  ], `Employee of ${DEFAULT_AGE}, ${h.m(SD.pay)} a month, ${h.m(SD.need)} of outgoings, ${SD.full} weeks of full company pay, no policy.`, ['l', 'r', 'r'])}
<p>The rise is real but small against the gap: once company pay ends, Statutory Sick Pay and then New Style ESA cover between a fifth and a quarter of this household's outgoings, in either year, and nothing once ESA stops. An absence that starts in early 2027 and runs past April switches to the new rates at that point, so the actual figure lands between the two columns. The ${h.a('income-protection-insurance', 'full timeline')} adds a policy week by week, and the ${h.a('income-protection-deferred-period', 'deferred period calculator')} shows where a waiting time fits.</p>

<h2>What the new rates mean when choosing cover</h2>
<p>An income protection policy pays the monthly amount chosen when it was bought, sometimes indexed to prices; it does not shrink because the state pays a little more. So the April 2027 rates matter mostly for people deciding how much cover to buy now. The method stays the same: start from the monthly outgoings, take off what would still come in, and ask for the rest, within the share of earnings an insurer will cover. A policy of a few hundred pounds less a month rarely changes the premium much, while leaving a gap to fill from savings.</p>
<p>Self-employed people get no sick pay at all and go straight to New Style ESA, if their National Insurance record qualifies, or to Universal Credit. For them the 2027/28 change is the ESA and Universal Credit lines only; the ${h.a('self-employed-income-protection', 'self-employed page')} has the case without an employer. People on low pay get ${h.pc(P.ssp.earningsShare)} of their average weekly pay when that is below the flat rate, so the rise in the flat rate helps them only if they earn more than ${h.m2(Y.ssp.weekly / P.ssp.earningsShare)} a week.</p>

<p>Statutory Sick Pay changes on 6 April 2027 for pay periods from that date. New Style ESA and Universal Credit change in the first benefit week or assessment period starting on or after that date. Until then, the ${P.taxYear} rates apply, and every other page of the site keeps them. The figures here are those DWP proposed; Parliament approves them through the uprating order in the new year, and the table will follow it if anything moves. They are state minimums, before tax. This page is not financial advice.</p>
`;
  },
});
