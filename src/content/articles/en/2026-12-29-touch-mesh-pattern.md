---
title: "Metal Mesh Touch Electrodes and Dummies Formed by Cutting Lines"
searchTitle: "Metal mesh touch electrodes and dummies formed by cutting lines: mesh line width and sheet resistance in on-cell touch (On-Cell TSP), cut patterns, diamond and snowflake electrodes, branch width and touch-induced change, dummy electrodes, pitch and coordinate error"
summary: "The touch electrodes of a flexible OLED are made by cutting the lines of a continuous metal mesh. In an analysis of ITO electrodes between glass, adding branches doubles the mutual capacitance, but the change produced by a touch grows only 1.2 times. Dummies reduce the coupling to the cathode but raise the resistance, and turning 62% of an electrode into a dummy triples its resistance."
section: tech-note
reporter: TEKER
lang: en
translationOf: 2026-12-29-touch-mesh-pattern
publishedAt: 2026-12-29
collectWeekStart: '2026-12-21'
readingMinutes: 13
tags: [touchscreen, on-cell touch, metal mesh, touch electrode, dummy electrode, Y-OCTA, mutual capacitance]
series:
  id: teker-deep
  part: 4
  episode: 2
featured: false
sources:
  - type: patent
    title: "US12105905B2 Touch display panel and electronic device (BOE, granted 2024-10-01 · branch structure, empty areas and dummies, line width)"
    url: "https://patents.google.com/patent/US12105905B2/en"
  - type: patent
    title: "US11592947B2 Touch structure and touch display panel (BOE, granted 2023-02-28 · branch dimensions, dummy area and resistance, pitch)"
    url: "https://patents.google.com/patent/US11592947B2/en"
  - type: patent
    title: "US11460940B2 Display panel, touch control structure and display device (BOE, granted 2022-10-04 · mesh unit shapes, cut density and repeat unit)"
    url: "https://patents.google.com/patent/US11460940B2/en"
  - type: patent
    title: "US10698548B2 Touch panel and organic light emitting diode display panel (Wuhan CSOT, priority date 2018-08-06 · line width, cut gap, boundary shapes)"
    url: "https://patents.google.com/patent/US10698548B2/en"
  - type: patent
    title: "US12260035B2 (LG Display · floating dummies made by cutting the mesh, and parasitic capacitance)"
    url: "https://patents.google.com/patent/US12260035B2/en"
  - type: patent
    title: "US11893192B2 Interpolation electrode patterning for capacitive-grid touch sensor (Sensel, granted 2024-02-06 · linearity error at 4 mm pitch, touch sensors in general)"
    url: "https://patents.google.com/patent/US11893192B2/en"
  - type: patent
    title: "US10969918B2 Touch panel metal grid structure with increased mutual capacitance (Wuhan CSOT, granted 2021-04-06 · circular electrodes)"
    url: "https://patents.google.com/patent/US10969918B2/en"
  - type: patent
    title: "US11681389B2 Touch sensor and display device (Samsung Display, granted 2023-06-20 · openings inside electrodes, strain gauges and dummies)"
    url: "https://patents.google.com/patent/US11681389B2/en"
  - type: patent
    title: "US11455064B2 (Wuhan CSOT · bending life by width and shape of the metal line)"
    url: "https://patents.google.com/patent/US11455064B2/en"
  - type: paper
    title: "B. Cannon, Electrostatic Simulation Methodology for Capacitive Touch-Screen Panels, master's thesis, Dublin City University (2014 · analysis of diamond and snowflake patterns)"
    url: "https://doras.dcu.ie/20201/"
  - type: paper
    title: "J. Lee et al., Robust Touch Screen Readout System to Display Noise Using Multireference Differential Sensing Scheme for Flexible AMOLED Display, Micromachines 13(6):942 (2022)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9227910/"
  - type: paper
    title: "X. Sun et al., Digital Simulation and Design Rule for Avoiding Metal-Reflection Mura in OLED FMLOC Products, SID 2021 Digest P-98 (abstract checked)"
    url: "https://doi.org/10.1002/sdtp.14981"
  - type: paper
    title: "S. Byun et al. (Samsung Electronics), ISSCC 2023 26.3 (touch controller for flexible OLEDs larger than 10 inches, abstract checked)"
    url: "https://doi.org/10.1109/ISSCC42615.2023.10067374"
  - type: article
    title: "Infineon, AN234185 PSoC 4 CAPSENSE touchpad design guide (2025-11 · pitch of diamond electrodes)"
    url: "https://www.infineon.com/assets/row/public/documents/30/42/infineon-an234185-psoc-4-capsense-touchpad-design-guide-applicationnotes-en.pdf"
