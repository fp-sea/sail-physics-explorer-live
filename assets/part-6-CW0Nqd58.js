var e=[{id:`6`,num:``,title:`About this part`,intro:!0,blocks:[{html:`<p>The tool is built to be <strong>qualitatively and relationally correct</strong>: every control and
every telltale reacts the right way for the right reason. It is not built to reproduce
one real boat&#39;s polar to the tenth of a knot. That is the right trade for teaching, and it
matches what sailing courses test (describe and explain a relationship, not reproduce a
number). This part lists where the model simplifies.</p>
`}],words:72},{id:`6.1`,num:`6.1`,title:`Modeling simplifications`,blocks:[{html:`<p>This section lists where the model simplifies the real physics, so a reader knows which results
rest on an approximation.</p>
<p><strong>Air side</strong></p>
<ul>
<li>Sails are 2D sections in 5 height bands, each with its own wind and its own chord angle.
The force model has no 3D panel or vortex-lattice model of the sail plan. Finite-span
effects enter through the rig-level effective aspect ratio. The 3D field has a trailing-vortex
sheet and a sea mirror, but it is display-only and never feeds back into the forces (<a href="#guide=5.17" data-guide="5.17">5.17</a>).</li>
<li>Lift and drag are parametric curves against angle of attack, anchored on published
cambered-plate data and the ORC sail-coefficient envelope. They are not wind-tunnel
data for any specific sail.</li>
<li><strong>Imperfect trim is punished too hard.</strong> With its own good trims the model&#39;s whole-boat drive matches a full-size test boat
(<a href="#" class="guide-cite" data-ref="r9w5">R9W5</a>). Given that boat&#39;s real, less tidy sail shapes, its lift is 28 to 43% low: real sails
stall later, keep more lift after they stall, and pull harder when flat. Trust which way a trim change goes, and boat speeds at good trim.
Don&#39;t quote how much a bad trim costs. The Model Lab&#39;s <strong>Stalled sails keep their lift</strong> (<a href="#guide=1.13" data-guide="1.13">1.13</a>) closes part of the gap: lift 23 to 33%
low, drive no better. It is off by default because boats then round up too readily.</li>
<li>Sail shape is a parametric influence-function model, not cloth or structural
simulation (SCOPE Part B, &quot;the honest boundary&quot;).</li>
<li>The slot solve is 2D and inviscid per height and applied at 35% strength. The viscous
benefit (delayed stall on the main) is added by a rule, capped at 5°.</li>
<li>The mast is not a separate bluff body in the force model; its drag is part of the lumped
windage term. The mast pocket in the 3D view and the mast-wake factor in the sail loading
(<a href="#guide=5.19" data-guide="5.19">5.19</a>) are display-only.</li>
<li>Windage is one lumped drag term with half its heeling arm.</li>
<li>Spinnakers use the same attached/separated curve as the other sails, with deep camber.
There is no spinnaker-specific force model, and no pole or sheet controls beyond the general
sheet. The spinnaker&#39;s leading-edge vortex exists only in the 3D field.</li>
<li>The wind gradient is one power law with a single exponent. Gusts don&#39;t vary with height.</li>
</ul>
<p><strong>Water side</strong></p>
<ul>
<li>Keel, rudder and hull body are <strong>lumped foils</strong> in the force model, each at the quarter chord
of its mean chord. Heel&#39;s cos² φ therefore appears as an explicit factor rather than falling
out of rotated geometry. The spanwise loading drawn in 3D (<a href="#guide=5.19" data-guide="5.19">5.19</a>) is a display of the same lumped
lift and doesn&#39;t feed back.</li>
<li>Downwash from keel to rudder is a fixed fraction per boat (0.3–0.5), not computed.</li>
<li>Hull-body side force is a fixed 12% of the keel&#39;s, at a fixed position (none for the
full-keel Cape Georges).</li>
<li>The Munk moment is a single tuned coefficient per boat.</li>
<li>Rudder ventilation depends on speed, blade shape and heel only. It has no memory, waves or measured heel effect, and the blade area
that heel lifts out of the water isn&#39;t removed. What a rudder does more than a degree past its stall is an estimate.</li>
<li>Full keels (the Cape Georges) are one low-aspect lateral plane with crossflow lift, and the
keel-hung rudder is a flap on it.</li>
</ul>
<p><strong>Hull and stability</strong></p>
<ul>
<li>Resistance is the DSYHS 2008 bare-hull regression plus ITTC-57 friction. It uses default
form coefficients for all boats and estimated waterline beam and canoe-body draft. The Cape
Georges&#39; full-keel hulls are outside the regression&#39;s range (it was derived for fin-keel
canoe bodies).</li>
<li>Heel resistance is the DSYHS heeled-bare-hull method (Keuning &amp; Katgert 2010). That
regression was fitted at 20° only; other angles use the (φ/20°)^1.7 heel law, and the
heeled hydrostatics it needs are estimated from the upright hull. Against the 152 DSYHS
20° tests it matches the series trend with speed, but single hulls scatter about ±7%.
There is no trim (pitch) resistance from the sails&#39; driving moment.</li>
<li>Wave added resistance (Keuning et al. 2006) is a linear strip-theory result for a bare,
upright hull with one pitch gyradius (0.25·LWL), in a single-peaked, long-crested
Bretschneider sea. It ignores heel, leeway, sail damping and directional spreading. It is
undefined aft of 80°, so it is carried aft on a cosine ramp to zero dead astern [E], with no
surfing gain in the steady model. It is least certain for very steep short chop and for hulls
at the edge of the Delft series (the PS37 and the Cape Georges).</li>
<li>The sails feel the boat&#39;s roll and pitch (each band&#39;s apparent wind includes rate × height),
which also damps the roll. In a seaway this costs about 1% upwind and nearly nothing reaching.
Steady polars can&#39;t show it, since they use only the mean wave effect.</li>
<li>Rudder stall is symmetric. Two tank campaigns (Keuning et al. 2007, Boonstra 2019) found
the rudder behind a keel stalls several degrees earlier on one side, but they disagree on
which side.</li>
<li>No planing; above Froude number 0.75 the model is flagged as outside its range.</li>
<li>GZ is a three-parameter fit (GM, AVS, shape exponent 1.5), not a measured curve.</li>
<li>Crew is a movable righting moment at a fixed arm (half-beam + 0.3 m at full hike), ramped
in between 2.5° and 7.5° of heel. The crew doesn&#39;t move by itself, can&#39;t sit to leeward, and
there is no trapeze.</li>
<li>Heel is hard-clamped at 75°. There is no knockdown, capsize or broach model; a broach only
emerges as the rudder at its stop.</li>
</ul>
<p><strong>Dynamics and environment</strong></p>
<ul>
<li>Surge, sway, roll and yaw are integrated (leeway is the solved drift angle). Heave and
pitch are kinematic in Simple motion and damped oscillators in Seaway motion (<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>).</li>
<li>Waves add mean resistance and roll forcing. Seaway motion adds heave, pitch, Froude–Krylov
surge (surfing) and slamming. Wave yaw is computed but not applied, so there is no steering
by waves and no course-keeping loss in quartering seas.</li>
<li>Gusts are a deterministic sum of three sinusoids, uniform over the rig.</li>
<li>Current is uniform in space and time.</li>
<li>Sails flip sides instantly on a jibe; there is no boom-swing or accidental-jibe model.</li>
</ul>
`}],words:1031},{id:`6.2`,num:`6.2`,title:`What the model deliberately doesn't do`,blocks:[{html:`<p>Some things are left out by design, and some are specified but not built yet; this section
separates the two.</p>
<p><strong>Out of scope by design</strong> (SCOPE):</p>
<ul>
<li>CFD or real-time panel methods in the browser;</li>
<li>cloth or FEA sail mechanics;</li>
<li>a full seakeeping code (the seaway motion of 5.12a is a strip-averaged, VPP-class
approximation);</li>
<li>fetching ORC data at run time (the tool stays static and works offline).</li>
</ul>
<p><strong>Specified but not built yet</strong> (from <code>BACKLOG.md</code> and the code):</p>
<ul>
<li>3D view follow-ups: GPU field sampling for much larger particle counts; starting-vortex
shedding on trim changes; wave-orbital water flow; a flat 2D inset of the current slice; the
flattened &quot;sailmaker&quot; view of the surface map; an offline vortex-lattice reference solution to
test the whole-rig field against; the model publishing its slot-solve
loading so the scene doesn&#39;t repeat it.</li>
<li>Compare follow-ups: Export and Record in Compare, and wind shadow between boats (the 3D view,
guided lessons and share links are built). Compare itself (<a href="#guide=1.14" data-guide="1.14">1.14</a>, <a href="#guide=5.21" data-guide="5.21">5.21</a>) and the Polar tab (<a href="#guide=1.10a" data-guide="1.10a">1.10a</a>) are built.</li>
<li>CMG, waypoints and laylines.</li>
<li>A 3D version of the &quot;bathtub&quot; starting-vortex demonstration. The Explore text panel, the 3D
myth-vs-mechanism flow models (1.12.7) and the 2D bathtub demo in Learn (Part 8) are built.</li>
<li>Crew and helm command captions during tacks; boom swing and exit angle on jibes.</li>
<li>In-app editing of sail inventories and area overrides (the data model supports it).</li>
<li>Three-element aerodynamic tuning for cutters: the slot solve handles three sails, but no
cutter configuration is calibrated.</li>
<li>Strip-model foils in the force model; planing and trim resistance;
wave yaw. Wing-on-wing is modeled (<a href="#guide=2.14" data-guide="2.14">2.14</a>), but not by the lee, a preventer or the pole to leeward.</li>
</ul>
`}],words:281},{id:`6.3`,num:`6.3`,title:`Estimated and measured inputs, per boat`,blocks:[{html:`<p>Each boat&#39;s numbers are a mix of measured or published values and estimates; this table says
which is which, from each boat file&#39;s <code>provenance</code> block and <code>RESEARCH_LOG</code> §4–§6, §12 and §17.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Boat</th>
<th>Measured or published</th>
<th>Estimated</th>
</tr>
</thead>
<tbody><tr>
<td><strong>J/24</strong></td>
<td>Lightship, RM@1°, AVS, sail areas (ORC certificate); rig I/J/P/E; rudder depth and keel trailing-edge sweep (class measurement manual)</td>
<td>Mast height (~34 ft, unpublished); waterline beam; canoe-body draft; freeboard; keel chords; tack heights; reef depth; spinnaker geometry; sail coefficients</td>
</tr>
<tr>
<td><strong>J/80</strong></td>
<td>Lightship, RM@1°, sail areas (ORC); AVS (ORC International certificate); rig and mast height (class, J/Boats)</td>
<td>Keel and rudder planforms; waterline beam; canoe-body draft; freeboard; tack heights; reef depth; spinnaker geometry; sail coefficients</td>
</tr>
<tr>
<td><strong>J/105</strong></td>
<td>Lightship, RM@1°, AVS, sail areas (ORC); keel root/tip chords and rudder depth/chords (class measurement procedure); mast height</td>
<td>Foil positions; waterline beam; canoe-body draft; freeboard; tack heights; reef depths; spinnaker geometry; coefficients</td>
</tr>
<tr>
<td><strong>J/109</strong></td>
<td>Lightship, RM@1°, AVS, sail areas (ORC); rig; mast height</td>
<td>Keel and rudder planforms; waterline beam; canoe-body draft; freeboard; tack heights; reef depths; spinnaker geometry; coefficients</td>
</tr>
<tr>
<td><strong>J/30</strong></td>
<td>LOA, LWL, beam, draft, lightship and rig (builder, class association, sail-data database); mast height over water (class)</td>
<td>RM@1° and AVS (no published data); keel and rudder planforms; waterline beam; canoe-body draft; crew and gear; coefficients. No ORC certificate, so uncalibrated</td>
</tr>
<tr>
<td><strong>C&amp;C 29 Mk II (shoal)</strong></td>
<td>LOA, LWL, beam, shoal draft, displacement and rig (sail-data databases, encyclopedia)</td>
<td>RM@1° and AVS; mast height (I + freeboard); keel and rudder planforms; waterline beam; canoe-body draft; crew and gear; coefficients. No ORC certificate</td>
</tr>
<tr>
<td><strong>Swan 39</strong></td>
<td>LOA, LWL, beam, draft, displacement and rig (sail-data database, encyclopedia, an ORC Club certificate whose stability and polar data couldn&#39;t be read)</td>
<td>RM@1° and AVS; mast height; keel and rudder planforms; waterline beam; canoe-body draft; crew and gear; coefficients. Uncalibrated</td>
</tr>
<tr>
<td><strong>Pacific Seacraft 37</strong></td>
<td>Lightship, RM@1°, limit of positive stability 125.3° (lightship), rig I/J/P/E and boom height (an ORC Club certificate for a measured boat); main, 115% genoa and staysail areas (sailmaker specifications); storm jib and trysail (catalog sheets)</td>
<td>Keel (long cruising fin, AR ≈ 0.8) and skeg-rudder planform (no published data); waterline beam; canoe-body draft; freeboard; staysail luff and reef depth; tack heights; spinnaker geometry; Munk factor; coefficients</td>
</tr>
<tr>
<td><strong>Cape George 31</strong></td>
<td>Design displacement, ballast, LWL, beam, draft and published sail area (secondary sources); the yard-blueprint rig set</td>
<td><strong>Almost everything else</strong>: RM@1° (≈100 kg·m) and AVS (≈135°) with no published data; mast height; waterline beam; canoe-body draft; the whole lateral-plane geometry; reef points; Munk factor. Two conflicting rig sets exist (blueprint I 42/J 17/P 40/E 14.2 ft vs a rating database&#39;s I 45/J 16/P 41/E 14.5 ft); the blueprint set is used</td>
</tr>
<tr>
<td><strong>Cape George 36</strong></td>
<td>LOA, LWL, beam, draft and displacement (sail-data and keel databases); rig from a single listing</td>
<td>Scaled from the Cape George 31: RM@1° (CG31 × displacement × 1.1), AVS, keel and rudder planforms (× LWL ratio), mast height, waterline beam, canoe-body draft. Checked against a supplied polar, not a rating certificate</td>
</tr>
</tbody></table></div>
<p>For every boat, the sail coefficients (design camber, CL_max, CD₀, k_p) are the research
defaults, not per-sail measurements. Crew and gear mass come from the ORC sailing displacement
where a certificate exists (gear = sailing displacement − lightship − crew). The PS37&#39;s only
primary polars rate it as a <strong>sloop with a ~150% genoa</strong>, not in its cutter configuration.</p>
`}],words:545},{id:`6.4`,num:`6.4`,title:`Engineering-estimate constants`,blocks:[{html:`<p>These are the constants a future instructor sanity pass or new data would most likely
change. &quot;Tuned&quot; means the value was adjusted against a target, not measured.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Constant</th>
<th>Value</th>
<th>File</th>
<th>Status</th>
</tr>
</thead>
<tbody><tr>
<td><code>SLOT_COUPLING</code></td>
<td>0.35</td>
<td><code>sailForces.ts</code></td>
<td>[E] tuned: fraction of 2D inviscid interference applied (finite span; coefficients already contain typical interference)</td>
</tr>
<tr>
<td><code>MAX_STALL_DELAY</code></td>
<td>5°</td>
<td><code>sailForces.ts</code></td>
<td>[E] viscous payoff of a softened suction peak</td>
</tr>
<tr>
<td>Backwind onset</td>
<td>relief &lt; 0.1, full at −0.2</td>
<td><code>sailForces.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td><code>K0</code> zero-lift per camber</td>
<td>60°</td>
<td><code>sailCoefficients.ts</code></td>
<td>[E] soft sails lie between thin-airfoil theory (≈115°) and Marchaj&#39;s plate data</td>
</tr>
<tr>
<td><code>ETA</code> lift-slope factor</td>
<td>0.85</td>
<td><code>sailCoefficients.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td><code>SOFT_LUFF</code></td>
<td>60°·depth</td>
<td><code>sailCoefficients.ts</code></td>
<td>[E] tuned: where a soft luff backs</td>
</tr>
<tr>
<td><code>K_PS</code> post-stall lift</td>
<td>1.6</td>
<td><code>sailCoefficients.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td>Stall and luff widths</td>
<td>2°, 1.5°</td>
<td><code>sailCoefficients.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td>Flogging drag</td>
<td>0.08, rising toward 0.12 with the flogging switch on</td>
<td><code>sailCoefficients.ts</code></td>
<td>[E], approximate (<a href="#guide=5.7" data-guide="5.7">5.7</a>)</td>
</tr>
<tr>
<td>Telltale margins</td>
<td>+3° (windward), −2° (leeward)</td>
<td><code>sailCoefficients.ts</code></td>
<td>[E], to be checked with an instructor</td>
</tr>
<tr>
<td>Auto-Trim stall margin</td>
<td>4°</td>
<td><code>autoTrim.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td>Blanketing</td>
<td>0.6 per 45° beyond 135°</td>
<td><code>sailForces.ts</code></td>
<td>[E], ORC-style</td>
</tr>
<tr>
<td>Wing-on-wing collapse</td>
<td>edge at α = 150° (mirrored), unpoled below 168° apparent, 3° wide; flogging CD 0.12</td>
<td><code>sailForces.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td>Wing-on-wing limits</td>
<td>pole: atan2(P·cos45°, d − P·sin45°), P = J; unpoled 40°</td>
<td><code>loadBoat.ts</code>, <code>sailShape.ts</code></td>
<td>[E]; pole length estimate</td>
</tr>
<tr>
<td>All shape-influence strengths</td>
<td>5.5 tables</td>
<td><code>sailShape.ts</code></td>
<td>[E], tuned by relation</td>
</tr>
<tr>
<td>Windage C_D·A</td>
<td>0.12·H + 0.4·B·freeboard ahead; 0.12·H + 0.64·LOA·freeboard abeam</td>
<td><code>evaluateForces.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td>Munk factor</td>
<td>0.55 (J-boats, J/30, Swan 39, C&amp;C 29) / 0.25 (PS37) / 0.7 (Cape Georges)</td>
<td>boat files</td>
<td>[E] tuned for a 0–5° moderate-air helm; no measured helm data</td>
</tr>
<tr>
<td>Hull lift fraction</td>
<td>0.12 (0 for the Cape Georges)</td>
<td>boat files</td>
<td>[E], after Howlett&#39;s ~10%</td>
</tr>
<tr>
<td>Downwash ε</td>
<td>0.3–0.5</td>
<td>boat files</td>
<td>[E], after Gerritsma (0.5); consistent with tank data: 0.18–0.33 behind a high-AR keel (Zamora-Rodríguez 2008), 0.26–0.85 across the Delft keels at 3–9° leeway (Keuning et al. 2007, in Boonstra 2019), falling with leeway and speed</td>
</tr>
<tr>
<td>End-plate factors</td>
<td>keel 2.0, rudders 1.4–1.7</td>
<td>boat files</td>
<td>[E]; the &quot;&gt; 2× geometric&quot; claim is unverified</td>
</tr>
<tr>
<td>Wave added resistance</td>
<td>Keuning et al. 2006 table</td>
<td><code>waveResistance.ts</code></td>
<td>Published coefficients (CC0); k_yy = 0.25·LWL, T_p = 1.296·T₁ and the 80–90° taper are our choices [E]</td>
</tr>
<tr>
<td>Heel resistance</td>
<td>DSYHS (Keuning &amp; Katgert 2010)</td>
<td><code>hullResistance.ts</code></td>
<td>Published regression at 20°; (φ/20°)^1.7 heel law; heeled hydrostatics from fits to DSYHS data [E]</td>
</tr>
<tr>
<td>Surge added mass</td>
<td>8%</td>
<td><code>step.ts</code></td>
<td>[E] (research range 5–10%)</td>
</tr>
<tr>
<td>Roll damping ratio</td>
<td>0.4 (hull and keel; the sails&#39; share comes from the physics)</td>
<td><code>step.ts</code></td>
<td>[E] (research range 0.3–0.6); 0.5 only with the Model Lab&#39;s sail-motion switch off</td>
</tr>
<tr>
<td>Yaw gyradius, base damping, windage yaw</td>
<td>0.25·LOA, 0.3, 0.02</td>
<td><code>step.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td>Hull crossflow yaw damping</td>
<td>C_d 0.8 on the canoe body: ½ρ·C_d·T_c·LWL⁴/32·|r|·r</td>
<td><code>step.ts</code></td>
<td>[E] (Hoerner bluff body 0.8–1)</td>
</tr>
<tr>
<td>Helmsman rate gain</td>
<td>10 rad per rad/s</td>
<td><code>helmsman.ts</code></td>
<td>[E]; the helm goes 15–25° over in a tack</td>
</tr>
<tr>
<td>Center of gravity for yaw</td>
<td>0.7·x_keel + 0.3·x_rudder</td>
<td><code>hydroForces.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td>Crew arm</td>
<td>B/2 + 0.3 m</td>
<td><code>rightingMoment.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td>Helmsman gains</td>
<td>0.8/s heading, 2.5 rudder per rad/s</td>
<td><code>helmsman.ts</code></td>
<td>Tuned for behavior</td>
</tr>
<tr>
<td>Depower PID gains</td>
<td>Kp 1.0, Ki 0.4/s, Kd 0.6 s (on heel rate)</td>
<td><code>depowerController.ts</code></td>
<td>Tuned for behavior (no oscillation against the 1.2 s trim lag)</td>
</tr>
<tr>
<td>Reef latch</td>
<td>In: e &gt; 0.1 held 2 s; out: 10 s of lull at d &lt; 2.5, shake-out check at 4.5° helm</td>
<td><code>depowerController.ts</code>, <code>autoTrim.ts</code></td>
<td>Chosen to match crew practice</td>
</tr>
<tr>
<td>Steerage way for the helm term</td>
<td>STW &gt; 1 m/s, no maneuver</td>
<td><code>autoTrimLoop.ts</code></td>
<td>[E]</td>
</tr>
<tr>
<td>Auto-Trim smoothing</td>
<td>τ = 1.2 s</td>
<td><code>trimSmoothing.ts</code></td>
<td>Chosen for a human trimming pace</td>
</tr>
<tr>
<td>Hiking ramp</td>
<td>0 at 2.5°, full at 7.5° of heel</td>
<td><code>rightingMoment.ts</code></td>
<td>After Python-VPP</td>
</tr>
<tr>
<td>3D field: panels per strip, vortex core</td>
<td>6 panels; Vatistas n = 2, r_c = 6% chord</td>
<td><code>src/scene/</code></td>
<td>Display only; chosen for smoothness</td>
</tr>
<tr>
<td>3D field: deck-gap g0</td>
<td>0.15 headsail, 0.6 main, 1 spinnaker</td>
<td><code>fieldBuild.ts</code></td>
<td>[E], shaped by ORC k_heff</td>
</tr>
<tr>
<td>3D field: spinnaker LEV</td>
<td>15% of strip Γ at the head, 0.25 c aft, 0.1 c off</td>
<td><code>fieldBuild.ts</code></td>
<td>[E], after Arredondo-Galeana &amp; Viola 2018 (&gt;10% of lift)</td>
</tr>
<tr>
<td>3D field: near-surface guidance band</td>
<td>0.2 c windward, 0.55 c lee</td>
<td><code>flowField.ts</code></td>
<td>Render-side guard, not physics</td>
</tr>
<tr>
<td>Depth and draft targets</td>
<td>2.5 table</td>
<td><code>trimTargets.ts</code></td>
<td>[E] rules of thumb</td>
</tr>
</tbody></table></div>
`}],words:676},{id:`6.5`,num:`6.5`,title:`Known quirks`,blocks:[{html:`<p>These are behaviors a user may notice where the model differs from a real boat or from what a
reader might expect. Each has a reason, and most have a BACKLOG item.</p>
<ul>
<li><strong>Auto-Trim targets heel, not speed.</strong> It holds the boat&#39;s target heel with the ORC
depower order rather than optimizing VMG, by design (SCOPE Part B). A large, sudden wind
step still overshoots heel for a few seconds before it catches up.</li>
<li><strong>Hiking ramps in with heel.</strong> The crew moment ramps from 0 at 2.5° to full at 7.5° of
leeward heel (Python-VPP&#39;s ramp), so the crew never heels the boat to windward. The crew can&#39;t
sit to leeward (a light-air technique).</li>
<li><strong>Steady solves with Auto-Trim often don&#39;t formally converge.</strong> Re-snapping the controls
once a second can leave a small limit cycle. For example, a J/24 at 14 kt close-hauled cycles
between about 0.7° and 1.7° of heel. So <code>converged</code> is often false even though speed is steady
to a few hundredths of a knot, and the returned state is a snapshot inside that cycle. Without
Auto-Trim, or for the PS37, the same solves converge.</li>
<li><strong>The speed errors against ORC are patterned, not random</strong> (<a href="#guide=7.3" data-guide="7.3">7.3</a>). The J/24, J/105 and J/109 read fast
on a broad reach in 24 kt (no planing resistance), the J/80 slow at 110–120° in 16–24 kt, and most boats a
little fast up to 8 kt.</li>
<li><strong>The best upwind angle in a breeze.</strong> <strong>Model limit:</strong> the model&#39;s true wind angle is the
heading&#39;s; a certificate&#39;s is the course through the water, heading plus leeway (<a href="#guide=1.10a" data-guide="1.10a">1.10a</a>).
Compared on the course, the best VMG angle is within ±2.5° of the certificates at 14 of 15
points (five boats, 8, 12 and 16 kt), J/80 41.0°, 37.1° and 35.8° against 40.8°, 37.8° and 37.8°;
PS37 46.2°, 43.0° and 41.9° against 43.2°, 41.8° and 41.2°. So the J/80 does point higher than
the PS37. What remains: the PS37 in 8 kt is 3° too wide, and the VMG of the J/24 in 8 kt and the J/80 in 16 kt is 3–4% low
The curve is nearly flat at the top, so these are the middle of the angles within 0.5% of the best VMG. In 16 kt the
J/80, J/105 and J/109 point about 2° higher than their certificates.</li>
<li><strong>The luff bubble is a section model, not cloth</strong>. The bubble&#39;s size comes from the
band&#39;s geometry (the aft part of the camber line backing in turn) and the headsail&#39;s backwind, with engineering
constants: a soft-sail factor of 2, a 2° lead on the luffing angle, 10° of luff per unit of backwind, and folding past
45% of a main&#39;s chord or 30% of a headsail&#39;s. The force it keeps is checked against three measured trims of one
mid-height section (§26.2), no more. It is resolved per height band, so it can jump between bands; the 3D and 2D shapes are
drawn from it, not from a cloth solve. The mast&#39;s own wake bubble on a sail trimmed in the groove is not modeled.</li>
<li><strong>Model Lab capstone quirks</strong> (Learn Ch 10, BACKLOG). A 20% deeper sail is slower even at
6 kt, held or re-trimmed, which contradicts light-air trim teaching. A deeper keel heels the
boat more, because the heeling lever grows while the measured righting moment is held (a real
deeper keel usually lowers the ballast too).</li>
<li><strong>Leeway at very low speed.</strong> Below 0.3 m/s (0.6 kt) the rudder holds nothing and the boat drifts sideways until the
hull&#39;s crossflow and the stalled keel balance the sails, so leeway can grow toward 90° at rest. The instruments show &quot;—&quot; for leeway at very low speed and
during turns (<a href="#guide=1.9a" data-guide="1.9a">1.9a</a>).</li>
<li><strong>Heel clamp.</strong> Heel stops at 75° without telling the user (a UI note is in the BACKLOG).</li>
<li><strong>A hidden browser tab pauses the simulation</strong> (requestAnimationFrame).</li>
<li><strong>Share links store what you set, not what Auto-Trim set.</strong> With Auto-Trim on, the
receiving tool re-trims from the same conditions, which normally gives the same result.</li>
<li><strong>Leeway and helm figures move as the model evolves.</strong> At 10 kt and 45° with Auto-Trim and
full hiking, the J-boats show 3.4–5.2° of leeway (J/80 4.1°, J/24 5.2°) and the PS37 6.0°
(sloop); at 52° the J/80 shows 3.7° and the PS37 5.5°. The tests assert bands,
not these values.</li>
<li><strong>Hold heel with Auto-Trim on can still depower.</strong> With heel held, the live controller
ignores heel and reacts to the helm only. A held heel well above target can push the helm
past 5°, and Auto-Trim then depowers (and may reef) to answer it. Run hold-heel experiments
with Auto-Trim off (<a href="#guide=1.3" data-guide="1.3">1.3</a>, <a href="#guide=5.14" data-guide="5.14">5.14</a>).</li>
<li><strong>The coach can say &quot;the headsail is backwinding the jib&quot;.</strong> The backwinding flag is set on
any sail whose slot relief drops below threshold in any band. In some close-hauled Auto-Trim
states (for example the <strong>Light air upwind</strong> preset, and 12 kt at 45°), the jib&#39;s <em>top</em> band
gets a negative relief from the main below and behind it. The jib is then flagged and the
coach prints its backwinding tip with the jib&#39;s own name. Treat it as a quirk, not advice; the
main isn&#39;t backwinded in those states. A code fix is in the BACKLOG.</li>
<li><strong>Auto-Trim can leave the jib&#39;s head lifting.</strong> At 10 kt and 52° the coach suggests moving the
jib lead forward even with Auto-Trim on. Auto-Trim fits one twist to five bands, and the head
band lands just inside the lifting margin.</li>
<li><strong>Heaving to fore-reaches.</strong> <strong>Model limit:</strong> with the headsail backed and the helm lashed 10°,
the model&#39;s PS37 lies about 80–100° off the wind at 2.3–4.5 kt (10–20 kt of wind), and the J/80
72–94° off at 2.1–4.2 kt. A real boat lies about 40–60° off and fore-reaches at 1–2 kt or less.
The cause is the keel: in the model it stays attached at 9–14° of leeway, and its lift, tilted
forward by the drift angle, drives the boat (120–500 N, against 10–130 N of net sail drive). A
real hove-to keel is largely stalled, so it gives no forward push. Lashing harder tacks the boat
through the wind first. Teach the balance of turning forces, not the drift speed or angle; the
coach says so (<a href="#guide=2.20" data-guide="2.20">2.20</a>).</li>
<li><strong>Wing-on-wing is simplified.</strong> The winged headsail uses the same CL/CD curves in a mirrored
frame, with estimated collapse angles; there is no by-the-lee state, no preventer and no pole to
leeward, and every pole is J long (<a href="#guide=2.14" data-guide="2.14">2.14</a>).</li>
</ul>
`}],words:1085},{id:`6.6`,num:`6.6`,title:`3D view: limitations and items under review`,blocks:[{html:`<p>The 3D view is a beta and a teaching visual, not a flow solver; this section lists where its
picture can mislead.</p>
<ul>
<li><strong>Strips, not a vortex lattice.</strong> Each band is a 2D strip of lumped vortices, joined in height
into a sheet. There is no vortex-lattice or CFD solution of the whole rig; an offline VLM
reference is a follow-up.</li>
<li><strong>The circulation is the model&#39;s, and the surface flow is guided.</strong> The calibrated force
model&#39;s circulation is below the inviscid value, so a render-side guidance band turns the flow
along the sail within 0.2–0.55 chord of the cloth. Streamlines therefore hug the sails a
little more closely than the circulation alone implies.</li>
<li><strong>Viscous effects are drawn, not computed.</strong> Stalled wakes, leech wakes and the mast pocket
are deterministic noise overlays with sensible sizes, not boundary-layer calculations.</li>
<li><strong>The roll-up is prescribed, not solved.</strong> The trailing sheet&#39;s roll-up (<a href="#guide=5.17" data-guide="5.17">5.17</a>) follows Betz&#39;s
rules, with a roll-up distance from Spreiter &amp; Sacks and a few free-wake relaxation passes. It
is not a time-stepped free-wake or CFD solution, and the rolled vortices have no spiral
structure, meandering or breakdown. The Spreiter–Sacks distance treats each sail as a wing of
its own span. The sea mirror doubles a sealed sail&#39;s effective aspect ratio, so the real roll-up
of a deck-sealed jib is probably slower than drawn.</li>
<li><strong>Far astern the wake leaves the slice.</strong> The rolled-up vortices drift to leeward with the
apparent wind, so an athwartships slice more than about a span behind the rig can miss them.</li>
<li><strong>Low-rig slices: a warm region under review.</strong> Horizontal slices low on the rig, near the
boom and foot, can show a faster-than-freestream patch whose cause is still being reviewed.
Don&#39;t build a lesson on it until it is resolved.</li>
<li><strong>Performance headroom.</strong> The sea-surface mirror and the rolled wake add to the cost of every
field sample (<a href="#guide=5.17" data-guide="5.17">5.17</a>). The particle and smoke sampler fades the mirror out high on the rig for
speed, and the view lowers its own quality when frames slow down (1.12.11).</li>
<li><strong>Underwater colors are subtle.</strong> The water particles mix the speed color with teal, so the
keel&#39;s speed pattern is faint. A Speed slice through the keel gives a stronger picture.</li>
<li><strong>No wave-orbital flow.</strong> The <strong>Starting vortices</strong> layer sheds the change in circulation as
free vortices, but it is a scene layer: the model&#39;s sail force has a Wagner lag
only when the opt-in Model Lab switch is on (and then for the attached lift only, with puffs treated
as Wagner, not Küssner; §25.1), the steady trailing sheet does not end on the starting vortex, and the shed vortices have no image
in the sea.</li>
<li><strong>Dark palette in both themes.</strong> The 3D scene keeps its dark &quot;wind tunnel&quot; background in the
light theme.</li>
</ul>
<p><strong>What a share link carries</strong> (1.8 is the user-level home; <code>src/share/shareCodec.ts</code> and
<code>viewState.ts</code> are the code). A link holds the simulation settings and the view:</p>
<ul>
<li>the boat, sail plan and every set sail&#39;s trim (including a backed headsail);</li>
<li>backstay and crew position, Auto-Trim on or off, and steering (mode, helm, turn rate);</li>
<li>wind speed, angle, gradient and veer; current; held heel; puffs (with their seed); waves,
swell and the motion mode;</li>
<li>the Model Lab switches that are off;</li>
<li>the view: the <strong>Simple · Advanced · Explore</strong> setting, the diagram tab, the 3D scene
settings (layers, slice, Be the sail and so on), the sail look, the exact camera pose, the
sound mode, the time scale and the 3D side-panel state.</li>
</ul>
<p>A link doesn&#39;t carry Auto-Trim&#39;s own output (the receiver re-trims, <a href="#guide=6.5" data-guide="6.5">6.5</a>), a modified boat from
the Learn capstone. Compare has its own link (<code>#s=&lt;boat A&gt;&amp;c=&lt;the comparison&gt;</code>,
<code>src/compare/compareShare.ts</code>; <a href="#guide=1.8" data-guide="1.8">1.8</a>). Each view checks the
settings it receives against its own defaults, so old links keep working and unknown settings
are ignored.</p>
`}],words:638}];export{e as default};