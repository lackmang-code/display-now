---
title: "Wide-FOV Single-Layer 2D Pupil-Expansion Geometric Array Waveguide for Augmented Reality Near-Eye Displays"
searchTitle: "Single-layer 2D pupil-expansion AR waveguide: 1.7 mm thick, 56.5° diagonal field of view, 12 mm eyebox, 320:1 contrast ratio, 86% transmittance, 82% luminance uniformity, 7 partially reflective mirrors"
summary: "In AR glasses, thinness and field of view have not been achieved together. Stacking two layers widens the field of view but pushes thickness past 3 mm, while a single thin layer let stray light drop the contrast ratio below 100:1. A single 1.7 mm layer delivered a 56.5° diagonal field of view and a 320:1 contrast ratio at the same time."
section: paper
reporter: PEER
lang: en
translationOf: 2026-12-08-ar-waveguide-pupil-expansion
publishedAt: 2026-12-08
collectWeekStart: '2026-11-30'
readingMinutes: 5
tags: [augmented reality, waveguides, pupil expansion, near-eye displays, stray light]
sources:
  - type: paper
    title: "Wide-FOV Single-Layer 2D Pupil-Expansion Geometric Array Waveguide for Augmented Reality Near-Eye Displays"
    url: https://doi.org/10.1002/nap2.70365
---

In augmented reality glasses, the waveguide is the optical component that carries the image from a small display device to the eye. It takes in the image at one end, reflects it along the inside of the plate, and couples it out again in front of the eye. The plate must be thin for the device to be glasses, but making it thinner narrows the range of ray angles that can travel inside it, and the field of view shrinks with it.

A geometric array waveguide couples out the image through partially reflective mirrors embedded at an angle inside the plate. It is the structure actually used in glasses-type products, and its design involves three pairs of competing requirements: thinness and field of view, transmittance and contrast ratio, and performance and mass-production cost. Shuo Qiao and six co-authors at the College of Intelligence Science and Technology, National University of Defense Technology, China, treated all three within a single design and fabrication framework.

## The three existing routes each hit a different wall

One-dimensional pupil expansion widens the output in only one axis. The structure is simple, but the diagonal field of view stays below 40°, and accommodating interpupillary distances that differ from person to person requires an optical engine larger than 1 cm<sup>3</sup>. This runs directly against the goal of thinness.

Stacking two layers for two-dimensional expansion lets horizontal and vertical expansion be handled separately. The eyebox, the range in which the eye can be placed, grows beyond 10 mm × 10 mm, but with two layers the total thickness exceeds 3 mm and the weight on one eye exceeds 15 g. That is heavy for glasses worn all day.

The remaining route is two-dimensional expansion in a single layer, and three problems stood in the way. The energy distribution of light across the full field of view was not properly controlled, so the fabricated part departed from the design values. Unintended higher-order reflections at the edges of the expansion region became stray light, which dropped the contrast ratio below 100:1. Nanoscale process errors shifted the exit pupil position and distorted ray angles, lowering luminance uniformity across the screen by more than 30%.

## Matching the exit pupil using the edge rays

When the field of view is widened, the first thing to go wrong is not the center of the image but the edges. The researchers took the rays at the limits of the field of view as the reference and adjusted the tilt of the prism that couples light into the plate together with the eyebox position. They first prevented the edge rays from propagating incorrectly inside the plate and then enlarged the field of view.

<figure class="fig-single">
  <img src="/articles/2026-12-08-ar-waveguide-pupil-expansion/fov-exit-pupil-matching.webp" alt="Schematic comparing, for each field-of-view range, the paths rays take through the waveguide and the positions where the exit pupil forms when the field of view is maximized" />
  <figcaption>Figure 1. Maximum field-of-view optimization and exit pupil matching. Compares how ray propagation and exit pupil formation change with the field-of-view range. <span class="src">Nanophotonics (2026) Figure 2, CC BY 4.0</span></figcaption>
</figure>

Using this method for a 65 mm × 50 mm waveguide with an exit pupil distance of 18 mm, the maximum field of view achievable by design came out at 50° horizontal × 40° vertical, or 61.2° diagonal. For comparison with commercial products, Lumus Maximus has a 50° diagonal and HoloLens 2 a 52° diagonal. The authors note, however, that this value is an example showing the upper limit of the optimization method, and that a real design must also weigh stray light, image continuity and machining cost. The waveguide actually fabricated therefore uses 50° horizontal × 30° vertical, or 56.5° diagonal. The vertical direction could reach 33.4° in theory, but 30° was chosen as a round number with margin.

Seven partially reflective mirrors are embedded in the plate at a 25° tilt. The 3.2 mm spacing between mirrors follows directly from the 1.7 mm thickness and the tilt. Rather than giving every mirror the same reflectance and transmittance, the researchers graded them along the array direction so that light remains for the mirrors further along.

## Stray light is cut where it forms, not blocked afterward