---

In a drawing, the touch electrodes on thin-film encapsulation appear as rows of diamonds. No such metal plates exist in the actual panel. What exists is a grid of thin metal lines covering the whole screen, the metal mesh, with its lines cut at set positions. The drive electrode Tx and the sense electrode Rx described in [the previous episode](/en/article/2026-12-22-yocta-structure) are separated by these cuts.

Electrode design is therefore a matter of deciding where to cut. Cutting along the outline of the electrodes produces Tx and Rx, and cutting a closed loop inside an electrode produces a dummy that is connected to neither. Cuts are also made on purpose at positions where they do not divide an electrode. This episode follows the design variables in order, starting from the mesh unit and line width and moving on to cuts, electrode outlines and branches, dummies, and pitch. At the end, the values are applied to a single 6.7-inch screen.

<figure class="fig-single">
  <img src="/articles/2026-12-29-touch-mesh-pattern/cut-to-electrodes.svg" alt="Three-step drawing. Cutting the lines of one continuous metal mesh along the electrode boundary separates Tx from Rx, and one more cut on the inside produces a dummy with no signal connected." />
  <figcaption>How Tx, Rx and dummies are separated from a single mesh. Drawn with fewer grid cells.</figcaption>
</figure>

## Shape of the mesh unit

The metal lines of the mesh block light, so they run between the sub-pixels. One mesh cell is a ring surrounding an emission area, and its shape follows the pixel arrangement. BOE's US11460940B2 lists diamonds, triangles, rectangles, hexagons and combinations of several polygons as mesh unit shapes.

<figure class="fig-single">
  <img src="/articles/2026-12-29-touch-mesh-pattern/mesh-units.svg" alt="Three mesh unit shapes. In the diamond and the rectangle the metal lines run in two directions, and in the hexagon in three. Each cell contains one sub-pixel." />
  <figcaption>Shapes of the mesh unit. Redrawn based on US11460940B2 Fig. 2. The color arrangement of the sub-pixels is an example.</figcaption>
</figure>

A mesh cell and a touch electrode differ greatly in size. The panel tested in a 2022 Micromachines paper has a pixel pitch of 50 μm. If the mesh spacing is also taken as 50 μm, one electrode cell with a pitch of 4 mm holds 80 mesh cells per side, or 6,400 in total. This means the outline of an electrode can be drawn in steps of 50 μm, so shapes more complex than a diamond can be made without adding masks.

## Resistance and aperture ratio set by line width

The line width is a few μm. US11460940B2 gives 5 μm or less, and Wuhan CSOT's US10698548B2 gives 0.5 to 5 μm. BOE's US12105905B2 explains that thick lines block light and become noticeable, while thin lines break easily and have higher resistance.

The resistance can be calculated simply. The effective sheet resistance of the mesh is the sheet resistance of the metal film multiplied by the ratio of mesh spacing to line width. For aluminum 0.3 μm thick laid at a spacing of 50 μm, it is 2.2 Ω/□ at a line width of 2 μm, 1.3 Ω/□ at 3.5 μm and 0.9 Ω/□ at 5 μm. The open area between the lines is then 92%, 86% and 81%, respectively. These are lower limits based on bulk resistivity, and the resistance of an actual thin film is higher. Because the lines run between the pixels, not all of the reduction in open area becomes a loss of light.

Bending also places a condition on line width. Wuhan CSOT's US11455064B2 states that the wider the line, the shorter its bending life. In a test comparing lines of the same 3 μm width, the sine-wave shape lasted longest, ahead of the straight line and the square wave. This is why lines cannot be widened on the basis of resistance alone.

<figure class="fig-single">
  <img src="/articles/2026-12-29-touch-mesh-pattern/line-width.svg" alt="On the left, a curve showing the sheet resistance of the mesh falling as the line width grows, with the open area at each line width. On the right, a curve showing the capacitance between the metal line array and the cathode as a percentage of a parallel plate, by encapsulation thickness." />
  <figcaption>Sheet resistance and open area by line width, and coupling to the cathode by encapsulation thickness. All values are calculated.</figcaption>
