var e=[{id:`3`,num:``,title:`About this part`,intro:!0,blocks:[{html:`<p>This part explains the forces behind Part 2. Most topics follow the same pattern:</p>
<ul>
<li><strong>The idea</strong>: a plain-language picture, no equations.</li>
<li><strong>Precisely</strong>: the version the model computes, in one short block. The full formulas are in
Part 5.</li>
<li><strong>Worked example</strong>: the tool&#39;s own numbers, so you can check them on screen.</li>
<li><strong>In the tool</strong>: where to see it.</li>
<li><strong>Common mistake</strong>: the misconception the topic most often runs into.</li>
</ul>
<p><strong>How it builds.</strong> 3.0 shows the whole boat in one picture. 3.1–3.5 follow the air: the wind you feel, the force it makes, stall and drag. 3.6–3.10 follow the water: heel, keel, balance, hull and waves. 3.11–3.13 put the two together: what heel
costs, why a boat can sail upwind, and what changes off the wind. None of these needs an explanation of <em>why</em> a sail lifts.</p>
<p>3.14–3.17 are <strong>Explore-level theory</strong>, beyond a normal sailing course: circulation, the slot, the whole sail in 3D, and the sail as cloth. They match the <strong>Explore</strong> setting of the <strong>Simple · Advanced · Explore</strong> switch. 3.18 is about size.</p>
<p><strong>Three kinds of statement</strong> appear in these pages, and they are not equally solid. <em>Theory</em> is geometry or established physics (the wind triangle, the course theorem, circulation). <em>Measured</em> means tank, tunnel or full-scale data, and has a source. <em>The model</em> means
this tool&#39;s own number, tuned to match whole boats.</p>
<p><strong>One reference boat.</strong> Unless it says otherwise, a worked example is a J/80 close-hauled at 45° in 10 kt, crew hiking, flat water, Auto-Trim on: the same boat Learn uses. She does 5.87 kt, heels 12° and makes 4.1° of leeway. Let a live boat settle for
10–20 seconds and you should see the same values within a few hundredths of a knot or tenths of a degree.</p>
`}],words:300},{id:`3.0`,num:`3.0`,title:`The whole boat in one picture`,blocks:[{html:`<p class="callout callout-short"><strong>In short:</strong> a sailboat is two wings, one in the air and one in the water, joined by a hull. When she sails steadily, every push on her is matched by an
equal push the other way.</p>
`},{fig:`whole-boat`,alt:`A J/80 from above and from astern, with the sail force, keel force, hull drag, weight and buoyancy drawn as arrows`,caption:`The reference boat of this part: a J/80 close-hauled at 45° in 10 kt, crew hiking, flat water. Left, from above: the forces that drive and slide her. Right, from astern: the forces that heel her and hold her up. The forces with numbers are drawn to scale from the model; weight and buoyancy are not.`,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 385" font-family="system-ui, 'Segoe UI', Roboto, sans-serif"><title>The four balances on a sailing boat</title><text x="165" y="24" text-anchor="middle" fill="var(--text,#1b2430)" font-size="16" font-weight="600">From above</text><g transform="translate(165 205) rotate(0) scale(3.6)"><path d="M0,-24 C10,-10 11,8 7,21 L-7,21 C-11,8 -10,-10 0,-24 Z" stroke="var(--text-muted,#5b6776)" stroke-width="0.7905694150420949" fill="var(--hull,#e9e4d8)" stroke-linejoin="round" stroke-linecap="round"/></g><line x1="292" y1="55" x2="270.7" y2="96.9" stroke="var(--c-aw,#e69f00)" stroke-width="4"/><polygon points="264.8,108.5 265.5,93.1 276.8,98.9" fill="var(--c-aw,#e69f00)"/><text x="306" y="46" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="14">Wind</text><text x="306" y="63" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="14">you feel</text><line x1="148" y1="195" x2="148" y2="173.3" stroke="var(--c-drive,#009e73)" stroke-width="4"/><polygon points="148,160.3 154.3,174.3 141.7,174.3" fill="var(--c-drive,#009e73)"/><line x1="148" y1="195" x2="51.4" y2="195" stroke="var(--c-heel,#d55e00)" stroke-width="4"/><polygon points="38.4,195 52.4,188.7 52.4,201.3" fill="var(--c-heel,#d55e00)"/><text x="140" y="166.3" text-anchor="end" fill="var(--c-drive,#009e73)" font-size="15" font-weight="600">Drive 408 N</text><text x="6" y="183" text-anchor="start" fill="var(--c-heel,#d55e00)" font-size="15" font-weight="600">Side 1,289 N</text><line x1="165" y1="222" x2="261.6" y2="222" stroke="var(--c-tw,#0072b2)" stroke-width="4"/><polygon points="274.6,222 260.6,228.3 260.6,215.7" fill="var(--c-tw,#0072b2)"/><line x1="165" y1="222" x2="165" y2="243.7" stroke="var(--c-tw,#0072b2)" stroke-width="4"/><polygon points="165,256.7 158.7,242.7 171.3,242.7" fill="var(--c-tw,#0072b2)"/><text x="206" y="246" text-anchor="start" fill="var(--c-tw,#0072b2)" font-size="15" font-weight="600">Keel, rudder, hull</text><text x="180" y="302.7" text-anchor="start" fill="var(--c-tw,#0072b2)" font-size="15" font-weight="600">Drag</text><line x1="365" y1="10" x2="365" y2="375" stroke="var(--border,#d5dbe2)" stroke-width="1.5"/><text x="535" y="24" text-anchor="middle" fill="var(--text,#1b2430)" font-size="16" font-weight="600">From astern</text><line x1="380" y1="262" x2="690" y2="262" stroke="var(--c-tw,#0072b2)" stroke-width="1.5"/><g transform="translate(535 262) rotate(-11.9)"><path d="M-52,-26 L52,-26 C50,6 26,22 0,22 C-26,22 -50,6 -52,-26 Z" stroke="var(--text-muted,#5b6776)" stroke-width="1.5" fill="var(--hull,#e9e4d8)" stroke-linejoin="round" stroke-linecap="round"/><path d="M-5,20 L5,20 L4,72 L-4,72 Z" stroke="var(--text-muted,#5b6776)" stroke-width="1.5" fill="var(--hull,#e9e4d8)" stroke-linejoin="round" stroke-linecap="round"/><line x1="0" y1="-26" x2="0" y2="-205" stroke="var(--text,#1b2430)" stroke-width="4"/><path d="M0,-198 C-26,-140 -30,-80 -24,-44 L0,-38" stroke="var(--text-muted,#5b6776)" stroke-width="1.5" fill="var(--text-muted,#5b6776)" fill-opacity="0.16" stroke-linejoin="round" stroke-linecap="round"/><line x1="0" y1="-130" x2="-97.2" y2="-130" stroke="var(--c-heel,#d55e00)" stroke-width="4"/><polygon points="-110.2,-130 -96.2,-136.3 -96.2,-123.7" fill="var(--c-heel,#d55e00)"/><line x1="0" y1="42" x2="97.2" y2="42" stroke="var(--c-tw,#0072b2)" stroke-width="4"/><polygon points="110.2,42 96.2,48.3 96.2,35.7" fill="var(--c-tw,#0072b2)"/></g><text x="395" y="88" text-anchor="start" fill="var(--c-heel,#d55e00)" font-size="15" font-weight="600">1,297 N</text><text x="612" y="345" text-anchor="start" fill="var(--c-tw,#0072b2)" font-size="15" font-weight="600">Water</text><line x1="516" y1="330" x2="516" y2="291" stroke="var(--c-tw,#0072b2)" stroke-width="4"/><polygon points="516,278 522.3,292 509.7,292" fill="var(--c-tw,#0072b2)"/><text x="506" y="326" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">Buoyancy</text><line x1="552" y1="190" x2="552" y2="231" stroke="var(--text,#1b2430)" stroke-width="4"/><polygon points="552,244 545.7,230 558.3,230" fill="var(--text,#1b2430)"/><text x="562" y="206" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="14">Weight</text><text x="562" y="223" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="14">and crew</text><text x="535" y="372" text-anchor="middle" fill="var(--text,#1b2430)" font-size="16">Heel 12°</text><text x="165" y="372" text-anchor="middle" fill="var(--text,#1b2430)" font-size="16">5.9 kt, leeway 4°</text></svg>
`},{html:`<p><strong>Four balances.</strong> Everything in Part 3 is one of these:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Balance</th>
<th>What pushes</th>
<th>What pushes back</th>
<th>If it&#39;s upset</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Fore and aft</strong></td>
<td>Drive from the sails</td>
<td>Drag of the hull, keel and rudder</td>
<td>She speeds up or slows</td>
<td>3.3, 3.9</td>
</tr>
<tr>
<td><strong>Sideways</strong></td>
<td>Side force from the sails</td>
<td>Keel, rudder and hull</td>
<td>She slides until the keel bites: <strong>leeway</strong></td>
<td>3.7</td>
</tr>
<tr>
<td><strong>Rolling</strong></td>
<td>Sails pushing high, keel pushing low</td>
<td>Hull shape, ballast and crew</td>
<td>She <strong>heels</strong></td>
<td>3.6</td>
</tr>
<tr>
<td><strong>Turning</strong></td>
<td>Sail force and water force out of line</td>
<td>The rudder</td>
<td><strong>Weather</strong> or <strong>lee helm</strong></td>
<td>3.8</td>
</tr>
</tbody></table></div>
<p>They are tied together. A gust adds side force; she heels; heel takes away drive and adds helm; the rudder drags; she slows; the keel needs more leeway. That chain
is why one trim change is felt everywhere, and why 3.11 collects the whole bill for heel.</p>
<p><strong>Why there have to be two wings.</strong> A leaf on a river can&#39;t sail, because it moves with the water. A balloon can&#39;t either, because it moves with the air. A boat touches
both, and it lives off the <em>difference</em> between them. Take away the keel and she blows sideways. If wind and current move together, there is no wind over the water,
and no trim will make her go.</p>
<p><strong>The one formula to know.</strong> Every force on a sail, keel or rudder is</p>
<pre><code>force = q · area · C          with  q = ½ · density · speed²
</code></pre>
<ul>
<li><strong>q</strong> is the <strong>dynamic pressure</strong>: how hard the moving air or water can push. Double the speed and it is four times as big.</li>
<li><strong>C</strong> is a number, usually between 0 and 2, that says how well the shape and angle use that pressure. Lift and drag each have one: C_L and C_D.</li>
</ul>
<p>For the reference boat, q in the air is about 34 Pa and in the water about 4,700 Pa: <strong>135 times</strong> as much, because water is so much denser. That is how a keel of about 1 m²
holds up 35 m² of sail.</p>
<p><strong>The other number that matters: scale.</strong> The <strong>Reynolds number</strong> compares a flow&#39;s momentum with its stickiness. For the sails and for the keel of this boat it is
about 1 to 2 million, so nearly the same kind of flow in both. A small wind-tunnel model may be ten times lower. On a deeply curved sail the flow can then separate
in a different place, so model tests of spinnakers need care (<a href="#" class="guide-cite" data-ref="sa-39">SA-39</a>).</p>
`},{sim:`reference-boat`},{html:`<p><em>Learn it step by step in Learn chapters <a href="#" data-chapter="1">1</a> and <a href="#" data-chapter="9">9</a>.</em></p>
`}],words:466},{id:`3.1`,num:`3.1`,title:`Apparent wind`,blocks:[{html:`<p><strong>The idea.</strong> A moving boat makes its own wind, equal and opposite to its motion. Ride a bicycle on
a still day and you feel a headwind at your own speed. The sails feel the sum of the true wind and
that boat-motion wind: the <strong>apparent wind</strong>. Upwind the two add, so the apparent wind is stronger
and further forward than the true wind. Downwind they subtract, so a boat running at 6 kt in 12 kt
of true wind feels only about 6 kt.</p>
<p>The model includes two less obvious effects:</p>
<ul>
<li><strong>Heel.</strong> When the boat heels, the sails lean over. Only the part of the wind blowing <em>across</em>
the boat is reduced by the lean; the part along the boat isn&#39;t. So heel narrows the apparent wind
angle the sails feel, and weakens it. That reduces both drive and heeling force: heel takes away
some of the force that caused it.</li>
<li><strong>Leeway.</strong> The boat slides slightly sideways, so its motion isn&#39;t exactly along its centerline.
The sideways slide eats into the cross-wind.</li>
</ul>
<p><strong>Precisely</strong> (following the ORC velocity prediction program): with true wind speed V at angle β,
boat speed u, heel φ and leeway λ,</p>
<pre><code>along  = V·cos β + u·cos λ
cross  = (V·sin β − side·u·sin λ)·cos φ        side = +1 starboard tack, −1 port
AWA    = atan2(cross, along)
AWS    = √(along² + cross²)
</code></pre>
<p>The true wind here is the wind over the water at the height in question (<a href="#guide=3.2" data-guide="3.2">3.2</a>), with any current
taken out (<a href="#guide=2.22" data-guide="2.22">2.22</a>).</p>
<p><strong>Worked example: the reference J/80, 10 kt true at 45°.</strong> The boat settles at 5.87 kt with 4.1° of leeway and 11.9° of heel. At
the masthead (11.4 m) the true wind is 10 × (11.43/10)^0.11 ≈ 10.15 kt. Then</p>
<pre><code>along = 10.15·cos 45° + 5.87·cos 4.1°               = 7.18 + 5.85   = 13.03 kt
cross = (10.15·sin 45° − 5.87·sin 4.1°)·cos 11.9°   = (7.18 − 0.42)·0.979 = 6.61 kt
AWS   = √(13.03² + 6.61²) ≈ 14.6 kt
AWA   = atan(6.61 / 13.03) ≈ 26.9°
</code></pre>
<p>The <strong>Data</strong> tab shows 14.6 kt and 27.0° at the masthead; the extra 0.1° is the default veer with height (<a href="#guide=3.2" data-guide="3.2">3.2</a>). The sails feel 46% more
wind than is blowing, from 18° further forward. Lower down, the true wind is weaker but the boat speed is the same, so the apparent wind is
narrower still: about 23° at the jib&#39;s lowest band. That is why the foot of the sail is sheeted closer than the head.</p>
`},{lab:`trim-puffs/puff-wind`},{html:`<p class="callout callout-tool"><strong>In the tool:</strong> the plan view&#39;s three arrows (true wind, boat-motion wind, apparent wind); in 3D,
the same triangle at the mast. Slow the boat by trimming badly and watch the apparent-wind arrow
swing aft.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;the apparent wind is just the wind I feel, so it&#39;s the same thing as the wind.&quot;
It is the wind you <em>feel</em>, but not the wind that&#39;s <em>blowing</em>. Close-hauled it exaggerates both the
strength and the direction of the wind; running, it hides both. Sailors who judge the breeze on a
run and then round up to a beat are routinely surprised.</p>
`},{lab:`forces/wind-triangle`},{html:`<p><em>Learn it step by step in Learn chapters <a href="#" data-chapter="6">6</a> and <a href="#" data-chapter="17">17</a>.</em></p>
`}],words:538},{id:`3.2`,num:`3.2`,title:`Wind with height: gradient and veer`,blocks:[{html:`<p><strong>The idea.</strong> Friction with the sea surface slows the wind near the water. The speed rises with
height, quickly near the surface and slowly higher up. Because the boat&#39;s own speed is the same at
every height, the apparent wind widens and strengthens aloft. That is the physical reason for
twist (<a href="#guide=2.6" data-guide="2.6">2.6</a>).</p>
<p><strong>Precisely.</strong> The tool uses the power-law profile from wind engineering, referenced to 10 m as
weather reports are:</p>
<pre><code>V(z) = V₁₀ · (z / 10)^α          z floored at 0.5 m
</code></pre>
<p>The default α = 0.11 is the open-sea, near-neutral value (Hsu, Meindl &amp; Gilhousen 1994: 0.11 ±
0.03; the NOAA buoy network uses the same exponent to adjust anemometer heights). Over the height
of a keelboat rig it agrees within about 2% with the ORC log-law profile. Stable air (warm air over
cold water) can push α to 0.2–0.3; unstable air brings it down to about 0.05–0.07. Each sail is
worked out in five height bands, and each band sees the wind at its own heeled height. A heeled
masthead is lower, so it sees slightly less wind.</p>
`},{fig:`wind-with-height`,alt:`Apparent-wind triangles at the boom, mid-height and masthead of a J/80 in 10 knots`,caption:`The same boat speed at three heights, and a true wind that grows. The wind the sail feels swings aft as you climb.`,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 270" font-family="system-ui, 'Segoe UI', Roboto, sans-serif"><title>Apparent wind at three heights</title><line x1="134.5" y1="148.9" x2="139.2" y2="214" stroke="var(--text-muted,#5b6776)" stroke-width="3"/><polygon points="140,225 133.8,213.4 144.5,212.6" fill="var(--text-muted,#5b6776)"/><line x1="212.7" y1="66.7" x2="144.1" y2="138.9" stroke="var(--c-tw,#0072b2)" stroke-width="3"/><polygon points="136.5,146.9 140.9,134.4 148.7,141.9" fill="var(--c-tw,#0072b2)"/><line x1="216.7" y1="69.7" x2="150.5" y2="211.2" stroke="var(--c-aw,#e69f00)" stroke-width="4"/><polygon points="145,223 145.2,207.6 156.6,213" fill="var(--c-aw,#e69f00)"/><text x="10" y="28" text-anchor="start" fill="var(--text,#1b2430)" font-size="16" font-weight="600">Boom</text><text x="10" y="48" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="14">2.9 m up</text><text x="10" y="82" text-anchor="start" fill="var(--c-tw,#0072b2)" font-size="15">True 8.7 kt</text><text x="10" y="103" text-anchor="start" fill="var(--text,#1b2430)" font-size="15">Felt 13.4 kt</text><text x="10" y="124" text-anchor="start" fill="var(--text,#1b2430)" font-size="15" font-weight="600">at 24.2°</text><text x="128" y="195" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="13">from her speed</text><line x1="374.5" y1="148.9" x2="379.2" y2="214" stroke="var(--text-muted,#5b6776)" stroke-width="3"/><polygon points="380,225 373.8,213.4 384.5,212.6" fill="var(--text-muted,#5b6776)"/><line x1="461.3" y1="60" x2="384.2" y2="139" stroke="var(--c-tw,#0072b2)" stroke-width="3"/><polygon points="376.5,146.9 381,134.5 388.8,142" fill="var(--c-tw,#0072b2)"/><line x1="465.3" y1="63" x2="390.8" y2="211.4" stroke="var(--c-aw,#e69f00)" stroke-width="4"/><polygon points="385,223 385.6,207.7 396.9,213.3" fill="var(--c-aw,#e69f00)"/><text x="250" y="28" text-anchor="start" fill="var(--text,#1b2430)" font-size="16" font-weight="600">Mid-height</text><text x="250" y="48" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="14">6.6 m up</text><text x="250" y="82" text-anchor="start" fill="var(--c-tw,#0072b2)" font-size="15">True 9.6 kt</text><text x="250" y="103" text-anchor="start" fill="var(--text,#1b2430)" font-size="15">Felt 14.1 kt</text><text x="250" y="124" text-anchor="start" fill="var(--text,#1b2430)" font-size="15" font-weight="600">at 25.7°</text><text x="368" y="195" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="13">from her speed</text><line x1="614.5" y1="148.9" x2="619.2" y2="214" stroke="var(--text-muted,#5b6776)" stroke-width="3"/><polygon points="620,225 613.8,213.4 624.5,212.6" fill="var(--text-muted,#5b6776)"/><line x1="708.3" y1="56" x2="624.3" y2="139.1" stroke="var(--c-tw,#0072b2)" stroke-width="3"/><polygon points="616.5,146.9 621.2,134.6 628.8,142.3" fill="var(--c-tw,#0072b2)"/><line x1="712.3" y1="59" x2="631.1" y2="211.5" stroke="var(--c-aw,#e69f00)" stroke-width="4"/><polygon points="625,223 626,207.7 637.1,213.6" fill="var(--c-aw,#e69f00)"/><text x="490" y="28" text-anchor="start" fill="var(--text,#1b2430)" font-size="16" font-weight="600">Masthead</text><text x="490" y="48" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="14">11.4 m up</text><text x="490" y="82" text-anchor="start" fill="var(--c-tw,#0072b2)" font-size="15">True 10.1 kt</text><text x="490" y="103" text-anchor="start" fill="var(--text,#1b2430)" font-size="15">Felt 14.6 kt</text><text x="490" y="124" text-anchor="start" fill="var(--text,#1b2430)" font-size="15" font-weight="600">at 27.1°</text><text x="608" y="195" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="13">from her speed</text><text x="360" y="260" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="13">Gradient, veer, leeway and heel included, as in 3.1</text></svg>
`},{html:`<p><strong>Worked example.</strong> For a 10 kt forecast wind: 8.4 kt at 2 m (the J/80&#39;s boom), 9.3 kt at 5 m,
10.15 kt at the J/80&#39;s masthead, and 10.5 kt at the J/109&#39;s (16.3 m). With the J/80 close-hauled
at 45°, that makes the apparent wind about 3° wider at the head of the jib than at its foot (26° against 23°).</p>
<p class="callout callout-tool"><strong>In the tool:</strong> at <strong>Advanced</strong>, move <strong>Wind gradient α</strong> from 0 to 0.2; the dashed target chords
in <strong>Sail shape by height</strong> fan out. In the Model Lab, switch off <strong>Wind increases with height</strong>.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;twist is a sign of sloppy trim&quot;. Some twist is right, because the wind itself
is twisted. The opposite mistake, &quot;more twist is always safer&quot;, ignores that the top of the sail
then works at too small an angle, and the windward head telltale lifts.</p>
<h4>Veer with height, and why puffs veer</h4>
<p><strong>The idea.</strong> The wind turns as well as strengthening with height. Friction with the sea slows the
surface wind, and the slower wind is also turned. In the northern hemisphere the surface wind is
<strong>backed</strong> (turned anticlockwise) against the wind aloft. So going up, the wind <strong>veers</strong> (turns
clockwise). In the southern hemisphere it backs. Across a rig the turn is small in a steady breeze,
and larger in light, stable air: evenings, or warm air over cold water.</p>
<p><strong>Why it matters for trim.</strong> With veer, the two tacks are no longer mirror images. In the northern
hemisphere:</p>
<ul>
<li>On <strong>starboard tack</strong>, the head of the sail is <em>lifted</em>: the wind there comes from further aft.
It wants a little more twist.</li>
<li>On <strong>port tack</strong>, the head is <em>headed</em> and wants less twist, or the top telltales lift first.</li>
</ul>
<p>Racers notice that one tack &quot;points&quot; differently at the top of the rig, and set up the twist
differently on each tack.</p>
<p><strong>Puffs veer, lulls back.</strong> A puff is air brought down from higher up, where the wind is stronger
and veered. So in the northern hemisphere puffs arrive veered and lulls are backed. The classic
tactic follows: on starboard tack a puff is also a lift; on port tack it&#39;s a header.</p>
<p><strong>Precisely.</strong> The tool turns the true wind by a set amount per 10 m of height above the 10 m
reference (default +2° per 10 m):</p>
<pre><code>TWA(z) = TWA₁₀ + veer · (z − 10) / 10          TWA signed, + for wind from starboard
</code></pre>
<p>Every sail band, the masthead instruments, the sails&#39; effect on each other and Auto-Trim&#39;s twist
targets use the wind at their own height. With gusts on, a full puff arrives veered by up to 8° at the default setting. That size is our estimate, not a measured law, and
neither is the veer across a rig: no source in the library measures it at mast height. The wind gradient α
changes only the speed with height; veer changes only the direction.</p>
<p><strong>Polars ignore veer.</strong> Published polars, including ORC certificates, assume one wind direction at
all heights. The model&#39;s own polar in the <strong>Polar</strong> tab uses your veer setting, so with veer on it
differs slightly between tacks. The checks against the ORC polars run with veer set to 0, to
compare like with like.</p>
<p class="callout callout-tool"><strong>In the tool:</strong> at <strong>Advanced</strong>, set <strong>Veer with height</strong> (rail → <strong>Wind &amp; sea</strong>) to a few
degrees. Sail close-hauled on starboard, then tack, and compare the head&#39;s target chord in <strong>Sail
shape by height</strong> on each tack. Turn on <strong>Gusts</strong> and watch the wind direction swing as each puff
arrives.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;the wind is the same on both tacks.&quot; With veer, the top of the rig sees a
different wind angle on each tack, so the right twist differs too.</p>
`}],words:815},{id:`3.3`,num:`3.3`,title:`Lift, drag, drive and heeling force`,blocks:[{html:`<p><strong>The idea.</strong> A sail&#39;s force is split into <strong>lift</strong>, at right angles to the apparent wind, and
<strong>drag</strong>, along it. Neither points where the boat wants to go. So the force is split again,
relative to the boat, into <strong>drive</strong> (forward) and <strong>heeling force</strong> (sideways). The heeling force
heels the boat and pushes it to leeward.</p>
<p><strong>Total sail force is not drive.</strong> Add lift and drag and you get the sail&#39;s <strong>total force</strong>, F.
Close-hauled, F points mostly <em>sideways</em>. On a J/80 in 10 kt, the heeling part is about 3 times
the drive. Drive is only the small forward part of F. So trimming well means turning F a little
further forward, not just making it bigger.</p>
<p><strong>Where the force acts.</strong> Each sail&#39;s force acts at its <strong>center of effort</strong> (CE). The CE sits
about 40% back along the sail&#39;s chord, at the force-weighted height, so it is out to leeward of the
centerline. The whole rig&#39;s CE is the force-weighted average of the sails&#39; CEs.</p>
<p><strong>Precisely:</strong> for each height band of each sail,</p>
<pre><code>q  = ½·ρ_air·AWS²·A_band                 ρ_air = 1.225 kg/m³
L  = q·C_L(α)        D = q·C_D(α)
drive = L·sin|β| − D·cos|β|
heel  = L·cos|β| + D·sin|β|              (normal to the mast, in the heeled plane)
</code></pre>
<p>where β is the local apparent wind angle and α the local angle of attack. Close-hauled (small β),
most of the lift becomes heeling force, and drag directly subtracts from drive. That is why low
drag matters so much upwind. On a reach (β near 90°), lift is almost all drive.</p>
<p><strong>Worked example: the reference J/80, 10 kt, 45°.</strong> Add up the sails height by height and the model has 1,352 N of lift and 125 N of drag:
nearly <strong>11 to 1</strong>. The mast, rigging and hull add windage, which takes another 50 N straight off the drive. The <strong>Data</strong> tab shows what is left:
408 N of drive and 1,297 N of heeling force, with the masthead AWA at 27.0°.</p>
<p>Now look at what each newton buys at that angle:</p>
<ul>
<li>One extra newton of lift adds sin 27° = 0.45 N of drive, and 0.89 N of heeling force.</li>
<li>One extra newton of drag <em>costs</em> cos 27° = 0.89 N of drive.</li>
</ul>
<p>Upwind, a newton of drag hurts about twice as much as a newton of lift helps. On a beam reach (10 kt, 90°) the same J/80 has 565 N of drive and
743 N of heeling force: the balance has swung. Running (12 kt, 170°), the drive is over 4 times the heeling force.</p>
<p>Turn the apparent wind round and see the split change:</p>
`},{lab:`forces/resolve`},{html:`<p class="callout callout-tool"><strong>In the tool:</strong> the plan view and the 3D view draw F (white, &quot;F = D + H&quot;) with its two parts, and
each sail&#39;s own F from its own CE. The view from astern marks each sail&#39;s CE and draws the heeling
force at the rig&#39;s CE, opposite the keel&#39;s lift. The <strong>Data</strong> tab gives the numbers.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;lift pulls the boat forward.&quot; Lift is square to the apparent wind. Upwind,
most of it pushes the boat <em>sideways</em>. The keel cancels the sideways part with an equal side force of its own (<a href="#guide=3.7" data-guide="3.7">3.7</a>). What is left is the small forward part. The boat goes upwind because the ratio of lift to drag is
high, not because lift points forward.</p>
`}],words:568},{id:`3.4`,num:`3.4`,title:`Stall and luffing`,blocks:[{html:`<p><strong>The idea.</strong> A sail works over a limited range of angle of attack:</p>
<ul>
<li><strong>Too small</strong>, and the sail can&#39;t hold its shape. The luff backs and the sail flogs: lift collapses and drag stays. A soft sail backs well before a rigid curved
plate would, because it needs pressure on its windward side to hold its curve.</li>
<li><strong>In range</strong>, lift rises nearly in proportion to the angle.</li>
<li><strong>Too large</strong>, and the flow can no longer follow the lee side. The sail <strong>stalls</strong>: lift stops rising and drag jumps.</li>
</ul>
<p>A deeper sail makes more maximum lift, and a flatter sail less, which is why flattening depowers. Draft aft gives more lift at a given angle but stalls earlier. Draft forward
gives a wider, more forgiving groove.</p>
`},{fig:`stall-two-fronts`,alt:`One sail section at three angles, showing the bubble behind the luff growing back and the separated air at the leech growing forward`,caption:`Two fronts of stall. A bubble grows back from the sharp luff, and separated air creeps forward from the leech. The luff telltale watches the first; the leech telltale watches the second.`,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 285" font-family="system-ui, 'Segoe UI', Roboto, sans-serif"><title>Two fronts of stall</title><polyline points="22,108 26.8,106.1 31.5,104.4 36.3,102.9 41,101.4 45.7,100.2 50.4,99.1 55,98.1 59.7,97.3 64.3,96.6 68.9,96.1 73.5,95.8 78,95.6 82.6,95.5 87.1,95.6 91.6,95.9 96.1,96.3 100.5,96.8 105,97.5 109.4,98.2 113.8,99 118.2,99.9 122.6,100.9 127,102 131.4,103.1 135.8,104.3 140.1,105.6 144.5,107 148.8,108.4 153.1,109.9 157.4,111.6 161.8,113.2 166,115 170.3,116.9 174.6,118.8 178.9,120.8 183.1,122.9 187.3,125 191.6,127.3 195.8,129.6 200,132" fill="none" stroke="var(--c-tw,#0072b2)" stroke-width="1.5" stroke-linejoin="round"/><polyline points="22,90 26.8,88.1 31.5,86.4 36.3,84.9 41,83.4 45.7,82.2 50.4,81.1 55,80.1 59.7,79.3 64.3,78.6 68.9,78.1 73.5,77.8 78,77.6 82.6,77.5 87.1,77.6 91.6,77.9 96.1,78.3 100.5,78.8 105,79.5 109.4,80.2 113.8,81 118.2,81.9 122.6,82.9 127,84 131.4,85.1 135.8,86.3 140.1,87.6 144.5,89 148.8,90.4 153.1,91.9 157.4,93.6 161.8,95.2 166,97 170.3,98.9 174.6,100.8 178.9,102.8 183.1,104.9 187.3,107 191.6,109.3 195.8,111.6 200,114" fill="none" stroke="var(--c-tw,#0072b2)" stroke-width="1.5" stroke-linejoin="round"/><path d="M22,138 L26.8,136.1 L31.5,134.4 L36.3,132.9 L36.3,132.9 L31.5,124.8 L26.8,126.5 L22,138 Z" stroke="var(--c-aw,#e69f00)" stroke-width="1.5" fill="var(--c-aw,#e69f00)" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><polyline points="22,138 26.8,136.1 31.5,134.4 36.3,132.9 41,131.4 45.7,130.2 50.4,129.1 55,128.1 59.7,127.3 64.3,126.6 68.9,126.1 73.5,125.8 78,125.6 82.6,125.5 87.1,125.6 91.6,125.9 96.1,126.3 100.5,126.8 105,127.5 109.4,128.2 113.8,129 118.2,129.9 122.6,130.9 127,132 131.4,133.1 135.8,134.3 140.1,135.6 144.5,137 148.8,138.4 153.1,139.9 157.4,141.6 161.8,143.2 166,145 170.3,146.9 174.6,148.8 178.9,150.8 183.1,152.9 187.3,155 191.6,157.3 195.8,159.6 200,162" fill="none" stroke="var(--text,#1b2430)" stroke-width="4" stroke-linejoin="round"/><text x="112" y="24" text-anchor="middle" fill="var(--text,#1b2430)" font-size="16" font-weight="600">In the groove</text><text x="112" y="222" text-anchor="middle" fill="var(--text,#1b2430)" font-size="14">A tiny bubble,</text><text x="112" y="241" text-anchor="middle" fill="var(--text,#1b2430)" font-size="14">air follows the sail</text><polyline points="257,96 262.1,94.7 267.2,93.6 272.2,92.7 277.2,91.8 282.2,91.2 287.1,90.7 291.9,90.3 296.8,90.1 301.6,90 306.3,90.1 311,90.4 315.7,90.8 320.3,91.3 324.9,92 329.4,92.9 333.9,93.9 338.4,95 342.8,96.3 347.3,97.6 351.7,99 356,100.5 360.4,102.1 364.7,103.8 369,105.5 373.3,107.3 377.6,109.2 381.8,111.2 386,113.2 390.2,115.3 394.4,117.6 398.6,119.8 402.7,121.1 406.8,122.5 410.9,123.9 415,125.4 419,127 423,128.6 427.1,130.4 431,132.2 435,134.1" fill="none" stroke="var(--c-tw,#0072b2)" stroke-width="1.5" stroke-linejoin="round"/><polyline points="257,78 262.1,76.7 267.2,75.6 272.2,74.7 277.2,73.8 282.2,73.2 287.1,72.7 291.9,72.3 296.8,72.1 301.6,72 306.3,72.1 311,72.4 315.7,72.8 320.3,73.3 324.9,74 329.4,74.9 333.9,75.9 338.4,77 342.8,78.3 347.3,79.6 351.7,81 356,82.5 360.4,84.1 364.7,85.8 369,87.5 373.3,89.3 377.6,91.2 381.8,93.2 386,95.2 390.2,97.3 394.4,99.6 398.6,101.8 402.7,103.1 406.8,104.5 410.9,105.9 415,107.4 419,109 423,110.6 427.1,112.4 431,114.2 435,116.1" fill="none" stroke="var(--c-tw,#0072b2)" stroke-width="1.5" stroke-linejoin="round"/><path d="M257,126 L262.1,124.7 L267.2,123.6 L272.2,122.7 L277.2,121.8 L282.2,121.2 L287.1,120.7 L291.9,120.3 L296.8,120.1 L301.6,120 L306.3,120.1 L311,120.4 L311,120.4 L306.3,115.4 L301.6,111 L296.8,107.5 L291.9,105.1 L287.1,104.1 L282.2,104.6 L277.2,106.6 L272.2,110 L267.2,114.6 L262.1,120 L257,126 Z" stroke="var(--c-aw,#e69f00)" stroke-width="1.5" fill="var(--c-aw,#e69f00)" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M398.6,149.8 L402.7,152.2 L406.8,154.7 L410.9,157.2 L415,159.8 L419,162.5 L423,165.2 L427.1,168.1 L431,171 L435,174 L435,154.8 L431,150.5 L427.1,147.3 L423,145.1 L419,144 L415,143.9 L410.9,144.5 L406.8,145.9 L402.7,147.7 L398.6,149.8 Z" stroke="var(--c-heel,#d55e00)" stroke-width="1.5" fill="var(--c-heel,#d55e00)" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><polyline points="257,126 262.1,124.7 267.2,123.6 272.2,122.7 277.2,121.8 282.2,121.2 287.1,120.7 291.9,120.3 296.8,120.1 301.6,120 306.3,120.1 311,120.4 315.7,120.8 320.3,121.3 324.9,122 329.4,122.9 333.9,123.9 338.4,125 342.8,126.3 347.3,127.6 351.7,129 356,130.5 360.4,132.1 364.7,133.8 369,135.5 373.3,137.3 377.6,139.2 381.8,141.2 386,143.2 390.2,145.3 394.4,147.6 398.6,149.8 402.7,152.2 406.8,154.7 410.9,157.2 415,159.8 419,162.5 423,165.2 427.1,168.1 431,171 435,174" fill="none" stroke="var(--text,#1b2430)" stroke-width="4" stroke-linejoin="round"/><text x="347" y="24" text-anchor="middle" fill="var(--text,#1b2430)" font-size="16" font-weight="600">Starting to stall</text><text x="347" y="222" text-anchor="middle" fill="var(--text,#1b2430)" font-size="14">The bubble grows back,</text><text x="347" y="241" text-anchor="middle" fill="var(--text,#1b2430)" font-size="14">the leech lets go</text><polyline points="492,82 497.5,81.4 502.9,81 508.3,80.8 513.6,80.6 518.9,80.7 524.1,80.9 529.2,81.2 534.2,81.7 539.2,82.3 544.1,83.1 549,84.1 553.8,85.2 558.5,86.4 563.2,87.8 567.8,89.4 572.3,91.1 576.8,92.9 581.2,94.9 585.6,96.9 589.9,99 594.3,100.1 598.6,101.3 602.8,102.6 607,103.9 611.2,105.3 615.4,106.8 619.5,108.4 623.6,110 627.6,111.7 631.7,113.6 635.7,115.4 639.6,117.4 643.5,119.5 647.4,121.6 651.3,123.8 655.1,126.1 658.9,128.4 662.6,130.9 666.3,133.4 670,136" fill="none" stroke="var(--c-tw,#0072b2)" stroke-width="1.5" stroke-linejoin="round"/><polyline points="492,64 497.5,63.4 502.9,63 508.3,62.8 513.6,62.6 518.9,62.7 524.1,62.9 529.2,63.2 534.2,63.7 539.2,64.3 544.1,65.1 549,66.1 553.8,67.2 558.5,68.4 563.2,69.8 567.8,71.4 572.3,73.1 576.8,74.9 581.2,76.9 585.6,78.9 589.9,81 594.3,82.1 598.6,83.3 602.8,84.6 607,85.9 611.2,87.3 615.4,88.8 619.5,90.4 623.6,92 627.6,93.7 631.7,95.6 635.7,97.4 639.6,99.4 643.5,101.5 647.4,103.6 651.3,105.8 655.1,108.1 658.9,110.4 662.6,112.9 666.3,115.4 670,118" fill="none" stroke="var(--c-tw,#0072b2)" stroke-width="1.5" stroke-linejoin="round"/><path d="M492,112 L497.5,111.4 L502.9,111 L508.3,110.8 L513.6,110.6 L518.9,110.7 L524.1,110.9 L529.2,111.2 L534.2,111.7 L539.2,112.3 L544.1,113.1 L549,114.1 L553.8,115.2 L558.5,116.4 L563.2,117.8 L567.8,119.4 L572.3,121.1 L576.8,122.9 L581.2,124.9 L585.6,126.9 L589.9,129 L589.9,129 L585.6,123.3 L581.2,117.8 L576.8,112.5 L572.3,107.6 L567.8,103.1 L563.2,99.2 L558.5,95.9 L553.8,93.3 L549,91.4 L544.1,90.1 L539.2,89.6 L534.2,89.8 L529.2,90.7 L524.1,92.3 L518.9,94.4 L513.6,97.1 L508.3,100.3 L502.9,103.9 L497.5,107.8 L492,112 Z" stroke="var(--c-aw,#e69f00)" stroke-width="1.5" fill="var(--c-aw,#e69f00)" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M589.9,129 L594.3,131.2 L598.6,133.5 L602.8,135.9 L607,138.3 L611.2,140.8 L615.4,143.4 L619.5,146.1 L623.6,148.8 L627.6,151.6 L631.7,154.6 L635.7,157.5 L639.6,160.6 L643.5,163.8 L647.4,167 L651.3,170.3 L655.1,173.7 L658.9,177.1 L662.6,180.7 L666.3,184.3 L670,188 L670,156.6 L666.3,151.8 L662.6,147.3 L658.9,143.3 L655.1,139.7 L651.3,136.4 L647.4,133.6 L643.5,131.2 L639.6,129.2 L635.7,127.6 L631.7,126.3 L627.6,125.4 L623.6,124.8 L619.5,124.5 L615.4,124.5 L611.2,124.8 L607,125.3 L602.8,126 L598.6,126.9 L594.3,127.9 L589.9,129 Z" stroke="var(--c-heel,#d55e00)" stroke-width="1.5" fill="var(--c-heel,#d55e00)" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><polyline points="492,112 497.5,111.4 502.9,111 508.3,110.8 513.6,110.6 518.9,110.7 524.1,110.9 529.2,111.2 534.2,111.7 539.2,112.3 544.1,113.1 549,114.1 553.8,115.2 558.5,116.4 563.2,117.8 567.8,119.4 572.3,121.1 576.8,122.9 581.2,124.9 585.6,126.9 589.9,129 594.3,131.2 598.6,133.5 602.8,135.9 607,138.3 611.2,140.8 615.4,143.4 619.5,146.1 623.6,148.8 627.6,151.6 631.7,154.6 635.7,157.5 639.6,160.6 643.5,163.8 647.4,167 651.3,170.3 655.1,173.7 658.9,177.1 662.6,180.7 666.3,184.3 670,188" fill="none" stroke="var(--text,#1b2430)" stroke-width="4" stroke-linejoin="round"/><text x="582" y="24" text-anchor="middle" fill="var(--text,#1b2430)" font-size="16" font-weight="600">Stalled</text><text x="582" y="222" text-anchor="middle" fill="var(--text,#1b2430)" font-size="14">They meet: the whole</text><text x="582" y="241" text-anchor="middle" fill="var(--text,#1b2430)" font-size="14">lee side has let go</text><rect x="150" y="262" width="16" height="12" fill="var(--c-aw,#e69f00)" fill-opacity="0.5"/><text x="172" y="273" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="14">Bubble from the luff</text><rect x="375" y="262" width="16" height="12" fill="var(--c-heel,#d55e00)" fill-opacity="0.5"/><text x="397" y="273" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="14">Separation from the leech</text></svg>
`},{html:`<p><strong>Stall comes from two places at once.</strong></p>
<ul>
<li><strong>From the luff.</strong> Air can&#39;t turn sharply round a thin front edge, so it lets go there and lands again a little further back. That leaves a <strong>bubble</strong> of swirling air. As the angle grows
the bubble stretches back along the sail. Thin, sharp-nosed sections stall this way, one of three stall types found in early wind-tunnel work
(<a href="#" class="guide-cite" data-ref="ft-28">FT-28</a>). The leeward <strong>luff</strong> telltale reads it.</li>
<li><strong>From the leech.</strong> On a deep sail, the air also tires on its climb toward the leech and separates there first. That patch creeps forward. The <strong>leech</strong> telltale reads it.</li>
</ul>
<p>Which one wins depends on the depth, the shape of the front and the twist. When the two meet, the whole lee side has let go. A mast adds its own bubble behind it, which is why the
front of a main pulls less than the front of a jib, and why some racing masts rotate (<a href="#" class="guide-cite" data-ref="sa-02">SA-02</a>).</p>
<p>Move the angle and watch lift and drag go their separate ways:</p>
`},{lab:`forces/curves`},{html:`<p><strong>Precisely:</strong> the lift curve is described in <a href="#guide=5.7" data-guide="5.7">5.7</a>. Its slope comes from lifting-line theory, and the sail&#39;s depth and draft position set its zero-lift angle and maximum lift. It blends
smoothly into flat-plate behavior past the stall, and into luffing below the luffing angle.</p>
<p><strong>Measured, or tuned?</strong> Milgram&#39;s measurements of thin, highly curved sections (<a href="#" class="guide-cite" data-ref="sa-21">SA-21</a>) are the closest match to one strip of sail. They reach higher lift (about 1.8–2.05 at
12% depth) than the simulator allows (about 1.45). That is on purpose. The simulator&#39;s curve is tuned so that <em>whole boats</em> sail at their measured speeds, and a whole rig never
works perfectly everywhere at once. The wind tunnel (<a href="#guide=1.15" data-guide="1.15">1.15</a>) uses the section measurements directly, so the two can stall the same sail at different angles. After the stall they differ too: in the tunnel
the lift holds and the drag soars, while the simulator lets the lift fall as well (<a href="#guide=4.12d" data-guide="4.12d">4.12d</a>).</p>
<p><strong>Worked example: the J/80 main at its design depth</strong> (12% deep, draft at 45%), close-hauled:</p>
<ul>
<li>the zero-lift angle is about −7° (simple theory says about −13°; air&#39;s friction takes the rest);</li>
<li>the luff backs below about 7° of angle of attack;</li>
<li>the sail stalls at about 16.5°;</li>
<li>the groove, where both telltales stream, is about 10° to 14.5°.</li>
</ul>
<p>With the jib&#39;s help the main&#39;s stall comes later still: about 20° at mid-height at 10 kt, 45°. Flatten the main to 70% of its design depth, and the whole window moves down by about 2° while the
maximum lift falls from 1.45 to about 1.21.</p>
<p>The two edges show in speed. J/80, 10 kt, 45°: at 50% mainsheet the main luffs and the boat does 3.9 kt. At 80% it is in the groove at 5.9 kt. At 100% it is stalled at 5.25 kt.</p>
<p><strong>A sail luffs from the front.</strong> The front backs first while the leech keeps drawing. A main, held by its mast, carries that bubble until nearly half its chord is backed; a headsail on
its stay folds sooner, at under a third (<a href="#guide=5.7" data-guide="5.7">5.7</a>). On a measured yacht&#39;s main, with the front fifth backed, the sail still kept about half its force. That is the bubble a crew uses on purpose in a
breeze (<a href="#guide=2.10" data-guide="2.10">2.10</a>).</p>
<p class="callout callout-tool"><strong>In the tool:</strong> the telltales; the sail tint in 3D (sky-blue flutter for luffing, vermilion for stall); the <strong>Sail shape by height</strong> sections (&quot;bubble 33% of chord&quot;, the backed part dashed); the
flow words, and the status card&#39;s line such as &quot;2/5 stalled&quot;.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;stall is sudden, like an aircraft falling out of the sky.&quot; A sail lets go gradually. A slightly stalled sail can even <em>feel</em> powerful, with plenty of heel and noise, while the
boat goes slower. Believe the telltales, not the feeling.</p>
<p><em>Learn it step by step in Learn chapters <a href="#" data-chapter="4">4</a> and <a href="#" data-chapter="6">6</a>.</em></p>
`}],words:792},{id:`3.5`,num:`3.5`,title:`Induced drag, aspect ratio and the sea as a mirror`,blocks:[{html:`<p><strong>The idea.</strong> A sail loses some efficiency at its ends. At the head, air leaks round from the
high-pressure windward side to the low-pressure lee side. The leak sheds swirling air behind the
sail and tilts the flow the sail sees, so its force leans back. That is <strong>induced drag</strong>. It grows
with the square of the lift. It is smaller for a tall, narrow sail plan (high <strong>aspect ratio</strong>)
than for a short, wide one.</p>
<p>The deck and the water act partly as a mirror. Air can&#39;t leak through the sea, so there is no leak
at the foot, only at the head, as long as the headsail&#39;s foot is close to the deck. The rig then
behaves as if it were taller than it is. That seal is lost when the sails are eased on a reach and
the foot lifts away from the deck.</p>
<p><strong>Precisely.</strong> ORC models this with an <strong>effective height</strong> of about 1.45 times the rig height
close-hauled, falling to 0.80 times once the apparent wind is 80° or more (ORC VPP Documentation
2023, Fig. 5.14). The tool uses the same endpoints:</p>
<pre><code>h_eff = k(AWA)·mast height       k = 1.45 at AWA ≤ 20°, smoothly to 0.80 at AWA ≥ 80°
AR_eff = h_eff² / total set sail area
C_Di = C_L² / (π·AR_eff)
</code></pre>
<p>Why 1.45? A sail sealed to a perfect mirror behaves like half of a sail twice as tall. The mirror doubles the area as well as the height, so the
aspect ratio only doubles, and that is the same as making the real height √2 ≈ 1.41 times taller. ORC&#39;s 1.45 is a little <em>more</em> than this ideal, so it
can&#39;t be read as a measured seal. It is a fitted number, tuned with ORC&#39;s own way of counting height and area. Its use here is the trend: a large bonus
close-hauled that disappears on a reach.</p>
<p><strong>Worked example: J/80.</strong> Close-hauled, AR_eff = (1.45 × 11.43)² / 35.5 ≈ 7.7. At C_L = 1.0 the
induced drag coefficient is 1/(π × 7.7) ≈ 0.041. On a reach (k = 0.8), AR_eff ≈ 2.4, and the same
lift costs 0.135: over three times as much. It matters less there than it sounds, because on a reach
most of a sail&#39;s drag no longer pulls straight against the boat (<a href="#guide=3.3" data-guide="3.3">3.3</a>).</p>
<p class="callout callout-tool"><strong>In the tool:</strong> in 3D, the <strong>Preset: head vortices</strong> button (<strong>Flow → Slice</strong>), and the downwash
far behind the rig in a horizontal slice. The Model Lab has no switch for this effect; it is
always on. In the <strong>Wind tunnel</strong> (<a href="#guide=1.15" data-guide="1.15">1.15</a>), 3D experiments 3 and 4 measure it: what the swirls cost when the lift nearly doubles, and
what closing the gap under the foot is worth.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;a taller rig is faster because there&#39;s more wind up there.&quot; The gradient
helps a little, but the bigger gain is aspect ratio: a tall rig makes the same lift with less
induced drag.</p>
<p>Close the gap under a jib&#39;s foot and see what it is worth:</p>
`},{lab:`finite-span/deck-gap`},{html:`<p><em>Learn it step by step in <a href="#" data-chapter="7">Learn chapter 7</a>.</em></p>
`}],words:526},{id:`3.6`,num:`3.6`,title:`Heel and righting moment`,blocks:[{html:`<p><strong>The idea.</strong> The heeling force acts high on the sails. The keel&#39;s opposing side force acts low,
under the water. Together they make a couple that heels the boat. The lever runs from the sails&#39;
CE down to the underwater <strong>center of lateral resistance</strong> (CLR), not just to the waterline. Using
the waterline alone would underestimate the heeling moment by 10–20% on a deep-keel boat.</p>
<p>The boat resists with its <strong>righting moment</strong>. Its weight acts down through the center of
gravity, and buoyancy acts up through the center of the underwater shape. That center shifts to
leeward as the boat heels. The horizontal distance between the two is the <strong>righting arm</strong>, <strong>GZ</strong>.</p>
<ul>
<li>Beamy boats are stiff at small angles: <strong>form stability</strong>.</li>
<li>Heavy, deep ballast keeps the righting arm positive to large angles: <strong>ballast stability</strong>.</li>
<li>The angle where GZ falls to zero is the <strong>angle of vanishing stability</strong> (AVS).</li>
<li>Crew on the rail add a second righting moment, independent of the hull&#39;s.</li>
</ul>
<p><strong>Precisely</strong> (from ORC stability data):</p>
<pre><code>M_heel = F_heel · (z_CE + 0.43·T)          T = maximum draft
GZ(φ) = GM · sin φ · (1 − (|φ| / AVS)^1.5)
RM_hull = m_lightship · g · GZ(φ)
RM_crew = m_crew · g · [hike · ramp(φ) · (B/2 + 0.3 m) · cos φ − z_crew · sin φ]
</code></pre>
<p>GM comes from the ORC-measured righting moment at 1° of heel. The hull term uses the <strong>lightship</strong>
mass, the mass at which ORC measured it. The GZ shape is a fit anchored on that measurement and the
AVS. Checked against a published ORC GZ table for a 39 ft design, it is within 3% at every angle
from 2° to 120°. No full GZ curve is public for any of the boats in the tool, so this fit is used
for all of them (<a href="#guide=5.9" data-guide="5.9">5.9</a>).</p>
<p>The last term is easy to forget: people sit above the water, so as the boat heels their own height (about 1 m on a J/80) works against her.</p>
`},{fig:`righting`,alt:`Righting moment against heel for the J/80 and the PS37, split into hull and crew`,caption:`Where the stiffness comes from. The light boat leans on her crew; the heavy one on her ballast. Crew shown fully to windward.`,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 370" font-family="system-ui, 'Segoe UI', Roboto, sans-serif"><title>Righting moment against heel</title><line x1="55" y1="280" x2="310" y2="280" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="49" y="285" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">0</text><line x1="55" y1="221.3" x2="310" y2="221.3" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="49" y="226.3" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">3</text><line x1="55" y1="162.5" x2="310" y2="162.5" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="49" y="167.5" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">6</text><line x1="55" y1="103.8" x2="310" y2="103.8" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="49" y="108.8" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">9</text><line x1="55" y1="45" x2="310" y2="45" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="49" y="50" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">12</text><text x="55" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">0</text><text x="118.8" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">10</text><text x="182.5" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">20</text><text x="246.3" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">30</text><text x="310" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">40</text><line x1="55" y1="280" x2="310" y2="280" stroke="var(--text-muted,#5b6776)" stroke-width="1.5"/><text x="182.5" y="320" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="15">Heel, degrees</text><text x="21" y="33" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="15">kN·m</text><text x="310" y="33" text-anchor="end" fill="var(--text,#1b2430)" font-size="16" font-weight="600">J/80</text><polyline points="55,280 61.4,276 67.8,272 74.1,257.5 80.5,232.7 86.9,207.9 93.3,183.3 99.6,158.8 106,144.9 112.4,141.4 118.8,138 125.1,134.7 131.5,131.5 137.9,128.4 144.3,125.4 150.6,122.5 157,119.7 163.4,117 169.8,114.4 176.1,111.9 182.5,109.5 188.9,107.2 195.3,105.1 201.6,103.1 208,101.2 214.4,99.4 220.8,97.7 227.1,96.2 233.5,94.8 239.9,93.5 246.3,92.3 252.6,91.3 259,90.4 265.4,89.6 271.8,89 278.1,88.5 284.5,88.1 290.9,87.8 297.3,87.7 303.6,87.7 310,87.9" fill="none" stroke="var(--c-drive,#009e73)" stroke-width="3" stroke-linejoin="round"/><polyline points="55,280 61.4,274.8 67.8,269.6 74.1,264.5 80.5,259.3 86.9,254.2 93.3,249.2 99.6,244.2 106,239.2 112.4,234.3 118.8,229.5 125.1,224.7 131.5,219.9 137.9,215.3 144.3,210.7 150.6,206.2 157,201.8 163.4,197.4 169.8,193.2 176.1,189 182.5,184.9 188.9,180.9 195.3,177 201.6,173.2 208,169.5 214.4,165.9 220.8,162.3 227.1,158.9 233.5,155.6 239.9,152.5 246.3,149.4 252.6,146.4 259,143.5 265.4,140.8 271.8,138.2 278.1,135.7 284.5,133.3 290.9,131 297.3,128.8 303.6,126.8 310,124.9" fill="none" stroke="var(--text,#1b2430)" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 4"/><line x1="405" y1="280" x2="660" y2="280" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="399" y="285" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">0</text><line x1="405" y1="221.3" x2="660" y2="221.3" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="399" y="226.3" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">12</text><line x1="405" y1="162.5" x2="660" y2="162.5" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="399" y="167.5" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">24</text><line x1="405" y1="103.8" x2="660" y2="103.8" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="399" y="108.8" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">36</text><line x1="405" y1="45" x2="660" y2="45" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="399" y="50" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">48</text><text x="405" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">0</text><text x="468.8" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">10</text><text x="532.5" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">20</text><text x="596.3" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">30</text><text x="660" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">40</text><line x1="405" y1="280" x2="660" y2="280" stroke="var(--text-muted,#5b6776)" stroke-width="1.5"/><text x="532.5" y="320" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="15">Heel, degrees</text><text x="371" y="33" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="15">kN·m</text><text x="660" y="33" text-anchor="end" fill="var(--text,#1b2430)" font-size="16" font-weight="600">PS37</text><polyline points="405,280 411.4,274.8 417.8,269.6 424.1,261.3 430.5,249.9 436.9,238.6 443.3,227.4 449.6,216.2 456,208.2 462.4,203.4 468.8,198.7 475.1,194 481.5,189.4 487.9,184.9 494.3,180.4 500.6,176.1 507,171.8 513.4,167.6 519.8,163.6 526.1,159.6 532.5,155.7 538.9,151.9 545.3,148.3 551.6,144.7 558,141.3 564.4,137.9 570.8,134.7 577.1,131.6 583.5,128.6 589.9,125.7 596.3,123 602.6,120.4 609,117.9 615.4,115.5 621.8,113.2 628.1,111.1 634.5,109.1 640.9,107.3 647.3,105.5 653.6,103.9 660,102.5" fill="none" stroke="var(--c-drive,#009e73)" stroke-width="3" stroke-linejoin="round"/><polyline points="405,280 411.4,274.2 417.8,268.5 424.1,262.7 430.5,257 436.9,251.3 443.3,245.7 449.6,240.1 456,234.6 462.4,229.1 468.8,223.7 475.1,218.4 481.5,213.1 487.9,207.9 494.3,202.8 500.6,197.8 507,192.8 513.4,187.9 519.8,183.1 526.1,178.4 532.5,173.9 538.9,169.4 545.3,165 551.6,160.7 558,156.5 564.4,152.4 570.8,148.4 577.1,144.6 583.5,140.8 589.9,137.2 596.3,133.7 602.6,130.3 609,127 615.4,123.9 621.8,120.8 628.1,117.9 634.5,115.2 640.9,112.5 647.3,110 653.6,107.6 660,105.4" fill="none" stroke="var(--text,#1b2430)" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 4"/><line x1="150" y1="356" x2="186" y2="356" stroke="var(--c-drive,#009e73)" stroke-width="3"/><text x="194" y="361" text-anchor="start" fill="var(--text,#1b2430)" font-size="15">Hull and crew</text><line x1="370" y1="356" x2="406" y2="356" stroke="var(--text,#1b2430)" stroke-width="3" stroke-dasharray="7 4"/><text x="414" y="361" text-anchor="start" fill="var(--text,#1b2430)" font-size="15">Hull alone</text></svg>
`},{html:`<p>The crew&#39;s moment ramps in between 2.5° and 7.5° of heel. Real crews only move out once the boat
heels; without the ramp, a fully hiked crew in almost no wind would heel the boat to <em>windward</em>.</p>
<p>If the heeling moment ever exceeds the most righting moment the boat can make, there is no balance.
The tool then flags the boat <strong>Overpowered</strong> rather than producing nonsense.</p>
<p><strong>Worked example 1: the reference J/80, 10 kt, 45°, full hiking.</strong> Heeling force 1,297 N; CE 5.20 m above the water; draft 1.49 m. So the arm is
5.20 + 0.43 × 1.49 = 5.84 m, and the heeling moment is about 7,570 N·m. At the 11.9° of heel where it balances:</p>
<pre><code>hull:  1437 kg · 9.81 · [1.081 · sin 11.9° · (1 − (11.9/120.7)^1.5)] ≈ 1437 · 9.81 · 0.216 ≈ 3,050 N·m
crew:  350 kg · 9.81 · [(2.515/2 + 0.3) · cos 11.9° − 1.0 · sin 11.9°]                     ≈ 4,520 N·m
total ≈ 7,570 N·m
</code></pre>
<p>At this small heel the crew supply <strong>60%</strong> of the righting moment.</p>
<p><strong>Worked example 2: J/80, 14 kt, 48°.</strong> Heel 19.2°, heeling moment 8,610 N·m. Hull 4,690 N·m, crew 3,920 N·m: the hull has passed the crew. Take the crew off the
rail (<strong>Hiking</strong> 0) and Auto-Trim has to flatten and ease until the heeling moment is only 3,600 N·m. The boat loses 1.2 kt (<a href="#guide=2.9" data-guide="2.9">2.9</a>).</p>
<p><strong>Worked example 3: the PS37</strong>, 10 kt, 45°, crew on the side deck. The heeling moment is about 16,200 N·m at 9.6° of heel, and the crew supply about a third of it. Her lightship
mass is five times the J/80&#39;s, while her crew is only half again as heavy. At 20° of heel her hull gives 21,700 N·m against the crew&#39;s 3,700 (about 85:15), where the
J/80 is about 55:45. In a storm nobody is hiking.</p>
<p class="callout callout-tool"><strong>In the tool:</strong> the view from astern (moment bars), the heel against its target in the <strong>Data</strong>
tab, and the <strong>Overpowered</strong> warning.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;heel is fast&quot; (it feels fast: noise, spray, a loaded helm), or &quot;heel is
dangerous&quot; (from new cruisers). Heel is a <em>cost</em>. Past the target heel the sails get less wind
(<a href="#guide=3.1" data-guide="3.1">3.1</a>), the keel works worse (<a href="#guide=3.7" data-guide="3.7">3.7</a>), and the helm loads up (<a href="#guide=3.8" data-guide="3.8">3.8</a>). A keelboat with an AVS of 110–125°
is not close to capsize at 25°; it is just slow and hard to steer.</p>
`}],words:753},{id:`3.7`,num:`3.7`,title:`Keel and rudder as foils, and why a boat makes leeway`,blocks:[{html:`<p><strong>The idea.</strong> The keel is a wing in the water, and <strong>leeway</strong>, the angle between where the boat
points and where it goes, is the keel&#39;s angle of attack. The boat slides sideways just enough for
the keel to make a side force equal to the sails&#39; heeling force. Faster boats need less leeway for
the same force, because the force grows with speed squared. The rudder is a smaller foil. Its angle
of attack combines the boat&#39;s leeway, partly canceled by the keel&#39;s downwash ahead of it, with the
helm angle.</p>
<p><strong>Heel makes the keel a worse wing.</strong> A heeled keel is tilted:</p>
<ul>
<li>Only the part of the sideways flow that is square to the keel makes lift (a factor cos φ).</li>
<li>Only the horizontal part of that lift resists leeway (another cos φ).</li>
</ul>
<p>So at a fixed leeway, the useful side force falls with <strong>cos² φ</strong>. At 25° that is 0.82, so the boat
needs about 22% more leeway for the same side force. Heel also brings the keel&#39;s root toward the
surface, shortening its effective span (by about 15% at 20° in the Delft data), which raises
induced drag. And heel adds weather helm (<a href="#guide=3.8" data-guide="3.8">3.8</a>), so the rudder works harder and drags more.
Together these are the real reason that <strong>depowering protects pointing</strong>, not just comfort.</p>
<p><strong>Side force has a price, and pinching raises it.</strong> Making side force costs drag, as lift does for a sail (<a href="#guide=3.5" data-guide="3.5">3.5</a>). The
sails&#39; sideways push hardly changes when you pinch, but the boat slows, and the keel has to work at a larger angle to
hold the same push. The drag for the same force rises as she slows. With a perfect keel the drag for the same push would be 44% higher at 5 kt than at 6. In the model it is nearer a fifth, because the water
surface spoils the keel&#39;s mirror more at 6 kt than at 5.
That is part of why a pinched boat bogs down (<a href="#guide=5.10" data-guide="5.10">5.10</a>).</p>
<p><strong>Keels stall late.</strong> A short, stubby foil stalls at a much larger angle than a long, slender one. In tank tests of control surfaces, a foil of effective aspect ratio 1 held on to 38–39°, one of 2
to 24–28°, and one of 3 to 20–23° (<a href="#" class="guide-cite" data-ref="hy-04">HY-04</a>). A J/80&#39;s keel is between the last two, so at 4° of leeway it is nowhere near. Keels get close to stall only at very low speed with large leeway, just
after a slow tack. That is the mechanism behind &quot;build speed before you point&quot;. (The simulator&#39;s own keel still stalls a few degrees earlier than these tests, from an older second-hand figure. It makes no difference at normal
leeway.)</p>
<p><strong>Rudders let go suddenly, but not completely.</strong> In the model a rudder&#39;s lift climbs to a coefficient of about 1.0, then drops within a degree
or so to about 0.8 and fades from there (Whicker &amp; Fehlner 1958). Past about 8 to 10 kt, depending on the boat, air can also be drawn down
the blade and take a third of its peak lift or more. A transom-hung rudder is always open to this; one under the hull only when heel brings
its top to the surface. At upwind speeds it doesn&#39;t happen in the model.</p>
<p><strong>Precisely:</strong> each foil&#39;s lift slope comes from its effective aspect ratio (Helmbold&#39;s formula),
with the hull acting as an end plate that doubles the keel&#39;s. Heel shortens the effective draft,
following the Delft yacht series. Skeg-hung and keel-hung rudders act as a flap on the fixed
surface ahead of them, so they turn the boat less per degree than a spade rudder. The formulas and
each boat&#39;s values are in <a href="#guide=5.10" data-guide="5.10">5.10</a>.</p>
<p><strong>Worked example: why the reference J/80 makes 4.1° of leeway.</strong> At 10 kt, 45° the sails&#39; side force is 1,289 N. (That is the level push, with all the wind on the hull counted. The 1,297 N of 3.3 is measured square to the heeled mast, and counts half of it.) The keel carries 880 N of it, about two thirds. The rudder carries 227 N and the hull body 149 N,
and the hull&#39;s drag along its slightly sideways track does the rest. At 5.87 kt = 3.02 m/s the water&#39;s dynamic pressure is</p>
<pre><code>q = ½ · 1025 · 3.02² ≈ 4,670 Pa
</code></pre>
<p>about 135 times the air&#39;s (<a href="#guide=3.0" data-guide="3.0">3.0</a>). The keel is 1.16 m deep below the hull and 0.97 m² in area, so it needs a lift coefficient of</p>
<pre><code>C_L = 880 / (4,670 · 0.97 · cos² 11.9°) ≈ 0.20
</code></pre>
<p>Its geometric aspect ratio is 1.4. The hull&#39;s end-plate effect doubles that to 2.8, and heel and the water surface trim it to about 2.35. Helmbold&#39;s slope for an aspect ratio of 2.35 is about 2.9 per radian, so</p>
<pre><code>α ≈ 0.20 / 2.9 ≈ 0.070 rad ≈ 4.0°
</code></pre>
<p>and the full solution shows 4.1°. Move the speed, the side force and the keel, and see what leeway they need:</p>
`},{lab:`water-side/keel-leeway`},{html:`<p>Everything that follows is intuitive:</p>
<ul>
<li>twice the side force means about twice the leeway;</li>
<li>40% more speed means about half the leeway, because q grows with speed squared;</li>
<li>a shallower keel, with a lower aspect ratio, means more leeway for the same force.</li>
</ul>
<p>Typical upwind leeway for performance keelboats is 3–5° (SailZing). The tool&#39;s J-boats come out at
3.1–4.7° close-hauled in 10 kt, and the PS37, with its long, shallow keel, at about 5°.</p>
<p class="callout callout-tool"><strong>In the tool:</strong> at <strong>Advanced</strong>, the leeway readout, the wake line in the plan view, and the
keel-lift arrow tilting with heel in the view from astern. In 3D, the heading and track arrows, and
the <strong>Underwater</strong> camera (1.12.9).</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;leeway is the boat being pushed sideways by the wind, and the keel stops it.&quot;
The keel can&#39;t make any side force <em>without</em> some leeway. Leeway isn&#39;t a failure of the keel; it is
how the keel works. The remedy is speed and less heel, not a bigger rudder angle.</p>
<p><em>Learn it step by step in <a href="#" data-chapter="9">Learn chapter 9</a>.</em></p>
`}],words:1025},{id:`3.8`,num:`3.8`,title:`Balance`,blocks:[{html:`<p><strong>The idea.</strong> The boat turns if the sails&#39; side force and the underwater side force don&#39;t line up
fore and aft. If the sails&#39; <strong>center of effort</strong> (CE) is aft of the underwater <strong>center of lateral
resistance</strong> (CLR), the stern is pushed to leeward and the bow turns toward the wind: weather helm.
If the CE is ahead, lee helm.</p>
<p>Designers put the CE <em>ahead</em> of the CLR measured from the hull&#39;s outline, by a &quot;lead&quot;. An older rule of thumb is
10–18% of the waterline; modern fin-keel boats often use less. Yet real boats carry some weather helm. Three effects explain it:</p>
<ol>
<li><strong>The working CLR is well forward of the outline&#39;s.</strong> A hull moving at a small yaw angle makes a
turning moment of its own that pushes its bow further into the yaw: the <strong>Munk moment</strong>. Prince
&amp; Claughton (2013) describe the same effect. It moves the CLR forward, and it matters more as
the hull carries more of the side force. Without it, every boat in the model showed lee helm.</li>
<li><strong>Heel moves the drive sideways.</strong> When the boat heels, the sails&#39; drive acts at a point out to
leeward of the hull. Drive pulling on that lever turns the bow into the wind. This is usually
the main reason helm grows with heel.</li>
<li><strong>Sail trim moves the CE.</strong> Easing or reefing the main moves the push forward; easing the
headsail moves it aft.</li>
</ol>
<p><strong>Precisely:</strong> leeway and helm are solved together, from two balances: the side forces must cancel,
and so must the turning moments. Each foil contributes its side force at its own position, the hull
adds its Munk moment, and the sails add their side force at the CE plus the drive&#39;s lever arm of
z_CE·sin φ. The equations are in <a href="#guide=5.10" data-guide="5.10">5.10</a>.</p>
<p><strong>Worked example: heel and the drive lever, J/80 at 14 kt, 48°.</strong> At 19.2° of heel the drive is 583 N and the CE is 4.86 m up. So the drive acts 4.86 × sin 19.2° ≈ 1.60 m out to leeward of the hull&#39;s centerline. That makes
a turning moment of about 583 × 1.60 ≈ 930 N·m toward the wind. The sails&#39; side force is 1,519 N; to make the same moment with side force alone, you would have to move the whole sail plan about 0.6 m aft. That is why heel
alone, with the trim unchanged, takes a J/80 in 12 kt from 1.1° of lee helm at 5° of heel to 5.0° of weather helm at 30° (<a href="#guide=2.8" data-guide="2.8">2.8</a>).</p>
<p><strong>Worked example: Munk&#39;s share.</strong> In the Model Lab at 14 kt, 48°, switching off <strong>The hull&#39;s own yaw moment (Munk)</strong> takes the J/80 from 2.0° of weather helm to 1.1° of <em>lee</em> helm. The hull&#39;s own yaw moment is worth about 3° of
rudder. Its size in the tool is a tuned constant per boat (<a href="#guide=6.4" data-guide="6.4">6.4</a>), because no measured helm data exist for these boats. Prince &amp; Claughton&#39;s balanced design sits at about −1° to +4° across the wind range, and the tool&#39;s trend
matches (<a href="#guide=7.3" data-guide="7.3">7.3</a>).</p>
<p class="callout callout-tool"><strong>In the tool:</strong> at <strong>Advanced</strong>, the CE dot and CLR square in the plan view, the <strong>Helm</strong> gauge,
and the &quot;CE ahead of CLR&quot; row in the <strong>Data</strong> tab.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;weather helm means the sails are too far aft; fix it with the rudder.&quot; Most of
the weather helm a sailor feels in a breeze comes from heel (effect 2). So the fix is to reduce
heel: hike, ease the traveler, flatten, reef. Steering against it only adds rudder drag.</p>
`}],words:598},{id:`3.9`,num:`3.9`,title:`Hull resistance and hull speed`,blocks:[{html:`<p><strong>The idea.</strong> A hull&#39;s resistance has two main parts:</p>
<ul>
<li><strong>Friction</strong> of water over the wetted skin. It rises roughly with speed squared.</li>
<li><strong>Wave-making</strong> (residuary) resistance. A displacement hull makes a bow wave and a stern wave.
As speed rises the wave gets longer. When it approaches the boat&#39;s waterline length, the boat is
climbing its own bow wave, and resistance rises steeply.</li>
</ul>
<p>That steep rise is <strong>hull speed</strong>, the classic 1.34·√LWL (kt, with the waterline length in feet).
In terms of the <strong>Froude number</strong> (Fn), speed divided by √(g·LWL), it is about 0.40. Hull speed is
a <strong>soft limit, not a cap</strong>. Light boats go past it, especially surfing downwind. In the tool,
nothing stops the boat at hull speed: the resistance curve itself makes the wall. And hull speed
applies to STW, not SOG.</p>
<p><strong>Precisely:</strong> friction uses the standard ship-model friction line (ITTC 1957) on the wetted area.
Wave-making resistance uses the Delft Systematic Yacht Hull Series regression (Keuning &amp; Katgert
2008), from Fn 0.15 to 0.75. Heel adds the Delft heeled-hull terms (Keuning &amp; Katgert 2010). Keel
and rudder drag are added on top. The formulas are in <a href="#guide=5.11" data-guide="5.11">5.11</a>.</p>
`},{fig:`resistance`,alt:`Friction and wave-making resistance against speed for the J/80 and the PS37, with hull speed marked`,caption:`Friction climbs gently. Wave-making is almost nothing at low speed, then takes over near hull speed (dashed line).`,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 370" font-family="system-ui, 'Segoe UI', Roboto, sans-serif"><title>Resistance against speed</title><line x1="55" y1="280" x2="310" y2="280" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="49" y="285" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">0</text><line x1="55" y1="201.7" x2="310" y2="201.7" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="49" y="206.7" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">2</text><line x1="55" y1="123.3" x2="310" y2="123.3" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="49" y="128.3" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">4</text><line x1="55" y1="45" x2="310" y2="45" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="49" y="50" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">6</text><text x="55" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">2</text><text x="140" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">4</text><text x="225" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">6</text><text x="310" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">8</text><line x1="55" y1="280" x2="310" y2="280" stroke="var(--text-muted,#5b6776)" stroke-width="1.5"/><text x="182.5" y="320" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="15">Speed, kt</text><text x="21" y="33" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="15">% of weight</text><text x="310" y="33" text-anchor="end" fill="var(--text,#1b2430)" font-size="16" font-weight="600">J/80</text><line x1="237.1" y1="280" x2="237.1" y2="45" stroke="var(--text-muted,#5b6776)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="231.1" y="60.7" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="13">hull speed</text><polyline points="55,274.6 59.3,274 63.5,273.5 67.7,273 72,272.4 76.3,271.8 80.5,271.2 84.8,270.6 89,270 93.3,269.3 97.5,268.6 101.8,267.9 106,267.2 110.3,266.5 114.5,265.7 118.8,264.9 123,264.2 127.3,263.3 131.5,262.5 135.8,261.7 140,260.8 144.3,259.9 148.5,259 152.8,258.1 157,257.2 161.3,256.2 165.5,255.2 169.8,254.2 174,253.2 178.3,252.2 182.5,251.1 186.7,250.1 191,249 195.3,247.9 199.5,246.8 203.8,245.7 208,244.5 212.3,243.3 216.5,242.2 220.8,241 225,239.7 229.3,238.5 233.5,237.2 237.8,236 242,234.7 246.3,233.4 250.5,232.1 254.8,230.7 259,229.4 263.3,228 267.5,226.6 271.8,225.2 276,223.8 280.3,222.3 284.5,220.9 288.8,219.4 293,217.9 297.3,216.4 301.5,214.9 305.8,213.4 310,211.8" fill="none" stroke="var(--c-drive,#009e73)" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 4"/><polyline points="55,279.8 59.3,279.7 63.5,279.7 67.7,279.6 72,279.5 76.3,279.3 80.5,279.2 84.8,279 89,278.9 93.3,278.7 97.5,278.5 101.8,278.4 106,278.1 110.3,277.6 114.5,277.2 118.8,276.7 123,276.3 127.3,275.8 131.5,275.3 135.8,274.9 140,274.2 144.3,273.2 148.5,272.3 152.8,271.4 157,270.5 161.3,269.6 165.5,268.7 169.8,267.8 174,266.1 178.3,264.2 182.5,262.2 186.7,260.3 191,258.4 195.3,256.4 199.5,254.5 203.8,252.6 208,247.4 212.3,241.5 216.5,235.7 220.8,229.8 225,224 229.3,218.1 233.5,212.3 237.8,206.4 242,196 246.3,185.2 250.5,174.5 254.8,163.8 259,153 263.3,142.3 267.5,131.6 271.8,120.7 276,107.7 280.3,94.8 284.5,81.8 288.8,68.8 293,55.8" fill="none" stroke="var(--c-heel,#d55e00)" stroke-width="3" stroke-linejoin="round"/><line x1="405" y1="280" x2="660" y2="280" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="399" y="285" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">0</text><line x1="405" y1="201.7" x2="660" y2="201.7" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="399" y="206.7" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">2</text><line x1="405" y1="123.3" x2="660" y2="123.3" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="399" y="128.3" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">4</text><line x1="405" y1="45" x2="660" y2="45" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="399" y="50" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">6</text><text x="405" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">2</text><text x="490" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">4</text><text x="575" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">6</text><text x="660" y="299" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">8</text><line x1="405" y1="280" x2="660" y2="280" stroke="var(--text-muted,#5b6776)" stroke-width="1.5"/><text x="532.5" y="320" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="15">Speed, kt</text><text x="371" y="33" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="15">% of weight</text><text x="660" y="33" text-anchor="end" fill="var(--text,#1b2430)" font-size="16" font-weight="600">PS37</text><line x1="620" y1="280" x2="620" y2="45" stroke="var(--text-muted,#5b6776)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="614" y="60.7" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="13">hull speed</text><polyline points="405,277.1 409.3,276.8 413.5,276.6 417.8,276.3 422,276 426.3,275.6 430.5,275.3 434.8,275 439,274.7 443.3,274.3 447.5,273.9 451.8,273.6 456,273.2 460.3,272.8 464.5,272.4 468.8,272 473,271.5 477.3,271.1 481.5,270.7 485.8,270.2 490,269.7 494.3,269.3 498.5,268.8 502.8,268.3 507,267.8 511.3,267.3 515.5,266.8 519.8,266.2 524,265.7 528.3,265.1 532.5,264.6 536.8,264 541,263.4 545.3,262.9 549.5,262.3 553.8,261.6 558,261 562.3,260.4 566.5,259.8 570.8,259.1 575,258.5 579.3,257.8 583.5,257.1 587.8,256.5 592,255.8 596.3,255.1 600.5,254.4 604.8,253.6 609,252.9 613.3,252.2 617.5,251.4 621.8,250.7 626,249.9 630.3,249.2 634.5,248.4 638.8,247.6 643,246.8 647.3,246 651.5,245.2 655.8,244.3 660,243.5" fill="none" stroke="var(--c-drive,#009e73)" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 4"/><polyline points="405,279.6 409.3,279.6 413.5,279.5 417.8,279.4 422,279.2 426.3,279.1 430.5,278.9 434.8,278.8 439,278.7 443.3,278.6 447.5,278.5 451.8,278.4 456,278.3 460.3,278.2 464.5,278.1 468.8,278 473,277.8 477.3,277.5 481.5,277.2 485.8,276.9 490,276.6 494.3,276.3 498.5,276 502.8,275.7 507,275.4 511.3,274.8 515.5,274.1 519.8,273.4 524,272.7 528.3,272 532.5,271.4 536.8,270.7 541,270 545.3,269.3 549.5,267.8 553.8,266.2 558,264.6 562.3,263 566.5,261.5 570.8,259.9 575,258.3 579.3,256.7 583.5,254.9 587.8,247.8 592,240.7 596.3,233.7 600.5,226.6 604.8,219.5 609,212.4 613.3,205.3 617.5,198.3 621.8,189.9 626,175.9 630.3,161.8 634.5,147.8 638.8,133.8 643,119.7 647.3,105.7 651.5,91.7 655.8,77.6 660,61.7" fill="none" stroke="var(--c-heel,#d55e00)" stroke-width="3" stroke-linejoin="round"/><line x1="180" y1="356" x2="216" y2="356" stroke="var(--c-drive,#009e73)" stroke-width="3" stroke-dasharray="7 4"/><text x="224" y="361" text-anchor="start" fill="var(--text,#1b2430)" font-size="15">Friction</text><line x1="360" y1="356" x2="396" y2="356" stroke="var(--c-heel,#d55e00)" stroke-width="3"/><text x="404" y="361" text-anchor="start" fill="var(--text,#1b2430)" font-size="15">Wave-making</text></svg>
`},{html:`<p><strong>Worked example 1: the wall.</strong> The J/80&#39;s hull speed is 6.29 kt. There its resistance is about 560 N,
3.0% of its sailing weight. Going 10% faster (6.9 kt) takes 1.64 times that resistance. The
PS37 (hull speed 7.06 kt) needs 1.90 times its hull-speed resistance to go 10% faster: the heavy
boat hits a harder wall. Yet the light J/80 blows straight through when the drive is big enough:
7.5 kt on a 20 kt beam reach (Fn 0.48), and about 12 kt with its asymmetric at 135° in 20 kt. That
last figure is past Fn 0.75, where the tool warns that the boat is beyond the hull-resistance model.</p>
<p><strong>What happens past the wall: planing.</strong> Below hull speed the water holds a boat up by floating her. Go fast enough in a light, flat boat and the water rushing under
the hull starts to push her up as well. She rises, wets less skin and leaves her own wave behind. The change is gradual, from about Fn 0.5. It takes a lot of power for the boat&#39;s weight,
which is why a J/80 can do it under spinnaker in a breeze and a PS37 can only surf. The model has no planing lift, so treat its speeds up there as &quot;fast&quot;, not as numbers.</p>
<p><strong>Worked example 2: what heel costs the hull.</strong> Heel makes the underwater shape lopsided and
narrower, which adds wave-making at sailing speeds. But it also shrinks the wetted area of a beamy
hull. The change in the hull&#39;s total resistance, in the tool (Keuning &amp; Katgert 2010):</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Boat, speed</th>
<th>10°</th>
<th>20°</th>
<th>30°</th>
</tr>
</thead>
<tbody><tr>
<td>J/80, 5.8 kt (Fn 0.37)</td>
<td>+1.7%</td>
<td>+5.5%</td>
<td>+12.0%</td>
</tr>
<tr>
<td>J/80, 3.9 kt (Fn 0.25)</td>
<td>−1.0%</td>
<td>−2.9%</td>
<td>−4.0%</td>
</tr>
<tr>
<td>PS37, 5.8 kt (Fn 0.33)</td>
<td>+2.0%</td>
<td>+5.6%</td>
<td>+11.0%</td>
</tr>
</tbody></table></div>
<p>At slow speed heel <em>reduces</em> resistance, because less wetted skin means less friction.
Near hull speed it adds a few percent at 20° and much more at 30°. The flat, beamy J/80 pays more
than the average hull. In the Delft tank tests of bare hulls at 20° of heel, the average change is
about −12% at Fn 0.25 and only +1 to +2% at Fn 0.35–0.45.</p>
<p>This is only the hull&#39;s share of what heel costs, and the smallest one. The whole bill is in <a href="#guide=3.11" data-guide="3.11">3.11</a>.</p>
`},{lab:`water-side/bow-wave`},{html:`<p class="callout callout-tool"><strong>In the tool:</strong> the <strong>Data</strong> tab&#39;s &quot;Hull speed (ref.)&quot; row next to STW, and the <em>Beyond the
hull-resistance model</em> warning above Fn 0.75.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;hull speed is the fastest a boat can go.&quot; It is where a displacement hull&#39;s
resistance starts to climb steeply. Heavy boats rarely pass it; light ones pass it whenever there
is enough drive, especially surfing. The formula is also for STW: a boat can easily pass &quot;hull
speed&quot; over the ground with a fair current.</p>
`}],words:663},{id:`3.10`,num:`3.10`,title:`Waves`,blocks:[{html:`<p><strong>The idea.</strong> Waves slow a boat mainly by adding resistance: the boat has to push through them and
rise over them. The cost is largest sailing into the waves and small from the beam aft. Off the
wind, a sea&#39;s real cost is the boat&#39;s motion and the extra steering, not added resistance.</p>
<p>Two things matter as much as the wave height:</p>
<ul>
<li><strong>Period.</strong> Short, steep chop, with waves close to the boat&#39;s own length, costs far more than a
long swell of the same height. Close-hauled in 10 kt with 1 m of sea from ahead, a J/80 loses about 0.9 kt with a 4 s period,
0.3 kt at 5 s and 0.1 kt at 7 s.</li>
<li><strong>Heading.</strong> The loss falls quickly as the waves move aft.
It is about 1% of speed with the waves on the beam, and nothing with them dead astern.</li>
</ul>
<p>Waves also rock the boat. The masthead swings as the boat rolls, so the wind instruments jitter.</p>
<p><strong>Precisely:</strong> the added resistance uses the Delft method of Keuning, Vermeulen &amp; ten Have (2006).
It fits a yacht&#39;s response to each wave length from calculations on the Delft hull series, and
sums it over a realistic spread of wave lengths, a <strong>wave spectrum</strong>. The method is in <a href="#guide=5.11a" data-guide="5.11a">5.11a</a>.</p>
<p><strong>Worked example.</strong> The J/80 at 10 kt, 45° does 5.87 kt in flat water and 4.94 kt in 1 m of 4 s chop. On a beam reach the same chop costs
only 0.07 kt (6.30 to 6.23). Trim for waves is in <a href="#guide=2.13" data-guide="2.13">2.13</a>.</p>
<p class="callout callout-tool"><strong>In the tool:</strong> at <strong>Advanced</strong>, set the <strong>Wave height</strong> and <strong>Wave period (peak)</strong> (rail →
<strong>Wind &amp; sea</strong>), then sail into the waves and away from them. In <strong>Simple</strong> motion the boat pitches
and rolls in time with the waves it meets: faster heading into them. In <strong>Seaway</strong> motion it heaves,
pitches, rolls and surges on a realistic sea (<a href="#guide=5.12a" data-guide="5.12a">5.12a</a>).</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;wave height is what matters.&quot; The period matters as much. A short, steep chop
of 1 m can cost ten times what a long 1 m swell does.</p>
`}],words:355},{id:`3.11`,num:`3.11`,title:`What heel really costs`,blocks:[{html:`<p class="callout callout-short"><strong>In short:</strong> heel costs speed in four ways at once. The hull&#39;s own share is the smallest. The rig, the rudder and the keel pay most of the bill.</p>
`},{fig:`heel-cost`,alt:`Speed, drive and helm of a J/80 held at heel angles from 0 to 30 degrees in 12 knots`,caption:`A J/80 at 12 kt, 45°, with her trim frozen and only the heel changed. The first 10° are nearly free. After 20° every degree costs more than the last.`,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 300" font-family="system-ui, 'Segoe UI', Roboto, sans-serif"><title>What heel costs</title><line x1="48" y1="245" x2="218" y2="245" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="42" y="250" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">5.6</text><line x1="48" y1="195" x2="218" y2="195" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="42" y="200" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">5.8</text><line x1="48" y1="145" x2="218" y2="145" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="42" y="150" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">6</text><line x1="48" y1="95" x2="218" y2="95" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="42" y="100" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">6.2</text><line x1="48" y1="45" x2="218" y2="45" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="42" y="50" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">6.4</text><text x="48" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">0</text><text x="104.7" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">10</text><text x="161.3" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">20</text><text x="218" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">30</text><line x1="48" y1="245" x2="218" y2="245" stroke="var(--text-muted,#5b6776)" stroke-width="1.5"/><text x="133" y="285" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="15">Heel, degrees</text><text x="14" y="33" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="15">Speed, kt</text><polyline points="48,56.4 76.3,63.1 104.7,79.4 133,103 161.3,132.7 189.7,169.5 218,211.8" fill="none" stroke="var(--c-tw,#0072b2)" stroke-width="3" stroke-linejoin="round"/><circle cx="48" cy="56.4" r="4" fill="var(--c-tw,#0072b2)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="76.3" cy="63.1" r="4" fill="var(--c-tw,#0072b2)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="104.7" cy="79.4" r="4" fill="var(--c-tw,#0072b2)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="133" cy="103" r="4" fill="var(--c-tw,#0072b2)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="161.3" cy="132.7" r="4" fill="var(--c-tw,#0072b2)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="189.7" cy="169.5" r="4" fill="var(--c-tw,#0072b2)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="218" cy="211.8" r="4" fill="var(--c-tw,#0072b2)" stroke="var(--surface,#fff)" stroke-width="1.5"/><line x1="286" y1="245" x2="456" y2="245" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="280" y="250" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">350</text><line x1="286" y1="205" x2="456" y2="205" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="280" y="210" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">400</text><line x1="286" y1="165" x2="456" y2="165" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="280" y="170" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">450</text><line x1="286" y1="125" x2="456" y2="125" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="280" y="130" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">500</text><line x1="286" y1="85" x2="456" y2="85" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="280" y="90" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">550</text><line x1="286" y1="45" x2="456" y2="45" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="280" y="50" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">600</text><text x="286" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">0</text><text x="342.7" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">10</text><text x="399.3" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">20</text><text x="456" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">30</text><line x1="286" y1="245" x2="456" y2="245" stroke="var(--text-muted,#5b6776)" stroke-width="1.5"/><text x="371" y="285" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="15">Heel, degrees</text><text x="252" y="33" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="15">Drive, N</text><polyline points="286,81.6 314.3,85.3 342.7,95.5 371,111.1 399.3,133.4 427.7,163.3 456,201.6" fill="none" stroke="var(--c-drive,#009e73)" stroke-width="3" stroke-linejoin="round"/><circle cx="286" cy="81.6" r="4" fill="var(--c-drive,#009e73)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="314.3" cy="85.3" r="4" fill="var(--c-drive,#009e73)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="342.7" cy="95.5" r="4" fill="var(--c-drive,#009e73)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="371" cy="111.1" r="4" fill="var(--c-drive,#009e73)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="399.3" cy="133.4" r="4" fill="var(--c-drive,#009e73)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="427.7" cy="163.3" r="4" fill="var(--c-drive,#009e73)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="456" cy="201.6" r="4" fill="var(--c-drive,#009e73)" stroke="var(--surface,#fff)" stroke-width="1.5"/><line x1="512" y1="245" x2="682" y2="245" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="506" y="250" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">-2</text><line x1="512" y1="195" x2="682" y2="195" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="506" y="200" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">0</text><line x1="512" y1="145" x2="682" y2="145" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="506" y="150" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">2</text><line x1="512" y1="95" x2="682" y2="95" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="506" y="100" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">4</text><line x1="512" y1="45" x2="682" y2="45" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="506" y="50" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">6</text><text x="512" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">0</text><text x="568.7" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">10</text><text x="625.3" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">20</text><text x="682" y="264" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">30</text><line x1="512" y1="245" x2="682" y2="245" stroke="var(--text-muted,#5b6776)" stroke-width="1.5"/><text x="597" y="285" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="15">Heel, degrees</text><text x="478" y="33" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="15">Helm, degrees</text><polyline points="512,240.2 540.3,222.6 568.7,202.1 597,178.6 625.3,150.6 653.7,115 682,70.7" fill="none" stroke="var(--c-heel,#d55e00)" stroke-width="3" stroke-linejoin="round"/><circle cx="512" cy="240.2" r="4" fill="var(--c-heel,#d55e00)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="540.3" cy="222.6" r="4" fill="var(--c-heel,#d55e00)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="568.7" cy="202.1" r="4" fill="var(--c-heel,#d55e00)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="597" cy="178.6" r="4" fill="var(--c-heel,#d55e00)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="625.3" cy="150.6" r="4" fill="var(--c-heel,#d55e00)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="653.7" cy="115" r="4" fill="var(--c-heel,#d55e00)" stroke="var(--surface,#fff)" stroke-width="1.5"/><circle cx="682" cy="70.7" r="4" fill="var(--c-heel,#d55e00)" stroke="var(--surface,#fff)" stroke-width="1.5"/></svg>
`},{html:`<div class="guide-table"><table>
<thead>
<tr>
<th>Heel held at</th>
<th>Speed</th>
<th>Drive</th>
<th>Helm</th>
</tr>
</thead>
<tbody><tr>
<td>5°</td>
<td>6.33 kt</td>
<td>550 N</td>
<td>1.1° lee</td>
</tr>
<tr>
<td>10°</td>
<td>6.26 kt</td>
<td>537 N</td>
<td>0.3° lee</td>
</tr>
<tr>
<td>15°</td>
<td>6.17 kt</td>
<td>517 N</td>
<td>0.7° weather</td>
</tr>
<tr>
<td>20°</td>
<td>6.05 kt</td>
<td>489 N</td>
<td>1.8° weather</td>
</tr>
<tr>
<td>25°</td>
<td>5.90 kt</td>
<td>452 N</td>
<td>3.2° weather</td>
</tr>
<tr>
<td>30°</td>
<td>5.73 kt</td>
<td>404 N</td>
<td>5.0° weather</td>
</tr>
</tbody></table></div>
<p><strong>Where it goes:</strong></p>
<ol>
<li><strong>The sails feel less wind.</strong> Lean the rig over and only part of the wind blows across it. The drive falls by a quarter from 5° to 30°. This is the biggest share.</li>
<li><strong>The rudder drags.</strong> Drive now acts out to leeward of the hull and twists the bow toward the wind (<a href="#guide=3.8" data-guide="3.8">3.8</a>). Holding her straight takes rudder.</li>
<li><strong>The keel works worse.</strong> Part of its lift now points up instead of sideways, and its upper end nears the surface. For the same side force it needs a larger angle and pays more drag (<a href="#guide=3.7" data-guide="3.7">3.7</a>).</li>
<li><strong>The hull changes shape.</strong> At speed the lopsided shape makes more waves, a few percent at 20°. At low speed heel can even <em>help</em>, by lifting a wide hull&#39;s skin out of the water. That is why light-air
crews heel her on purpose (<a href="#guide=2.13" data-guide="2.13">2.13</a>).</li>
</ol>
<p><strong>A heavy cruiser pays more, and later.</strong> A PS37 in 15 kt with nobody on the rail, trim frozen, makes 6.32 kt upright and still 6.12 kt at 15°, but only 5.04 kt at 30°. Her helm climbs from 0.9° lee to 3.4°
and then more than <strong>9°</strong> of weather helm. On her, the wheel tells you before the speedometer does.</p>
<p><strong>What follows for trim.</strong> The target is not &quot;no heel&quot;. It is the angle where the next bit of power costs as much as it gives, about 18–20° for these boats. Past it, <em>less</em> sail is <em>more</em> speed. That is the whole case
for flattening and reefing (<a href="#guide=2.10" data-guide="2.10">2.10</a>, <a href="#guide=2.11" data-guide="2.11">2.11</a>).</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;she&#39;s heeling hard, so she&#39;s going fast.&quot; Look at the speedometer while somebody eases the main.</p>
`},{sim:`heel-cost`},{lab:`water-side/heel-cost`},{html:`<p><em>Learn it step by step in Learn chapters <a href="#" data-chapter="9">9</a> and <a href="#" data-chapter="16">16</a>.</em></p>
`}],words:377},{id:`3.12`,num:`3.12`,title:`Why a boat can sail upwind, and what limits her`,blocks:[{html:`<p class="callout callout-short"><strong>In short:</strong> how high a boat points depends on just two angles, one for the drag of everything above the water and one for everything below. Add them, and you have the closest she can sail to the wind she feels.</p>
`},{fig:`course-theorem`,alt:`A plan view with the apparent wind and the boat's course, the angle between them split into the rig's drag angle and the hull's drag angle`,caption:`The course theorem for the reference J/80. The angle between the wind she feels and the course she makes is the sum of two drag angles.`,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 440" font-family="system-ui, 'Segoe UI', Roboto, sans-serif"><title>The course theorem</title><path d="M300,330 L300,130 A200,200 0 0 1 373.9,144.2 Z" stroke="none" stroke-width="0" fill="var(--c-tw,#0072b2)" fill-opacity="0.22" stroke-linejoin="round" stroke-linecap="round"/><path d="M300,330 L373.9,144.2 A200,200 0 0 1 404.8,159.6 Z" stroke="none" stroke-width="0" fill="var(--c-aw,#e69f00)" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><line x1="300" y1="330" x2="300" y2="60" stroke="var(--text,#1b2430)" stroke-width="2.5"/><line x1="300" y1="330" x2="399.8" y2="79.1" stroke="var(--text-muted,#5b6776)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="300" y1="330" x2="451.9" y2="83" stroke="var(--c-aw,#e69f00)" stroke-width="2.5"/><g transform="translate(300 330) rotate(4.1) scale(2.2)"><path d="M0,-24 C10,-10 11,8 7,21 L-7,21 C-11,8 -10,-10 0,-24 Z" stroke="var(--text-muted,#5b6776)" stroke-width="1.0112997936948631" fill="var(--hull,#e9e4d8)" stroke-linejoin="round" stroke-linecap="round"/></g><text x="292" y="72" text-anchor="end" fill="var(--text,#1b2430)" font-size="16" font-weight="600">Course she makes</text><text x="464.1" y="84.2" text-anchor="start" fill="var(--text,#1b2430)" font-size="16" font-weight="600">Wind she feels</text><line x1="300" y1="330" x2="172.7" y2="279.4" stroke="var(--c-heel,#d55e00)" stroke-width="4"/><polygon points="160.6,274.6 176,273.9 171.3,285.6" fill="var(--c-heel,#d55e00)"/><line x1="300" y1="330" x2="427.3" y2="380.6" stroke="var(--c-tw,#0072b2)" stroke-width="4"/><polygon points="439.4,385.4 424,386.1 428.7,374.4" fill="var(--c-tw,#0072b2)"/><text x="156.6" y="260.6" text-anchor="middle" fill="var(--c-heel,#d55e00)" font-size="15">Force from the air</text><text x="443.4" y="411.4" text-anchor="middle" fill="var(--c-tw,#0072b2)" font-size="15">Force from the water</text><path d="M300,180 A150,150 0 0 1 355.4,190.6" stroke="var(--c-tw,#0072b2)" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M362.8,172 A170,170 0 0 1 389.1,185.2" stroke="var(--c-aw,#e69f00)" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/><text x="470" y="190" text-anchor="start" fill="var(--c-tw,#0072b2)" font-size="15" font-weight="600">Water’s drag angle 21.7°</text><line x1="464" y1="185" x2="326.3" y2="192.5" stroke="var(--text-muted,#5b6776)" stroke-width="1"/><text x="470" y="225" text-anchor="start" fill="var(--text,#1b2430)" font-size="15" font-weight="600">Air’s drag angle 9.9°</text><line x1="464" y1="220" x2="356.1" y2="218.3" stroke="var(--text-muted,#5b6776)" stroke-width="1"/><text x="470" y="260" text-anchor="start" fill="var(--text,#1b2430)" font-size="15" font-weight="600">Together 31.6°</text></svg>
`},{html:`<p><strong>The idea.</strong> A perfect wing would push exactly square to the wind. A real one has drag, so its force leans back a little. How far it leans is its <strong>drag angle</strong>: small for a good wing, large for a poor one. The sails have
one. The hull, keel and rudder together have one too. In steady sailing the two forces are equal and opposite, and geometry does the rest:</p>
<pre><code>angle from apparent wind to course  =  drag angle of the rig  +  drag angle of the hull
                                 β  =  ε_air + ε_water
</code></pre>
<p>This is the <strong>course theorem</strong> (<a href="#" class="guide-cite" data-ref="te-01">TE-01</a>). It is exact, and it treats air and water alike: turn the picture upside down and the keel is the sail.</p>
<p><strong>Worked example: the reference J/80.</strong></p>
<ul>
<li>The sails push sideways with 1,289 N and forward with 408 N, so the total force points atan(408/1,289) = 17.6° ahead of square to the boat.</li>
<li>The boat slides 4.1° to leeward, so the water&#39;s drag angle is 17.6° + 4.1° = <strong>21.7°</strong>.</li>
<li>The wind she feels is 27.5° off the bow, measured level with the sea, so the course lies 27.5° + 4.1° = <strong>31.6°</strong> from it.</li>
<li>That leaves the rig 31.6° − 21.7° = <strong>9.9°</strong>.</li>
</ul>
<p>So the water has more than <strong>twice</strong> the air&#39;s share. A keelboat&#39;s pointing is limited mostly by her hull, not her sails. For the PS37 the split is about 10° and 24°.</p>
<p><strong>Speed comes out of the same triangle.</strong> With γ the angle from the <em>true</em> wind to the course,</p>
<pre><code>boat speed / true wind speed  =  sin(γ − β) / sin β
</code></pre>
<p>For the J/80, γ = 49.4° at the masthead, so sin(17.8°)/sin(31.6°) = 0.58, times 10.15 kt gives 5.9 kt. The <strong>Data</strong> tab says 5.87.</p>
<p><strong>How some boats beat the wind.</strong> The formula has no speed limit in it, only β. If β could be kept small, the best speed would be 1/sin β times the wind:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Craft</th>
<th>β, about</th>
<th>Best speed, times the true wind</th>
</tr>
</thead>
<tbody><tr>
<td>J/80 upwind</td>
<td>32°</td>
<td>about 0.6 here: her hull drag soars before she can use the rest</td>
</tr>
<tr>
<td>Fast foiling boat</td>
<td>20°</td>
<td>up to about 3</td>
</tr>
<tr>
<td>Iceboat</td>
<td>8°</td>
<td>up to about 7 in theory; 5 to 6 is claimed</td>
</tr>
</tbody></table></div>
<p>An iceboat has almost no drag below. She sails so much faster than the wind that she feels it from ahead on <em>every</em> course, even going downwind. A keelboat can&#39;t follow, because her ε_water isn&#39;t fixed: near hull speed the wave
drag climbs steeply (<a href="#guide=3.9" data-guide="3.9">3.9</a>), and the angle climbs with it. (The iceboat figures are secondhand, <a href="#" class="guide-cite" data-ref="te-03">TE-03</a>; the middle row is the formula, not a measurement.)</p>
<p><strong>Why there is one best angle upwind.</strong> Progress straight upwind (VMG) is speed times the cosine of γ. If β never changed, the best course would be γ = 45° + β/2, about 61° for the J/80. She does better at about <strong>40°</strong>, because slowing down
makes her hull cheaper to push. So the best angle moves with the wind, the waves and the state of her bottom, and a polar is worth having (<a href="#guide=2.16" data-guide="2.16">2.16</a>).</p>
<p><strong>What a sailor can do with it.</strong></p>
<ul>
<li><strong>Clean the bottom.</strong> Weed adds to ε_water, the bigger half. It costs height as well as speed.</li>
<li><strong>Stow what makes windage.</strong> Upwind, drag is subtracted almost straight from the drive (<a href="#guide=3.3" data-guide="3.3">3.3</a>).</li>
<li><strong>Don&#39;t pinch a slow boat.</strong> Slow, the keel must work at a larger angle, and ε_water grows just when you wanted it small.</li>
<li><strong>Sail flat.</strong> Heel makes both angles worse (<a href="#guide=3.11" data-guide="3.11">3.11</a>).</li>
</ul>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;the keel stops the boat going sideways and squeezes her forward, like a wet pip between fingers.&quot; There is no squeezing. Two wings push against each other, and the small difference between their angles points ahead.</p>
<p class="callout callout-sure"><strong>How sure is this?</strong> The theorem is geometry. The angles are the model&#39;s, and they inherit its hull and sail data.</p>
`},{lab:`forces/resolve`},{lab:`water-side/two-angles`},{html:`<p><em>Learn it step by step in Learn chapters <a href="#" data-chapter="6">6</a> and <a href="#" data-chapter="9">9</a>.</em></p>
`}],words:713},{id:`3.13`,num:`3.13`,title:`Downwind: a different regime`,blocks:[{html:`<p><strong>The idea.</strong> Upwind, the air follows both sides of the sails, and they act as wings. Off the wind
the picture changes in two steps:</p>
<ul>
<li>On a <strong>broad reach</strong> (apparent wind about 90–135°), a spinnaker is still a wing: a very deep one,
standing on end. The flow separates at its sharp luff, reattaches further back, and the sail
makes lift that now points mostly forward. Richards, Johnson &amp; Stanton (2001) call spinnakers
&quot;vertical wings&quot;.</li>
<li>Only toward a <strong>dead run</strong> does the flow separate off the whole sail. A running spinnaker is
closer to a parachute, driven by drag, than to a wing.</li>
</ul>
<p>What the upper half of a reaching spinnaker does is surprising. Wind-tunnel measurements show a
<strong>leading-edge vortex</strong>: the air that separates at the luff rolls up into a swirl over the lee side.
It grows toward the head, merges with the tip vortex, and makes more than a tenth of the sail&#39;s lift
(Arredondo-Galeana &amp; Viola 2018). Later tests found these vortices are shed and carried downstream
at about half the wind speed, rather than sitting still. They also found that the lift slope
doesn&#39;t depend on the sail&#39;s twist, so treating the sail as a stack of horizontal strips still works
downwind (Arredondo-Galeana, Babinsky &amp; Viola 2023). The lower half of the sail is dominated by
separation at the leech instead.</p>
<p><strong>Precisely.</strong> The tool uses the same force model for spinnakers, with deep camber (20%). Running,
they are mostly past stall, in the flat-plate part of the curve. Headsails are <strong>blanketed</strong> by the
main once the apparent wind is aft of 135°: their force falls by 0.6 × (AWA − 135°)/45°. The 3D view
adds the spinnaker&#39;s leading-edge vortex and leech separation to its flow picture (<a href="#guide=5.17" data-guide="5.17">5.17</a>).</p>
<p><strong>Worked example.</strong> J/80 with its asymmetric, Auto-Trim on:</p>
<ul>
<li>10 kt, 135° true: the apparent wind is 7.0 kt at 95°, and the boat does 6.6 kt with every band of
the spinnaker attached;</li>
<li>20 kt, 135°: about 12.3 kt, past the hull-resistance model&#39;s range (<a href="#guide=3.9" data-guide="3.9">3.9</a>);</li>
<li>20 kt, 150°: the apparent wind is at 128°, the spinnaker&#39;s telltales all read stalled, and the
boat does 9.65 kt.</li>
</ul>
<p>With spinnakers, every boat&#39;s downwind speed is within 91–102% of its ORC spinnaker polar at
110–150° true, without tuning (<a href="#guide=7.3" data-guide="7.3">7.3</a>).</p>
<p><strong>Why jibing angles beat running square.</strong> Fast boats sail a zigzag downwind. Heading up a little brings the wind forward and strengthens it, and if the extra speed is worth more than the extra distance, she arrives first. In light air almost every
boat gains. As the wind rises a heavy boat nears hull speed, so extra wind buys her little, and she does best running deep. A light one keeps gaining. The same triangle explains it upwind and down (<a href="#guide=3.12" data-guide="3.12">3.12</a>).</p>
<p class="callout callout-tool"><strong>In the tool:</strong> in 3D, the <strong>Main + asymmetric</strong> plan at 12–15 kt and 120–140° true. Watch the
smoke on the spinnaker, and set a <strong>Vorticity (rotation)</strong> slice across the boat just behind the spinnaker.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;downwind, the sails just catch the wind like a bag.&quot; That is only true near a
dead run. Most fast downwind sailing, and all asymmetric sailing, uses the spinnaker as a lift-making
wing. That is why the trimmer plays the sheet constantly at the edge of the luff curling.</p>
`}],words:555},{id:`3.14`,num:`3.14`,title:`Explore: why a sail lifts`,blocks:[{html:`<blockquote>
<p><strong>Explore-level theory</strong>, beyond a normal sailing course, shown at the <strong>Explore</strong> setting.
Introduce it only after a student can trim by telltales (<a href="#guide=4.8" data-guide="4.8">4.8</a>).</p>
</blockquote>
<p><strong>The idea.</strong> A sail lifts because it sets up a <strong>circulation</strong>: a net swirl of air round it that
speeds the flow on the lee side and slows it on the windward side. The pressure difference that
comes with that flow pattern pushes on the sail. Three popular explanations get this wrong.</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Myth</th>
<th>The claim</th>
<th>Why it fails</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Equal transit time</strong></td>
<td>Air over the curved side has farther to go, so it must speed up to meet the air from the other side at the trailing edge</td>
<td>Nothing makes the two streams meet, and they don&#39;t: the lee-side air arrives <em>first</em>. For a sail it fails even on its own terms, because both faces of a sail are the same length</td>
</tr>
<tr>
<td><strong>Impact</strong> (bouncing particles)</td>
<td>Air is like pellets hitting the windward side and bouncing off</td>
<td>Air flows round the whole sail, and the lee side does much of the work. The flow turns well ahead of the luff (<strong>upwash</strong>), which bouncing pellets can&#39;t do</td>
</tr>
<tr>
<td><strong>Venturi slot</strong></td>
<td>The jib funnels air into a fast jet over the main</td>
<td>Measurements and models show the opposite near the main&#39;s luff (<a href="#guide=3.15" data-guide="3.15">3.15</a>)</td>
</tr>
</tbody></table></div>
<p><strong>The mechanism: circulation.</strong> The flow round a sail can be described as a plain flow past its
shape, plus a circulating flow round it. The circulation exists because viscosity makes the air
leave the sharp trailing edge, the leech, smoothly: the <strong>Kutta condition</strong>. The strength of the
circulation sets the lift: lift per unit of span = ρ·V·Γ, the <strong>Kutta–Joukowski relation</strong>, where Γ
is the circulation. The speed differences and the pressure differences are parts of the same flow
pattern; neither causes the other. Arvel Gentry brought this framework to sailing in the 1970s and
80s (Gentry 1971, 1973, 1981), and corrected decades of sailing textbooks.</p>
<p><strong>Where the circulation comes from: the starting vortex.</strong> When a sail or wing first starts to move,
the flow tries to whip round the sharp trailing edge, can&#39;t, and rolls up into a small vortex that
is left behind. The total spin in the flow must stay zero, so an equal and opposite circulation is
left bound round the sail.</p>
<p>Gentry&#39;s <strong>bathtub experiment</strong> (Gentry 1981) lets anyone see this:</p>
<ol>
<li>Sprinkle powder on still bath water.</li>
<li>Draw a slightly curved card along at a small angle.</li>
<li>Watch the starting vortex peel off and stay put.</li>
<li>Lift the card out near the far end. A second vortex spins the other way where the card
was. It is as strong as the first, though it may look bigger because it is spread along the card. It is the bound circulation that made the lift.</li>
</ol>
<p class="callout callout-tool"><strong>In the tool:</strong> <a href="#" data-chapter="5">Learn chapter 5</a> runs the bathtub as a model you can slow down and measure, with
Wagner&#39;s curve for how fast the lift builds. In 3D, turn on <strong>Starting vortices</strong> (<strong>Flow → Layers</strong>)
and press <strong>Ease the sheets, then trim in</strong> or <strong>Tack</strong> (1.12.3 has the details). The ring round each
sail is its circulation; the vortex left at the leech turns the other way and is carried astern.
With the Model Lab&#39;s <strong>Sail force lags a sudden change (Wagner)</strong> switched on, the model&#39;s own force
follows Wagner&#39;s curve too: a sudden sheet-in on a J/80 gives about half the extra force at once,
about 80% after a second and 90% after two (<a href="#guide=5.18" data-guide="5.18">5.18</a>). The point for students: lift
needs circulation, and circulation can only be built by shedding its opposite into the wake, which
takes a few chords of air going past. Steady sailing is the same with it on or off.</p>
`},{lab:`circulation/bathtub`},{html:`<p><strong>A second correct lens: momentum.</strong> The sail turns the airflow, and the air pushes back (Newton&#39;s
third law). This is mathematically equivalent to the circulation view, not a competing theory. It
is <em>not</em> the impact myth: the whole flow is turned, on both sides of the sail and well ahead of and
behind it (upwash and downwash).</p>
<p><strong>Where this tool sits.</strong> Sail designers use vortex-lattice and panel methods, and full
computational fluid dynamics (CFD) for the most demanding work (Chapin et al. 2008 apply viscous
CFD to the jib and main together). This tool is much simpler: calibrated lift and drag curves for
each height band, plus a small vortex-panel calculation for the sails&#39; effect on each other (<a href="#guide=5.6" data-guide="5.6">5.6</a>).
The 3D view adds a whole-rig vortex field built on the same circulation (<a href="#guide=5.17" data-guide="5.17">5.17</a>). That puts it closer
to analytic circulation theory than to CFD, and far more accurate than the venturi story.</p>
<p class="callout callout-tool"><strong>In the tool:</strong> at <strong>Explore</strong>, in 3D, the flow-model picker (<strong>Flow → Layers</strong>, or the <strong>Explore</strong>
tab): <strong>Equal transit (myth)</strong>, <strong>Newtonian impact (myth)</strong> and <strong>Circulation (real)</strong>. With <strong>Equal
transit (myth)</strong>, two tagged parcels show the lee parcel arriving first. Then set a slice with the
<strong>Pressure (cp)</strong> color map. In the <strong>Wind tunnel</strong>&#39;s 2D slice, <strong>Why it pulls</strong> measures the lift three ways, from pressure, turned air and
circulation, and the answers agree within a few percent (<a href="#guide=1.15" data-guide="1.15">1.15</a>).</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;the air speeds up because the lee side is longer.&quot; Even for a thick aircraft
wing, the path-length argument predicts far too little lift. For a sail, whose two faces are the
same length, it predicts none at all. The tool&#39;s J/80 main makes a C_L of about 1.2 at mid-height in
10 kt: the lift is real, so the explanation has to be something else.</p>
<p><em>Learn it step by step in <a href="#" data-chapter="5">Learn chapter 5</a>.</em></p>
`}],words:955},{id:`3.15`,num:`3.15`,title:`Explore: the slot, corrected`,blocks:[{html:`<blockquote>
<p><strong>Explore-level theory</strong>, shown at the <strong>Explore</strong> setting.</p>
</blockquote>
<p><strong>The idea.</strong> The traditional story says the jib funnels air into a fast jet over the main&#39;s lee
side. Research says otherwise:</p>
<ul>
<li>Each sail sets up a circulation. In the gap between them, the two circulations partly cancel.</li>
<li>So <strong>less air goes through the slot</strong>, and near the front of the main it moves <strong>slower than it
would with the main alone</strong>.</li>
<li>That softens the main&#39;s suction peak near its luff, and the pressure rise the flow has to climb
toward the leech. So the main can work at a higher angle before it stalls.</li>
<li>In return, the main&#39;s upwash lets the jib point higher, and the jib&#39;s leech exits into fast air.
That makes the jib more powerful than its size suggests.</li>
<li>Sheet the jib too hard and the slowing goes too far: the main&#39;s luff loses its pressure
difference and backwinds.</li>
</ul>
<p><strong>The aircraft connection.</strong> Aircraft designers met the same physics with slats and slotted flaps.
A.M.O. Smith&#39;s 1975 Wright Brothers Lecture set out five effects of a gap between two lifting
surfaces. Three matter for sails:</p>
<ul>
<li>the <strong>slat effect</strong>: the forward sail lowers the suction peak on the sail behind it;</li>
<li>the <strong>circulation effect</strong>: the rear sail&#39;s upwash raises the forward sail&#39;s circulation;</li>
<li>the <strong>dumping effect</strong>: the forward sail&#39;s trailing edge sits in fast air, so its flow can carry
more load before separating.</li>
</ul>
<p>Pepper &amp; van Dam (1996) summarize all five.</p>
<p><strong>How the claims were checked.</strong> Gentry&#39;s claims were checked against Smith&#39;s aerodynamics (as
summarized by Pepper &amp; van Dam), the CFD study of Paton &amp; Morvan (2009), the wind-tunnel pressures of
Viola &amp; Flay (2011), and a two-element vortex-panel calculation run for this project:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Claim</th>
<th>Status</th>
</tr>
</thead>
<tbody><tr>
<td>The jib lowers the suction peak and flow speed over the front of the main&#39;s lee side, compared with the main alone, which delays separation on the main</td>
<td><strong>Confirmed.</strong> In the project&#39;s calculation the peak at the main&#39;s luff all but disappears. (Its exact size without the jib has no meaning: an infinitely thin edge gives an infinite peak in frictionless flow)</td>
</tr>
<tr>
<td>Less air passes between the headstay and the mast than with the main alone</td>
<td><strong>Confirmed.</strong> 40–80% less in the calculation</td>
</tr>
<tr>
<td>The main&#39;s upwash lets the jib point higher</td>
<td><strong>Confirmed.</strong> About 11° of upwash at the jib&#39;s luff in the calculation; about 15° in Gentry&#39;s 1971 map</td>
</tr>
<tr>
<td>The jib&#39;s leech sits in faster-than-wind flow, which raises the jib&#39;s circulation and resistance to stall</td>
<td><strong>Confirmed.</strong> 1.13–1.35 times the wind in the calculation; about 1.28 in Gentry&#39;s map</td>
</tr>
<tr>
<td>Over-sheeting the jib backwinds the main, because the pressure on the main&#39;s lee luff rises</td>
<td><strong>Confirmed</strong>, and it happens even without viscosity</td>
</tr>
<tr>
<td>&quot;Flow in the slot is slower than the wind&quot;</td>
<td><strong>Nuanced: avoid saying it.</strong> It is slower than with the main alone <em>near the main&#39;s luff</em>, but <em>faster</em> than the wind at the slot&#39;s exit (the jib&#39;s leech)</td>
</tr>
<tr>
<td>The combined rig makes more lift than the sails separately</td>
<td><strong>True in practice, but mostly through viscosity.</strong> Without viscosity, lift only moves from the main to the jib. Say &quot;it lets the main work at a higher angle without stalling&quot;, not &quot;the slot creates lift&quot;</td>
</tr>
</tbody></table></div>
`},{lab:`slot/gentry`},{html:`<p><strong>Reading the mid-rig slice.</strong> The 3D view shows this as a live picture. Set it up at <strong>Explore</strong>:
J/80, 10–12 kt, close-hauled, Auto-Trim on; the <strong>Overhead</strong> camera (<strong>2</strong>); a <strong>Horizontal</strong> slice
at about 45–55% (<strong>Flow → Slice</strong>); color map <strong>Speed vs freestream</strong>; streamlines on. This is the
picture Gentry drew in 1971, around a jib and main at 10 kt. Read it from upwind to downwind:</p>
<ol>
<li><strong>Upwash ahead of the rig.</strong> A chord or so ahead of the jib, the streamlines already bend toward
the lee side, before the air reaches any sail. Gentry&#39;s calculation gives about +15° at the jib&#39;s
luff. The jib meets wind that has already been turned, which is why it can point higher.</li>
<li><strong>Fast lee side of the jib.</strong> Orange along the jib&#39;s lee side, just behind its luff: about 1.7
times the wind in Gentry&#39;s map.</li>
<li><strong>Slowed flow at the main&#39;s luff.</strong> Blue in the gap near the front of the main&#39;s lee side. This
is the key observation: the air here is <em>slower</em> than with the main alone (Gentry: about 0.56 of
the wind speed). The main&#39;s suction peak is softened, so it can be trimmed harder before it
stalls.</li>
<li><strong>Fast exit at the jib&#39;s leech.</strong> Orange where the jib&#39;s leech meets the gap: the jib &quot;dumps&quot;
its flow into air that the main has sped up (Gentry: about 1.28 times the wind).</li>
<li><strong>Lee side of the main.</strong> Behind the gap, the main&#39;s lee side runs faster than the wind, less
peaky near the luff than a lone main, and slows toward the leech.</li>
<li><strong>Slow windward faces, and downwash behind.</strong> Blue on both windward faces. Behind the main&#39;s
leech the streamlines turn back past the original wind direction, and take several boat lengths
to recover.</li>
</ol>
<p>Switch the color map to <strong>Pressure (cp)</strong>. The same picture shows suction (blue) where the air was
fast, and pressure (orange) on the windward faces.</p>
<p><strong>Precisely</strong> (<a href="#guide=5.6" data-guide="5.6">5.6</a>): at every height, a vortex-panel calculation, with and without the other sails,
gives each sail an <strong>induced angle</strong> and a <strong>leading-edge relief</strong> ratio. The jib gets upwash; the
main is headed. The induced angle is applied at 35% strength, because the ORC-calibrated
coefficients already contain a typical rig&#39;s interference, and real sails are finite. A softened
suction peak delays the main&#39;s stall by up to 5°; this is where the net slot benefit lives in the
model. When the relief goes too far, the main is backwinded.</p>
<p><strong>Worked example: what the slot is worth.</strong> The reference J/80, 10 kt, 45°, in the Model Lab, with Auto-Trim&#39;s trim. With the slot interaction on, the jib&#39;s upper bands are lifted by 5–7° of upwash, the main&#39;s are headed by 2–3.5°, and the main
sits about 6° below its stall angle at mid-height. Switch <strong>Sails affect each other (slot)</strong> off, at the same trim. The main is now only about 1.5° from stall, its foot has stalled, and the boat is 0.12 kt slower and heels 4° less: she has lost power. At 14 kt,
48° the sails are flatter and further from stall, and the loss almost vanishes (0.01 kt). The lesson to remember: <strong>without the jib&#39;s help the main stalls about 5° sooner.</strong></p>
<p class="callout callout-tool"><strong>In the tool:</strong> at <strong>Explore</strong>, in 3D, switch the flow model between <strong>Venturi slot (myth)</strong> and
<strong>Corrected slot (real)</strong> with the mid-rig slice above. Color the main by <strong>Speed on the lee side</strong>
(<strong>Sails → Look → Color the sails by</strong>) with and without the jib: to take the jib away, switch the
<strong>Sail plan</strong> to <strong>Main + asymmetric</strong>, still upwind. Then use the Model Lab&#39;s slot switch.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> replacing one myth with its mirror image, &quot;the slot is slow air&quot;. Keep the
nuance: slower than a lone main <em>at the main&#39;s luff</em>, fast at the jib&#39;s leech. And keep the trim
advice, which never changed: don&#39;t over-sheet the jib, and if the main backwinds, ease the jib.</p>
<p class="callout callout-limit"><strong>Model limit:</strong> the 3D colors match the pattern and direction of Gentry&#39;s 2D map, not its exact
ratios, because the tool&#39;s field is 3D and takes its strength from the calibrated force model. The
35% coupling and the 5° stall delay are estimates still waiting for an instructor&#39;s check (<a href="#guide=6.4" data-guide="6.4">6.4</a>).
Teach the pattern and the trim rule, not the exact figures. The wind tunnel&#39;s 3D solver keeps 50 to 57% of the 2D effect, from the
sails&#39; limited height alone. The simulator&#39;s 35% also allows for the interference already inside its calibrated coefficients, so the two aren&#39;t
quite the same quantity, but 35% may be low.</p>
<p><em>Learn it step by step in <a href="#" data-chapter="8">Learn chapter 8</a>.</em></p>
`}],words:1323},{id:`3.16`,num:`3.16`,title:`Explore: the whole sail in 3D`,blocks:[{html:`<blockquote>
<p><strong>Explore-level theory</strong>, shown at the <strong>Explore</strong> setting, and mostly visible in the 3D view.</p>
</blockquote>
<p><strong>The idea.</strong> Sections 3.3–3.15 mostly think in horizontal slices, and so did Gentry: his flow
pictures are two-dimensional sections at about the height of the first batten (Gentry 1971). Real
sails are three-dimensional. A few whole-sail effects explain why the 3D view looks different from a
textbook picture:</p>
<ul>
<li><strong>Lift varies up the sail, and whatever it loses is shed.</strong> A near-triangular sail carries most
of its load low, and less toward the head. Every drop in circulation up the sail leaves the leech
as a trailing vortex. So the sail trails a sheet of swirling air from its whole leech, strongest
at the head and foot. That sheet sets up a <strong>downwash</strong> over and behind the sail, tilting the flow
the sail sees: the induced drag of 3.5.</li>
<li><strong>The sheet rolls up.</strong> Behind the leech the sheet doesn&#39;t stay a sheet. Within one or two sail
heights it winds itself up into one <strong>head vortex</strong> and one <strong>foot vortex</strong> per sail (Betz 1932).
The head vortex sits a little over two-thirds of the way up the luff, not at the head itself,
because it gathers everything shed above the height of peak load. A deck-sealed jib sheds almost
everything into its head vortex. A main over a boom gap has a real foot vortex, spinning the
other way.</li>
<li><strong>Where a tip vortex forms.</strong> It starts <em>at</em> the tip, along the top of the leech, where the load
falls away and air spills round from the high-pressure side. It strengthens as the rest of the
trailing sheet rolls into it. So a swirl close behind the head is right, and so is a fully formed
vortex well astern.</li>
<li><strong>The sea is a mirror; the deck is a partial seal.</strong> Air can&#39;t cross the sea surface. A rig whose
foot is sealed to the deck behaves as if it were reflected in the water, which roughly halves the
induced angle upwind. How well the foot seals matters: a deck-sweeping headsail seals best, a main
over a boom gap less well, a spinnaker not at all, and the seal is lost as the sails are eased.
Gentry&#39;s only 3D result, a 1988 calculation with the water as a mirror, already showed that a gap
under the foot loses load low on the rig. ORC&#39;s effective height (<a href="#guide=3.5" data-guide="3.5">3.5</a>) encodes the same thing.</li>
<li><strong>The vortices drift with the flow.</strong> Each rolled-up vortex is carried to leeward by the downwash,
as in CFD pictures, so far aft the wake has moved well to leeward.</li>
<li><strong>Spanwise flow.</strong> Near the head, the air on the windward face slides upward toward the tip, and
the air on the lee face is drawn downward: the classic pattern of tip leakage. Surface flow maps
of a full-scale test boat show exactly this (Tahara, Masuyama et al. 2012). The whole-rig smoke
rake shows it as dye that curves up on the windward face and down on the lee face near the head.</li>
<li><strong>Head vortices differ by rig.</strong> On a fractional rig (J/80), the jib&#39;s head vortex is shed below
the masthead and passes the main&#39;s leech. On a masthead rig (PS37), the jib and main head vortices
come off together (North Sails&#39; induced-drag article).</li>
<li><strong>The upper main can be backwinded while the lower main is fine.</strong> Full-scale pressure
measurements show the main&#39;s leading-edge suction peak only on the lower sections. Higher up,
with twist and the jib&#39;s header, it weakens, and can even turn to pressure on the lee side near
the luff (Giacobone 2017). That is the pressure picture behind &quot;the top of the main lifts first&quot;
when the jib is tight.</li>
<li><strong>The center of effort moves down as the upper main separates.</strong> Measurements on the same
full-scale boat found the real CE lower than an attached-flow model predicts, because the upper
main separates as the apparent wind widens (Tahara, Masuyama et al. 2012).</li>
<li><strong>Stalled wakes.</strong> Behind a stalled band there is a wedge of slow, swirling air; behind every
leech a thin wake; and a small turbulent pocket behind the mast. In the tool these are drawn
overlays, not computed flow.</li>
</ul>
<p><strong>Precisely</strong> (<a href="#guide=5.17" data-guide="5.17">5.17</a>): the 3D field sheds a vortex line from every boundary between bands, with the
strength of the drop in circulation there. It rolls the sheet up behind the leech into one head
vortex and one foot vortex per sail, adds the sea-surface mirror image, and uses a deck-gap factor
tied to ORC&#39;s effective-height curve. The check: for a J/80 at 12 kt close-hauled, the downwash 2.5
mast heights behind the CE comes out at 6.3° when scaled to C_L 1.4, against a 5–6° target from
ORC&#39;s effective height and lifting-line theory. The force model doesn&#39;t use this field. It keeps
its own rig-level aspect ratio (<a href="#guide=3.5" data-guide="3.5">3.5</a>), and the field is built to carry the model&#39;s own circulation
on every strip.</p>
<p class="callout callout-tool"><strong>In the tool:</strong> in 3D, at <strong>Explore</strong>:</p>
<ul>
<li>turn on the <strong>Whole-rig smoke rake</strong> (<strong>Flow → Layers</strong>) to see twist, the flow rolling round
the head and foot, and the separated upper leech when the top stalls;</li>
<li>the <strong>Tip vortices</strong> layer shows each sail&#39;s head and foot vortex as rings of streamlines;</li>
<li>press <strong>Preset: head vortices (1 chord behind the main)</strong> in <strong>Flow → Slice</strong>;</li>
<li>set an <strong>Across the boat</strong> slice with the <strong>Vorticity (rotation)</strong> map, and move it from the mast
to two chords behind the leech. The sheet leaves the leech as a continuous band, and gathers into
the head and foot vortices as the slice moves aft.</li>
</ul>
<p class="callout callout-mistake"><strong>Common mistake:</strong> assuming the flow at mid-height is the flow everywhere. A sail perfectly trimmed
at the middle telltale can be stalled at the head and luffing at the foot. That is why the
telltales come in threes.</p>
`}],words:977},{id:`3.17`,num:`3.17`,title:`Explore: the sail is cloth, not a wing`,blocks:[{html:`<blockquote>
<p><strong>Explore-level theory</strong>, shown at the <strong>Explore</strong> setting.</p>
</blockquote>
<p class="callout callout-short"><strong>In short:</strong> a wing&#39;s shape is fixed. A sail&#39;s shape is a truce between the wind pushing it out and the cloth pulling back. Change either and it settles into a new shape.</p>
<p><strong>The idea.</strong> Blow on a handkerchief held by two edges and it bulges. The harder you hold the edges, the flatter it stays. A sail is the same. Three things follow, and each is something you can feel in a sheet:</p>
<ul>
<li><strong>You can&#39;t push a sail.</strong> Cloth carries pull, never push. If the pressure across it turns round, the sail turns inside out. That is luffing.</li>
<li><strong>A flatter sail pulls harder on its edges.</strong> To hold the same wind with less curve, the cloth must be tighter. That is why the sheet and backstay loads climb when you flatten.</li>
<li><strong>Wind changes the shape by itself.</strong> Cloth stretches and stays sag, so a sail gets fuller, with its draft further aft, as the wind rises: the opposite of what you want. Every flattening control on the boat exists to fight that.</li>
</ul>
<p><strong>Precisely.</strong> For a strip of sail curved between luff and leech, the tension per meter of height is the pressure difference times the radius of the curve:</p>
<pre><code>T = Δp · R          with  R = (c²/4 + d²) / (2·d)
</code></pre>
<p>where c is the chord and d the depth at its deepest point.</p>
<p><strong>Worked example.</strong> A main 2.5 m across, at mid-height:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th></th>
<th>Pressure difference</th>
<th>Depth</th>
<th>Radius</th>
<th>Pull along the cloth</th>
</tr>
</thead>
<tbody><tr>
<td>Medium air</td>
<td>40 Pa</td>
<td>12% (30 cm)</td>
<td>2.75 m</td>
<td>110 N per meter of height</td>
</tr>
<tr>
<td>A breeze, same shape</td>
<td>100 Pa</td>
<td>12% (30 cm)</td>
<td>2.75 m</td>
<td>275 N per meter</td>
</tr>
<tr>
<td>A breeze, flattened</td>
<td>100 Pa</td>
<td>8% (20 cm)</td>
<td>4.0 m</td>
<td>400 N per meter</td>
</tr>
</tbody></table></div>
<p>The pressures are rounded examples. The point is the last column: flattening the sail <em>raised</em> the load by nearly half, on top of what the wind had done.</p>
<p><strong>Where theory stands.</strong> The shape of a flexible sail and the flow past it have to be found together. That was first solved for a simple two-dimensional sail around 1961 (<a href="#" class="guide-cite" data-ref="sa-24">SA-24</a>) and is reviewed by Newman
(<a href="#" class="guide-cite" data-ref="sa-26">SA-26</a>; a free, readable survey is <a href="#" class="guide-cite" data-ref="sa-38">SA-38</a>). Designers now couple a flow solver to a cloth solver. <strong>This tool doesn&#39;t.</strong> Its controls set the shape directly, with rules built to be right in direction (<a href="#guide=5.5" data-guide="5.5">5.5</a>). The cloth-tension colors in 3D
are worked out afterward, from the formula above (<a href="#guide=5.19" data-guide="5.19">5.19</a>).</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;wrinkles are always bad.&quot; A wrinkle is a map of where the cloth is pulled. Small ones along the luff in light air say the draft isn&#39;t being dragged forward, which is right (<a href="#guide=2.18" data-guide="2.18">2.18</a>).</p>
`},{lab:`forces/cloth-pull`},{html:`<p><em>Learn it step by step in <a href="#" data-chapter="6">Learn chapter 6</a>.</em></p>
`}],words:470},{id:`3.18`,num:`3.18`,title:`Why size matters`,blocks:[{html:`<p class="callout callout-short"><strong>In short:</strong> make a boat twice as long and she doesn&#39;t get twice as stiff. She gets far stiffer. Size changes what wind a boat can stand, how fast she can go, and how she feels.</p>
`},{fig:`size-scaling`,alt:`How stiffness, sail carrying power, hull speed and wind limit grow with length for boats of the same shape`,caption:`Same shape, different length, compared with an 8 m boat. Stiffness grows fastest.`,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 395" font-family="system-ui, 'Segoe UI', Roboto, sans-serif"><title>How things grow with size</title><line x1="60" y1="335" x2="410" y2="335" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="54" y="340" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">1</text><line x1="60" y1="280.5" x2="410" y2="280.5" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="54" y="285.5" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">2</text><line x1="60" y1="208.5" x2="410" y2="208.5" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="54" y="213.5" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">5</text><line x1="60" y1="154" x2="410" y2="154" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="54" y="159" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">10</text><line x1="60" y1="99.5" x2="410" y2="99.5" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="54" y="104.5" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">20</text><line x1="60" y1="45" x2="410" y2="45" stroke="var(--border,#d5dbe2)" stroke-width="1"/><text x="54" y="50" text-anchor="end" fill="var(--text-muted,#5b6776)" font-size="14">40</text><text x="60" y="354" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">8</text><text x="176.7" y="354" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">12</text><text x="293.3" y="354" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">16</text><text x="410" y="354" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="14">20</text><line x1="60" y1="335" x2="410" y2="335" stroke="var(--text-muted,#5b6776)" stroke-width="1.5"/><text x="235" y="375" text-anchor="middle" fill="var(--text-muted,#5b6776)" font-size="15">Length, m (same shape)</text><text x="26" y="33" text-anchor="start" fill="var(--text-muted,#5b6776)" font-size="15">Times an 8 m boat</text><polyline points="60,335 74.6,315.9 89.2,298 103.8,281 118.3,264.8 132.9,249.5 147.5,234.9 162.1,220.9 176.7,207.5 191.3,194.7 205.8,182.3 220.4,170.5 235,159 249.6,148 264.2,137.3 278.8,127 293.3,117 307.9,107.4 322.5,98 337.1,88.9 351.7,80 366.3,71.4 380.8,63 395.4,54.8 410,46.9" fill="none" stroke="var(--c-drive,#009e73)" stroke-width="3" stroke-linejoin="round"/><text x="420" y="51.9" text-anchor="start" fill="var(--c-drive,#009e73)" font-size="14" font-weight="600">Stiffness (length⁴)</text><polyline points="60,335 74.6,320.7 89.2,307.2 103.8,294.5 118.3,282.4 132.9,270.9 147.5,259.9 162.1,249.4 176.7,239.4 191.3,229.7 205.8,220.5 220.4,211.6 235,203 249.6,194.7 264.2,186.7 278.8,179 293.3,171.5 307.9,164.3 322.5,157.2 337.1,150.4 351.7,143.7 366.3,137.3 380.8,131 395.4,124.9 410,118.9" fill="none" stroke="var(--text,#1b2430)" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 4"/><text x="420" y="123.9" text-anchor="start" fill="var(--text,#1b2430)" font-size="14" font-weight="600">Weight, heeling moment (length³)</text><polyline points="60,335 74.6,325.5 89.2,316.5 103.8,308 118.3,299.9 132.9,292.2 147.5,284.9 162.1,277.9 176.7,271.2 191.3,264.8 205.8,258.7 220.4,252.7 235,247 249.6,241.5 264.2,236.2 278.8,231 293.3,226 307.9,221.2 322.5,216.5 337.1,211.9 351.7,207.5 366.3,203.2 380.8,199 395.4,194.9 410,190.9" fill="none" stroke="var(--c-tw,#0072b2)" stroke-width="3" stroke-linejoin="round"/><text x="420" y="195.9" text-anchor="start" fill="var(--c-tw,#0072b2)" font-size="14" font-weight="600">Sail and wetted area (length²)</text><polyline points="60,335 74.6,332.6 89.2,330.4 103.8,328.2 118.3,326.2 132.9,324.3 147.5,322.5 162.1,320.7 176.7,319.1 191.3,317.5 205.8,315.9 220.4,314.4 235,313 249.6,311.6 264.2,310.3 278.8,309 293.3,307.8 307.9,306.5 322.5,305.4 337.1,304.2 351.7,303.1 366.3,302 380.8,301 395.4,300 410,299" fill="none" stroke="var(--c-heel,#d55e00)" stroke-width="3" stroke-linejoin="round" stroke-dasharray="3 4"/><text x="420" y="297" text-anchor="start" fill="var(--c-heel,#d55e00)" font-size="14" font-weight="600">Hull speed, wind limit (√length)</text></svg>
`},{html:`<p><strong>The idea.</strong> Keep a boat&#39;s shape and change only her length, L:</p>
<div class="guide-table"><table>
<thead>
<tr>
<th>Quantity</th>
<th>Grows with</th>
<th>Twice as long means</th>
</tr>
</thead>
<tbody><tr>
<td>Sail area, wetted area</td>
<td>L²</td>
<td>4 times</td>
</tr>
<tr>
<td>Weight</td>
<td>L³</td>
<td>8 times</td>
</tr>
<tr>
<td>Heeling moment in the same wind</td>
<td>L³</td>
<td>8 times</td>
</tr>
<tr>
<td>Righting moment</td>
<td>L⁴</td>
<td><strong>16 times</strong></td>
</tr>
<tr>
<td>Hull speed</td>
<td>√L</td>
<td>1.4 times</td>
</tr>
<tr>
<td>Wind that heels her to the same angle</td>
<td>√L</td>
<td>1.4 times</td>
</tr>
</tbody></table></div>
<p>Heeling moment is a force (L²) on a lever (L). Righting moment is a weight (L³) on a lever (L). The second wins as boats grow. That is why:</p>
<ul>
<li>a small boat reefs first, and leans on her crew;</li>
<li>a big boat carries proportionally taller rigs and still stands up;</li>
<li>crew weight on the rail is most of a dinghy&#39;s stability, half of a J/80&#39;s, and a small part of a cruiser&#39;s (<a href="#guide=3.6" data-guide="3.6">3.6</a>);</li>
<li>a scaled-up dinghy would be a very stiff yacht, and a scaled-down yacht would fall over.</li>
</ul>
<p><strong>Worked example.</strong> Stretch the J/80 (8.0 m) to the PS37&#39;s 11.25 m with the same shape. She would need √(11.25/8.0) = 1.19 times the wind for the same heel: 14 kt instead of 12. The real PS37 needs even more, because she carries
more ballast for her size.</p>
<p><strong>Speed feels different too.</strong> Hull speed grows only with √L, so a big boat is faster in knots, but slower in boat lengths per second. That is why a J/80 at 6 kt feels quick, and a 20 m yacht at 9 kt feels stately.</p>
<p><strong>Limits.</strong> Real boats aren&#39;t scaled copies. Long ones are built slimmer and lighter for their size, and waves don&#39;t scale with the boat: the same 1 m chop that stops a J/24 hardly troubles a 15 m yacht. The rules themselves are plain arithmetic, found in any
yacht-design textbook such as <a href="#" class="guide-cite" data-ref="r12">R12</a>.</p>
<p class="callout callout-mistake"><strong>Common mistake:</strong> &quot;she&#39;s bigger, so she&#39;s safer to push.&quot; The margin is larger, but so is every load: the pull on a genoa sheet grows with sail area, and a hand that could hold a J/80&#39;s jib can&#39;t hold a cruiser&#39;s.</p>
`},{lab:`capstone/scale`},{html:`<p><em>Learn it step by step in <a href="#" data-chapter="10">Learn chapter 10</a>.</em></p>
`}],words:392}];export{e as default};