Stray light forms when light leaves its intended path and reflects at the edges of the expansion region. The researchers first separated the mechanisms by which stray light arises, then cut it off in different ways in the vertical expansion region and the horizontal expansion region. Because the approach modifies the structure to remove the paths themselves, it reduced stray light across the full field of view without sacrificing transmittance.

<figure class="fig-single">
  <img src="/articles/2026-12-08-ar-waveguide-pupil-expansion/stray-light-suppression.webp" alt="Figure showing the mechanism of stray light formation in a 2D geometric array waveguide, stray light in the vertical expansion region, and the result of cutting it off by modifying the structure" />
  <figcaption>Figure 2. Stray light suppression in the 2D geometric array waveguide. The stray light formation mechanism, stray light in the vertical expansion region and the result of structural improvement are placed side by side. <span class="src">Nanophotonics (2026) Figure 3, CC BY 4.0</span></figcaption>
</figure>

## Tolerances set by splitting process errors into four types

The process for making this structure consists of bonding, cutting and coating. The researchers divided the resulting errors into four types of parallelism: the surface parallelism of the horizontal expansion region, the surface parallelism of the vertical expansion region, and the parallelism of the partially reflective mirrors in each region. The four affect imaging quality differently, which determines which ones must be held more tightly.

<figure class="fig-single">
  <img src="/articles/2026-12-08-ar-waveguide-pupil-expansion/parallelism-errors.webp" alt="Figure showing separately how waveguide surface parallelism errors and partially reflective mirror parallelism errors each affect ray propagation and imaging quality" />
  <figcaption>Figure 3. Effect of process errors on imaging quality. Compares how ray propagation changes for each type of parallelism error. <span class="src">Nanophotonics (2026) Figure 4, CC BY 4.0</span></figcaption>
</figure>

After establishing the relation between errors and imaging quality across the whole process, they set the tolerance specifications at the point where imaging performance and manufacturability both hold. Narrowing tolerances only in favor of performance lowers yield, and loosening them fails to reach the design values.

## The projection optics were designed together

The projection optics that feed the image into the waveguide were made separately. The total length is shorter than the 25 mm design specification and the maximum lens aperture is 13 mm. The modulation transfer function curves, which indicate imaging sharpness, exceeded the specification across the full field of view.

<figure class="fig-single">
  <img src="/articles/2026-12-08-ar-waveguide-pupil-expansion/projection-optics.webp" alt="Figure showing the optical path diagram and 3D layout of the projection optics that feed images into the 2D waveguide, and the modulation transfer function curves for each field angle" />
  <figcaption>Figure 4. Projection optics design. Optical path diagram, 3D layout and modulation transfer function curves for each field angle. <span class="src">Nanophotonics (2026) Figure 5, CC BY 4.0</span></figcaption>
</figure>

## Measured, thinness and field of view held together

The prototype is a single layer 1.7 mm thick. It achieved a 56.5° diagonal field of view, a 12 mm × 12 mm eyebox, 86% visible transmittance and 82% luminance uniformity across the screen. The contrast ratio, which stray light had pushed below 100:1, rose to 320:1.

<figure class="fig-single">
  <img src="/articles/2026-12-08-ar-waveguide-pupil-expansion/prototype-imaging.webp" alt="Photographs of the assembled prototype 2D waveguide near-eye display module and imaging results with images overlaid on a real scene in the background" />
  <figcaption>Figure 5. Prototype assembly and imaging of the 2D waveguide near-eye display module. <span class="src">Nanophotonics (2026) Figure 6, CC BY 4.0</span></figcaption>
</figure>

## The next bottleneck is the light source, not the waveguide

The remaining problem the authors identified is not the optics but the light-emitting side. The 0.39-inch micro OLED panel currently used has a luminance of about 1000 nit, and optical efficiency is lost while passing through the waveguide, so the luminance at the eye falls short of what augmented reality requires. Use in bright surroundings needs the image to be brighter than the outside light, and that margin is not there.

The authors named LCoS and microLED as alternatives. On the microLED side, red subpixel efficiency has long been the sticking point, so glasses-type products will stand only when light sources and waveguides advance at the same pace. This issue's weekly brief covers progress on that red subpixel separately.

The field of view should also not be read from a single figure. The 56.5° diagonal combines 50° horizontal and 30° vertical, and the vertical is only slightly more than half the horizontal. The 61.2° obtained by widening the vertical to 40° is a design value and was not fabricated and measured. How much of the variation in interpupillary distance the 12 mm × 12 mm eyebox covers is also a separate issue in product design.

Still, where the numbers stand is clear. Two-dimensional expansion that used to exceed 3 mm in thickness was brought down to a single 1.7 mm layer while the contrast ratio rose from below 100:1 to 320:1. Whether a device can be glasses depends on thickness and weight, and whether it can be used outdoors depends on transmittance and contrast ratio. This study measured those four items together on the same prototype.