</figure>

Because the metal lines cover little area, their capacitance to the cathode might be expected to be small in proportion, but the calculation shows otherwise. Lines 3.5 μm wide laid in one direction only at a spacing of 50 μm cover 7% of the area. With an encapsulation of 15 μm, the capacitance between this array and the cathode is 46% of that of a metal plate of the same area. The reason is that the electric field from the edges and top surfaces of the lines also reaches the cathode. With an encapsulation of 100 μm, the ratio becomes 85%.

In the same calculation, reducing the line width from 5 μm to 2 μm raises the resistance 2.5 times but lowers the capacitance to the cathode by only 20%. Thinning the lines is not an effective way to cut parasitic capacitance substantially. This is why dummies, which take whole metal lines out of the electrode, are needed.

## Cuts that divide electrodes and cuts that do not

In the example of US10698548B2, the gap where a metal line is cut at an electrode boundary is 3 to 20 μm. Every line passing through the boundary must be cut for Tx and Rx to be insulated. If even one strand remains connected, the two electrodes are shorted.

If only the boundary is cut, however, it can become visible, because a row of positions with missing metal reflects differently from its surroundings. Cuts are therefore scattered inside the electrodes as well. The inner cuts do not divide the electrode. In a grid, when one strand is cut the current detours through the neighboring lines.

<figure class="fig-single">
  <img src="/articles/2026-12-29-touch-mesh-pattern/cut-map.svg" alt="On the left, a mesh with metal lines cut only at the boundary, where the boundary shows as an empty line. On the right, a mesh with cuts scattered at the same density inside the electrodes, where the boundary stands out less." />
  <figcaption>Cuts placed only at the boundary and cuts scattered over the whole area. The cut positions are an example to show the principle of US11460940B2.</figcaption>
</figure>

US11460940B2 controls this distribution numerically. It divides the mesh into three regions, namely electrode interior, boundary and bridge, and defines cut density as the number of cuts in a repeat unit divided by the number of mesh units. The ratio of cut densities among the three regions is kept at 0.7 to 1.3. The number of consecutive cuts on pairs of opposite sides is limited to three or fewer.

The size of the repeat unit also has an upper limit. The cut pattern repeats at a fixed period, and if the period is long the eye distinguishes it as stripes. The patent has the pattern repeat 10 or more times within a visual angle of 1 degree, and for devices with a distance of 100 to 400 mm between screen and eye it gives 0.2 to 0.4 mm as the maximum length of the repeat unit. With a mesh spacing of 50 μm, this means the same pattern repeats every 4 to 8 cells. In the abstract of a 2021 SID paper, the same company also reported making a device with no visible mura by using a cut map that divides the touch unit into three regions.

## Electrode outlines: diamond, circle, bar and branched

Where the boundary is placed determines the outline of the electrode. The basic form is the diamond. When the Tx and Rx diamonds alternate like a checkerboard, the two electrodes share the screen without overlapping.

There are many variations on the outline. Wuhan CSOT's US10969918B2 lines up circular electrodes and uses the remaining area as the opposite electrode. The ring-shaped cut around each circle is 1 to 20 μm wide. The patent gives its purpose as enlarging the area where Tx and Rx adjoin to increase the mutual capacitance, and reducing interference from the cathode. Another layout crosses long bars. However, the abstract of a paper Samsung Electronics presented at ISSCC in 2023 states that in flexible OLEDs larger than 10 inches, the capacitive load of a bar-type sensor exceeds 500 pF when the encapsulation is thinner than 10 μm.

A diamond with branches added is also called a snowflake. A 2014 thesis from Dublin City University analyzed and compared the two outlines in the same stack, with ITO electrodes between glass. At a pitch of 5 mm, the mutual capacitance is 0.54 pF for the diamond and 1.12 pF for the snowflake, 2.1 times as large. The change when a finger touches, however, was 0.26 pF and 0.31 pF, only 1.2 times as large.

