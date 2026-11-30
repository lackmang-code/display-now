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
readingMinutes: 5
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

The resulting structures fell into three stages by aspect ratio. With a template of 100 nm pore diameter and 0.2 µm depth, the nanopillars stood vertically and separately (aspect ratio 2). With 200 nm and 4 µm, the pillars tilted but kept their shape (aspect ratio 20). With 70 nm and 70 µm, the pillars clumped together.

The third did not come out at its nominal aspect ratio. The template's nominal aspect ratio was 1000, but the replicated pillars were about 14 µm tall, giving a measured aspect ratio of about 200. The researchers offered two possibilities: parylene-C vapor may not have reached that deep into the pores, or the pillars may have deformed or broken while the template was dissolved and the film dried. They stated that electron microscopy alone cannot distinguish the two.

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

Placing the three values side by side shows the turn. Specular reflectance at 550 nm was 6.6% at aspect ratio 2, 0.98% at 20 and 1.7% at 200. Aspect ratio 20 stayed below 2% across 400 nm to 700 nm.

Aspect ratio 2 is highest because the distance over which the refractive index can change is short. With pillars only 0.2 µm tall, the transition from air to parylene-C is abrupt. At aspect ratio 200, the clumped bundles disturb the volume fraction distribution and break the continuity of the gradient. Structure remaining near the surface still forms a partial gradient, which kept reflectance at 1.7%.

The researchers built a depth-dependent refractive index profile with effective medium theory and calculated reflectance with the transfer matrix method. The results, 5.5%, 0.88% and 1.9%, matched the measured 6.6%, 0.98% and 1.7% in both order and magnitude. The refractive index of parylene-C was taken as 1.64 and that of air as 1.00.

The researchers chose this structure and examined it with wavelength-resolved finite-difference time-domain calculations. These calculations show how light emitted from the device is divided among optical modes.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/fdtd-modes.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="Finite-difference time-domain results showing the light extraction mechanism of the aspect ratio 20 nanostructured parylene-C film, comparing angle-resolved electric field intensity distributions of the reference and coated devices" />
  <figcaption>Figure 4. Finite-difference time-domain calculation of the light extraction mechanism of the aspect ratio 20 film. <span class="src">Advanced Electronic Materials (2026) Figure 4, CC BY 4.0</span></figcaption>
</figure>

The share of the air mode rose from 18.8% to 19.6%, and the substrate mode trapped inside the substrate fell from 24.0% to 23.2%. The waveguide mode and the surface plasmon polariton mode were nearly unchanged. What the film changed was not the inside of the device but the condition for light to exit at the topmost boundary.

## Efficiency nearly unchanged, color shift halved

Measured in devices, the gain was small. Normal-direction current efficiency rose from 24.7 cd/A to 26.0 cd/A at 4.0 V, 5% to 6% higher across the measured range of 3.1~4.6 V. External quantum efficiency integrated over the full hemisphere was between 5.9% and 6.4% for both devices, with a relative difference within 1%. The authors also stated that the efficiency gain is small.

The angular data make clear what happened. The coated device was about 6% brighter in the normal direction and slightly dimmer between 40 and 50 degrees. The total amount of light did not increase; its exit direction turned slightly toward the normal.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/oled-performance.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="Graph panels comparing the current density-voltage-luminance characteristics and optical characteristics of an OLED covered with the aspect ratio 20 nanostructured parylene-C film and an uncovered reference OLED" />
  <figcaption>Figure 5. Optoelectronic and optical characteristics of OLEDs with and without the film. <span class="src">Advanced Electronic Materials (2026) Figure 5, CC BY 4.0</span></figcaption>
</figure>

The value showed up elsewhere. The color shift as the viewing angle was rotated from 0 degrees to 80 degrees fell from 0.044 to 0.023 in Δ(x, y). That is nearly half. The 0.98% reflectance and this color shift improvement are the real gains of the film.

The authors attributed the small efficiency gain to residual wetting, clumping and structural irregularity in the fabricated aspect ratio 20 film. The structures did not come out as uniform as the calculation assumed.

## Distance to industry

What this study offers is less a single optimum than the fact that the optimum lies in the middle. When designing antireflection nanostructures, pushing only toward higher aspect ratios passes a point and then reverses. What sets that point is not optics but process, because capillary forces during rinsing and drying collapse the structures.

Parylene-C is already a material applied by chemical vapor deposition, and anodic aluminum oxide templates are not new. The work is therefore closer to finding a process window than to developing a material. Even so, the step of dissolving away the template would need its own validation before entering a large-area panel line.

On efficiency alone, this paper trails earlier work. A previous study of low-aspect-ratio (5 or below) moth-eye parylene-C films reported a 40% gain in electroluminescence and a 27% gain in current efficiency, far from this paper's 5% to 6%. What this study offers instead is the extension to aspect ratio 200 and the location of the turning point; the earlier study did not examine the regime where clumping and collapse occur.

The numbers should be read under narrow conditions. The color shift from 0.044 to 0.023 comes from measuring a single device set, and the authors also noted that more devices should be examined. The 5% to 6% efficiency gain is likewise a single condition in the normal direction. The authors also stated limits on the measurement side. Only specular reflectance was measured; total reflectance, diffuse reflectance and haze were not addressed. Because the angle of incidence was not separately verified, the contribution of reflection from the back of the film could not be separated.

The direction is still clear. Ambient contrast and angular color shift are items on panel specification sheets, and this film addresses both while leaving emission efficiency nearly untouched. It is a tool used at a different place from approaches such as light extraction films that change the inside of the device.
