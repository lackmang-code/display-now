---
title: "High-Aspect-Ratio Nanostructured Parylene-C Films for Broadband Antireflection in OLEDs"
searchTitle: "OLED antireflection nanostructures: parylene-C aspect ratios from 2 to 200, anodic aluminum oxide templates, 0.98% specular reflectance, capillary-force deformation, angular color shift from 0.044 to 0.023"
summary: "Sharper nanostructures might seem to keep lowering reflection, but they do not. Reflectance is lowest at an aspect ratio of 20 and rises again above it, the result of a refractive index gradient competing with capillary forces that collapse the structures during rinsing. The angular color shift was cut in half."
section: paper
reporter: PEER
lang: en
translationOf: 2026-12-01-parylene-antireflection-aspect-ratio
publishedAt: 2026-12-01
collectWeekStart: '2026-11-23'
readingMinutes: 4
tags: [OLED, antireflection, nanostructures, parylene, angular color shift]
sources:
  - type: paper
    title: "High-Aspect-Ratio Nanostructured Parylene-C Films for Broadband Antireflection in OLEDs"
    url: https://doi.org/10.1002/aelm.70644
---

A screen looks washed out in bright surroundings not because the panel fails to emit light. It is because ambient light reflects off the surface and comes back. Ambient contrast depends more on surface reflectance than on panel luminance.

Nanostructures are one way to reduce reflection. They create a surface layer slightly denser than air but looser than the bulk material, so that the refractive index changes gradually rather than abruptly. When the refractive index changes gradually at a boundary, reflection decreases.

Does that mean longer and sharper structures always work better? Juhwan Lee and 10 co-authors at the Department of Creative Convergence Engineering and the Research Institute of Printed Electronics and 3D Printing, Hanbat National University, answered that question by sweeping aspect ratios from 2 to 200.

## Changing the aspect ratio changes the morphology in three stages

The researchers varied the pore diameter and depth of anodic aluminum oxide templates to make parylene-C nanostructures with different aspect ratios. Parylene-C was deposited uniformly inside the template pores by chemical vapor deposition, and the template was then dissolved away chemically.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/fabrication.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="Schematic showing step by step the process of making nanostructured parylene-C films with an anodic aluminum oxide template" />
  <figcaption>Figure 1. Fabrication of nanostructured parylene-C films using an anodic aluminum oxide template. <span class="src">Advanced Electronic Materials (2026) Figure 1, CC BY 4.0</span></figcaption>
</figure>

The resulting structures fell into three stages by aspect ratio. At an aspect ratio of 2, the nanopillars stood vertically and separately. At 20, the pillars tilted but kept their shape. At 200, the pillars clumped together.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/sem-morphology.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="Field emission scanning electron microscope images of nanostructured parylene-C films made with three aspect ratios, placed side by side" />
  <figcaption>Figure 2. Field emission scanning electron microscope images of the nanostructures at each aspect ratio. <span class="src">Advanced Electronic Materials (2026) Figure 2, CC BY 4.0</span></figcaption>
</figure>

The cause of the clumping lies at the end of the process. While the films are rinsed and dried after the template is dissolved, capillary forces pull on the thin, long pillars. The longer the pillar, the more vulnerable it is to that force. Raising the aspect ratio builds a structure that is optically favorable and, at the same time, one that is harder to keep standing.

## Reflectance is not monotonic in aspect ratio

Reflectance did not keep falling as the aspect ratio increased. It was lowest at an intermediate aspect ratio and rose again above it. This is the result of two effects acting in opposite directions. Longer structures make the refractive index gradient more gradual and reduce reflection, but they also collapse and disrupt that gradient.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/reflectance-gradient.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="Specular reflectance spectra of the nanostructured parylene-C films and a schematic showing the effective refractive index of the aspect ratio 20 structure changing gradually with depth" />
  <figcaption>Figure 3. (a) Specular reflectance spectra, (b) effective refractive index gradient of the aspect ratio 20 structure. <span class="src">Advanced Electronic Materials (2026) Figure 3, CC BY 4.0</span></figcaption>
</figure>

The best point was an aspect ratio of 20. Specular reflectance stayed below 2% across 400 nm to 700 nm and was 0.98% at 550 nm. Below 2% across the visible range and below 1% at the center wavelength is low enough for an antireflection film.

The researchers chose this structure and examined it with wavelength-resolved finite-difference time-domain calculations. These calculations show how light emitted from the device is divided among optical modes.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/fdtd-modes.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="Finite-difference time-domain results showing the light extraction mechanism of the aspect ratio 20 nanostructured parylene-C film, comparing angle-resolved electric field intensity distributions of the reference and coated devices" />
  <figcaption>Figure 4. Finite-difference time-domain calculation of the light extraction mechanism of the aspect ratio 20 film. <span class="src">Advanced Electronic Materials (2026) Figure 4, CC BY 4.0</span></figcaption>
</figure>

The share of the air mode rose from 18.8% to 19.6%, and the substrate mode trapped inside the substrate fell from 24.0% to 23.2%. The waveguide mode and the surface plasmon polariton mode were nearly unchanged. What the film changed was not the inside of the device but the condition for light to exit at the topmost boundary.

## Efficiency nearly unchanged, color shift halved

Measured in devices, the gain was small. Compared with the reference device, normal-direction current efficiency was 5% to 6% higher, and external quantum efficiency integrated over the full hemisphere was similar. The authors also stated that the efficiency gain is small.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/oled-performance.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="Graph panels comparing the current density-voltage-luminance characteristics and optical characteristics of an OLED covered with the aspect ratio 20 nanostructured parylene-C film and an uncovered reference OLED" />
  <figcaption>Figure 5. Optoelectronic and optical characteristics of OLEDs with and without the film. <span class="src">Advanced Electronic Materials (2026) Figure 5, CC BY 4.0</span></figcaption>
</figure>

The value showed up elsewhere. The color shift as the viewing angle was rotated from 0 degrees to 80 degrees fell from 0.044 to 0.023 in Δ(x, y). That is nearly half. The 0.98% reflectance and this color shift improvement are the real gains of the film.

The authors attributed the small efficiency gain to residual wetting, clumping and structural irregularity in the fabricated aspect ratio 20 film. The structures did not come out as uniform as the calculation assumed.

## Distance to industry

What this study offers is less a single optimum than the fact that the optimum lies in the middle. When designing antireflection nanostructures, pushing only toward higher aspect ratios passes a point and then reverses. What sets that point is not optics but process, because capillary forces during rinsing and drying collapse the structures.

Parylene-C is already a material applied by chemical vapor deposition, and anodic aluminum oxide templates are not new. The work is therefore closer to finding a process window than to developing a material. Even so, the step of dissolving away the template would need its own validation before entering a large-area panel line.

The numbers should be read under narrow conditions. The color shift from 0.044 to 0.023 comes from measuring a single device set, and the authors also noted that more devices should be examined. The 5% to 6% efficiency gain is likewise a single condition in the normal direction.

The direction is still clear. Ambient contrast and angular color shift are items on panel specification sheets, and this film addresses both while leaving emission efficiency nearly untouched. It is a tool used at a different place from approaches such as light extraction films that change the inside of the device.