<figure class="fig-single">
  <img src="/articles/2026-12-29-touch-mesh-pattern/diamond-snowflake.svg" alt="Comparison of mutual capacitance and touch-induced change for diamond and snowflake electrodes. At pitches of 4, 5 and 6 mm the capacitance roughly doubles, but the touch-induced change grows 1.2 times." />
  <figcaption>Capacitance and touch-induced change of the diamond and the snowflake. The values come from an analysis of ITO electrodes between glass and are not those of on-cell touch.</figcaption>
</figure>

This difference is the core of pattern design. The signal a touch IC reads is not the mutual capacitance itself but the amount by which a finger reduces it. Lengthening the boundary raises the capacitance, but much of the newly created electric field stays close to the electrodes, where a finger on the cover cannot change it. In the same thesis, the share of the capacitance that a finger changes is 48% for the diamond and 28% for the snowflake.

The gap between electrodes acts in the same direction. Widening the gap of the diamond from 100 μm to 500 μm reduces the mutual capacitance to one third, from 1.02 pF to 0.33 pF, while the change falls by 30%, from 0.30 pF to 0.21 pF. The cut gap in a metal mesh is 20 μm or less, so the share of the electric field confined right beside the electrodes is larger.

## Lengthening the Tx-Rx boundary with branches

The second role of the cuts is to set the capacitance. The mutual-capacitance method uses the electric field between Tx and Rx placed side by side, so the longer the boundary where the two electrodes face each other, the larger the mutual capacitance. Making the electrodes larger also lengthens the boundary, but the area overlapping the cathode then grows as well and the load on the electrode increases.

The area is therefore kept and only the boundary is lengthened. US10698548B2 shapes the boundary as pulses or sawteeth to increase the length over which the two electrodes adjoin. US12105905B2 extends branches from the body of the electrode and interleaves them with the branches of the neighboring electrode. The patent explains that because the perimeter grows for the same area, the mutual capacitance can be raised without increasing the self-capacitance.

<figure class="fig-single">
  <img src="/articles/2026-12-29-touch-mesh-pattern/edge-shapes.svg" alt="Four shapes of the Tx-Rx boundary. The number of metal lines cut at the boundary is compared in the order straight, pulse, sawtooth and branched." />
  <figcaption>Boundary shape and number of metal lines cut. The multiples are counted from this drawing, and the depth and width of the branches are examples.</figcaption>
</figure>

Branch dimensions are set relative to the electrode pitch. BOE's US11592947B2 gives a branch length of 1/10 to 1/3 of the pitch, a width of 1/10 to 1/4, and a spacing between neighboring branches of 1/20 to 1/10. At a pitch of 4 mm, this is a length of 0.4 to 1.3 mm, a width of 0.4 to 1 mm and a spacing of 0.2 to 0.4 mm. US12105905B2 places 3 to 10 branches on one side of the body.

The touch-induced change also explains why branches are not made infinitely narrow. The electrostatic field was calculated by simplifying the mesh on thin-film encapsulation to alternating Tx and Rx strips of equal width. The encapsulation was set to 15 μm, and the finger was treated as a ground plane covering the entire cover.

<figure class="fig-single">
  <img src="/articles/2026-12-29-touch-mesh-pattern/branch-width.svg" alt="On the left, a curve in which the mutual capacitance keeps growing as the electrode strips narrow. On the right, a curve in which the touch-induced change stops growing once the strips are narrower than a certain width. Cover thicknesses of 0.3, 0.5 and 0.7 mm are compared." />
  <figcaption>Calculated mutual capacitance and touch-induced change by branch width. The blue band is the range of branch widths US11592947B2 gives for a pitch of 4 mm.</figcaption>
</figure>

Narrowing the strips from 1 mm to 0.5 mm raises the mutual capacitance by 67%. With a cover of 0.3 mm, the touch-induced change grows by 27%. Narrowing them further to 0.2 mm raises the capacitance by another 86%, but the change grows by only 7%. With a thicker cover of 0.7 mm, even going from 1 mm to 0.5 mm increases the change by only 4%. Branches much narrower than the distance to the finger do not contribute to the touch signal.

The 0.4 to 1 mm given in the patent overlaps the range in this calculation where the change has almost finished growing. The thicker the cover, moreover, the less reason there is to narrow the branches. This means the electrode outlines of a foldable with a thin cover and a bar-type phone with a glass cover do not need to be the same. The calculated change is 29 to 86 fF per 4 mm × 4 mm, the same order of magnitude as the several tens of fF the Micromachines paper gives for flexible panels.

