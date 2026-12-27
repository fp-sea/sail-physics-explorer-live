var e=[{id:`5`,num:``,title:`About this part`,intro:!0,blocks:[{html:`<p>This part is the developer reference: it documents the model as built, stage by stage, with the
formula, the constants and the source file for each. Read it to check a number, change the code
or judge how far a result can be pushed.</p>
<p>Constants marked <strong>[E]</strong> are engineering estimates (the research log&#39;s term). They were chosen to
give the right relationships and then checked against data where data exists. All model code is
in <code>src/physics/</code>. The live loop and Auto-Trim smoothing are in <code>src/sim/</code>, the Model Lab in
<code>src/modelLab/</code>, and the 3D flow field (display only) in <code>src/scene/</code>.</p>
`}],words:105},{id:`5.1`,num:`5.1`,title:`Architecture: one force model, two drivers`,blocks:[{html:`<p>The model computes the forces on the boat with one function and drives it two ways: in time for
the live boat, and to a steady state for targets and checks. It is a velocity-prediction-program
(VPP) class model, the same family of approximation real VPPs use. Unlike a VPP it runs in
<strong>time</strong>, so tacks, puffs and acceleration exist.</p>
<ul>
<li><strong>One force model.</strong> <code>evaluateForces(stw, heel, inputs, boat, interaction?, leeway)</code>
computes everything at a given boat speed, heel and leeway: sail forces, moments,
underwater balance and resistance. It is a pure function.</li>
<li><strong>Two drivers.</strong> <code>step(state, dt, inputs, boat)</code> integrates the equations of motion
for the live simulation. <code>solveSteady(inputs, boat, opts)</code> runs the <em>same</em> <code>step()</code>
in pseudo-time until speed and heel settle. It serves the Auto-Trim targets, the calibration
tests, the Model Lab comparisons, the Polar tab (<code>polarWorker.ts</code>), the drills and Compare&#39;s
fair start (<a href="#guide=5.21" data-guide="5.21">5.21</a>). Because both drivers use one force model, the live boat and a steady answer
can never disagree.</li>
<li><strong>Display is downstream.</strong> The 2D diagrams and the 3D scene only read the state. The
3D flow field (<a href="#guide=5.17" data-guide="5.17">5.17</a>) is built from the model&#39;s outputs each frame; it never feeds back.</li>
<li><strong>One state object.</strong> Every view reads <code>SimState</code>. No UI component computes physics.</li>
<li><strong>Boats are data.</strong> The model never branches on which boat it is running.</li>
</ul>
<p>The pipeline inside <code>evaluateForces</code>:</p>
<pre><code>inputs (wind over ground, course, trim, sea, current, crew)
  │
  ├─ wind over the water   ← current removed            groundTrack.ts
  ├─ gust and shift        ← function of time and seed   gusts.ts (in step)
  ├─ sail geometry         ← plan, hoist, area scale     sailGeometry.ts
  ├─ sail shape per band   ← every control               sailShape.ts
  ├─ slot interaction      ← vortex panels per height    slotInteraction.ts, rigInteraction.ts
  ├─ apparent wind per band← gradient, heel, leeway      windGradient.ts, apparentWind.ts
  ├─ C_L, C_D, telltales   ← angle of attack + shape     sailCoefficients.ts
  ├─ drive, heel force, CE ← per band, summed            sailForces.ts
  ├─ windage               ← hull + rig                  evaluateForces.ts
  ├─ heeling moment, RM    ← CE + CLR depth, GZ + crew   heelBalance.ts, rightingMoment.ts
  ├─ leeway and helm       ← keel/rudder/hull 2×2 solve  hydroForces.ts, foil.ts
  └─ resistance            ← hull table × heel + foils   hullResistance.ts
</code></pre>
<p><code>step()</code> then adds:</p>
<ul>
<li>the added resistance in waves (<code>seaState.ts</code>, <code>waveResistance.ts</code>);</li>
<li>the seaway&#39;s heave, pitch and surge forcing when Seaway motion is on (<code>seaway.ts</code>);</li>
<li>the helmsman (<code>helmsman.ts</code>);</li>
<li>the surge, sway, roll and yaw equations.</li>
</ul>
<p>It passes the boat&#39;s roll and pitch rates back into <code>evaluateForces</code>, so the sails feel the
boat&#39;s motion (<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>).</p>
`}],words:424},{id:`5.2`,num:`5.2`,title:`Conventions`,blocks:[{html:`<p>These are the units and signs used everywhere inside the model; the UI converts at the edge.</p>
<ul>
<li>SI units inside the model: m, m², kg, N, N·m, m/s, radians. The UI converts to kt
and degrees.</li>
<li>Boat frame: x forward, y to port, z up, z = 0 at the waterline. Fore-aft positions in
boat files are meters aft of the stem.</li>
<li>True and apparent wind angles are <strong>signed</strong>: + means wind from starboard (starboard
tack), − port tack.</li>
<li>Heel is signed: + means heeled to port (the leeward side on starboard tack).</li>
<li>Helm: + means weather helm (tiller to windward, which bears the boat away).</li>
<li>TWS is referenced at 10 m above the water.</li>
<li>The wind frame for current and ground track: the true wind comes <em>from</em> 0°; the boat
heads −TWA; angles run clockwise.</li>
</ul>
`}],words:139},{id:`5.3`,num:`5.3`,title:`Wind: current, gusts, gradient and apparent wind`,blocks:[{html:`<p>This stage turns the wind the user sets into the wind each band of sail actually feels.</p>
<p><strong>Current</strong> (<code>groundTrack.ts</code>). The wind the user sets is over the ground. The sails feel
the wind over the water:</p>
<pre><code>wind over water (vector) = wind over ground − current
</code></pre>
<p>This is the whole of &quot;wind against tide&quot;: current flowing toward the wind increases the
water-relative wind. The ground track is the velocity through the water (along the heading,
sagged to leeward by the leeway) plus the current:</p>
<pre><code>course through water = heading − side·λ
SOG, COG = |STW along course + current|, its direction
VMG = component toward where the true wind comes from
</code></pre>
<p><strong>Gusts</strong> (<code>gusts.ts</code>). A deterministic sum of three sinusoids, weights 0.55, 0.30 and 0.15,
at seeded periods scattered around the puff period (and 1.3 times it for the direction
channel):</p>
<pre><code>TWS(t) = max(0, TWS₀ + amplitude · puff(t))       shift(t) = shift · veer(t)
</code></pre>
<p>The same seed and settings always give the same puffs, so a shared link or a test
replays them exactly.</p>
<p><strong>Gradient</strong> (<code>windGradient.ts</code>): V(z) = V₁₀·(max(z, 0.5)/10)^α, evaluated at each band&#39;s
<em>heeled</em> height (z·cos φ). At 25° of heel the masthead is about 10% lower and sees
slightly less wind.</p>
<p><strong>Apparent wind</strong> (<code>apparentWind.ts</code>): as in <a href="#guide=3.1" data-guide="3.1">3.1</a>, per band, plus once at the masthead
for the Windex, the effective span factor and the shape stage&#39;s wind load.</p>
`}],words:239},{id:`5.4`,num:`5.4`,title:`Sail geometry`,blocks:[{html:`<p><code>sailGeometry.ts</code> turns each set sail into a stack of horizontal bands with known height, chord
and area, so every later stage can work band by band. Each sail is split into <strong>5 bands</strong> at
height fractions 0.1, 0.3, 0.5, 0.7 and 0.9 of its luff. The chord varies linearly from the foot
to the head chord (which carries the roach). Band areas are then scaled so they add up to the
sail&#39;s rated area.</p>
<ul>
<li><p><strong>Reef</strong> (<code>hoist</code> h, 0–1, slab reef points): luff and chords scale by h, area by h² (ORC:
P_r = P·r, A = A₀·r²). The sail stays at its tack and comes down, so its center of effort
drops. A reefed hank-on headsail (the staysail) comes down <strong>its stay</strong>: its head slides
down and forward along the stay line, never onto the mast.</p>
</li>
<li><p><strong>Furl</strong> (roller-furling headsails, h = fraction of the area still set): every turn of the
drum rolls the <strong>same width</strong> of cloth round the stay at <strong>every height</strong>, because the whole
luff turns together.</p>
<ul>
<li>The narrow top of the sail rolls away first. What&#39;s left working is the lower and middle
part, still hanging from the head swivel by its rolled luff.</li>
<li>Each chord loses the same width w, chosen so the set area is A₀·h: c(z) → max(c(z) − w, 0).</li>
<li><strong>The clew rises.</strong> The cloth wraps toward a raked stay, so the working sail moves toward the
stay: forward and <strong>up</strong>, by the rolled width × sin(rake) × cos(rake). On the PS37 genoa at 60%
set that is about 0.35 m.</li>
<li><strong>The lead must come forward as the sail is furled.</strong> With the car left where it was, the risen
clew makes the sheet pull more aft than down, like moving the lead aft. The foot goes tight and
the leech falls open: PS37 genoa twist goes from 6° to about 9° at 60% set. The model treats
this as an equivalent lead shift of 1.2 × (1 − set). Auto-Trim moves the lead forward to
compensate, and the coach reminds the user if they don&#39;t.</li>
<li><strong>Foam luff pad</strong> (on by default for furling sails): the roll is fattest mid-luff, so more
cloth comes off the middle than the foot. A padded sail at 60% set keeps about 4.05 m of its
lowest chord against 3.90 m unpadded, and stays flatter. Depth grows up to +12% with a pad,
+30% without.</li>
<li>PS37 115% genoa (padded) at 60% set: the top fifth is gone and the center of effort comes down
from 5.6 m to about 4.9 m above the water, and to about 4.2 m at 30% set.</li>
<li>Why the staysail is still the heavy-air headsail on a cutter: it sits <strong>aft, close to the
mast</strong>, so the rig stays balanced, and it is a flat sail cut for the job. A deeply rolled
genoa is baggy, sits far forward, and swings the helm between weather and lee.</li>
</ul>
</li>
<li><p><strong>Sail-plan area scale</strong> widens the chords without changing the luff (a 115% vs 135%
headsail).</p>
</li>
<li><p><strong>The standing rig comes from the boat&#39;s measured dimensions.</strong></p>
<ul>
<li>The mast stands J aft of the forestay tack.</li>
<li>The <strong>forestay</strong> runs from its tack (the stem, or the bowsprit end on the Cape Georges) to
I above the deck at the mast.</li>
<li>On a cutter the <strong>inner forestay</strong> runs from the staysail tack to a point on the mast. The
PS37 and Cape George inner-forestay heights (I₂) are estimates until measured.</li>
<li>The <strong>boom</strong> is E long at the gooseneck height.</li>
</ul>
</li>
<li><p><strong>Headsail luffs lie on their stay</strong>, placed by height. A reefed, furled or smaller headsail
sits lower on the same stay line. A headsail&#39;s head is on the stay, below the stay&#39;s top,
not on the mast. Each band&#39;s force acts at about 40% of its chord behind the luff.</p>
</li>
<li><p><strong>Headsail sheet leads</strong> (<code>leadTrack.ts</code>, used by the loader and the 3D control lines). Each
headsail sheet runs from the clew to a <strong>lead car on a fixed fore-and-aft track</strong>. The track&#39;s
place comes from the sail, not from its trim:</p>
<ol>
<li>Put the clew at the sail&#39;s minimum sheeting angle (about 9° for a jib, 10.5° for an
overlapping genoa, 12° for a yankee).</li>
<li>Extend the line from mid-luff through that clew down to the deck: the usual rule for a
neutral lead.</li>
<li>Keep the track between that sheeting-angle line and the rail.</li>
</ol>
<p>The track then sets the sail&#39;s closest sheeting angle, unless a source gives that angle
directly (<code>minSheetAngle_deg</code>) or the boat file gives a measured track (<code>leadTrack</code>).
Trimming the sheet moves the clew, never the car. The <strong>Lead</strong> control slides the car fore and
aft along its track; nothing moves it athwartships. The deck shape for the track is the boat&#39;s
researched 3D hull form where it has one (<code>data/hullForms.json</code>), else a simple lofted deck.</p>
</li>
<li><p><strong>The boom never changes length.</strong> Reefing lowers the sail onto the boom: the reefed sail is
the upper part of the main, so its foot is shorter than the boom. Its area follows hoist²,
which matches the PS37&#39;s measured reefed sail areas within about 3%.</p>
</li>
<li><p>A plan can preset a hoist (for example &quot;1 reef&quot;). That is a limit: the sail can be reefed
further but not set higher.</p>
</li>
</ul>
`}],words:883},{id:`5.5`,num:`5.5`,title:`Sail shape`,blocks:[{html:`<p><code>sailShape.ts</code> gives every band its depth, draft position and chord angle, from the sail&#39;s
base shape and every control. Each sail has a <strong>base shape</strong> stored as sailmaker-style draft stripes:
depth (× design camber) and draft position at heights 0, 0.25, 0.5, 0.75 and 1. Boat files
may give their own; otherwise defaults by sail type are used (<code>sailDefaults.ts</code>):</p>
<div class="guide-table"><table>
<thead>
<tr>
<th></th>
<th>Depth multiplier (foot → head)</th>
<th>Draft position (foot → head)</th>
</tr>
</thead>
<tbody><tr>
<td>Main</td>
<td>0.90, 1.00, 1.05, 1.00, 0.90</td>
<td>0.50, 0.47, 0.45, 0.45, 0.47</td>
</tr>
<tr>
<td>Headsail</td>
<td>0.95, 1.00, 1.00, 0.95, 0.85</td>
<td>0.40, 0.39, 0.40, 0.42, 0.45</td>
</tr>
</tbody></table></div>
<p>The controls then deform that shape, each in its own region. With <code>ease = (1 − sheet)^1.3</code>,
<code>low = max(0, 1 − z/0.45)</code> (the lower 45%), and <code>midUp = smoothstep(0.2, 0.7, z)</code>:</p>
<p><strong>Sheeting (chord angle and twist)</strong></p>
<div class="guide-table"><table>
<thead>
<tr>
<th></th>
<th>Mainsail</th>
<th>Headsail</th>
</tr>
</thead>
<tbody><tr>
<td>Foot chord angle</td>
<td>min angle − 8°·traveler + 60°·ease</td>
<td>min angle + 55°·ease</td>
</tr>
<tr>
<td>Twist</td>
<td>3° + 16°·(1 − max(sheet, vang)) + 3°·backstay</td>
<td>4° + 10°·(1 − sheet) + 6°·lead (≥ 0)</td>
</tr>
<tr>
<td>Chord angle at height z</td>
<td>foot + twist · z^1.2</td>
<td>same</td>
</tr>
</tbody></table></div>
<p>Minimum sheeting angles: 0° for a main (boom on the centerline). Headsail defaults by kind:
9° jib, 10.5° genoa, 10° staysail, 12° yankee; a boat file or the lead track (<a href="#guide=5.4" data-guide="5.4">5.4</a>) can set
its own, and spinnakers use 20° in the boat files. No sail can be eased past 85°.</p>
<p><strong>Depth and draft</strong></p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Control</th>
<th>Mainsail</th>
<th>Headsail</th>
</tr>
</thead>
<tbody><tr>
<td>Outhaul</td>
<td>depth × (1 − 0.35·outhaul·low)</td>
<td>—</td>
</tr>
<tr>
<td>Backstay</td>
<td>depth × (1 − 0.35·backstay·midUp); draft + 0.05·backstay·midUp</td>
<td>depth × (1 − 0.25·backstay); draft + 0.03·backstay</td>
</tr>
<tr>
<td>Cunningham / halyard</td>
<td>depth × (1 − 0.08·luff); draft − 0.12·luff·(1 − 0.3z)</td>
<td>depth × (1 − 0.06·luff); draft − 0.12·luff</td>
</tr>
<tr>
<td>Vang</td>
<td>depth × (1 − 0.10·vang·low)</td>
<td>—</td>
</tr>
<tr>
<td>Lead</td>
<td>—</td>
<td>depth × (1 + 0.15·(−lead)·low)</td>
</tr>
<tr>
<td>Furling</td>
<td>—</td>
<td>depth × (1 + 0.3·(1 − hoist)) for roller sails</td>
</tr>
<tr>
<td>Wind load</td>
<td>draft + 0.04·min(AWS/10, <a href="#guide=1.5" data-guide="1.5">1.5</a>)</td>
<td>same</td>
</tr>
</tbody></table></div>
<p>Depth is clamped to 2–22% of chord and draft position to 25–60%. These influence
functions are <strong>[E]</strong>: designed to be right in direction and in which region they act,
tuned by relation, not derived from cloth mechanics. Tests confirm each control acts in
its own region (the Phase 2 gate, <code>sailShape.test.ts</code>).</p>
`}],words:368},{id:`5.6`,num:`5.6`,title:`Slot interaction`,blocks:[{html:`<p>The slot stage works out how the sails change each other&#39;s flow at every height. Code:
<code>slotInteraction.ts</code>, <code>rigInteraction.ts</code>. For every band of
every sail, the model takes the horizontal section at that height through <strong>all</strong> sails
that reach it (so a cutter&#39;s yankee, staysail and main make three elements).</p>
<ol>
<li><p>Each sail&#39;s section is a NACA 4-digit mean line at the band&#39;s depth and draft position,
set at its chord angle, split into <strong>8 lumped-vortex panels</strong> (vortex at ¼ panel,
collocation point at ¾ panel, which enforces the Kutta condition at every trailing edge
automatically).</p>
</li>
<li><p>One linear solve (Gaussian elimination) gives the circulations with all sails present;
one solve per sail gives its isolated values. The freestream is the band&#39;s apparent
wind direction.</p>
</li>
<li><p>From the difference:</p>
<pre><code>inducedAngle = (Γ_coupled − Γ_isolated) / (π·c·U)       clamped to ±20°
peakRelief   = (first-panel vortex strength per length, coupled) / (isolated)
</code></pre>
</li>
<li><p>These go into the force model (<code>sailForces.ts</code>), which stays the only authority on
lift and stall:</p>
<pre><code>α_eff      = α + 0.35 · inducedAngle                         SLOT_COUPLING = 0.35 [E]
stallDelay = 5° · max(0, 1 − max(relief, 0))                  MAX_STALL_DELAY = 5° [E]
backwind   = clamp((0.1 − relief)/0.3, 0, 1)
</code></pre>
</li>
</ol>
<p>The interaction is solved once per animation frame and reused across that frame&#39;s
substeps, because it changes slowly.</p>
`}],words:216},{id:`5.7`,num:`5.7`,title:`Lift and drag coefficients, and telltales`,blocks:[{html:`<p>This stage gives each band its lift and drag coefficients and its telltale state. Code:
<code>sailCoefficients.ts</code>. Inputs: effective angle of attack α (local
apparent wind angle minus chord angle, plus slot interference), depth d, draft position p,
the rig&#39;s effective aspect ratio, and per-sail data (design camber, CL_max,ref, CD₀, k_p).
Let dp = p − 0.45.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Quantity</th>
<th>Formula</th>
<th>Constants</th>
</tr>
</thead>
<tbody><tr>
<td>Lift slope</td>
<td>a = 2π·η / (1 + 2π·η/(π·AR_eff))</td>
<td>η = 0.85 [E]; AR floor 0.5</td>
</tr>
<tr>
<td>Zero-lift angle</td>
<td>α₀ = −60°·d·(1 + 1.2·dp)</td>
<td>10% camber → −6° [E]</td>
</tr>
<tr>
<td>Maximum lift</td>
<td>CL_max = CL_max,ref·(0.45 + 0.55·min(d/d_design, <a href="#guide=1.3" data-guide="1.3">1.3</a>))</td>
<td>a flat sail keeps 45% (≈ ORC FLATmin 0.42)</td>
</tr>
<tr>
<td>Stall angle</td>
<td>α_stall = α₀ + 1.25·CL_max/a − 20°·dp + stallDelay</td>
<td></td>
</tr>
<tr>
<td>Luff angle</td>
<td>α_luff = max(α₀ + 2°, 60°·d) + 8°·dp</td>
<td>SOFT_LUFF = 60° [E]: a soft sail backs well before a rigid plate</td>
</tr>
<tr>
<td>Profile drag</td>
<td>CD₀,eff = CD₀ + 0.2·(p − 0.43)²</td>
<td></td>
</tr>
<tr>
<td>Attached lift</td>
<td>CL_lin = a·(α − α₀); CL_att = CL_lin / (1 + (abs(CL_lin)/CL_max)¹²)^(1/12)</td>
<td>smooth cap; the peak comes to 95–98% of CL_max</td>
</tr>
<tr>
<td>Attached drag</td>
<td>CD_att = CD₀,eff + k_p·CL² + CL²/(π·AR_eff)</td>
<td>k_p 0.0138 main, 0.016 headsail (ORC)</td>
</tr>
<tr>
<td>Post-stall</td>
<td>CL_ps = 0.65·1.6·sin 2α; CD_ps = 1.3·sin²α + CD₀,eff</td>
<td>CD_max 1.3 (ORC main at 180° ≈ 1.34); K_ps 1.6 [E]</td>
</tr>
<tr>
<td>Held stall (switch <code>heldStall</code>, off by default)</td>
<td>below 50°, CL_ps → w·max(CL_att, CL_ps) + (1 − w)·CL_ps; CD_ps → w·(CL·tan α + CD₀,eff) + (1 − w)·CD_ps</td>
<td>w = 1 to 28°, smoothstep to 0 at 50° [E], from Milgram&#39;s sections</td>
</tr>
<tr>
<td>Stall blend</td>
<td>s = sigmoid((α − α_stall − 3°)/1.5°)</td>
<td>1.5° soft stall [E]</td>
</tr>
<tr>
<td>Luff blend (headsails)</td>
<td>f = sigmoid((α_luff − α)/1.5°); CL × (1 − f); CD → mix with 0.08</td>
<td>flogging drag 0.08 [E]; see below</td>
</tr>
<tr>
<td>Backwinding (headsails)</td>
<td>CL × (1 − 0.5·backwind); CD + 0.03·backwind</td>
<td></td>
</tr>
<tr>
<td>Luff bubble (all but spinnakers)</td>
<td>shortfall δ = 1.5°·softplus((α_luff + 2° + 10°·backwind − α)/1.5°); bubble b from [φ(b) + α_luff(d, p) − α_luff(d_b, p_b)]/2 = δ</td>
<td>the part aft of b: chord turned φ into the wind, own depth d_b and draft p_b; see below</td>
</tr>
<tr>
<td>Bubbled band</td>
<td>CL_B = (1 − b)·CL_aft(α + φ/2) − 0.4·b; CD_B = (1 − b)·CD_aft + 0.12·b; w = (1 − 0.05·f)·(1 − σ((b − hold)/0.04)); CL = w·CL_B, CD = w·CD_B + (1 − w)·0.12</td>
<td>force kept and force point b + (1 − b)·(0.4 + 0.15·min(b/0.15, 1)) checked against measured mains; [E]: gain 2, lead 2°, hold 0.45 main, 0.3 headsail</td>
</tr>
</tbody></table></div>
<p><strong>Telltales</strong> (a three-state lookup, SCOPE Model Fidelity):</p>
<pre><code>windward lifting   if backwind &gt; 0.3  or  α_eff &lt; α_luff + 3°
leeward stalling   if α_eff &gt; α_stall − 2°
streaming          otherwise
</code></pre>
<p><strong>Flogging</strong> (Model Lab switch <code>flogging</code>, on by default; the same switch is in the rail&#39;s sail
controls and the 3D layers). A sail that luffs hard flaps like a flag, and a flapping flag has
more drag (Fairthorne 1930; Carruthers &amp; Filippone 2005). With the switch on, a luffing band&#39;s
drag rises from 0.08 toward 0.12 as the square of its luffing weight f, so a sail just lifting at
the luff stays quiet [E, approximate]. The 3D sail&#39;s flapping and the eddies round it are drawn
effects. A true simulation would solve the cloth&#39;s motion and the shed vortices together
(fluid–structure interaction), far beyond a browser.</p>
<p><strong>Luff bubble</strong> (2026-11-25; Model Lab switch <code>luffBubble</code>). A sail whose luff is on the mast
doesn&#39;t luff all at once, and to a smaller extent neither does one on a stay. From about 2° above its luffing angle, or
backed by the headsail&#39;s exhaust, the front of the section inverts while the aft part still draws. The aft part is a shorter, flatter section whose chord is
turned into the wind (for a 10%-deep parabola, the part aft of 30% of the chord meets the wind 6.8° higher and is 7%
deep on its own chord); the bubble grows until that aft part backs too (a soft-sail factor of 2: the aft part is held
only by the backed cloth ahead of it). So a deeper or draft-forward main holds its luff longer: the J/80 main at 12%
depth and 45% draft carries a 12% bubble at its luffing angle, 21% 2° below it, 32% at 4°, and luffs all over at about
6°. The backed cloth pushes a little to windward and flutters (drag 0.12 on its share), and the force moves aft along the
chord. <strong>How much force is left is checked against measured sails</strong>: with 8%, 16% and 20% of the
chord backed, the measured mains kept 76%, 54% and 46% of their close-trimmed force; the model keeps about 64%, 49% and 42%.
(Until 2026-12 the model kept only a quarter of that, a leftover of the old law.) The angle at which the luff starts to back
is set from the ORC beat angles. The headsail&#39;s backwind enters as 10° of shortfall per unit of severity. A headsail folds
once 30% of its chord is backed, a main at 45%. A spinnaker&#39;s free luff keeps the old whole-band law.</p>
<p><strong>Worked example.</strong> A J/80 close-hauled, both sails set (35.5 m²), masthead 11.43 m,
k = 1.45: AR_eff = (1.45 × 11.43)²/35.5 ≈ 7.7, and the lift slope is about 0.076 per
degree. For the main at its design depth of 12% and 45% draft: α₀ = −7.2°,
α_luff = 7.2°, α_stall ≈ 16.5°. So the groove (both telltales streaming) is about 10.2° to
14.5° angle of attack, and Auto-Trim aims for 12.5°. Flatten the same main to 70% of its
design depth and the whole band moves down: groove about 8° to 12.8°, maximum lift from
1.45 to about 1.21. On a reach the effective aspect ratio falls (k → 0.8), the slope drops
and the stall angle rises.</p>
<p>The effective span factor k(AWA) is 1.45 at AWA ≤ 20°, 0.80 at AWA ≥ 80°, with a
smoothstep between (ORC 2023 endpoints). The rig height used is the mast height above the
waterline, and AR_eff uses the total set sail area.</p>
`}],words:1002},{id:`5.8`,num:`5.8`,title:`Sail forces, blanketing and windage`,blocks:[{html:`<p>This stage adds the bands up into the rig&#39;s drive, heeling force and center of effort, and adds
windage. Code: <code>sailForces.ts</code>, <code>evaluateForces.ts</code>. Per band, as in <a href="#guide=3.3" data-guide="3.3">3.3</a>. Then:</p>
<ul>
<li><p><strong>Blanketing:</strong> when a mast sail is set, every headsail&#39;s force is multiplied by
1 − 0.6·(AWA_masthead − 135°)/45° beyond 135° (floored at 0) [E, ORC-style]. Not a winged one.</p>
</li>
<li><p><strong>Wing-on-wing</strong> (<code>trim.wing</code>, <a href="#guide=2.14" data-guide="2.14">2.14</a>). The headsail is to windward:
foot chord <code>−(minSheet + (1 − sheet)^1.3·(max − minSheet))</code>, bands <code>clamp(foot − twist·z^1.2, −85°, 0)</code>,
max = the pole limit <code>atan2(P·cos45°, d − P·sin45°)</code> (P pole length, default J; d = mastX − tackX;
≈67°) or 40° without the pole [E]. No blanketing, no slot interaction. Each band is evaluated in
its mirrored frame, α = wrap(2π − |β| + ca), lift sign flipped (it pushes to windward). Collapse
k = max(σ((α − 150°)/3°), unpoled ? σ((168° − |β|)/3°) : 0): CL ×(1 − k), CD → (1 − k)·CD + 0.12·k,
&quot;luffing&quot; when k &gt; 0.5 [E]. Auto-Trim sets the sheet so the mid band meets the wind at ~90° (within
the pole&#39;s range).</p>
</li>
<li><p><strong>CE:</strong> height and fore-aft position are the |heeling force|-weighted means over bands.</p>
</li>
<li><p><strong>Twist</strong> reported per sail = head chord angle − foot chord angle.</p>
</li>
<li><p><strong>Eased sails</strong> (<code>easedSail.ts</code>). As the sheet goes out a sail twists off and stops working as one wing.
From ORC&#39;s published sail tables, by apparent wind angle: added drag coefficient main 0 / 0.087 / 0.357 at 28 / 60 / 90°,
jib 0 / 0.213 / 0.313 / 0.693 at 27 / 50 / 60 / 100°; the jib&#39;s lift × 1 / 0.86 / 0.28 at 50 / 60 / 100°, the main&#39;s
unchanged. Applied to the attached part of the flow and scaled down as the sail is flattened. Not on spinnakers, winged or
backed headsails.</p>
</li>
<li><p><strong>Windage</strong> (hull topsides, mast, rigging): a drag along the masthead apparent wind, plus the hull&#39;s side,</p>
<pre><code>q_w = ½·ρ_air·AWS²_masthead · 0.8
mast and rigging  A_m = 0.12·mast height                                   [E]
hull end-on       A_x = 0.4·beam·freeboard
hull side-on      A_y = 0.8·0.8·LOA·freeboard                              [E]
drive −= q_w·(A_m·cos β + A_x·cos β·|cos β|)
side force = q_w·(A_m·sin β + A_y·sin β·|sin β|);  half of it counts as heeling force (it acts low) [E]
</code></pre>
<p>The 0.12 m (mast and rigging as one full-drag cylinder) is an estimate checked against the ORC beat points.
Windage caps the rig&#39;s overall lift-to-drag ratio, which is what sets how close to the
wind any boat can sail.</p>
</li>
</ul>
`}],words:422},{id:`5.9`,num:`5.9`,title:`Heeling and righting moments`,blocks:[{html:`<p><code>heelBalance.ts</code> and <code>rightingMoment.ts</code> compute the moment that heels the boat and the moment that
holds it up, which together set the heel angle:</p>
<pre><code>M_heel = F_heel · (z_CE + 0.43·T)
RM(φ)  = m_lightship·g·GM·sin φ·(1 − (|φ|/AVS)^1.5)
       + side · m_crew·g·hike·ramp(φ)·(B/2 + 0.3)·cos φ
       − m_crew·g·(freeboard + 0.25)·sin φ
ramp(φ) = clamp((side·φ − 2.5°)/5°, 0, 1)        (leeward heel, in degrees)
</code></pre>
<ul>
<li><strong>Hull term.</strong> GM = RM1·g / (m_lightship·g·sin 1°), from the ORC RM at 1°. It uses the
lightship mass, the mass that RM1 was measured at (<code>stabilityParams</code> in <code>evaluateForces.ts</code>).
Gear and crew still count in inertia and resistance.</li>
<li><strong>Crew term.</strong> The crew moment always acts toward windward, whichever way the boat heels. It
ramps in with leeward heel (<code>hikeRamp</code>, after Python-VPP), so a fully hiked crew in light air
can&#39;t heel the boat to windward. The last line is the crew&#39;s weight standing above the deck
(0.25 m [E]): wherever they sit it raises the center of gravity. On a J/80 with the crew out it takes about 12% off the righting moment at 20°.</li>
<li><strong>Maximum righting moment</strong> (for the overpowered flag) is found by scanning 0–90° in 0.5° steps.</li>
</ul>
`}],words:195},{id:`5.10`,num:`5.10`,title:`Keel, rudder, leeway and helm`,blocks:[{html:`<p>The underwater stage finds the leeway and rudder angle at which the keel, rudder and hull balance
the sails&#39; side force and turning moment. The code is in <code>foil.ts</code> and <code>hydroForces.ts</code>, with the
foil geometry derived by the loader <code>src/data/loadBoat.ts</code>.</p>
<p><strong>Foil geometry from the boat file.</strong> Keel and rudder are trapezoids (root chord, tip chord,
span, leading-edge sweep, root position). The loader derives:</p>
<pre><code>area = ½·(root + tip)·span        AR_geo = span²/area
AR_eff = k_endplate · AR_geo      (keel default 2.0)
x_CP = x_rootLE + tan(sweep)·z_centroid + 0.25·MAC          quarter chord of the mean chord
crossflow C_Dc = 1 − AR_geo when AR_geo &lt; 1, else 0
keel span = draft − canoe-body draft (unless given)
</code></pre>
<p><strong>Foil coefficients</strong> (<code>foil.ts</code>; the ideas are in <a href="#guide=3.7" data-guide="3.7">3.7</a>), with a 3° stall blend:</p>
<pre><code>Lift slope (Helmbold):  a = 2π·AR / (2 + √(AR² + 4))        per radian
AR_eff = k_endplate · AR_geo · (T_eff(φ)/T_eff(0))²
k_endplate: keel on hull 2.0; rudders 1.4–1.7 in the boat files
Stall angle: 13° + 7°·(4 − AR_geo)/3, clamped to 12–25°
Full keels (AR_geo &lt; 1): extra crossflow lift C_Dc·sin α·|sin α|, C_Dc = 1 − AR_geo
Post-stall: C_N = 1.2·sin α
Induced drag: C_L² / (π·0.9·AR_eff)      an ideal foil; topped up to the tank&#39;s figure, below
</code></pre>
<p>The effective-draft factors T_eff/T_eff(0) are 1, 0.908, 0.853, 0.778 and 0.55 at 0°, 10°, 20°,
30° and 60° (from the DSYHS regression, Keuning &amp; Sonnenberg 1998).</p>
<p><strong>Side-force drag from the tank</strong> (<code>sideForceDrag.ts</code>). For hull, keel and rudder together the Delft
regression gives an effective draft T_eff that shrinks with heel and speed, and</p>
<pre><code>R_i = F_h² / (π·T_eff²·½ρV²)
</code></pre>
<p>T_eff is about 0.7–1.2 × the draft; an ideal wing would have more. Where R_i is larger than the foils&#39; own induced drag,
the difference is added along the track. It is large for the light, deep-keeled J-boats and close to nothing for the PS37.
It is what stops the model pointing too high.</p>
<p>A skeg- or keel-hung rudder is a flap on the fixed surface ahead of it. Its effectiveness is the
thin-airfoil flap factor τ = 1 − (θ − sin θ)/π with cos θ = 2c_f − 1, times a 0.8 viscous
knock-down: about 0.70 for the PS37&#39;s skeg rudder (60% of the chord moves) and 0.57 for the Cape
Georges&#39; keel-hung rudders (35%); 1 for an all-moving rudder. The Cape George 31&#39;s rudder hangs
directly on the keel&#39;s trailing edge with no gap, and its full-keel planform is read from the
published profile drawing.</p>
<p><strong>The 2×2 solve</strong> (each substep, <code>hydroForces</code>): with q = ½·ρ·V², q_r = ½·ρ·(0.9·V)²,</p>
<pre><code>K_k = q·A_k·s_k·cos²φ      K_h = (hull lift fraction)·K_k      K_r = q_r·A_r·s_r·cos²φ
side: (K_k + K_h + (1−ε)K_r)·β + τ·K_r·δ = F_side
yaw:  (K_k x_k + K_h x_h + (1−ε)K_r x_r − M·V²)·β + τ·K_r·x_r·δ = F_side·x_CE + F_drive·z_CE·|sin φ|
</code></pre>
<ul>
<li>F_side is the sails&#39; heeling force times cos φ (its horizontal part).</li>
<li>s_k and s_r start at 2π and are replaced by secant slopes C_L(α)/α for four iterations.</li>
<li>Leeway is capped at 15°; helm at the boat&#39;s maximum (35° default, 40° for the Cape Georges).</li>
<li>Keel and rudder induced and stall drag are added to resistance.</li>
</ul>
<p><strong>The Munk moment.</strong> M = munkFactor × sailing mass. The factor is 0.55 for the J-boats, J/30,
Swan 39 and C&amp;C 29, 0.25 for the PS37, and 0.7 for the full-keel Cape George 31 and 36 [E]. Each
is tuned so moderate-air helm sits in the 0–5° band; no measured helm data exists. A full keel&#39;s
hull and keel together have a much larger sway added mass than a fin boat&#39;s, hence the larger
factor. The PS37&#39;s long fin carries part of the Munk moment in its own lateral plane, hence the
smaller one.</p>
<p><strong>Turning.</strong> The live boat doesn&#39;t use a separate yaw formula. <code>hullForces</code> (<code>hydroForces.ts</code>) gives the keel, rudder and
canoe body each their own local inflow, including the sideways drift and the turn itself, and adds up their side force
and yaw moment; the steady balance above is the case where both cancel the sails&#39;. Moments are taken about an estimated
center of gravity, x_G = 0.7·x_keel + 0.3·x_rudder [E].</p>
<p>Taking moments about the center of gravity (not the bow) matters at low speed: a side force
the keel can&#39;t yet balance pushes the boat sideways instead of spinning it.</p>
`}],words:722},{id:`5.11`,num:`5.11`,title:`Resistance and waves`,blocks:[{html:`<p>Hull resistance comes from a table built for each hull at load and read by speed and heel
(<code>hullResistance.ts</code>; the ideas are in <a href="#guide=3.9" data-guide="3.9">3.9</a> and <a href="#guide=3.10" data-guide="3.10">3.10</a>):</p>
<pre><code>Friction (ITTC-57):  C_F = 0.075 / (log₁₀ Re − 2)²,   Re = V·(0.7·LWL)/ν,  Re ≥ 10⁴
                     R_F = ½·ρ·V²·C_F·(1.05·S_hull + 1.2·S_appendages)
Residuary (DSYHS, Keuning &amp; Katgert 2008):
   R_r / (ρ·g·∇) = a₀ + (∇^⅓/LWL)·[a₁·LCB/LWL + a₂·C_p + a₃·∇^⅔/A_wp + a₄·B_WL/LWL
                                    + a₅·LCB/LCF + a₆·B_WL/T_c + a₇·C_m]
   coefficients tabulated at Fn 0.15 … 0.75 and interpolated; R_r ≥ 0;
   below Fn 0.15 faded out as (Fn/0.15)⁴; above 0.75 grown as V²
Heel (DSYHS heeled bare hull, Keuning &amp; Katgert 2010 as reprinted by Kleijweg 2016):
   R(φ) = R_upright + ΔR_F + ΔR_R
   ΔR_F = ½·ρ·V²·C_F·1.05·S_hull·(S_φ/S₀ − 1)               heeled wetted area
   ΔR_R = ΔR_R,20 · (φ/20°)^1.7   (held beyond 30°)
   ΔR_R,20 / (ρ·g·∇) = b₀ + b₁·(B_φ/T_φ − B/T) + b₂·(C_m,φ − C_m) + b₃·LWL_φ/LWL
   b₀…b₃ tabulated at Fn 0.15 … 0.45 (fitted at 20° heel), held outside that range
   tabulated every 5° to 30°, linear in between; × (1 + 0.0004·(φ − 30°)²) past 30°
Sternway: resistance × 2 [E]
</code></pre>
<p>ρ = 1025 kg/m³ and ν = 1.19×10⁻⁶ m²/s (sea water, about 15 °C). The table runs from rest to 1.6
times hull speed (at least Fn 0.8) and is held to a rising envelope, because the regression dips
slightly at high Froude numbers. Keel and rudder induced and stall drag are added on top.</p>
<p>The table is built at load from <code>hull</code> fields (LWL, waterline beam,
canoe-body draft, form coefficients; defaults C_p 0.56, C_m 0.72, C_wp 0.70, LCB 0.535,
LCF 0.545) and the sailing mass. Wetted area, if not given, comes from the Gerritsma DSYHS
regression S = (1.97 + 0.171·B_WL/T_c)·(0.65/C_m)^⅓·√(∇·LWL) (checked against the 51
original-overhang DSYHS hulls: +1% mean, 3% rms). The table also holds rows at 5° steps of
heel to 30° from the heeled-hull model above. The heeled hydrostatics that model needs
come from least-squares fits to the DSYHS hydrostatics at 10°, 20° and 30° (<code>RESEARCH_LOG</code>
§8.1); at 20°:</p>
<pre><code>B_φ/T_φ − B/T = 3.477 − 0.859·(B/T)        S_φ/S₀ = 1.092 − 0.0244·(B/T)
C_m,φ − C_m   = 1.228 − 1.771·C_m           LWL_φ/LWL = 0.895 + 0.0311·(LWL/B)
</code></pre>
<p><code>resistance()</code> interpolates speed, then heel, linearly. Speeds past the table&#39;s end
are extrapolated with V². STW above Fn 0.75 sets the <code>outsideModel</code> flag. Waves above 4 m set
<code>outsideModelWaves</code>.</p>
`}],words:397},{id:`5.11a`,num:`5.11a`,title:`The sea state: waves, spectrum and added resistance`,blocks:[{html:`<p><strong>The idea.</strong> A sea does two things to a sailing boat: it slows the boat on average (the <em>added
resistance</em> of pushing through waves, mostly from ahead), and it moves it about (rolling,
pitching, heaving, surging). The model keeps these apart. The average cost is one number per
moment, read from a table built for each hull at load. The motion is a separate calculation,
either a simple sinusoid (<strong>Simple</strong>) or the boat in a real many-wave sea (<strong>Seaway</strong>, <a href="#guide=5.12a" data-guide="5.12a">5.12a</a>).
Steady solves (polars, Auto-Trim targets, validation) use only the average cost.</p>
<p><strong>Inputs</strong> (<code>SeaSettings</code>, <code>types.ts</code>). Significant height H_s (m); <strong>peak</strong> period T_p (s);
direction μ₀ the waves come <em>from</em>, relative to where the true wind comes from (0 = with the
wind); motion <code>&#39;simple&#39; | &#39;seaway&#39;</code>; an optional swell (its own H_s, T_p, direction). In the
model the angle off the bow is</p>
<pre><code>μ = wrap(sea.direction − heading)      heading = −TWA      μ = 0 head seas, 180° following
</code></pre>
<p><strong>Encounter</strong> (<code>seaState.encounter</code>, deep water):</p>
<pre><code>ω = 2π/T_p      k = ω²/g      λ = g·T_p²/(2π)
ω_e = |ω + k·STW·cos μ|          (heading into the waves raises the encounter rate)
wave slope s = π·H_s/λ
</code></pre>
<p><strong>Added resistance</strong> (<code>seaState.addedResistance</code> → <code>waveResistance.ts</code>). Keuning, Vermeulen &amp;
ten Have (2006), as in <a href="#guide=3.10" data-guide="3.10">3.10</a>: the DSYHS RAO polynomial (CC0 coefficients) summed over a
Bretschneider spectrum,</p>
<pre><code>RAO:  R_aw/(ρ·g·LWL·ζ_a²) = polynomial in LWL/∇^⅓, LWL/B_WL, B_WL/T_c, C_p
      (coefficients per Fn 0.20–0.45, heading 100–180°, λ/LWL 0.5–4.0; k_yy = 0.25·LWL)
mean: R̄_aw = 2 ∫ RAO(ω) · S(ω) dω,   S = 173·H²/T₁⁴ · ω⁻⁵ · exp(−691/(T₁⁴·ω⁴))
</code></pre>
<p>tabulated per hull as R̄_aw/H_s² over T_p 1.5–14 s, Fn 0.20–0.45 and μ = 0, 20, … 80°, and
interpolated trilinearly:</p>
<pre><code>R_aw = H_s² · table(T_p, Fn, min(μ, 80°)) · taper(μ)
taper = 1                                  for μ ≤ 80°
taper = (1 + cos μ)/(1 + cos 80°)          for μ &gt; 80°   (zero dead astern) [E]
λ/LWL &gt; 4: RAO × (4/(λ/LWL))⁴ [E]          RAO &lt; 0 (polynomial undershoot) → 0
</code></pre>
<p>A swell is a second sea with its own encounter, and its added resistance is added to the wind
sea&#39;s. R_aw enters the surge equation as −sign(STW)·R_aw.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Constant</th>
<th>Value</th>
<th>Provenance</th>
</tr>
</thead>
<tbody><tr>
<td>Spectrum for R_aw</td>
<td>Bretschneider, T₁ = T_p/1.296</td>
<td>Keuning et al. 2006 use T₁; the conversion is the standard one for this spectrum</td>
</tr>
<tr>
<td>Pitch gyradius in the RAO</td>
<td>k_yy = 0.25·LWL</td>
<td>fixed by the published coefficients</td>
</tr>
<tr>
<td>Aft-of-80° ramp</td>
<td>(1 + cos μ)/(1 + cos 80°)</td>
<td>[E]; reflection-type added resistance scales with the waterline the waves strike (Fujii &amp; Takahashi 1975; Faltinsen et al. 1980); RESEARCH_LOG §15</td>
</tr>
<tr>
<td>Long-wave taper</td>
<td>(4/(λ/LWL))⁴</td>
<td>[E]; without it a 1 m, 10 s swell cost a third of the speed upwind</td>
</tr>
<tr>
<td>Outside-model flag</td>
<td>H_s &gt; 4 m</td>
<td>[E]</td>
</tr>
</tbody></table></div>
<p><strong>Simple motion</strong> (<code>seaState.waveMotion</code>, the default; drives the 3D boat, the instruments and
the roll forcing):</p>
<pre><code>f_L = min(1, λ/(2·LWL))                      short boats ride long waves
pitch(t)  = s·|cos μ|·f_L·sin(ω_e·t)
heave(t)  = 0.35·H_s·sin(ω_e·t + 0.6)        display only
θ_w(t)    = 0.8·s·|sin μ|·sin(ω_e·t + 1.1)   roll forcing, strongest abeam [E]
</code></pre>
<p>θ_w enters the roll equation as K·θ_w (<a href="#guide=5.12" data-guide="5.12">5.12</a>): the water surface tilts the boat as if its
upright had moved. Pitch here is kinematic, so it has a value but no rate the sails could feel
(<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>).</p>
<p><strong>The spectral sea</strong> (<code>seaSpectrum.ts</code>; used by Seaway motion and by the 3D water, so the
boat and the picture share one sea). A JONSWAP spectrum (Hasselmann et al. 1973) split into
deep-water linear wave trains:</p>
<pre><code>S(f) ∝ f⁻⁵·exp(−1.25·(f_p/f)⁴)·γ^r      r = exp(−(f − f_p)²/(2σ²f_p²))
σ = 0.07 (f ≤ f_p), 0.09 (f &gt; f_p)      γ = 3.3 wind sea, 7 swell
wind sea: 32 trains over 0.7–2.5·f_p    each swell: 8 trains over 0.85–1.25·f_p
amplitudes scaled so Σ a²/2 = (H_s/4)², so H_s = 4√m₀ exactly
ω² = g·k;  η = Σ a·cos(k·x − ω·t + φ);  orbital velocity a·ω·e^{kz} (z ≤ 0)
</code></pre>
<p>Directions follow a raised-cosine spread (close to cos²ˢ(θ/2), Longuet-Higgins/Mitsuyasu)
whose ±half-width holds about 90% of the energy (half-width 1.2 rad wind sea, 0.2 rad swell
[E]); each train takes a quantile on a golden-ratio sequence, and phases come from a seeded
generator (seed 7), so the same settings always give the same sea.</p>
<p><strong>Waves from the wind</strong> (<code>windSeaFrom</code>; Coastal Engineering Manual 2002, II-2-36 and II-2-38,
deep water): with u*² = C_D·U₁₀², C_D = 0.001·(1.1 + 0.035·U₁₀),</p>
<pre><code>g·H_m0/u*² = 0.0413·(g·F/u*²)^½   (≤ 211.5, fully developed)
g·T_p/u*   = 0.751·(g·F/u*²)^⅓    (≤ 239.8)
duration-limited: g·F_e/u*² = 5.23×10⁻³·(g·t/u*)^{3/2}, and the smaller of F and F_e is used
</code></pre>
<p>Checks: 10 m/s over 5 km gives H_m0 0.36 m, T_p 2.0 s; 16 kt over 50 nm gives 1.2 m, 5.0 s.</p>
<p><strong>Validation</strong> (<code>waveResistance.test.ts</code>, <code>seaSpectrum.test.ts</code>, <a href="#guide=7.3" data-guide="7.3">7.3</a>). R_aw matches an
independent evaluation of the method for the J/80 (1 m, T₁ 4 s, Fn 0.33: ≈ 183 N head seas);
it scales with H_s², falls about as cos² μ forward of the beam and falls with period. The J/80
loses 0.55 kt in 1 m head chop at T_p 4 s against a 0.3–0.6 kt research target (not tuned).
The spectral sea recovers H_s statistically (4 × standard deviation of η), satisfies ω² = g·k,
and its slope and orbital velocity agree with η. Against a cruising sea-state table for the
PS37, 10 kt upwind in 1.5–3 m comes out at 81–89% of flat-water speed,
inside the table&#39;s ranges; in 15 kt the model is milder (96–97%).</p>
<p><strong>Limitations.</strong> The R_aw method is linear strip theory for a bare, upright hull in a
long-crested sea: no heel, leeway, sail damping or directional spreading in the table. It is
least certain for short steep chop (very short, light-air chop of H_s 0.2 m, T_p 2 s costs a
suspicious 6–10% upwind; BACKLOG) and for hulls at the edge of the Delft series (the PS37 and
the Cape Georges). Aft of 80° it is an estimate, and small. Water depth, breaking waves and
currents changing the waves are not modeled.</p>
`}],words:993},{id:`5.12`,num:`5.12`,title:`Equations of motion and integration`,blocks:[{html:`<p><code>step.ts</code> advances the boat in time: it turns the forces into speed, drift, heel and turning, and
steers with the helmsman. It uses semi-implicit Euler at fixed <strong>1/120 s substeps</strong>. The incoming
frame time is clamped to 0.1 s, so a resumed browser tab can&#39;t blow up the integration.</p>
<p><strong>Surge, sway and yaw</strong> are integrated together in the MMG form (Yasukawa &amp; Yoshimura 2015),
in the boat frame (u ahead = STW, v to port = sway, r counter-clockwise):</p>
<pre><code>(m + m11)·u̇ = X + (m + m22)·v·r        X = drive − sign(u)·R_aw + X_hull + X_FK
(m + m22)·v̇ = Y − (m + m11)·u·r        Y = sails&#39; side force + Y_hull
(I_zz + J66)·ṙ = N                     N = sails&#39; and windage yaw moment + N_hull

m = m_sailing = lightship + gear + crew
m11 = 0.08·m [E]     m22 = 0.65·m (0.55–0.75 m for a keel yacht; Keuning &amp; Vermeulen 2002) [E]
I_zz = m·(0.25·LOA)² [E]     J66 = 0.5·I_zz [E]
</code></pre>
<ul>
<li>X_hull, Y_hull and N_hull come from <code>hydroForces.hullForces</code>: the resistance table, and the
keel, rudder and canoe body each at their own local inflow (drift plus the turn), with the
rudder at its actual angle.</li>
<li>R_aw is the mean added resistance in waves (<a href="#guide=5.11a" data-guide="5.11a">5.11a</a>). X_FK is the seaway&#39;s Froude–Krylov surge
force (<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>, zero otherwise).</li>
<li>Leeway is the drift angle β = atan2(v, u) of the solved velocity, continuous through stopping
and going astern.</li>
<li>TWA is then advanced by the yaw rate (heading = −TWA in the wind frame).</li>
</ul>
<p><strong>Roll</strong> (heel):</p>
<pre><code>I_xx · φ̈ = side·M_heel − RM(φ) + K·θ_w(t) − c·φ̇
I_xx = m_sailing · k²          k = roll gyradius, default 0.35·beam + 0.1·mast height
K = lightship·g·GM             c = 2·ζ·√(I_xx·K)
ζ = 0.4 [E]                    hull and keel only (ROLL_DAMPING_HULL)
</code></pre>
<p>The sails&#39; share of the roll damping comes from the physics, because the sails feel the boat&#39;s
roll (<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>). The only exception is the Model Lab switch <strong>The sails feel the boat rolling and
pitching</strong>: turned off, the sails&#39; damping is lumped back in and ζ becomes 0.5 (<code>ROLL_DAMPING</code>).</p>
<ul>
<li>θ_w is the waves&#39; effective roll angle (<a href="#guide=5.11a" data-guide="5.11a">5.11a</a>, <a href="#guide=5.12a" data-guide="5.12a">5.12a</a>).</li>
<li>Heel is clamped at 75° (a knockdown model is out of scope).</li>
<li>With <strong>Hold heel fixed</strong>, heel is set to the chosen angle (on the leeward side) and roll is
skipped.</li>
<li>The natural roll periods implied by the boat data are about 4–5.5 s.</li>
</ul>
<p><strong>Helmsman</strong> (<code>helmsman.ts</code>). Manual mode passes the student&#39;s tiller through (clamped).
Auto mode:</p>
<pre><code>desired yaw rate = clamp(0.8/s × heading error, ± turn rate)
helm = balance helm − side · 2.5 · (desired − actual yaw rate)
</code></pre>
<p>A course change to the other tack while close to the wind (target under 90°, current
under 110°) is a <strong>tack</strong>, through the wind. Otherwise a change of side is a <strong>jibe</strong>, taken
the long way through 180°.</p>
<p><strong>In irons</strong>: within 35° of the wind, and either STW &lt; 0.4 m/s, or mid-tack with the yaw
rate below 0.5°/s for more than 3 s. The <code>inIrons</code> flag is also set if every set sail is
luffing and STW &lt; 0.5 m/s.</p>
<p><strong>Leeway and helm for the readouts.</strong> The dynamic leeway is the drift angle above. The
&quot;balance helm&quot; the helmsman steers about, and the gauges&#39; balance figures, come from the
quasi-static 2×2 solve of 5.10 at the current state.</p>
<p><strong>Motion and instruments.</strong></p>
<ul>
<li>In Simple motion, pitch and heave readings are computed at the encounter frequency (<a href="#guide=5.11a" data-guide="5.11a">5.11a</a>); the roll push is
the cross slope of the waves on screen. The 3D boat rides those same waves with the steady form of 5.12a&#39;s swing.
In Seaway motion, heave and pitch are integrated (<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>).</li>
<li>Steering workload is the root-mean-square of (helm − balance helm)/10° over about 8 s.</li>
<li>The Windex reading adds the masthead&#39;s roll velocity (heel rate × mast height) to the apparent
wind.</li>
</ul>
<p><strong>Guards.</strong></p>
<ul>
<li>No wind: forces are zero and the boat stays at rest, finite.</li>
<li>Head to wind: the sails luff and the boat decelerates. &quot;In irons&quot; emerges from the model rather
than being special-cased.</li>
<li>After every step, <code>checkFinite</code> logs the stage and values if anything becomes NaN.</li>
</ul>
`}],words:704},{id:`5.12a`,num:`5.12a`,title:`The seaway and the sails feeling the motion`,blocks:[{html:`<p><strong>The idea.</strong> In <strong>Seaway</strong> motion the boat sits in the spectral sea of 5.11a. The hull feels
the water surface along its whole length: it averages away waves much shorter than itself and
follows waves much longer. It heaves and pitches toward the surface&#39;s mean height and slope,
the cross slope rolls it, and the slope along its length pushes it downhill, which is
surfing on the front of a following sea. If the bow leaves the water and comes back down fast
enough, it slams. In both motion modes the sails also feel the boat&#39;s own movement: a mast
swinging through the air changes the wind each part of the sail sees. This is VPP-class,
strip-averaged and linear, not a seakeeping code.</p>
<p><strong>Excitation</strong> (<code>seaway.hullExcitation</code>). The surface is sampled at 7 stations x_i evenly
spread over the waterline length, in the boat frame:</p>
<pre><code>heave target  η̄ = mean of η(x_i)
pitch target  θ̄ = atan(Σ x_i·η_i / Σ x_i²)       least-squares slope, bow up +
slopes        ∂η/∂x (along the heading) and ∂η/∂y (across, + rising to port), station means
roll forcing  θ_w = −0.8·∂η/∂y   (as in Simple motion) [E]
surge force   X_FK = −m·g·∂η/∂x                  Froude–Krylov: the wave face pushes it downhill
bow surface   η_bow = mean of η at 0.35·LWL ± 0.1·LWL ahead of midships
</code></pre>
<p><strong>Heave and pitch</strong> (<code>seaway.advanceSeaway</code>), damped oscillators driven toward those targets:</p>
<pre><code>z̈ = ω_z²·(η̄ − z) + 2ζ·ω_z·(η̄&#39; − ż) + s·η̄&#39;&#39;          ω_z² = ρ·g·A_wp / (m·(1 + a33))       A_wp = C_wp·LWL·B_WL
θ̈ = ω_θ²·(θ̄ − θ) + 2ζ·ω_θ·(θ̄&#39; − θ̇) + s·θ̄&#39;&#39;          ω_θ² = ρ·g·I_L / (m·k55²·(1 + a55))   I_L = C_wp²·LWL³·B_WL/12
k55 = 0.25·LOA        a33 = a55 = 1 [E]        ζ = 0.25 [E]        s = a33/(1 + a33) = 0.5
</code></pre>
<p>The damping acts on her speed <strong>through</strong> the water, which itself moves with the wave, and s is the share of the
swinging mass that is water and so already moves with it.</p>
<p>Natural periods come out at 1.3 s heave and 1.6 s pitch for the J/80, 1.9 s and 2.6 s for the
PS37 (all boats 1.2–4 s, tested). Long waves are followed (heave ≈ surface, tested); waves
near resonance are amplified up to about 1.4, and waves much quicker than her own rhythm hardly move her.</p>
<p><strong>Slamming</strong> (Ochi 1964). The bow station (0.35·LWL ahead of midships, Ochi&#39;s station 3 of 20)
counts as out of the water when z + 0.35·LWL·sin θ − η_bow exceeds the forefoot immersion
(1.0 × canoe-body draft, allowing for the bow wave [E]). A re-entry faster than
0.093·√(g·LWL) (0.75 m/s for the J/80) is a slam, of intensity = re-entry speed ÷ threshold.
Each slam costs</p>
<pre><code>ΔSTW = min(0.005·|STW|·min(intensity, 3), 0.05 m/s)   [E]
</code></pre>
<p>small on purpose: the mean added resistance (<a href="#guide=5.11a" data-guide="5.11a">5.11a</a>) already carries most of the speed lost in
waves.</p>
<p><strong>Roll and surge in the seaway.</strong> θ_w drives the roll equation of 5.12 through K·θ_w, and
X_FK enters the surge equation. Nothing else changes in the equations of motion.</p>
<p><strong>Wave yaw: computed, not applied.</strong> The orbital velocity at mid-keel depth (0.5 × draft) is
computed, scaled by 0.6 for the foils&#39; Sears-function lag [E], but not added to the keel and
rudder inflow. Treating the hull as fixed while the water moves past it over-steered long
keels: the Cape George 31 at 50° in a 1.2 m, 5 s sea was turned past full rudder (RESEARCH_LOG
§13.2). In reality the hull is largely carried by the orbital flow. The planned fix is a lateral
force and yaw moment from the strip-integrated pressure, with the hull&#39;s sway and yaw added
mass.</p>
<p><strong>The sails feel the boat&#39;s roll and pitch</strong> (<code>sailForces.ts</code>, <code>apparentWind.ts</code>,
<code>evaluateForces.ts</code>; Model Lab switch <code>sailMotion</code>, on by default). Each sail
band at height z moves with the boat&#39;s rotation about axes near the waterline. With p the roll
rate converted to <em>toward leeward</em> (<code>evaluateForces</code> multiplies the heel rate by the tack&#39;s
sign) and q the pitch rate (+ bow rising, which swings the rig aft):</p>
<pre><code>dAlong = −q·z        dCross = −p·z
along  = TWS(z)·cos TWA(z) + STW·cos λ + dAlong
cross  = (TWS(z)·sin TWA(z) − side·STW·sin λ)·cos φ + side·dCross
</code></pre>
<p>so the band&#39;s apparent wind, angle of attack and force follow the motion. <code>step()</code> passes the
heel rate every substep, and the pitch rate θ̇ of the seaway (in Simple motion pitch has no
rate, so only roll counts). The same term gives the sails&#39; <strong>roll damping</strong>: a masthead
swinging to leeward meets less cross wind, so the heeling force drops (<code>sailMotion.test.ts</code>).
That is why the lumped roll damping covers only the hull and keel (ζ 0.4, <a href="#guide=5.12" data-guide="5.12">5.12</a>).</p>
<p><strong>Measured effect</strong>:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Boat, wind, sea</th>
<th>Upwind 45°, Simple</th>
<th>Upwind 45°, Seaway</th>
<th>Reaching 110°, either</th>
</tr>
</thead>
<tbody><tr>
<td>PS37, 15 kt, H_s 1.5 m, T_p 6 s</td>
<td>−0.4%</td>
<td>−1.2%</td>
<td>0.0%</td>
</tr>
<tr>
<td>J/80, 15 kt, H_s 1.2 m, T_p 5 s</td>
<td>−0.3%</td>
<td>−1.2%</td>
<td>0.0%</td>
</tr>
</tbody></table></div>
<p>The upwind loss comes mostly from pitching, which swings the apparent wind aloft fore and aft.
Reaching, the sails sit near their maximum lift, where a change of angle costs little. In a
seaway at 110° the PS37 rolls with a standard deviation of 3.0° (rate rms 4.0°/s), the J/80 1.0°;
pitch rms is 2–4° upwind.</p>
<p><strong>Steady solves</strong> (<code>solveSteady.meanSea</code>). A steady state has no rates, and the settle is a
numerical relaxation, so steady solves set <code>sea.meanOnly</code> (keep R_aw, drop the roll forcing and
the seaway motion) and switch <code>sailMotion</code> off. Near stall the rate term turns from damping to
driving, and an overpowered J/80 settle rocked at 6°/s and never converged with it on. So the
motion losses above show only in the live simulation and the drills, never in polars, Auto-Trim
targets or the validation.</p>
<p><strong>Validation</strong> (<code>seaway.test.ts</code>, <code>sailMotion.test.ts</code>, <code>dynamics.test.ts</code>). Every boat stays
finite, sailing and on course at 45°, 90° and 150° in the sea 16 kt builds over 50 nm (CEM:
about 1.2 m, 5 s); a J/80 in 1.8 m, 4.5 s head seas slams and slows; in a following sea the
surge force swings both ways and the speed varies by more than 0.5 kt; flat water and Simple
motion are untouched by the seaway code. Rolling to leeward lowers the heeling force and rolling
to windward raises it; with no motion, or the switch off, the forces equal the steady ones to
nine decimals. Nothing here is checked against measured seakeeping data yet (Delft series RAOs
are the planned check; BACKLOG).</p>
<p><strong>Limitations.</strong></p>
<ul>
<li>No wave yaw, so the boat doesn&#39;t yaw in quartering seas, the helmsman doesn&#39;t work, and
there are no rudder or course-keeping losses: the main missing downwind cost in a seaway.</li>
<li>The helmsman doesn&#39;t foot off or steer the waves upwind.</li>
<li>Heave, pitch and surge forcing are strip averages with constant added mass and damping
[E]; no radiation, diffraction or nonlinear (large-motion) effects; slams cost speed only.</li>
<li>The hull-only roll damping ζ 0.4 is uncalibrated against roll-decay data (BACKLOG).</li>
<li>The sails&#39; motion is rigid-body only: no mast pumping, leech flutter or sail inertia, and the
sail forces respond at once (a real sail takes a few chord lengths to build its circulation,
Learn Ch 5, Part 8).</li>
</ul>
`}],words:1200},{id:`5.13`,num:`5.13`,title:`The steady-state solver`,blocks:[{html:`<p>The steady solver finds the speed and heel a boat settles at in fixed conditions, by sailing the
live model until nothing changes. <code>solveSteady.ts</code> runs <code>step()</code> with 1/30 s pseudo-time substeps, in 1-second blocks, until
STW, heel and sway each change by less than 2×10⁻⁴ between blocks and the helm has settled
within 0.5° of the balance helm, or 240 s pass. In waves it sails the mean sea only (added
resistance, no rocking) with the sails&#39; motion switched off (<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>).</p>
<p>With Auto-Trim, controls are re-snapped once per block. If the boat is overpowered at depower
0 (heel above target or helm above 5°), the solver tries full depower (5), then bisects the
depower level 5 times, warm-starting each run from the last boat state (but always trimming from
the caller&#39;s inputs, so a reef tried earlier never becomes a fixed limit), and returns the least
depowered solution that isn&#39;t overpowered.</p>
<p>As built (2026-11-25): the solver scans depower 0–5 in ten steps and halves the step 3 times at the heel/helm
boundary below the fastest feasible level. A run counts as overpowered when heel or helm is over the limit, when it
never settled and was at the rudder stop in its last 20 s, when it never settled, hit the stop and ends below half
its underway speed (a broach that ends head to wind), or when it ends more than 10° off its commanded heading.</p>
`}],words:241},{id:`5.14`,num:`5.14`,title:`The Auto-Trim algorithm`,blocks:[{html:`<p><code>autoTrim.ts</code> sets every control the way a good crew would: in the groove, and depowered in a
fixed order when the boat is overpowered. It is rule-based, not an optimizer, so its moves are
ones an instructor recognizes (SCOPE Part B). It targets heel, not speed (<a href="#guide=6.5" data-guide="6.5">6.5</a>). The user-level
description is in <a href="#guide=1.3" data-guide="1.3">1.3</a>; this section is the algorithm.</p>
<p><strong>Trim for a depower level.</strong> Given the wind, boat speed, heel, leeway and a depower level d from
0 to 5:</p>
<ol>
<li>Split d into stages: flatten = min(d, 1), feather = clamp(d − 1), reef = clamp(d − 3), each
0–1. The live loop can hold the sail-reduction stages deeper than d with a <em>sail floor</em> s
(0–3): the furl and reef bands then use d_sail = max(d, 2 + s).</li>
<li>Backstay = 0.15 + 0.85·flatten. Outhaul (main) and luff tension = 0.2 + 0.8·flatten.</li>
<li>Hoist: roller headsails keep a fraction of their area. With a reefable main in the plan it is
1 − 0.25·clamp(d_sail − 2) − 0.30·clamp(d_sail − 4): 75% before the reef, 45% after.
Without one it is 1 − 0.55·clamp(d_sail − 2). Mains step down to their reef points
(round(reef × number of reefs)). Never above the crew&#39;s own reef or furl setting.</li>
<li>Evaluate the force model once. For each band, the <strong>target angle of attack</strong> is
α_stall − 4° − induced angle (4° below that band&#39;s own stall, allowing for the slot). The
target chord angle is the band&#39;s apparent wind angle minus that.</li>
<li>Fit foot + twist·z^1.2 to the band targets by area-weighted least squares (twist ≥ 0),
then shift the whole sail out until <strong>no</strong> band is sheeted tighter than its target.</li>
<li>Feathering adds 6°·feather to the main&#39;s foot angle and to every sail&#39;s twist. Easing stops with the
foot band 3° above its luffing angle. The twist already carries a
bubble in the main&#39;s upper bands in a breeze. Easing the foot into one as well
gains nothing at the target heel, but past it, with the feathering used up, the main is eased up to
10° further, in proportion to the extra heel up to 25% over target [E] (§28).</li>
<li><strong>Slot-width rule:</strong> if the worst leading-edge relief on a mast sail is below 0.25, ease
the headsails&#39; foot by (0.25 − relief)·30°, up to 8°.</li>
<li>Convert to controls: headsail sheet by bisection to hit the foot angle, then lead to hit
the twist. Main: leech tension from the twist target, traveler for the boom angle. If
the traveler runs out (−100%), ease the sheet and hold the leech with the vang. From full
flatten on, the traveler stays at or below the centerline and the sheet holds the boom angle,
so the car never climbs to windward while the main is feathered.</li>
</ol>
<p>The stages, as the status text shows them:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>d</th>
<th>Stage</th>
<th>Status text</th>
</tr>
</thead>
<tbody><tr>
<td>0–1</td>
<td>Flatten: outhaul, cunningham or halyard, and backstay come on</td>
<td>&quot;flattening&quot;</td>
</tr>
<tr>
<td>1–2</td>
<td>Feather: traveler down (boom out about 6° more), about 6° more twist</td>
<td>&quot;feathering&quot;</td>
</tr>
<tr>
<td>2–3</td>
<td>Furl a roller headsail to 75% (to 45% if the main can&#39;t be reefed)</td>
<td>&quot;furling the headsail part-way&quot;</td>
</tr>
<tr>
<td>3–4</td>
<td>Reef the main, one reef point at a time</td>
<td>&quot;reefing the main&quot;</td>
</tr>
<tr>
<td>4–5</td>
<td>With the main reefed, furl the headsail on down to 45%</td>
<td>&quot;main reefed, furling the headsail further&quot;</td>
</tr>
</tbody></table></div>
<p>The headsail is part-furled before the main is reefed, and furled further only after. A roller
furler leaves the remaining sail far forward on the stay (<a href="#guide=5.4" data-guide="5.4">5.4</a>). Rolled deep under a full main,
the center of effort moves far forward: the PS37 cutter at 18 kt reached 4.4° of <strong>lee</strong> helm
that way.</p>
<p><strong>Choosing d.</strong> The quantity controlled is the <em>overpower error</em>, the worse of the two:</p>
<pre><code>e = max( (|heel| − target heel)/target heel ,  (helm − 5°)/5° )
</code></pre>
<p>The target heel is 20° unless the boat file says otherwise (18° for the PS37). The helm term only
counts when the boat is above steerage way (STW &gt; 1 m/s) and not in a tack or jibe
(<code>src/sim/autoTrimLoop.ts</code>). Gathering way from rest, the balance helm sits at full lock for
seconds, and without this gate every start from rest would reef.</p>
<p><strong>Live controller</strong> (<code>src/sim/depowerController.ts</code>): PID, with the derivative taken on the
heel rate only,</p>
<pre><code>I ← clamp( I + 0.4·e·dt , 0, cap )
d = clamp( I + 1.0·e + 0.6·ė_heel , 0, 5 )          ė_heel = sign(heel)·(dφ/dt) / target heel
</code></pre>
<p>Kp = 1.0, Ki = 0.4/s, Kd = 0.6 s. Anti-windup: the integral may not wind past the next reef
point unless a reef is actually due (e &gt; 0.1). So it can&#39;t build up in the dead band between a
fully furled headsail and a reef that won&#39;t be taken.</p>
<p>The heel-rate term is what keeps the loop stable against the 1.2 s trimmer lag (below) and the
roll response. A plain PI loop (Kp 1.5, Ki 0.6/s) oscillated: the J/80 at 18 kt swung between
12.5° and 27.8° of heel every ~3.5 s. With the rate term the same case holds 20.0° steady.</p>
<p><strong>Reef latch.</strong> Reef points are whole steps, so a continuous controller has no equilibrium
inside the reef stage, and an unlatched one flips reef points in and out every few frames in
strong wind. The reef stage is latched in whole reef points (the most on any boom sail in the
active plan):</p>
<ul>
<li><strong>In:</strong> one point at a time, when d asks for more reef than is tied in, e &gt; 0.1 (heel more
than 10% over target, for example 2° on a 20° target), and both have held for 2 s. A momentary
spike doesn&#39;t reef the boat.</li>
<li><strong>Out:</strong> one point at a time, after 10 s of lull with d &lt; 2.5 (headsail more than half
unrolled). A check (<code>overpoweredWithReef</code> in <code>autoTrim.ts</code>) must also find a depower level
0–3 at which the boat, with one reef fewer, settles below target heel (5% margin) with less
than 4.5° of helm (0.9 × the 5° limit). Otherwise the reef stays in and the 10 s timer restarts.</li>
</ul>
<p>Under a latched reef the continuous stages (flatten, feather, furl) trim the boat to target.
The displayed level is the deepest stage in use (3 + reef fraction when reefed).</p>
<p><strong>Sail floor: &quot;feathering all the time means too much sail&quot;</strong> (<code>src/sim/autoTrimLoop.ts</code>).
The loop keeps a floor s (0–3) on the sail-reduction stages:</p>
<ul>
<li><strong>Up:</strong> when d &gt; 1.1 (feathering past its first part) while the boat is still at the limit
(heel above 0.9 × target, or helm above 4.5°) for 15 s, s rises one step. That is 0.5 in the
furl bands, or one reef point (1/n) in the reef band.</li>
<li><strong>Down:</strong> when d &lt; 0.5 for 30 s, s drops one step, but only if <code>overpoweredWithReef</code> (with the
lower floor and depower limited to 0, 0.5, 1) finds the boat could carry it. Without this
check the PS37 at 22 kt cycled between one and two reefs every ~60 s.</li>
<li><strong>Skipped steps:</strong> steps that change nothing on the plan are skipped: no furler, straight to
the first reef; no reefable main, no reef band.</li>
<li><strong>Reef points:</strong> the floor&#39;s reef band ties in round((s − 1)·n)/n reef points, on top of the
latch.</li>
</ul>
<p><strong>Steady:</strong> the bisection in <a href="#guide=5.13" data-guide="5.13">5.13</a>.</p>
<p><strong>Smoothing</strong> (<code>src/sim/trimSmoothing.ts</code>). In the live simulation Auto-Trim&#39;s output is a
<em>target</em>. The continuous controls (sheet, traveler, vang, outhaul, luff tension, lead, and the
backstay) move toward it with a first-order lag,</p>
<pre><code>control ← control + (target − control)·(1 − e^(−dt/τ))          τ = 1.2 s
</code></pre>
<p>and the hoist (reef or furl) is applied at once. The steady solver does not smooth: it
re-snaps once per pseudo-second, which is why its Auto-Trim solves can show a small limit
cycle (<a href="#guide=6.5" data-guide="6.5">6.5</a>). A test checks that controls move part-way each frame, arrive after a few time
constants, and that reefs are applied at once.</p>
<p><strong>Hold heel with Auto-Trim.</strong> With <code>lockHeel</code> set, the live loop passes heel 0 and heel rate 0
to the controller, so e comes from the helm alone. A held heel well above target can still push
the helm past 5° and make Auto-Trim depower. Run hold-heel experiments with Auto-Trim off
(<a href="#guide=1.3" data-guide="1.3">1.3</a>, <a href="#guide=6.5" data-guide="6.5">6.5</a>).</p>
`}],words:1378},{id:`5.15`,num:`5.15`,title:`Coaching rules`,blocks:[{html:`<p>The coach (<code>src/coaching/coach.ts</code>) turns the model&#39;s state into at most three plain-language
tips, and checks each tip with the model before it shows it. The user-level description is in
1.3a. It works in two steps:</p>
<ol>
<li>The <strong>rules</strong> below diagnose what&#39;s wrong from state the model already computed: telltales,
angle of attack, heel, helm, depth.</li>
<li>The <strong>physics</strong> chooses the cure (<code>src/coaching/verifyAction.ts</code>), as described next.</li>
</ol>
<p><strong>Choosing the cure.</strong> Each trim tip&#39;s action is applied to the inputs, and so is every usual
first-step move on every sail (sheet ±, traveler ±, vang ±, lead ±). The force model
(<code>evaluateForces</code>, the function <code>step()</code> uses) is evaluated for each at the boat&#39;s current speed,
heel and leeway. The score is the net push:</p>
<pre><code>drive − resistance − (heeling moment beyond what the boat can carry at its target heel) ÷ arm
</code></pre>
<ul>
<li>If another move gives clearly more (by 1.5% of drive, or 3 N), the tip names that move instead.
Often it&#39;s the <strong>other sail of the pair</strong>: an eased jib lets the main stall (less downwash on the
main), and a mis-led staysail makes a cutter&#39;s genoa luff.</li>
<li>A tip whose own action wouldn&#39;t add push becomes a note: &quot;no single trim change adds push right
now&quot;.</li>
<li>With nothing wrong but a move still worth 3% of drive, the coach offers a &quot;quick gain&quot;.</li>
<li><strong>Overpowered and weather helm</strong> don&#39;t use this search. They give one message from the
<strong>depower ladder</strong> (below), so the advice can&#39;t flip between near-identical states.</li>
<li><strong>No tip contradicts the telltales.</strong> A flow diagnosis (stalled → ease, luffing → trim in) fixes
the direction for its sail. The &quot;best fix&quot;, &quot;Then:&quot;, &quot;Also:&quot; and &quot;Quick gain&quot; searches never
consider the opposite move on that sail, and a final pass drops any tip that would. When two flow
tips disagree over one sail, the sail&#39;s own telltales win.</li>
<li><strong>Helm tips carry the direction the helm should go</strong> and are judged by the helm, not by push.
The coach keeps the tip&#39;s own move when the model says it moves the helm the right way.
Otherwise it names the best move that does; if none does, the tip becomes a note.</li>
</ul>
<p>The test is first order: the boat hasn&#39;t changed speed or heel yet. That&#39;s how a trimmer judges a
change: does the boat surge, or heel and stall? The coach returns up to three tips, alerts first,
and refreshes about four times a second. How well this works is measured in <a href="#guide=7.3b" data-guide="7.3b">7.3b</a>.</p>
<p><strong>The rules</strong>, in priority order:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Condition</th>
<th>Tip</th>
</tr>
</thead>
<tbody><tr>
<td>A headsail <strong>backed</strong></td>
<td>The heave-to chain only (below); no trim, helm-balance, target or quick-gain advice. Past 110° true: a note to set it wing-on-wing instead (action: Wing-on-wing on, from 160°)</td>
</tr>
<tr>
<td>Tack or jibe under way and <strong>ordered</strong></td>
<td>One info note (&quot;Tacking: … release the old genoa sheet as the bow passes the wind…&quot;). No no-go, helm or heel advice while turning faster than 3°/s, or for 6 s after</td>
</tr>
<tr>
<td>Turn through the wind not ordered; stopped or going astern</td>
<td>Alert: &quot;In irons: stopped head to wind in the no-go zone, sliding backward — back the genoa, let the main right out, and bear away…&quot; (astern: the rudder works in reverse)</td>
</tr>
<tr>
<td>Turn through the wind not ordered; still moving</td>
<td>Alert: &quot;Not a tack you ordered: she rounded up through the wind, and the autopilot is steering her back…&quot;</td>
</tr>
<tr>
<td>In irons, or TWA in the no-go zone (&lt; 40°)</td>
<td>Alert: bear away until the sails fill</td>
</tr>
<tr>
<td>Heel over target, or weather helm &gt; 5° with heel not more than 3° under target</td>
<td>Alert: the <strong>depower ladder</strong>&#39;s next step, one message (example below)</td>
</tr>
<tr>
<td>Weather helm with the boat upright (heel more than 3° under target)</td>
<td>Not overpowered: the headsail&#39;s &quot;trim in&quot; tip notes it cures the helm; otherwise &quot;ease the main a little&quot;</td>
</tr>
<tr>
<td>Helm &lt; −1.5° and TWA &lt; 100°</td>
<td>Lee helm: trim the main in (near the heel target, ease the headsail). Not given with Auto-Trim on</td>
</tr>
<tr>
<td>Auto-Trim depower &gt; 0.5</td>
<td>Info: which stage (flattening, feathering, furling, reefing)</td>
</tr>
<tr>
<td>Sail backwinded</td>
<td>If the main&#39;s own angle is at its luff edge, trim the main in; otherwise ease the headsail</td>
</tr>
<tr>
<td>Headsail <strong>blanketed</strong>, true wind 160° or more aft (main set, not streaming)</td>
<td>First: &quot;blanketed… Set it wing-on-wing: pole it out to windward on the whisker pole&quot; (or &quot;sheet it out&quot; with no pole). Action <code>{kind: &#39;wing&#39;, on, poled}</code>; Show me opens the switch. Given with Auto-Trim on too</td>
</tr>
<tr>
<td>Headsail <strong>blanketed</strong>, true wind 150–160°</td>
<td>First: blanketed by the main: reach up to about 140°, bear away past 160° and set it wing-on-wing, or furl or drop it. Never &quot;ease&quot; with the sheet already out</td>
</tr>
<tr>
<td>Headsail <strong>wing-on-wing</strong> (also with Auto-Trim on)</td>
<td>Past 175° true: alert &quot;by the lee… steer 5–10° higher, wind on the side away from the main, and rig a preventer&quot; (course −7°); on the sheet alone with a pole aboard, ≥ 160°: &quot;Rig the whisker pole&quot;; collapsed (most bands luffing): &quot;Too high for wing-on-wing… bear away to about 165–175°, or bring it back to leeward&quot;; else &quot;Wing-on-wing: both sails get clean air. Keep about 165–175°.&quot;</td>
</tr>
<tr>
<td>Running (true wind 150° or more aft), the main</td>
<td>The boom angle: &quot;nearly square, just off the shroud, vang on&quot;; stalled is normal; no leeward-telltale talk</td>
</tr>
<tr>
<td>A sail <strong>eased · pushing</strong> (sail AWA ≥ 95°, sheet at its stop, separated)</td>
<td>Info: &quot;pushes mostly by drag… the separated flow is normal&quot;</td>
</tr>
<tr>
<td>Off the wind (sail AWA ≥ 95°), stalled, sheet not yet out</td>
<td>Ease it all the way out (&quot;head up until it fills&quot; only on a reach)</td>
</tr>
<tr>
<td>Main luff lifting or backing near the heel limit, or trimming it in would heel the boat past target</td>
<td>Info: &quot;feathering: deliberate depowering&quot;; no other tip may trim that main back in</td>
</tr>
<tr>
<td>Telltales (majority of head, mid, foot) leeward stalling</td>
<td>Ease (sheet, or mainsheet/traveler)</td>
</tr>
<tr>
<td>Telltales windward lifting</td>
<td>&quot;You&#39;re pinching&quot; only if the headsail is at its sheeting limit (close-hauled); otherwise &quot;trim in&quot;. A lifting main within 6° of the heel target is depowering (note)</td>
</tr>
<tr>
<td>Top stalling, foot streaming</td>
<td>Add twist (lead aft, or ease vang/mainsheet)</td>
</tr>
<tr>
<td>Top lifting, foot streaming</td>
<td>Too much twist (lead forward, or tighten mainsheet/vang)</td>
</tr>
<tr>
<td>Depth above target + 0.05, TWS &gt; 12 kt, upwind, heel near target</td>
<td>Info: too full; tighten backstay/halyard or outhaul/backstay</td>
</tr>
<tr>
<td>Depth below target − 0.05, TWS &lt; 10 kt</td>
<td>Info: too flat for light air; ease them</td>
</tr>
<tr>
<td>Draft &gt; target + 3%</td>
<td>Info: draft too far aft; tension the halyard or cunningham</td>
</tr>
<tr>
<td>None of the above</td>
<td>&quot;In the groove&quot;</td>
</tr>
<tr>
<td>Last, only with room left (not with Auto-Trim on, depowering or settling): every telltale on a sail streams but its cloth shows luff scallops, a luff crease, a foot crease or baggy foot, or overbend</td>
<td>Info, no action: &quot;Telltales are streaming on the … but the cloth shows … — &lt;the cue&#39;s fix&gt;&quot; (<code>src/coaching/clothCue.ts</code>). Open leech, backed luff and slack are left out (the telltales show them); the model&#39;s hooked leech needs a stalled head, which the top telltales show</td>
</tr>
</tbody></table></div>
<p>While depowering (Auto-Trim depower &gt; 0.5, or heel above target), the coach skips main-sail
faults and a lifting headsail, because a lifting main luff is the technique, not a mistake.
New wording is held for one second before it replaces old advice (alerts show at once), so the
panel doesn&#39;t flicker as values cross thresholds. The cache is keyed on Auto-Trim, so
<strong>Take the sheets</strong> changes the advice at once.</p>
<p><strong>The flow word</strong> (<code>src/coaching/sailFlow.ts</code>). One rule feeds the rail, dock, glance strip,
readouts, 3D flow line and the coach, so they always agree. The UI helper <code>flowWordOf(view, sailId)</code> in <code>src/ui/dock/flow.ts</code> adds the glyphs and color classes.</p>
<ul>
<li>The base word is the majority state of the sail&#39;s three telltale bands (head, mid and foot of
the cloth actually set; with no majority, the mid one): <strong>attached</strong> ●, <strong>luffing</strong> ≈ or
<strong>stalled</strong> ✕.</li>
<li>Three context words take precedence, in this order:<ul>
<li><strong>backed</strong> ◂: a headsail with <code>backed</code> set;</li>
<li><strong>wing-on-wing</strong> ◆ (<code>winged</code>): a headsail with <code>wing</code> set, drawing; collapsed (most set bands
luffing) it reads <strong>luffing</strong>. Takes the attached color;</li>
<li><strong>blanketed</strong> ○: a headsail, |TWA| ≥ 150°, a boom sail set, its telltales not streaming;</li>
<li><strong>eased · pushing</strong> ◐: not backed, stalled, the mid band&#39;s apparent wind ≥ 95°, and the sheet at
its stop (≤ 5% in, or the foot chord within 2° of the rig&#39;s sheeting limit).</li>
</ul>
</li>
<li>Backed and blanketed take the luffing color; eased is neutral, never the stalled red. Every
word also has its own glyph, for color-blind users.</li>
</ul>
<p><strong>The depower ladder</strong> (<code>src/coaching/depowerLadder.ts</code>). The rungs follow the taught order
(Dellenbaugh):</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Rung</th>
<th>Move</th>
<th>Step size</th>
</tr>
</thead>
<tbody><tr>
<td>1 flatten</td>
<td>Backstay where the boat has an adjustable one, else outhaul</td>
<td>+0.3</td>
</tr>
<tr>
<td>2 twist</td>
<td>Headsail lead aft</td>
<td>+0.3</td>
</tr>
<tr>
<td>3 traveler</td>
<td>Traveler down</td>
<td>−0.3</td>
</tr>
<tr>
<td>4 ease the main</td>
<td>Mainsheet</td>
<td>−0.12</td>
</tr>
<tr>
<td>5 reef</td>
<td>Reef the main, furl the headsail part-way, or &quot;reduce sail&quot; when neither is left</td>
<td>—</td>
</tr>
</tbody></table></div>
<ul>
<li><strong>Open rungs.</strong> A rung is open when its control has travel left and no flow tip forbids its
direction. &quot;Travel left&quot; means under 90% of its range; the traveler above half-way down; the
mainsheet above 20% with its luff not lifting or backing. There is no twist rung for a backed
headsail or one whose telltales lift.</li>
<li><strong>Judging a rung.</strong> Each open rung is judged over its whole move (1×, 2×, 3× the step, because
easing a sail sheeted past stall first re-attaches the flow) with <code>evaluateForces</code> at the current
speed, heel and leeway. When overpowered it must cut the heeling moment by at least 1% without
adding 4° of helm. For weather helm alone it must cut 0.3° of helm without adding heel.</li>
<li><strong>The message.</strong> The first rung that passes is the step; &quot;Then: …&quot; lists the open rungs after
it. Reef is always last and always applies. Example: &quot;Overpowered (25° heel, 10° of weather
helm), depower, step 4 of 5: ease the mainsheet until the front of the main lifts. Then: reef.&quot;</li>
<li><strong>Urgent</strong> (heel &gt; target + 6°, or helm &gt; 7°): the order becomes traveler → ease the main →
flatten → twist → reef. The follow-on reads &quot;Then: ease the main. Once she&#39;s back on her feet,
set up: flatten, then twist… Reef if she stays this heeled.&quot; Step numbers stay the ladder&#39;s own.</li>
</ul>
<p>The ladder differs from Auto-Trim&#39;s stage order (<a href="#guide=5.14" data-guide="5.14">5.14</a>) on purpose: the ladder is what a crew is
taught to do by hand, while Auto-Trim follows the ORC depowering order. 2.10 explains which to
teach.</p>
<p><strong>The coach&#39;s memory</strong> (<code>src/coaching/coachMemory.ts</code>, one per coach panel).</p>
<ul>
<li>It records the autopilot command&#39;s side, so a maneuver counts as <strong>ordered</strong> only when the
command changed sides (Tack, <strong>T</strong>, or the course dragged across). The autopilot flags any
crossing of the wind as &quot;tacking&quot;, including a boat that fell through it.</li>
<li>It holds the ladder&#39;s rung while the boat turns faster than 2°/s, or the command moves by more
than 0.5° between calls, and for 4 s after (<code>LADDER_HOLD_S</code>). It does so only while that rung
still has travel and no flow tip forbids it.</li>
<li>The maneuver clock (<code>createManeuverClock</code> in <code>maneuver.ts</code>) gives <code>sinceManeuver</code>: 0 during a
tack or jibe, then seconds since it ended. For 6 s the no-go, helm-balance and heel tips are
held back.</li>
</ul>
<p><strong>Heave-to messages</strong> (<code>coach.ts</code>, <code>heaveTo.ts</code>). With any headsail backed, the heave-to chain
replaces every other tip (past 110° true it is a note to set the headsail wing-on-wing instead):</p>
<ol>
<li>Autopilot still steering: &quot;Heaving to? … Lash the helm&quot;, naming the rudder angle the autopilot
is holding.</li>
<li>Lashed, but the main not eased (sheet above 30%): ease the main.</li>
<li>Settling: &quot;give her a minute&quot;.</li>
<li>Settled (turning slower than 0.5°/s at a Froude number under 0.22, about 3.9 kt for the PS37):
&quot;Hove to: lying about N° off the wind at X kt…&quot;. Above 2 kt it says &quot;fore-reaching&quot; instead and
gives the real-boat range (about 50–60° off the wind at 1–2 kt).</li>
</ol>
<p><code>LASH_HELM_DEG</code> = 10°: manual steering with the helm at −10°, toward the wind on either tack (the
model&#39;s manual helm is wind-relative). The model&#39;s boat lies further off the wind and moves
faster than a real boat hove to (<a href="#guide=6.5" data-guide="6.5">6.5</a>). Lashing the helm harder brings it closer to the wind, but
tacks the J/80, and the PS37 in light air, through the wind first. So 10° stays (BACKLOG).</p>
`}],words:2068},{id:`5.16`,num:`5.16`,title:`Boats as data`,blocks:[{html:`<p>Every boat is a data file, so adding a boat never touches model code. There are ten: J/24, J/80,
J/105, J/109, J/30, C&amp;C 29 Mk II (shoal), Swan 39, Pacific Seacraft 37, Cape George 31 and Cape
George 36 (Appendix D). Files: <code>data/boats/*.json</code>, typed by <code>src/data/boatSchema.ts</code>, validated and converted by
<code>src/data/loadBoat.ts</code>. Adding a boat means adding a file; the model never branches on
boat id.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Block</th>
<th>Fields</th>
</tr>
</thead>
<tbody><tr>
<td><code>sources</code>, <code>provenance</code></td>
<td>Every source (id, title, kind, notes); and for each field, a source id or <code>estimate</code></td>
</tr>
<tr>
<td><code>hull</code></td>
<td>LOA, LWL, beam, waterline beam, canoe-body draft, freeboard at the mast, optional form coefficients and wetted area, appendage wetted area</td>
</tr>
<tr>
<td><code>mass</code></td>
<td>lightship (ORC-measured where available), gear, crew</td>
</tr>
<tr>
<td><code>keel</code></td>
<td>type (<code>fin</code>, <code>fin-bulb</code>, <code>long-fin-with-skeg</code>, <code>full</code>, <code>scheel</code>), draft</td>
</tr>
<tr>
<td><code>rudder</code></td>
<td>mount (<code>transom-hung</code>, <code>spade</code>, <code>skeg-hung</code>, <code>keel-hung</code>), steering</td>
</tr>
<tr>
<td><code>hydro</code></td>
<td>keel and rudder planforms, end-plate factors, optional flap chord fraction, hull lift fraction, downwash, Munk factor, max helm</td>
</tr>
<tr>
<td><code>stability</code></td>
<td>RM at 1° (kg·m), AVS (°), optional roll gyradius</td>
</tr>
<tr>
<td><code>targetHeel_deg</code></td>
<td>Auto-Trim&#39;s heel target (default 20°)</td>
</tr>
<tr>
<td><code>rig</code></td>
<td>type, mast height above the waterline, I, J, P, E</td>
</tr>
<tr>
<td><code>sails[]</code></td>
<td>inventory: kind, area, luff, foot, head chord, tack height and position, design camber, CL_max,ref, CD₀, k_p, optional draft stripes, reef hoists, furling, minimum sheeting angle</td>
</tr>
<tr>
<td><code>sailPlans[]</code></td>
<td>named sets of sails, with optional area scale and preset hoist per sail</td>
</tr>
<tr>
<td><code>polars[]</code></td>
<td>reference polars in source units (knots and degrees), used by the calibration tests</td>
</tr>
</tbody></table></div>
<p>The loader derives GM, wetted area (if missing), the foil properties (<a href="#guide=5.10" data-guide="5.10">5.10</a>), the roll
gyradius default, the mast position (the main&#39;s tack, else J, else 40% of LOA), and the
resistance table. <code>validateBoatFile</code> rejects non-positive dimensions, duplicate sail ids,
sails that reach above the masthead, reef hoists outside (0, 1), bad stripe arrays, and
sail plans that name unknown sails. <code>npm run test:boats</code> runs every boat and plan through
all points of sail from 0 to 35 kt (5.12&#39;s guards, Part 7).</p>
`}],words:328},{id:`5.17`,num:`5.17`,title:`The 3D flow field (as built)`,blocks:[{html:`<p>The 3D flow field turns the model&#39;s forces into air and water you can see, so particles, smoke,
slices and the surface map all show one consistent flow. The code is in <code>src/scene/</code>
(<code>sceneFrame.ts</code>, <code>fieldBuild.ts</code>, <code>flowField.ts</code>, <code>panelSolve.ts</code>, <code>vortex.ts</code>, <code>wakeRollUp.ts</code>;
<code>RESEARCH_LOG</code> §0, §2, §7). It reads <code>SimState</code> once per simulation frame, builds a field, and is
then sampled many times. It never runs a model stage, and the model never reads it. The plain
explanation of what it shows is in <a href="#guide=3.16" data-guide="3.16">3.16</a>.</p>
<p>What the field includes, beyond a 2D textbook picture:</p>
<ul>
<li>a <strong>trailing-vortex sheet</strong> leaving the whole leech, which <strong>rolls up</strong> into one head and one
foot vortex per sail (Betz 1932; roll-up distance after Spreiter &amp; Sacks 1951);</li>
<li>rolled-up vortices that <strong>drift</strong> with the local flow, to leeward with the downwash;</li>
<li>a <strong>sea-surface image</strong>, so no air flows through the water. This is the same idea as ORC&#39;s
effective height: close-hauled the rig acts about 1.4 times taller;</li>
<li>a <strong>deck gap</strong> that sets how much air leaks under each foot (a deck-sweeping jib seals best, a
spinnaker not at all);</li>
<li>a <strong>spinnaker leading-edge vortex</strong> (Arredondo-Galeana &amp; Viola 2018);</li>
<li>drawn <strong>stalled wakes, leech wakes and a mast pocket</strong>.</li>
</ul>
<p>On the J/80 (fractional rig) the jib-head vortex passes the main&#39;s leech below the masthead; on
the PS37 (masthead rig) the two head vortices coincide (North Sails&#39; induced-drag article;
RESEARCH_LOG §7.6 R5). A deck-sealed jib sheds almost all its vorticity into its head vortex,
while a main over a boom gap has a real foot vortex of the opposite spin.</p>
<pre><code>velocity(p) = freestream(p) + Σ perturbations(p) [+ sea-surface image]
</code></pre>
<p><strong>Freestream.</strong> Air: the apparent wind with the power-law gradient at the point&#39;s world height,
built from the model&#39;s wind over the water (<code>state.track.windOverWater</code>, scaled by the gust
ratio and turned by the actual-vs-commanded TWA), minus the boat&#39;s velocity through the water
(STW, sagged by leeway). Water: minus the boat&#39;s velocity. A unit test checks that the scene&#39;s
freestream reproduces the model&#39;s apparent wind at any height.</p>
<p><strong>Bound strips.</strong> Every model band (plus an extrapolated foot and head row) becomes a strip of
6 lumped-vortex panels on its camber line (vortex at ¼ panel, collocation at ¾, so the Kutta
condition is built in). A coupled solve with all sails reaching that height gives the chordwise
<em>shape</em> of the loading; it is then scaled so the strip carries exactly the model&#39;s circulation,</p>
<pre><code>Γ_strip = ½ · AWS · chord · C_L        (Kutta–Joukowski: L′ = ρ·V·Γ)
</code></pre>
<p>(unit-tested). Panels behind the separation point carry no load. Strips are interpolated in
height into a continuous sheet and faded beyond the foot and head. Kernel: Vatistas n = 2 core,
radius 6% of the chord.</p>
<p><strong>Trailing sheet.</strong> A filament leaves every strip boundary&#39;s quarter chord along the local level
world wind with strength Γ_k − Γ_k+1 (the spanwise drop in bound circulation), plus Γ_head at the
head and −g_root·Γ_foot at the foot. The total shed equals (1 − g_root)·Γ_foot (unit-tested). Each
filament runs straight to its leech station (¾ chord further on) and then rolls up
(<code>wakeRollUp.ts</code>):</p>
<ul>
<li><em>Betz groups.</em> The filaments are split at the strip of peak |Γ|: above → head group, below
(with the foot filament) → foot group. Group strength Γ_g = Σ Γ_i; center C = |Γ|-weighted mean of
the leech points (Betz 1932; split at the extremum of Γ as in Donaldson 1971 / Rossow 1973).</li>
<li><em>Center path.</em> C follows the local flow node by node: freestream + the induced velocity of the
whole system, image included, less the group&#39;s own filaments (Betz&#39;s first invariant: a group&#39;s
centroid is not moved by itself). The first pass samples the straight sheet, two more re-sample
the rolled wake (free-wake relaxation). The path is kept above half its starting height.</li>
<li><em>Convergence.</em> Filament i&#39;s offset o_i from C (cross-flow part, plus its streamwise lag) shrinks
as 1 − w(ξ), w = 1 − (1 − ξ)², ξ = d / L_r, over 4 segments; at ξ = 1 the members meet on C and
go on as one semi-infinite tail of strength Γ_g. Roll-up distance L_r = 0.28·(A/C_L)·b (Spreiter
&amp; Sacks 1951, elliptic loading), with the sail&#39;s span b, A = b²/S and mean C_L from the strips,
clamped to 0.75–2.5 b and to at least 3× the largest streamwise lag. J/80 at 12 kt, TWA 45°:
L_r ≈ 1 span.</li>
<li><em>Cores.</em> Vatistas n = 2 on every filament segment. On the sail the existing core
(0.14·chord between strips, 0.08·chord at head and foot); behind the leech
r_c² = r₀² + s(d)·(0.6·Δs·(1 − w))² + 4·ν_eff·d/U, with Δs the filament spacing at the leech,
s(d) a smoothstep over half a chord (a vortex-blob regularization so the discrete filaments read
as a continuous sheet; Krasny 1986), and ν_eff = 2·10⁻³·|Γ_g| (Squire 1965 form, set for a
turbulent sea breeze). The rolled-up J/80 main head vortex has r_c ≈ 0.5 m (≈ 5% of the span).</li>
<li><em>Tested</em> (<code>wakeRollUp.test.ts</code>): on an athwartships plane 1.5 spans behind the main&#39;s leech,
97–101% of the shed Σ|Γ| lies within the discs round the predicted head and foot vortices and the
vorticity has at most two peaks per sail (J/80 4, PS37 6; the straight sheet shows 11 and 13);
half a roll-up segment behind the leech the weakest vorticity between neighboring filaments is
0.63 of the neighboring peaks (straight sheet: 0.00).</li>
<li><em>Fast path.</em> The packed sampler lumps distant bundles of a group into one proxy segment (a
treecode, κ = 1.5 bounding radii); parity with the exact per-filament sum within 0.9% of the
freestream (<code>fieldParity.test.ts</code>). With <code>rollUp: false</code> the build keeps the straight sheet (used
by the B4 benchmark).</li>
</ul>
<p><strong>Deck gap.</strong> g_root = g0 + (1 − g0)·(1.45 − k_heff)/0.65, with k_heff the ORC effective-span
factor (1.45 at AWA 20° → 0.80 at 80°) and g0 = 0.15 for a deck-sweeping headsail, 0.6 for a main
over a boom gap, 1 for a spinnaker (tested: sealed close-hauled, open when eased).</p>
<p><strong>Sea-surface image.</strong> u_img(p) = M·u_pert(M·p) with M = diag(1, 1, −1) in the world frame, so the
vertical perturbation vanishes on the level sea (unit-tested). The particle and smoke sampler
fades the image out above about 0.64–0.85 of the mast height for speed; slices, tests and
benchmarks use the full image. <strong>Benchmark B4</strong> (<code>rigBenchmarks.test.ts</code>): J/80, 12 kt, TWA 40°
(AWA ≈ 28°), rig C_L 1.20. Mean induced angle from ORC&#39;s h_eff 2.71°; far-wake downwash 2.5 mast
heights behind the CE with the image 5.4° (6.3° scaled to C_L 1.4; target 5–6°, test tolerance
4.5–7.5°). Without the image, 6.3°: the image lowers the downwash, though not by the full factor
of two, because the span loading here is the model&#39;s and stays fixed.</p>
<p><strong>Keel and rudder.</strong> The same pattern in water with Γ = L/(ρ·V·span) from the model&#39;s hydro
output, roots end-plated by the hull, tip vortex plus its image across the hull plane.</p>
<p><strong>Spinnakers</strong> (R8). Leading-edge separation everywhere; a free leading-edge vortex over the lee
side (0.25 chord aft, 0.1 chord off the cloth, 15% of the strip&#39;s Γ at the head, growing from
mid-height); shear-layer eddies; trailing-edge separation on the lower half; bluff separation past
AWA 150°.</p>
<p><strong>Viscous overlays</strong> (deterministic curl noise): a recirculation wedge behind every stalled strip
from its separation point, decaying over about 2.5 chords; thin decaying turbulence in every leech
wake and in the mast&#39;s bluff-body pocket. These are drawn effects, not computed viscous flow.</p>
<p><strong>Near-surface guidance.</strong> The model&#39;s circulation is below the inviscid value for the same
shape (viscous decambering), so a pure vortex sheet would let streamlines cut through the windward
face. Within 0.2 chord (windward) and 0.55 chord (lee, ahead of any separation) the flow is turned
toward the local surface tangent with its speed kept. This is a render-side guard, not physics;
the speed pattern (lee faster, windward slower, upwash, downwash) comes from the vortex field.</p>
<p><strong>Samplers.</strong> Slices: a 120 × 80 grid at about 10 Hz for speed ratio, cp = 1 − r² (−0.45 base
pressure in separated wakes) or in-plane vorticity by finite differences, with a ±6% dead zone;
evenly spaced streamlines after Jobard &amp; Lefer (1997), traced until they come within half the
spacing of another line or leave a band 1.5 chords round the sections. Surface map: the field
6% of a chord off each face at every vertex, about 7 Hz; loading Δcp = cp_windward − cp_lee =
r_lee² − r_windward². Stagnation line: per surface row, the slowest windward-face point near the
luff, fitted smoothly up the sail. Myth fields (<code>mythFields.ts</code>): <em>Newtonian</em> and <em>Venturi</em> are
separate, deliberately wrong samplers on the same freestream; <em>Equal transit</em> and <em>Corrected slot</em>
use the real field (a test confirms the lee parcel reaches the leech first).</p>
<p><strong>Starting and stopping vortices</strong> (<code>startingVortex.ts</code>, <code>startingVortexSystem.ts</code>; RESEARCH_LOG
§25). The scene watches each band&#39;s bound circulation Γ (the sum of its strip vortices). When a
band&#39;s Γ has moved more than 6% of the sail&#39;s strongest band since the sail last shed (at most one
event per 0.25 s), the sail sheds a vortex line along its leech, one piece per band of strength
−ΔΓ, so the bound change plus everything shed stays zero (Kelvin; tested through merging and
removal). Pieces ride the field&#39;s own velocity at the particles&#39; slow-motion rate; the core grows as
rc² = rc0² + 4·ν_t·age with ν_t = 0.04 m²/s (an estimate standing in for turbulent diffusion);
a vortex goes after 7 s. Up to 16 lumped segments are added to the air field (<code>FlowField.shed</code>,
exact Biot–Savart with the field&#39;s core law, no sea image), costing about 0.05 µs per segment per
sample while any are alive; the layer off leaves the field untouched.</p>
<p><strong>Performance.</strong> The field is sampled on the CPU. The packed sampler stores the trailing
filaments in flat arrays with their per-frame constants precomputed, and builds the sea-surface
mirror once as reflected filaments; far above the water it merges filament pairs. A parity test
holds this fast field within 0.2% of the reference. Frame work at particle density 1,500:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Boat</th>
<th>Before the performance pass</th>
<th>After</th>
</tr>
</thead>
<tbody><tr>
<td>J/80</td>
<td>9.6 ms</td>
<td>6.0 ms</td>
</tr>
<tr>
<td>PS37 cutter</td>
<td>15.5 ms</td>
<td>9 ms</td>
</tr>
</tbody></table></div>
<p>The rolled wake adds about 28–35% per air-field sample in the headless benchmark (J/80 0.86 →
1.16 µs, PS37 1.20 → 1.53 µs), mostly the extra segments near the leech. The quality governor
(<code>qualityGovernor.ts</code>) steps the particle count down to 70%, 50% and 35% of the user&#39;s density,
then the resolution, if frames stay slower than about 22 ms for a second. It steps back up after
4 s of smooth frames (1.12.11).</p>
`}],words:1780},{id:`5.18`,num:`5.18`,title:`Model Lab switches`,blocks:[{html:`<p>The Model Lab turns single modeling assumptions off so a student can see what each one is worth.
The switches live in <code>SimInputs.model</code> (<code>types.ts</code>, <code>ModelOptions</code>) and are honored by
<code>evaluateForces</code> and the stages it calls. Omitted means the full model (<code>FULL_MODEL</code>: all true except the opt-in
<code>wagnerLag</code>, which is false). Share links carry the switched-off ones, and an opt-in one only when it is on.
The on-screen labels come from <code>src/modelLab/assumptions.ts</code>.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Switch (code)</th>
<th>On-screen label</th>
<th>When off</th>
</tr>
</thead>
<tbody><tr>
<td><code>slotInteraction</code></td>
<td><strong>Sails affect each other (slot)</strong></td>
<td>The interaction solve is skipped: induced angle 0, relief 1 (no stall delay, no backwinding)</td>
</tr>
<tr>
<td><code>windGradient</code></td>
<td><strong>Wind increases with height</strong></td>
<td>α = 0: every height sees the 10 m wind</td>
</tr>
<tr>
<td><code>heelPlaneWind</code></td>
<td><strong>Sails feel wind in the heeled plane</strong></td>
<td>The apparent wind is computed as if upright (φ = 0 in the cos φ on the cross-wind)</td>
</tr>
<tr>
<td><code>softLuff</code></td>
<td><strong>Soft sails luff early</strong></td>
<td>The soft-luff threshold is dropped; the sail backs only at the rigid-plate floor (α₀ + 2°)</td>
</tr>
<tr>
<td><code>flogging</code></td>
<td><strong>Flogging costs speed (approximate)</strong></td>
<td>A luffing band&#39;s drag stays at 0.08 instead of rising toward 0.12 (<a href="#guide=5.7" data-guide="5.7">5.7</a>)</td>
</tr>
<tr>
<td><code>keelHeelLoss</code></td>
<td><strong>Heel makes the keel a worse wing</strong></td>
<td>Foils see zero heel: no cos² φ and no effective-span loss</td>
</tr>
<tr>
<td><code>sailMotion</code></td>
<td><strong>The sails feel the boat rolling and pitching</strong></td>
<td>No rate term in the bands&#39; apparent wind; the roll damping ζ becomes 0.5 (<a href="#guide=5.12" data-guide="5.12">5.12</a>)</td>
</tr>
<tr>
<td><code>windage</code></td>
<td><strong>Hull and rig drag (windage)</strong></td>
<td>The hull and rig windage term is removed</td>
</tr>
<tr>
<td><code>munk</code></td>
<td><strong>The hull&#39;s own yaw moment (Munk)</strong></td>
<td>The boat&#39;s Munk coefficient is set to 0</td>
</tr>
<tr>
<td><code>luffBubble</code></td>
<td><strong>Sails luff from the front (bubble)</strong></td>
<td>A sail&#39;s height luffs all at once (the whole-band law spinnakers use) instead of bubbling from the luff (<a href="#guide=5.7" data-guide="5.7">5.7</a>)</td>
</tr>
<tr>
<td><code>wagnerLag</code> (opt-in, <strong>off</strong> by default)</td>
<td><strong>Sail force lags a sudden change (Wagner)</strong></td>
<td>Off (default): each band&#39;s lift follows its angle of attack at once. On: the attached-flow circulatory lift follows Wagner&#39;s function through two lag states in reduced time s = 2·AWS·t/c (Jones&#39;s fit); drag, stalled and luffing parts stay instantaneous. Dynamic only: steady results are identical, so &quot;Compare all&quot; leaves it out</td>
</tr>
</tbody></table></div>
<p><code>compareAssumption</code> (<code>src/modelLab/compare.ts</code>) solves the full model with Auto-Trim. It then
solves each variant with <strong>no</strong> Auto-Trim, at the full model&#39;s trim. It reports STW, VMG, heel,
leeway, helm, the largest twist and the main&#39;s mid-band stall margin (α_stall − α_eff). The panel
runs one solve per tick so the page stays responsive.</p>
<p>Tests (<code>compare.test.ts</code>) check that the catalog covers every switch once, that a three-sail
cutter works, and that each switch moves the boat the expected way:</p>
<ul>
<li>no gradient changes the speed;</li>
<li>no keel heel loss → less leeway;</li>
<li>no windage → faster;</li>
<li>no Munk → less weather helm;</li>
<li>no heeled-plane wind → more heel;</li>
<li>no slot → smaller stall margin.</li>
</ul>
`}],words:469},{id:`5.19`,num:`5.19`,title:`Where on the sail the force comes from (sail loading, sail skin)`,blocks:[{html:`<p>This post-processing step shows where along each sail&#39;s chord the force comes from. The model
works band by band: each horizontal strip of sail has one lift and drag coefficient, so
one force. To show <strong>where along the chord</strong> that force comes from, without inventing a second
model, <code>src/analysis/sailLoading.ts</code> post-processes the model&#39;s bands. It never feeds back into
the model.</p>
<ol>
<li><strong>Shape.</strong> Thin-airfoil theory (Glauert&#39;s series) on the band&#39;s own camber line (its depth and
draft position, the same parabolic-segment line the 3D sail uses) at its effective angle of
attack α_eff:
Δcp(x) = 4·[A₀·cot(θ/2) + Σ Aₙ·sin(nθ)], x = (1 − cos θ)/2,
A₀ = α − (1/π)∫ dz/dx dθ, Aₙ = (2/π)∫ dz/dx·cos(nθ) dθ.
The A₀ term is the leading-edge peak from angle of attack, and the Aₙ terms are the camber hump
near the draft. 10 terms, 96-point quadrature, panel-averaged so the leading-edge singularity is
integrated, not sampled. Tests check the textbook limits: CL = 2πα for a flat plate, and
CL = 4π·depth for a circular arc at zero incidence.</li>
<li><strong>Separation.</strong> On a stalled band, behind the separation point (1 − sepFrac of the chord),
Δcp is held near a base level (55% of its value at separation, easing to 20% by the leech): a
separated lee flow has nearly constant pressure.
The <strong>slot</strong> and the <strong>mast</strong> reshape the leading edge. The model&#39;s interaction solve gives each
band a leading-edge suction factor (<code>peakRelief</code>, coupled/isolated), and it scales the A₀ term, so
a jib in front softens the main&#39;s luff peak exactly as much as the model says. On a sail luffed
to a mast, the mast&#39;s wake (the flow separates off the mast and reattaches about 10–15% of the
chord back; Wilkinson&#39;s mast–sail sections) cuts the pressure difference over the first 13% of
the chord, ramping from 25% at the luff to full [E]. The 3D field shows the same: just behind a
main&#39;s luff the air is slower than the wind and unsteady.</li>
<li><strong>Scale to the model.</strong> The model&#39;s band force (drive along the boat, heeling force across)
is split into its parts normal to and along the chord. The normal part is shared over 12
chordwise panels in proportion to the Δcp shape, each panel pushing along its own cloth normal
(the cloth is curved, so luff panels tilt forward and leech panels aft). What&#39;s left along the
chord is reported separately at the luff: forward means <strong>leading-edge suction</strong> (air speeding
round the luff pulls the sail forward), aft means friction and form drag.</li>
</ol>
<p>By construction the panels plus the chordwise part add up <strong>exactly</strong> to the model&#39;s drive and
heeling force for every band (tested for every boat, upwind and reaching).</p>
<p><strong>Felt pressure on each face, and the lee side&#39;s share</strong> (<code>src/analysis/leeShare.ts</code>; RESEARCH_LOG
§23). To first order thin-airfoil theory splits Δcp evenly (lee −Δcp/2, windward +Δcp/2). Keeping
Bernoulli to second order (Abbott &amp; von Doenhoff §4.5: the surface speeds are V(1 ± u), u = Δcp/4):
cp_lee = 1 − (1 + u)² = −(Δcp/2 + Δcp²/16), cp_windward = 1 − (1 − u)² = Δcp/2 − Δcp²/16.
The two still differ by exactly Δcp; the squared term moves load onto the lee face, most where Δcp
is large (the luff peak). |u| is held at 1 (the windward face can&#39;t pass stagnation, cp = 1).
A <strong>headsail upwind</strong> runs in the main&#39;s flow, so its surface speeds are V(m ± u) with u = Δcp/(4m)
and m² = 1 + 0.17·C_L (<code>localFlow.ts</code>). The 0.17 is one constant fitted to nine
headsail sections measured on a 24 ft yacht and in a wind tunnel (Viola &amp; Flay 2011); it returns
their lee shares within about 4 points. The same data need no correction for the main. The effect
follows the main&#39;s own lift (a luffing main adds nothing) and fades out from 35° to 55° apparent
[E]. It changes only how the push is shared between the faces, never the push itself.
Behind a stalled band&#39;s separation point the lee pressure goes flat at the wake&#39;s base pressure and
the lee face carries 40% of the Δcp there [E] (a plate square to the flow: front cp ≈ +0.8, base
≈ −0.4). The lee share is Σ q·A·(−cp_lee) / Σ q·A·Δcp over the 12 panels of every band; normal
pressures only (the chordwise leading-edge suction and friction are left out). No share is given when
the net push is under 30% of the two faces&#39; pushes added (a luffing or backed sail). Results, with
Auto-Trim, 45° true, 10 kt: J/80 jib 77%, main 58%; PS37 genoa 77%, main 58%; on a reach (100°)
the headsails reach 68%; over-sheeted at 90° (every band stalled) 40%; eased until luffing about
51%. The 2D Sail skin&#39;s <strong>Pressure on each face</strong> layer and the 3D sail color <strong>Pressure on the
chosen side</strong> use the same split. The 3D field, sampled 5% of the chord off the cloth, does not
resolve the luff peak and gives about an even split at mid-chord (J/80 main at mid-height: lee 113%,
windward 84% of the free wind, cp −0.28 and +0.29), so the share rests on the model loading.</p>
<p><strong>Sail skin</strong> (<code>src/analysis/sailSkin.ts</code>) samples the 3D field just off each face (5% of the
chord) on a 22 × 24 grid. That gives the speed ratio, turbulence, separation, and the flow direction
along the cloth for particles and flow lines. The pressure, drive and heel color layers use the
model loading instead: field samples that close to the vortex lattice are noisy, while the model
loading is smooth and adds up to the forces the boat feels.</p>
<p><strong>Force arrows in 3D</strong> (<code>forceVectors</code> in <code>src/scene/sailVectors.ts</code>) interpolate the same panel
pressures between bands (by height) and between panels (along the chord) onto a 24 × 16 grid per
sail. Arrow length ∝ √pressure, color = the share of the push that points forward.</p>
<p>What it teaches: the cloth pushes along its own normal. Upwind the luff&#39;s normal tilts forward, so
the front of the sail drives the boat and the back mostly heels it, or even pulls it back. That is
why entry shape and twist matter so much, and why easing onto a reach (rotating every normal
forward) turns sideways force into drive.</p>
<p><strong>Keel and rudder</strong> (<code>src/analysis/foilLoading.ts</code>) get the same treatment. The model&#39;s lumped foil
lift (calibrated against tank data, unchanged) is spread:</p>
<ul>
<li><strong>spanwise</strong> by Schrenk&#39;s lifting-line approximation: the average of the planform&#39;s chord shape
and the elliptic loading, full at the root (end-plated by the hull) and falling toward the tip;</li>
<li><strong>chordwise</strong> by thin-airfoil theory for a symmetric foil at its angle of attack, flattened behind
separation when stalled.</li>
</ul>
<p>The 3D water field carries that spanwise circulation as rows with a <strong>trailing vortex sheet</strong>
shed along the span. A rigid-lid image across the hull plane closes the root and leaves the tip
vortex. With <strong>Push on each patch (both sides together)</strong> on, the
keel and rudder show their own arrows on their own scale (water pressures are hundreds of times the
air&#39;s): teal resists leeway, and a red tint means the push leans aft, as on a rudder carrying helm
(a brake). Tests check that the strips add up to the model&#39;s lift, that each strip&#39;s panels add up
to its own lift, and that the leading-edge peak is there.</p>
<p>Limitations: chordwise shape from 2D thin-airfoil theory (no thickness, no mast wake, no 3D
spanwise flow within a band); the separation plateau is a fixed shape [E]; the 50/50 face split
is the linear-theory value.</p>
`}],words:1266},{id:`5.20`,num:`5.20`,title:`Drills: how the crew-overboard drill decides`,blocks:[{html:`<p>The drills (<code>src/drills/mob.ts</code>, run by <code>runDrill.ts</code>) give orders and let the model sail them, so
the boat&#39;s speed, turning, coasting and stopping are its own physics. The user-level steps are in
2.21 and <a href="#guide=2.20" data-guide="2.20">2.20</a>; this section is how the drill decides when to act.</p>
<p>Each step ends on a condition read from the model&#39;s state: &quot;beam reach reached&quot;, &quot;six lengths
out&quot;, &quot;tack complete&quot; and so on. Three judgments a helmsman makes by eye are computed instead.</p>
<p><strong>When to turn up for the final approach.</strong> Turning from a run up to a close reach takes most of
two boat lengths at speed, so &quot;turn when they bear a close reach&quot; is too late. The drill
integrates the turn ahead, at a realistic turn rate and a slowing speed. It starts the turn when,
coming out of it, the person will bear 46–68° off the wind with at least 1.8 lengths of room to
slow. For the Quick-Stop the same prediction runs through the jibe, so the jibe starts while the
boat is still well upwind of the spot where it ends.</p>
<p><strong>Getting below them</strong> (Figure-8, or after a miss). The drill steers for a point four lengths
downwind of the person on a 55° approach line, between a reach and a run, until that turn window
opens.</p>
<p><strong>Speed and stopping.</strong> The sheets are the throttle. Auto-Trim trims for the course, then the
drill eases toward a target speed set by how far the boat will coast. With drag ≈ c·v², where c is
read from the model&#39;s drag at that moment, slowing from v to v₁ takes a distance (m/c)·ln(v/v₁).
So the speed the boat may still have with d to go is</p>
<pre><code>v_max(d) = v₁ · e^(c·d/m)            v₁ ≈ walking pace
</code></pre>
<p>A heavy boat (large m/c) must be much slower at the same distance. For the last couple of
lengths the drill <strong>shoots up</strong> toward the wind: head to wind, windage and flogging act straight
aft, the strongest brake available. The brake starts earlier the heavier and faster the boat is.</p>
<p><strong>Other rules.</strong></p>
<ul>
<li>Bearing away under main alone with the jib let fly, the boat wants to round up, so the drill
eases the main in proportion to how far it still has to turn.</li>
<li>The boat counts as alongside within 0.75 of a boat length, with the person beside the boat
rather than dead ahead.</li>
<li>If an approach can&#39;t fetch (the person ends up dead upwind) or overshoots, the drill goes round
again the Figure-8 way: reach off, tack, get below, approach.</li>
<li>With a roller headsail, the furl option takes about 6 s plus 0.2 s per m² of sail after the
tack. A cutter&#39;s hank-on staysail stays up.</li>
</ul>
<p><strong>Results.</strong> The drill gets back to the person in every combination checked (five boats;
close-hauled, reaching and running starts; 6, 12 and 20 kt). Typical times are 60–110 s for the
Figure-8 and 45–130 s for the Quick-Stop.</p>
<p class="callout callout-limit"><strong>Model limit:</strong> the drill arrives alongside at about 2–3 kt, faster than the 1–2 kt a good crew
manages, and a heavy boat then creeps on for a length or two. The crew doesn&#39;t back the main or
push the boom out to brake, timing is idealized, and the person doesn&#39;t drift with windage. Teach
the approach geometry and the coasting distance, not the arrival speed.</p>
<p><strong>Heave-to drill.</strong> The drill tacks with the jib sheet made fast, eases the main and lashes the
helm 10° toward the wind (<code>LASH_HELM_DEG</code>, <a href="#guide=5.15" data-guide="5.15">5.15</a>). The model&#39;s boat then lies further off the
wind and moves faster than a real boat hove to (<a href="#guide=6.5" data-guide="6.5">6.5</a>).</p>
`}],words:608},{id:`5.21`,num:`5.21`,title:`Compare: the fair start and the settling check`,blocks:[{html:`<p>Compare (<code>src/compare/</code>, one lazy chunk) sails two or three boats on one clock, and has to make
sure a difference it shows is a result, not a transient. The user-level description is in <a href="#guide=1.14" data-guide="1.14">1.14</a>.
Each boat runs exactly the model it runs alone; only the start, the crew and the settling check
are Compare&#39;s own.</p>
<p><strong>The fair start</strong> (<code>settle.ts</code>, <code>settleWorker.ts</code>). Each boat is settled with <code>solveSteady</code>
(<a href="#guide=5.13" data-guide="5.13">5.13</a>) at the shared conditions with the puffs taken out, Auto-Trim&#39;s depower level carried over,
and the clock and position at zero. The solves run in a web worker, because each takes 0.1–2 s and
a fleet needs up to three. Results are cached by boat and inputs.</p>
<p><strong>The crew rule</strong> (<code>crewRule.ts</code>). Where each crew sits depends on the wind&#39;s strength and the
boat&#39;s own true wind angle: hike = wind factor × angle factor. The wind factor is 0 up to 6 kt
true (in light air a crew sits inboard; sitting to leeward, which the model can&#39;t represent, counts
as inboard) and rises smoothly to 1 at 10 kt. The angle factor is 1 below a cut-off and 0 from 10°
past it, with a smoothstep between; the cut-off is 75° up to 8 kt and moves aft smoothly to 110°
from 14 kt (about 100° at 12 kt), because in a breeze a crew stays on the rail on a beam reach.
So in 12 kt a crew is fully out close-hauled and on a beam reach and in the boat on a run; in 6 kt
it is inboard on every course. The rule reads the mean wind, not each puff, and holds no boat data.
The crew moves at most half the way across per second, whether the course or the wind changed. Without the rule, a light boat lost the crew weight it depends on far more than a
heavy one, and the comparison taught a false lesson. Moving the controlled boat&#39;s crew slider
takes that boat off the rule.</p>
<p><strong>The settling check</strong> (<code>fleetSim.ts</code>, <code>boatSteady</code>). After any change the fleet is marked
unsteady. Every 0.25 s each boat&#39;s speed, heel and heading are sampled. A boat is steady when the
mean of the second half of a window matches the first half:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Quantity</th>
<th>Tolerance</th>
</tr>
</thead>
<tbody><tr>
<td>Window</td>
<td>8 s; with puffs, one puff period, 8–20 s</td>
</tr>
<tr>
<td>STW</td>
<td>1% (at least 0.005 m/s), plus 0.35 × the puff ratio × STW</td>
</tr>
<tr>
<td>Heel</td>
<td>1° × (1 + 10 × the puff ratio)</td>
</tr>
<tr>
<td>Heading</td>
<td>3° plus the puffs&#39; shift</td>
</tr>
</tbody></table></div>
<p>The puff ratio is the gust amplitude divided by the wind speed. The fleet is comparable once a
full window has passed since the change and every boat is steady.</p>
<p><strong>Trust badges and cautions</strong> (<code>calibration.ts</code>, <code>cautions.ts</code>). A boat with a rating-certificate
polar is <strong>ORC-checked</strong> if its worst validation bias is within the ±3% gate (<a href="#guide=7.3" data-guide="7.3">7.3</a>), and <strong>Rough</strong>
otherwise. A boat without one (estimates and supplied polars don&#39;t count) is <strong>Uncalibrated</strong>.
Cautions are raised for:</p>
<ul>
<li>a spinnaker below 120° true in 18 kt or more (broach states);</li>
<li>reaching (70–130°) in 20 kt or more (no planing drag);</li>
<li>waves (who loses more in a seaway isn&#39;t checked);</li>
<li>a spinnaker against white sails more than 100° off the wind (not like for like).</li>
</ul>
<p><code>VITE_FEATURE_COMPARE=off</code> leaves Compare out of the build entirely. Every edit outside
<code>src/compare/</code> carries a <code>// compare-hook</code> comment (docs/COMPARE_DESIGN.md).</p>
`}],words:575}];export{e as default};