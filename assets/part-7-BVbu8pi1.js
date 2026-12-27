var e=[{id:`7`,num:``,title:`About this part`,intro:!0,blocks:[{html:`<p>This part shows how the model is checked: the test suite, the comparison with the ORC
certificates, and a plain verdict on what to trust (<a href="#guide=7.5" data-guide="7.5">7.5</a>).</p>
`}],words:30},{id:`7.1`,num:`7.1`,title:`Three layers`,blocks:[{html:`<p>The model is checked in three layers, from single formulas up to an instructor sailing it.
SCOPE Part G sets these layers. The real reliability risk is implementation
bugs, not the modeling approach, so each module is checked on its own before being
trusted.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Layer</th>
<th>What it checks</th>
<th>Status</th>
</tr>
</thead>
<tbody><tr>
<td><strong>1. Unit tests</strong></td>
<td>Each formula against known values: Helmbold slope (1.48 at AR 1, 3.88 at AR 4), stall angles, GZ zero at upright and AVS, boom-height wind 84–88% of the 10 m value, resistance zero at rest and rising, apparent wind edge cases</td>
<td>Done</td>
</tr>
<tr>
<td><strong>2. Scenario tests</strong></td>
<td>Whole-boat behavior against sailing knowledge and data: &quot;head to wind → no drive&quot;, &quot;more wind → more heel&quot;, &quot;heel → more leeway and weather helm&quot;, &quot;reefing moves the CE forward&quot;, ORC polar comparisons, tacks and irons</td>
<td>Done</td>
</tr>
<tr>
<td><strong>3. Instructor sanity pass</strong></td>
<td>An instructor sails the tool and checks every behavior and teaching claim</td>
<td><strong>Pending</strong>. Several [E] constants (telltale margins, <code>SLOT_COUPLING</code>, shape strengths) are flagged for tuning in it</td>
</tr>
</tbody></table></div>
`}],words:169},{id:`7.2`,num:`7.2`,title:`The test suite`,blocks:[{html:`<p>The automated tests check every model stage on its own and the whole boat against sailing
knowledge and data, so a change that breaks a relationship is caught before it ships.</p>
<p><strong>About this edition.</strong> This guide describes the code after these were built: the 3D view, the
Model Lab, smooth Auto-Trim, the Delft heel-resistance and wave methods, the spectral sea and
seaway motion, the sails feeling the boat&#39;s motion, the drills, the Polar and Validation tabs,
the Learn (Foundations) module, the 2026-10-11 desktop redesign and the first build of Compare.
Worked examples are steady-state results from the model with the tool&#39;s default inputs (including
2° of veer per 10 m). Most examples in Parts 2–4 were re-measured on 2026-10-12, after the
plain-language rewrite of this guide, the pointing and heave-to diagnosis and the pointing
recalibration. Where older docs and the code disagree, this guide follows the code.
Other docs: <code>SCOPE.md</code> (the spec), <code>docs/HOW_IT_WORKS.md</code> (per-phase formula tables),
<code>docs/RESEARCH_LOG.md</code> (sources and research decisions) and <code>BACKLOG.md</code> (known gaps).</p>
<p><code>npx vitest run</code>: at the last full run, <strong>970 passed, 12 skipped, 0 failed</strong> (the validation
bias gate, <a href="#guide=7.3" data-guide="7.3">7.3</a>, now passes), in about a hundred test files. The table lists the main areas;
the full list is in <code>src/**/*.test.ts</code>.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>File</th>
<th>What it proves</th>
</tr>
</thead>
<tbody><tr>
<td><code>apparentWind.test.ts</code></td>
<td>Stopped boat sees true wind; boat speed moves apparent wind forward and strengthens it upwind; downwind AWS drops by STW; heel narrows AWA and reduces AWS; zero wind is finite</td>
</tr>
<tr>
<td><code>windGradient.test.ts</code></td>
<td>V(10 m) = V₁₀; slower low, faster high; boom-height wind 84–88%</td>
</tr>
<tr>
<td><code>sailGeometry.test.ts</code></td>
<td>Band areas sum to the rated area; reefing scales area by hoist² and lowers the sail</td>
</tr>
<tr>
<td><code>sailShape.test.ts</code> (Phase 2 gate)</td>
<td>Outhaul flattens the foot (&gt;20%) and barely touches the head (&lt;2%); cunningham moves draft without changing sheeting; backstay flattens the upper main more than the foot, and flattens the jib; vang controls twist when the sheet is eased; traveler moves the boom without changing twist; jib lead forward = fuller foot, closed leech; draft creeps aft with wind</td>
</tr>
<tr>
<td><code>sailCoefficients.test.ts</code></td>
<td>Lift rises through the attached range; peak CL near the ORC envelope; flatter = less lift; over-trim stalls; soft sails luff at small positive angles; broadside drag ≈ 1.3; higher AR = less drag; draft forward widens the groove; slot delays stall and backwinding costs lift; telltale states</td>
</tr>
<tr>
<td><code>slotInteraction.test.ts</code></td>
<td>A lone sail has no interaction; jib lifted, main headed; the main&#39;s leading-edge suction softened (relief &lt; 0.7); over-sheeting cuts it further; three elements work</td>
</tr>
<tr>
<td><code>sailForces.test.ts</code></td>
<td>Forces scale with V²; no drive head to wind; tack symmetry; CE between tack and masthead; a cutter&#39;s staysail adds force</td>
</tr>
<tr>
<td><code>rightingMoment.test.ts</code></td>
<td>GZ shape; small-angle slope = GM; hiking adds RM; on a J/80 the crew is about as big as the hull at 20°</td>
</tr>
<tr>
<td><code>hullResistance.test.ts</code></td>
<td>Monotone; 2–4.5% of weight at hull speed for every boat; the heavy boat pays more past hull speed; sternway adds resistance; heel: +2–20% at 20° and rising with heel at Fn 0.35–0.45 (J/80, PS37), slightly negative at Fn 0.25, zero upright, held outside the fitted Fn range; two DSYHS tank hulls (Syssers 25 and 44): upright resistance within ±20%, 20° heel change within 6 points, wetted-area regression within 5%</td>
</tr>
<tr>
<td><code>hydroForces.test.ts</code> (Phase 3 gate)</td>
<td>Foil slope and stall; side forces balance the sails exactly; heel → more leeway (&gt;15% more at 25°) and more weather helm; CE aft → weather helm; more speed → less leeway; upwind leeway in the researched bands; moderate-air helm between −1.5° and 5.5°; overpowered → helm above 4°; hiking and reefing reduce helm; locked heel isolates its effect</td>
</tr>
<tr>
<td><code>groundTrack.test.ts</code></td>
<td>SOG = STW with no current; leeway costs VMG; fair and foul current; wind against tide; cross current changes the sails&#39; wind angle</td>
</tr>
<tr>
<td><code>step.test.ts</code> (Phase 1 gate)</td>
<td>Edge cases (no wind, head to wind, huge dt, tack symmetry); more wind → more heel; heading down reduces heel; hiking reduces heel; steady state balances drive = resistance and heeling = righting moment; extreme wind stays finite</td>
</tr>
<tr>
<td><code>autoTrim.test.ts</code></td>
<td>Mid-height telltales streaming on every sail; sheets ease as the boat bears away; ORC depower order; heel held within 3° of target in heavy air; no depowering in light air; more gradient → more twist</td>
</tr>
<tr>
<td><code>waveResistance.test.ts</code></td>
<td>Keuning et al. 2006 added resistance: matches an independent evaluation for the J/80 (1 m, T₁ 4 s: ≈183 N head seas, ≈76 N at 50°); ∝ H²; falls with angle off the bow (50°/0° ratio 0.3–0.55, cos²50° = 0.41) small and falling aft of the beam, zero dead astern; falls steadily with period (4 s &gt; 2× 6 s, 6 s &gt; 3× 10 s); less per unit displacement for the PS37 than the J/80; profiles without a precomputed table get identical numbers</td>
</tr>
<tr>
<td><code>seaSpectrum.test.ts</code>, <code>seaway.test.ts</code>, <code>sailMotion.test.ts</code></td>
<td>The spectral sea: Σa²/2 = H_s²/16, ω² = g·k, H_s recovered from η, deterministic per seed, slope and orbital velocity consistent with η, CEM wind-sea growth capped; the seaway: heave and pitch periods 1.2–4 s, long swell followed, every boat finite and on course in a 1.2 m, 5 s sea, slams in steep head seas, surging in a following sea; the sails feel the motion: rolling to leeward lowers the heeling force, pitching bow-up lowers the wind aloft, off = steady forces exactly (<a href="#guide=5.11a" data-guide="5.11a">5.11a</a>, <a href="#guide=5.12a" data-guide="5.12a">5.12a</a>)</td>
</tr>
<tr>
<td><code>dynamics.test.ts</code> (Phase 4)</td>
<td>A J/80 tacks through the wind and keeps way (above 35% of its speed); a slow tack from low speed ends in irons; jibes go through dead downwind, never through the wind; the helmsman holds course within 1.5°; manual weather helm bears away; gusts deterministic and bounded; puffs heel the boat; head seas cost 0.2–0.8 kt; head seas pitch, beam seas roll and jitter the Windex</td>
</tr>
<tr>
<td><code>calibration.test.ts</code></td>
<td>ORC polar comparisons (<a href="#guide=7.3" data-guide="7.3">7.3</a>)</td>
</tr>
<tr>
<td><code>boatSmoke.test.ts</code></td>
<td>Every boat file valid; every boat × sail plan × wind 0–35 kt × every 15° of TWA on both tacks: no NaN, no non-positive band area, heel under 90°</td>
</tr>
<tr>
<td><code>compare.test.ts</code> (Model Lab)</td>
<td>The catalog covers every switch once; each switch moves the boat the expected way (see <a href="#guide=5.18" data-guide="5.18">5.18</a>); a three-sail cutter compares cleanly</td>
</tr>
<tr>
<td><code>trimSmoothing.test.ts</code>, <code>depowerController.test.ts</code></td>
<td>Controls move part-way toward Auto-Trim&#39;s target each frame and arrive after a few time constants; reefs apply at once; a 10 → 20 kt wind step peaks and settles near the target heel; a lull unwinds the depower to zero</td>
</tr>
<tr>
<td><code>flowField.test.ts</code>, <code>wholeSail.test.ts</code> (3D view)</td>
<td>Freestream far from the rig; finite everywhere near the sails; every strip carries exactly the model&#39;s circulation; lee faster than windward; upwash ahead of the jib luff; stalled wedges slow the flow; the trailing sheet sheds exactly what the bound circulation loses; the surface map shows a faster lee face and positive loading on the front of the sail; the lee parcel beats the windward one to the leech; the Newtonian myth leaves the lee side unchanged and the Venturi myth is fastest in the slot; water turns round the keel with the model&#39;s keel lift and never enters the hull</td>
</tr>
<tr>
<td><code>wakeRollUp.test.ts</code>, <code>vortexTube.test.ts</code> (3D view)</td>
<td>Behind the rig the shed vorticity is concentrated in one head and one foot vortex per sail (&gt; 70% of Σ</td>
</tr>
<tr>
<td><code>startingVortex.test.ts</code> (3D view)</td>
<td>A change in a band&#39;s Γ sheds −ΔΓ at its leech; a tack sheds twice the circulation; the Kelvin ledger (bound change + shed = change not yet shed) closes through merging and removal; vortices ride the wind and turn back about the boat when she turns; on a J/80 easing the sheets sheds a stopping vortex with the sail&#39;s sense and trimming in a starting vortex against it, and the air field feels them</td>
</tr>
<tr>
<td><code>rigBenchmarks.test.ts</code> (3D view)</td>
<td>The sea-surface image cancels vertical flow at the surface; whole-rig far-wake downwash (benchmark B4) 4.5–7.5° at C_L 1.4 with the image, more without it; the deck-gap factor follows ORC k_heff</td>
</tr>
<tr>
<td><code>slice.test.ts</code>, <code>evenStreamlines.test.ts</code>, <code>sailSurface.test.ts</code>, <code>frames.test.ts</code>, <code>freestream.test.ts</code>, <code>geometry.test.ts</code>, <code>sailSeeder.test.ts</code></td>
<td>Slice planes and slabs; speed, cp and vorticity sampling with the right signs; streamlines straight in uniform flow and circling a vortex; evenly spaced streamlines keep their spacing; sail surfaces bulge to leeward on the correct side on each tack; boat-to-three.js frames are a proper rotation; the scene&#39;s freestream reproduces the model&#39;s apparent wind; hull and foil meshes fit the boat data; particles are released upstream of the rig; telltale yarn poses match the 2D states</td>
</tr>
<tr>
<td>Coach, presets, scenario, quiz, share codec, modes, logging</td>
<td>Product-layer logic: coaching rules, preset validity, 42 quiz questions in plain trim language with valid scenarios, share links that round-trip every preset and reject bad input, the Simple/Advanced filter</td>
</tr>
</tbody></table></div>
`}],words:1414},{id:`7.3`,num:`7.3`,title:`Calibration against ORC certificates`,blocks:[{html:`<p>The ORC certificates are the main outside check on the model&#39;s boat speeds, but not a fully independent one. No boat
has a fudge factor, yet some of the model comes from ORC or was set against it: the lift maxima and the losses of eased
sails are ORC&#39;s published sail tables, each boat&#39;s measured stability comes from its certificate, and two general constants
(the rig&#39;s windage width and the angle where a luff starts to bubble) were chosen partly by the certificates&#39; beat points. So
agreement upwind says more than agreement on a reach. ORC&#39;s polars also allow for some waves; the model is compared in flat
water. ORC&#39;s numbers are themselves another VPP (with measured
hull and stability data), not measured boat speeds, so this is a model-to-model check. The
Cape George 31 has no polar and is not calibrated; the J/30, Swan 39 and C&amp;C 29 have no
certificate polar.</p>
<p><strong>Spot checks</strong> (<code>calibration.test.ts</code>). The test asserts ±15% for upwind and reaching (10 kt true
wind, 52° with full hiking and 90° with none) and ±12% with spinnakers. The PS37 is checked in its
ORC-rated sloop configuration with the 150% genoa, against the 2023 non-spinnaker polar upwind and
the 2026 spinnaker polar downwind. Early builds read 0–11% slow at these points; later model work
(sideways drift, the lead-track sheeting limit, and the aero and balance fixes; RESEARCH_LOG
§10.1) moved the J-boats a few percent faster overall.</p>
<p><strong>Full-table validation</strong> (snapshot of 2026-12-26). Every point of every certificate in the boat
files: each wind speed from 4 to 24 kt and each angle from 52° to 150°. The model takes the best
of the plans matching the certificate (J-boats: upwind plan plus spinnaker plan; PS37: the rated
150% genoa sloop, with and without its spinnaker). A certificate&#39;s angle is the course through the
water, so the model is solved on that course: she heads up by her leeway, and her speed is
measured along the course (<a href="#guide=1.10a" data-guide="1.10a">1.10a</a>). The <strong>Validation</strong> tab shows the grid, the
statistics, the worst points with their likely cause, and a polar overlay.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Certificate</th>
<th>Bias</th>
<th>Mean abs. error</th>
<th>Within 5%</th>
<th>Within 10%</th>
</tr>
</thead>
<tbody><tr>
<td>J/24</td>
<td>+2.6%</td>
<td>3.9%</td>
<td>83%</td>
<td>93%</td>
</tr>
<tr>
<td>J/80</td>
<td>0.0%</td>
<td>3.4%</td>
<td>81%</td>
<td>90%</td>
</tr>
<tr>
<td>J/105</td>
<td>+1.2%</td>
<td>2.8%</td>
<td>79%</td>
<td>94%</td>
</tr>
<tr>
<td>J/109</td>
<td>+2.2%</td>
<td>3.0%</td>
<td>82%</td>
<td>94%</td>
</tr>
<tr>
<td>PS37, no spinnaker</td>
<td>−2.1%</td>
<td>3.3%</td>
<td>79%</td>
<td>96%</td>
</tr>
<tr>
<td>PS37, spinnaker</td>
<td>+0.3%</td>
<td>2.1%</td>
<td>94%</td>
<td>100%</td>
</tr>
<tr>
<td><strong>All 416 points</strong></td>
<td><strong>+0.8%</strong></td>
<td><strong>3.1%</strong></td>
<td><strong>83%</strong></td>
<td><strong>95%</strong></td>
</tr>
</tbody></table></div>
<p>All six are inside the ±3% bias gate. The J/24 and J/109 sit closest to it, mostly because of the
24 kt reaching points below. Before the comparison moved to the course (the snapshot of
2026-10-01), the J/24 read +3.3% and failed the gate.</p>
<p>The largest differences are systematic, and each is a known model limit:</p>
<ul>
<li><strong>Broad reaching in 24 kt (110–135°): the J/24 is up to 31% fast, the J/105 and J/109 up to 18%.</strong> Here the boats run
past the speeds the hull regression was fitted to. The extra resistance of a hull that squats and trims by the stern
(Kleijweg 2016, Table B.4) isn&#39;t in the model (BACKLOG), and neither is planing lift, which would work the other way.</li>
<li><strong>The J/80 at 110–120° in 16–24 kt is 8–17% slow:</strong> she can&#39;t carry the asymmetric upright there in the model.</li>
<li><strong>Light air (up to 8 kt): about 2% fast on average,</strong> worst at 90–120° in 4 kt (up to 15%). Low-Reynolds effects and
light-air sail shapes aren&#39;t modeled.</li>
<li><strong>The PS37 without a spinnaker at 120–135° is 4–12% slow,</strong> most in 6–8 kt.</li>
<li><strong>Not in these statistics: the beat angle.</strong> The rows start at 52°. The best beat angle and VMG
are checked against the certificates&#39; beat rows separately, on the course (<a href="#guide=6.5" data-guide="6.5">6.5</a>): within ±2.5° at
14 of 15 points.</li>
</ul>
<p>The snapshot is <code>data/validation/orc.json</code>, regenerated with <code>WRITE_VALIDATION=1 npx vitest run validation.gen</code> (about 5 minutes). <code>validation.test.ts</code> re-solves a sample so the snapshot can&#39;t
drift from the model, and asserts the error bars: mean |error| ≤ 6%, bias within ±3%, and at
least 80% of points within 10%.</p>
<p><strong>Other quantitative checks:</strong></p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Output</th>
<th>Target (source)</th>
<th>Model</th>
</tr>
</thead>
<tbody><tr>
<td>Upwind leeway, 10 kt</td>
<td>J-boats 3–5° (SailZing), PS37 4–7°, CG31 5–7° full-keel estimate</td>
<td>At 45°: J-boats 3.4–5.2°, PS37 6.0° (sloop), CG31 4.1°. At 52°: J/80 3.7°, PS37 5.5°</td>
</tr>
<tr>
<td>Moderate-air helm, 14 kt at 48°</td>
<td>2–5° slight weather helm (Dellenbaugh)</td>
<td>−1.5° to 5.5° band asserted; 1.4–4.8° across eight boats, re-measured 2026-12-26 (J/80 2.1°, PS37 3.9°, J/24 2.9°, J/105 1.4°, J/109 1.7°, the Cape Georges and C&amp;C 29 4.6–4.8°)</td>
</tr>
<tr>
<td>Wave speed loss, J/80, 1 m head chop</td>
<td>0.3–0.6 kt (research target)</td>
<td>0.9 kt at T_p 4 s close-hauled at 45° in 10 kt (Keuning et al. 2006, not tuned), above the target; 0.3 kt at 5 s, 0.1 kt at 7 s; test band 0.2–0.8 kt</td>
</tr>
<tr>
<td>Resistance at hull speed</td>
<td>2.6–2.8% of weight (research regression run)</td>
<td>Test band 2–4.5%; 3.2% (J/80) and 3.1% (PS37), including appendage friction and the 1.05 form factor</td>
</tr>
<tr>
<td>Upright resistance, DSYHS tank hulls</td>
<td>338 measured points on 39 hulls, Fn 0.2–0.6 (4TU, CC0)</td>
<td>+6% mean, 8% rms (the 1.05 form factor accounts for about +3 to +4%); worst +24%</td>
</tr>
<tr>
<td>Heel resistance change at 20°, DSYHS</td>
<td>152 bare-hull tests, Fn 0.25–0.45</td>
<td>Series mean by Fn within 1–3 points (−12% measured vs −9% model at Fn 0.25; +1 to +2% measured vs +2 to +3% model at 0.35–0.45); single hulls 7% rms (4.5% with the true heeled hydrostatics)</td>
</tr>
<tr>
<td>Wetted-area regression</td>
<td>DSYHS hydrostatics, 51 hulls</td>
<td>+1.1% mean, 2.9% rms</td>
</tr>
<tr>
<td>Helm across the wind range</td>
<td>Prince &amp; Claughton 2013 (well-balanced design, VPP with tank and wind-tunnel data): about −1° to +4°, slightly lee in light air, rising with wind and heel</td>
<td>J-boats −1.6° to −0.3° at 6–10 kt, rising to +2 to +3.5° at 20 kt; PS37 0° to +5°. Same trend</td>
</tr>
<tr>
<td>Roll period</td>
<td>3–5 s (research)</td>
<td>About 4–5.5 s from the boat data</td>
</tr>
</tbody></table></div>
`}],words:970},{id:`7.3a`,num:`7.3a`,title:`The PS37 against its full ORC tables (2026-10)`,blocks:[{html:`<p>The PS37 fits its ORC tables best of all the boats; this section gives the detail. Against the
full certificate tables, every TWS × TWA point (<code>data/validation/orc.json</code>, the
Validation tab):</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Certificate</th>
<th>Points</th>
<th>Bias</th>
<th>Mean abs. error</th>
<th>Range</th>
</tr>
</thead>
<tbody><tr>
<td>2023, no spinnaker (150% genoa + main)</td>
<td>56</td>
<td>−0.3%</td>
<td>1.4%</td>
<td>−4.5% … +3.6%</td>
</tr>
<tr>
<td>2026, with spinnakers</td>
<td>72</td>
<td>−0.9%</td>
<td>1.8%</td>
<td>−7.0% … +3.6%</td>
</tr>
</tbody></table></div>
<p>Every point is within 10%, and every no-spinnaker point within 5%: the best fit of the set. The
patterns that remain:</p>
<ul>
<li><strong>Upwind (52–60°)</strong> is within about ±2.5% from 6 to 24 kt, now that the comparison is on the
course (<a href="#guide=7.3" data-guide="7.3">7.3</a>); in 4 kt it is 3–4% slow.</li>
<li><strong>Broad reaching (110–135°) in 10–16 kt</strong> is up to 4.5% slow.</li>
<li><strong>Deep downwind in light air</strong> (135–150° at 4–6 kt, under spinnaker) is 3–7% slow. That&#39;s the
spinnaker model in light air, and the rated asymmetric&#39;s size is used because the boat&#39;s actual
spinnaker size isn&#39;t known.</li>
</ul>
<p>The certificates come from ORC&#39;s VPP, so this is a model-to-model check. Other polars and logged
instrument data from the boat are the next pressure test (BACKLOG).</p>
`}],words:187},{id:`7.3b`,num:`7.3b`,title:`Checking the coach against the model`,blocks:[{html:`<p>This audit measured whether the coach&#39;s top tip actually makes the boat better, which is what
led to the physics check in <a href="#guide=5.15" data-guide="5.15">5.15</a>.</p>
<p><strong>Method (2026-10-01).</strong> Four boats (J/80, J/24, PS37, CG31), three winds (7, 12, 18 kt) and four
angles (42°, 60°, 95°, 140°):</p>
<ol>
<li>Each Auto-Trimmed boat was mis-trimmed one control at a time (sheets ±, traveler ±, vang ±,
leads ±).</li>
<li>Its new steady state was solved.</li>
<li>The coach&#39;s top tip was applied and the steady state solved again.</li>
</ol>
<p>&quot;Better&quot; means more VMG upwind or downwind, more speed on a reach, or (for helm and overpowered
tips) less heel or helm without losing more than 5% of speed.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Coach</th>
<th>Better</th>
<th>No change</th>
<th>Worse</th>
<th>No actionable tip</th>
</tr>
</thead>
<tbody><tr>
<td>Rules only</td>
<td>229</td>
<td>201</td>
<td>63</td>
<td>83</td>
</tr>
<tr>
<td>Rules + physics check</td>
<td>399</td>
<td>44</td>
<td>3</td>
<td>130</td>
</tr>
</tbody></table></div>
<p>The worst rule-only errors, and the rule fixes made for them:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Rule-only error</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>Calling a slack headsail &quot;pinching&quot;</td>
<td>Pinching only when the headsail is at its sheeting limit</td>
</tr>
<tr>
<td>Easing the jib for a main that was itself eased too far (backwinding)</td>
<td>Backwind blamed on whichever sail&#39;s own angle is wrong</td>
</tr>
<tr>
<td>&quot;Ease the traveler&quot; with the traveler at its stop</td>
<td>The traveler&#39;s stop respected</td>
</tr>
<tr>
<td>&quot;Trim the main in&quot; for lee helm in 18 kt (heel 10° → 19°)</td>
<td>Lee helm near the heel target eased with the headsail</td>
</tr>
<tr>
<td>&quot;Flatten&quot; on a reach, where depth is power</td>
<td>Flattening only upwind near the heel target</td>
</tr>
</tbody></table></div>
<p>A lifting main luff near the heel target is now treated as depowering. <code>coachVerify.test.ts</code>
keeps a smaller version of the sweep in the suite: worse &lt; 6%, better &gt; 60%.</p>
`}],words:267},{id:`7.4`,num:`7.4`,title:`Build-phase gates`,blocks:[{html:`<p>Each phase ended with a working check, not a date (SCOPE Build Roadmap):</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Phase</th>
<th>Gate</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>1. Physics core</td>
<td><strong>Forces track wind</strong>: more wind → more heel; hiking reduces heel; steady state balances; tack symmetry; boat-swap smoke test; ORC ±15% at 10 kt</td>
<td>Passed (75 tests then)</td>
</tr>
<tr>
<td>2. Control sandbox</td>
<td><strong>Controls reshape sail</strong>: each control acts in its own region</td>
<td>Passed (113 tests)</td>
</tr>
<tr>
<td>3. Hydro and balance</td>
<td><strong>Balance and leeway check</strong>: leeway in researched bands, slight weather helm, heel → leeway and helm, hiking and reefing reduce helm</td>
<td>Passed (137 tests)</td>
</tr>
<tr>
<td>4. Dynamics and polish</td>
<td>No gate; tacks, irons, jibes, gusts, waves, spinnakers tested</td>
<td>167 tests then</td>
</tr>
<tr>
<td>Since</td>
<td>3D view (field, slices, benchmarks), Model Lab, smoothing, Delft heel resistance, DSYHS regression tests, Keuning 2006 waves, full-table ORC validation, spectral sea and seaway, sails feeling the motion, drills, Foundations solvers</td>
<td>970 passed, 12 skipped, 0 failed at the last full run (the validation bias gate passes since 2026-10-12)</td>
</tr>
</tbody></table></div>
`}],words:162},{id:`7.5`,num:`7.5`,title:`What to trust`,blocks:[{html:`<p>This section says how far to trust each part of the model, so an instructor knows what to teach
from it and what to leave alone. Confidence is for the direction and rough size of an effect,
the way the tool is meant to be used. Boat-exact numbers are always one step lower.</p>
<p><strong>The short version:</strong></p>
<ol>
<li><strong>Trust the relationships.</strong> More wind → more heel. Flatten → less heeling force for little
lost drive. Heel → more leeway and weather helm. Reefing → the center of effort moves forward.
Wind against tide → more apparent wind. Hull speed is a soft wall, and the heavy boat slows
more past it.</li>
<li><strong>Trust the telltales, the groove and stall.</strong> Which way a sail is wrong, and which control
fixes it, is the best-tested part of the model.</li>
<li><strong>Trust the slot mechanism,</strong> not the size of its gain: the jib is lifted, the main is headed,
and an over-sheeted jib backwinds the main.</li>
<li><strong>Trust Auto-Trim&#39;s order of moves,</strong> not its exact settings.</li>
<li><strong>Trust boat speed within a few percent</strong> for the five boats with ORC certificates, from 52°
to 150° and below about 20 kt.</li>
<li><strong>Trust the best beat angle as a trend, read on the course.</strong> Compared on the course through
the water (heading + leeway, <a href="#guide=1.10a" data-guide="1.10a">1.10a</a>), the model&#39;s best upwind angle is within about 3° of the
certificates in 8–16 kt (J/80 37° against 38° in 12 kt; PS37 42° against 42°), so it shows the
J/80 pointing higher than the PS37 (<a href="#guide=6.5" data-guide="6.5">6.5</a>).</li>
<li><strong>Don&#39;t trust reaching speeds in 20 kt and up</strong> on the light boats: single points are from 17% slow (J/80) to
31% fast (J/24).</li>
<li><strong>Don&#39;t trust boat-exact helm and leeway.</strong> A helm of 3.2° vs 4.1°, or a leeway of 3.4° vs
3.9°, is inside the model&#39;s error.</li>
<li><strong>Don&#39;t teach from the known quirks:</strong> a deeper sail being slower in light air, a deeper keel
heeling more, and the heave-to speed and angle. The model&#39;s keel doesn&#39;t stall when hove to, so
the boat fore-reaches (<a href="#guide=6.5" data-guide="6.5">6.5</a>).</li>
<li><strong>Treat the cutters, the Cape Georges and the boats without a certificate</strong> (J/30, Swan 39,
C&amp;C 29) as illustrations, not measurements.</li>
</ol>
<p><strong>By model area</strong> (where the evidence is written up, and what&#39;s missing):</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Model area</th>
<th>Confidence</th>
<th>Validated against</th>
<th>Known gaps</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Sail forces</strong> (shape per control, C_L/C_D, stall, luffing, telltales)</td>
<td><strong>High</strong> in direction; <strong>medium</strong> in size</td>
<td>Per-control shape tests; ORC-envelope coefficients; whole-boat speed vs ORC (<a href="#guide=7.3" data-guide="7.3">7.3</a>)</td>
<td>Telltale margins and shape strengths [E]; no progressive luffing; <strong>a deeper sail is slower even at 6 kt</strong></td>
</tr>
<tr>
<td><strong>Slot interaction</strong></td>
<td><strong>High</strong> for the mechanism; <strong>low-medium</strong> for the net gain</td>
<td>Two-element vortex-panel solve; Gentry checked against other sources (<a href="#guide=3.15" data-guide="3.15">3.15</a>); the Learn solver matches to 1e-8</td>
<td>35% coupling and 5° stall delay [E]; possible double counting</td>
</tr>
<tr>
<td><strong>Wind gradient and veer</strong></td>
<td><strong>Medium</strong></td>
<td>Power law (<a href="#guide=3.2" data-guide="3.2">3.2</a>); boom-height wind 84–88% of 10 m; veer tests</td>
<td>α varies with atmospheric stability; default veer +2°/10 m is [E]; gusts uniform over the rig</td>
</tr>
<tr>
<td><strong>Hull resistance</strong></td>
<td><strong>Medium-high</strong> below Fn 0.45; <strong>low</strong> above</td>
<td>DSYHS regression; 338 upright and 152 heeled tank tests (<a href="#guide=7.3" data-guide="7.3">7.3</a>)</td>
<td>No planing or trim resistance (the J-boats&#39; fast heavy-air reaching); full-keel hulls outside the regression</td>
</tr>
<tr>
<td><strong>Wave added resistance</strong></td>
<td><strong>Medium</strong> upwind; <strong>low-medium</strong> from the beam aft</td>
<td>Keuning et al. 2006, not tuned; J/80 loss in short 4 s chop 0.9 kt vs a 0.3–0.6 kt target; a cruising sea-state table for the PS37 (<a href="#guide=5.11a" data-guide="5.11a">5.11a</a>)</td>
<td>Aft of 80° and the long-wave taper [E]; short light-air chop costs a suspicious 6–10%; no heel or leeway in the method</td>
</tr>
<tr>
<td><strong>Seaway motions</strong></td>
<td><strong>Medium-low</strong>: plausible, not validated</td>
<td>Natural periods, swell following, surfing and slamming tests (<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>)</td>
<td>No measured seakeeping data; added mass and damping [E]; <strong>wave yaw off</strong></td>
</tr>
<tr>
<td><strong>Sails feel the motion</strong></td>
<td><strong>Medium</strong> in direction; <strong>low</strong> in size</td>
<td>Sign and damping tests; −1.2% upwind in a seaway, about 0 reaching (<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>)</td>
<td>Not in steady polars; hull-only roll damping ζ 0.4 uncalibrated</td>
</tr>
<tr>
<td><strong>Keel, rudder, leeway and helm</strong></td>
<td><strong>Medium</strong> in range and trend; <strong>low</strong> boat-exact</td>
<td>Leeway bands; helm trend vs Prince &amp; Claughton 2013; tank downwash ranges (<a href="#guide=7.3" data-guide="7.3">7.3</a>)</td>
<td>Foil planforms mostly estimated; Munk factor tuned; symmetric rudder stall</td>
</tr>
<tr>
<td><strong>Heel and righting moment</strong></td>
<td><strong>Medium</strong></td>
<td>Measured RM@1° and AVS at lightship mass; GZ shape tests</td>
<td>Three-parameter GZ; no sitting to leeward; heel clamped at 75°; <strong>a deeper keel heels more</strong></td>
</tr>
<tr>
<td><strong>Auto-Trim</strong></td>
<td><strong>Medium-high</strong> for the order and direction of moves; <strong>medium</strong> for exact settings</td>
<td>Telltales streaming, depower order, heel within 3° of target; coach audit 399 better / 3 worse (<a href="#guide=7.3b" data-guide="7.3b">7.3b</a>)</td>
<td>Targets heel, not VMG; can leave the jib head lifting; over-depowers in some states</td>
</tr>
<tr>
<td><strong>Drills</strong> (Quick-Stop, Figure-8, heave-to)</td>
<td><strong>Medium</strong> for the sequence and geometry; <strong>low</strong> for times and speeds</td>
<td>Drill tests (<a href="#guide=5.20" data-guide="5.20">5.20</a>)</td>
<td>Arrival speed above a good crew&#39;s; hove-to lies further off the wind and faster than a real boat, because the keel doesn&#39;t stall; Lifesling drill hidden</td>
</tr>
<tr>
<td><strong>Polars: ORC certificate</strong> (J/24, J/80, J/105, J/109, PS37)</td>
<td><strong>Medium-high</strong> from 52° to 150°</td>
<td>Full tables on the course: J-boats bias 0.0 to +2.6%; PS37 −2.1 / +0.3%; 95% of all points within 10% (<a href="#guide=7.3" data-guide="7.3">7.3</a>, <a href="#guide=7.3a" data-guide="7.3a">7.3a</a>); beat angle within ±2.5° at 14 of 15 points, beat VMG within ±3% at 13 of 15 (<a href="#guide=6.5" data-guide="6.5">6.5</a>)</td>
<td>Heavy-air reaching (J/24, J/105, J/109 fast, J/80 slow); light air a little fast; the comparison shares ORC&#39;s sail tables</td>
</tr>
<tr>
<td><strong>Polars: supplied polar</strong> (Cape George 36)</td>
<td><strong>Medium</strong> from 52° to 165°; <strong>low</strong> at 180° and at the beat</td>
<td>Bias −1.8%, mean error 2.5%, 96% within 10%</td>
<td>A donor-boat polar, possibly scaled; its dead run assumes wing-on-wing; its beat angles can&#39;t be checked</td>
</tr>
<tr>
<td><strong>Polars: model estimate</strong> (Cape George 31)</td>
<td><strong>Low</strong> in numbers, fine for trends</td>
<td>None independent</td>
<td>Compared with itself by construction, so never used for validation</td>
</tr>
<tr>
<td><strong>Polars: no reference</strong> (J/30, Swan 39, C&amp;C 29, PS37 cutter)</td>
<td><strong>Low-medium</strong></td>
<td>Sanity checks only</td>
<td>Predicted, not calibrated</td>
</tr>
<tr>
<td><strong>Learn (Foundations) solvers</strong></td>
<td><strong>High</strong> for the exact and ideal-flow solvers; <strong>illustrative</strong> for the viscous lab and particle box</td>
<td>Closed-form and numerical checks</td>
<td>2D and inviscid except the lattice-Boltzmann lab, at Reynolds numbers far below a sail&#39;s</td>
</tr>
<tr>
<td><strong>3D flow</strong></td>
<td><strong>High</strong> for the pattern; <strong>low-medium</strong> for speed ratios, colors and vortex positions</td>
<td>Circulation from the model, Gentry&#39;s 2D map, whole-rig benchmarks (<a href="#guide=5.17" data-guide="5.17">5.17</a>)</td>
<td>Strip sheet, not a vortex lattice; drawn viscous overlays; display only</td>
</tr>
<tr>
<td><strong>Model Lab deltas</strong></td>
<td><strong>Medium</strong> for direction and relative size; <strong>low</strong> for exact tenths</td>
<td>Each switch moves the boat the expected way (<a href="#guide=5.18" data-guide="5.18">5.18</a>)</td>
<td>Held trim; depends on the [E] constants</td>
</tr>
</tbody></table></div>
`}],words:1086},{id:`7.6`,num:`7.6`,title:`Reporting issues`,blocks:[{html:`<p>Report a problem with enough detail to reproduce it. A good report includes: a <strong>share link</strong> (Copy link) of the exact situation, what you
expected and why (a source, or sailing experience), and what the tool showed. With a dev
build, the Diagnostics panel shows the full model state. Model problems that produce a
non-finite number are logged to the console with the stage and inputs. Known gaps and
tuning items are tracked in <code>BACKLOG.md</code>; please check there first.</p>
`}],words:82}];export{e as default};