## Capacitance lowered and resistance raised by dummies

A dummy is mesh left inside an electrode or between electrodes with no signal connected. Filling the space with dummies instead of leaving it without metal keeps the film uniform. US12105905B2 explains that placing dummies in the same layer as the touch electrodes improves film uniformity and product yield.

Dummies also even out the visible pattern. Samsung Display's US11681389B2 makes openings in the middle of the touch electrodes and places strain gauges that measure pressure there. Openings without a gauge are filled with floating dummies, because leaving them empty would change the reflectance of ambient light and could make a pattern visible. The dummy position in the middle of an electrode also serves as space for another sensor.

The electrical role is to reduce the electrode area. A smaller area lowers two capacitances. One is the parasitic capacitance between the electrode and the cathode. LG Display's US12260035B2 states that floating dummies made by cutting the mesh reduce the parasitic capacitance between the touch sensor and the display section. US12105905B2 makes the empty area larger in the longer of the two electrodes, because a longer electrode carries a larger load.

The other is the capacitance between the finger and the electrode. In flexible products with thin covers, this value increases. US11592947B2 explains that when a large finger or several fingers touch while the device is weakly grounded, this capacitance affects the sensed touch amount and causes false recognition, and it gives dummies inside the electrodes as one of the solutions.

<figure class="fig-single">
  <img src="/articles/2026-12-29-touch-mesh-pattern/dummy-tradeoff.svg" alt="On the left, a cross-section in which the coupling to the finger and the cathode is reduced in an electrode with a dummy. On the right, a graph in which the metal area falls linearly and the resistance rises ever more steeply as the dummy ratio grows." />
  <figcaption>Effect of the dummy, and resistance. The right side was calculated by treating one electrode cell 2.8 mm on a side as a resistor network on a 50 μm grid, and is not a measurement.</figcaption>
</figure>

The price is resistance. The same patent states that if the dummy area is too large, the resistance of the electrode rises and touch sensitivity falls. How much it rises can be calculated by treating the mesh as a resistor network. When the center of an electrode cell without branches is turned into a dummy, the resistance is 1.8 times as high with the dummy at 42% of the electrode, 3.0 times at 62% and 4.5 times at 74%. The area falls in proportion to the dummy ratio, but the resistance rises steeply as the strip carrying the current narrows.

Paths for the current are therefore left between the dummies. Instead of one large dummy, US11592947B2 divides the dummy into several and places strip-shaped electrodes that cross between them. The patent explains that this structure prevents the touch blind zone that arises when a dummy extends continuously over a long distance, and that the strips act as signal paths and lower the resistance. Each strip has two or more paths of continuous metal line.

<div class="sim-embed" data-sim="touch-mesh-pattern-demo">
  <template data-sim-note>Change the number and length of the branches and the size of the dummy to see how the Tx-Rx boundary length, the metal area of the electrode and the resistance change. The electrode pitch is 4 mm and the mesh spacing is 50 μm. The resistance is obtained by assuming that every metal line has the same resistance, applying a voltage across the two ends of one electrode cell and solving the grid circuit, and is not a measurement. All three values are relative, with an electrode without branches or a dummy set to 100%. Capacitance is not calculated, and the connecting lines inside the dummy shown in the patent drawings are not included.</template>
</div>

Adding only three pairs of branches in the simulation leaves the metal area unchanged while the boundary becomes 2.4 times as long. The resistance also rises, to 1.6 times, because the width available to the current narrows by as much as the branches of the opposite electrode cut in. Branches and dummies share the same metal, so an electrode with more branches has less room for dummies.

## Electrode pitch and coordinate error

The last variable is the electrode pitch. US11592947B2 gives 3.7 to 5 mm, on the grounds that the area where a finger touches is about 4 mm in diameter. Infineon's touchpad design guide also recommends 3.8 to 5 mm as the pitch of diamond electrodes. The guide explains that a smaller pitch gives higher coordinate accuracy but increases the number of channels and lengthens the RC time constant, which can lower the maximum scan speed in large panels.

Calculated for a 6.7-inch 20:9 screen, Tx and Rx total 45 electrodes at a pitch of 5 mm and 61 at 3.7 mm. Reducing the pitch by 26% takes 36% more electrodes.

Touch coordinates are calculated much more finely than the pitch. One finger changes the capacitance of several nodes together, so the position between them is found by a weighted average of the different changes at each node. This interpolation requires neighboring electrodes to share the signal. When the branches of an electrode reach into the next cell, the range over which the signals overlap widens.

<figure class="fig-single">
  <img src="/articles/2026-12-29-touch-mesh-pattern/pitch-linearity.svg" alt="On the left, a comparison of linearity error between the conventional pattern and the interpolation pattern at a pitch of 4 mm, 0.44 and 0.32 mm, and 0.65 and 0.41 mm. On the right, a curve in which the number of electrodes in a 6.7-inch panel falls as the pitch grows." />
  <figcaption>Linearity error of two patterns with the same electrode pitch, and number of electrodes by pitch. The left side shows values US11893192B2 reported for touch sensors in general, and the right side shows calculated values.</figcaption>
</figure>

Sensel's US11893192B2 reported this effect in numbers. When a contact 7 mm in diameter was moved in a straight line over a conventional pattern with an electrode pitch of 4 mm, the 99th percentile of the linearity error was 0.44 mm. At the same pitch, a pattern with auxiliary electrodes inserted between neighboring electrodes gave 0.32 mm. For a contact 4 mm in diameter, 0.65 mm fell to 0.41 mm. This sensor is a general capacitive grid, not a metal mesh on a display, so the values cannot be carried over directly to on-cell touch. They should be read as evidence that coordinate error differs by pattern even at the same pitch.

## Values applied to a 6.7-inch screen

Applying the values so far to a single 6.7-inch 20:9 screen shows the scale of the electrodes. The screen measures 155.2 mm × 69.8 mm.

| Item | Value | Basis |
|---|---|---|
| Electrode pitch | 4 mm | Example in US11592947B2 |
| Number of electrodes | 39 + 17, 663 nodes | Screen dimensions ÷ pitch |
| Mesh cells in one node | 6,400 | Mesh spacing 50 μm |
| Cut gap at the boundary | 3 to 20 μm | US10698548B2 |
| Branch width and length | 0.4 to 1.0 mm, 0.4 to 1.3 mm | Ratios in US11592947B2 |
| Sheet resistance of the mesh | 1.3 Ω/□ | Aluminum 0.3 μm, line width 3.5 μm, calculated |
| Touch-induced change at a node | About 36 to 80 fF | Strip width 0.5 to 1.0 mm, cover 0.3 to 0.7 mm, calculated |
| Parasitic capacitance of an Rx electrode | 470 to 549 pF | Measured on a 6.7-inch panel with 15 μm encapsulation |

The difference between the last two rows shows the conditions on-cell touch works under. The capacitance one electrode line forms with the cathode is several hundred pF, while the amount one finger changes at a node is several tens of fF. They differ by a factor of about 10,000. The purpose of the electrode pattern is to raise the smaller one and lower the larger one. The measured panel used 16 Tx and 34 Rx, so assuming the same aspect ratio its pitch is 4.4 to 4.6 mm.

## Summary of the design variables

| Variable | What is gained by increasing it | Burden |
|---|---|---|
| Cuts inside the electrode | Boundary less visible | Fewer current paths |
| Number and length of branches | Longer boundary and higher mutual capacitance, area unchanged | Narrower width for the current, narrow branches do not contribute to the touch-induced change |
| Dummy area | Lower capacitance to the cathode and the finger | Higher resistance |
| Electrode pitch | Fewer channels | Lower coordinate accuracy |
| Metal line width | Lower resistance, lower risk of breakage | Blocks light and is noticeable, shorter bending life |

The five variables in the table cannot be set independently. Branches, dummies and inner cuts all reduce the lines that carry current in the same mesh. Higher resistance lengthens the RC time constant, in which it is multiplied by the parasitic capacitance of the electrode, so the gain from lowering the capacitance with dummies is what remains after subtracting the increase in resistance.

Most of the dimensions in this episode are patent embodiments, not values used in products. The resistance multiples are calculations that assume uniform line resistance, and the capacitances are two-dimensional calculations that simplify the electrodes to parallel strips. The corners and bridges of actual electrodes are not included. No public data was found that measured resistance and touch-induced change together while varying the branch width or dummy ratio on the same flexible panel.
