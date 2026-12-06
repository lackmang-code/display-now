---
title: "Ultra-Wide-Color-Gamut With Dielectric Localized-Index-Matched Dimer Metasurfaces"
searchTitle: "Structural color metasurface gamut: titanium dioxide dimers, localized index-matching layer, 3.45 nm reflection linewidth, Q of 152.5, off-resonance reflectance of 0.007, 112% of Rec.2020, 211.7% of sRGB"
summary: "A wide gamut from structural color requires two things at once: a narrow reflection peak and suppressed background reflection outside the peak. Packing both into a single structure meant improving one degraded the other. Pairing the resonators narrowed the peak, a separate index-matching layer on top suppressed the background, and the result reached 112% of Rec.2020."
section: paper
reporter: PEER
lang: en
translationOf: 2026-12-08-dimer-metasurface-color-gamut
publishedAt: 2026-12-08
collectWeekStart: '2026-11-30'
readingMinutes: 4
tags: [structural color, metasurfaces, color gamut, titanium dioxide, reflective displays]
sources:
  - type: paper
    title: "Ultra-Wide-Color-Gamut With Dielectric Localized-Index-Matched Dimer Metasurfaces"
    url: https://doi.org/10.1002/nap2.70393
---

There are two ways to produce color. One is to have a dye or pigment absorb specific wavelengths. The other is to build a structure and let light interfere with it. The second is called structural color. It does not fade, it allows very small pixels, and it uses little material.

A metasurface makes structural color pixels by arranging resonators smaller than the wavelength. If the resonators are metal, losses from electron motion inside the metal and interband absorption broaden the reflection peak and lower reflection efficiency. Colors become dull and the achievable color range narrows. Moving to high-index dielectrics greatly reduces the loss and makes both electric and magnetic Mie resonances available.

A problem remains even with dielectrics. The reflection peak itself must be narrowed, and the background reflection leaking out at wavelengths away from the peak must be suppressed. Both are needed for vivid color, but when a single simple structure tries to handle both, improving one degrades the other. Jiajun Zhu and eight co-authors from the School of Instrumentation and Optoelectronic Engineering at Beihang University, the Hangzhou International Innovation Institute, and the Singapore University of Technology and Design split those two jobs between two structural elements.

## The structure is built in two stages

Rectangular titanium dioxide pillars sit on a silica substrate, not one at a time but in closely spaced pairs. Each pair is called a dimer. A silica layer is then placed only on the top faces of the titanium dioxide pillars. Because it is confined to the top faces rather than covering the whole area around the pillars, it is called a localized index-matching layer.

<figure class="fig-single">
  <img src="/articles/2026-12-08-dimer-metasurface-color-gamut/dimer-iml-structure.webp" alt="Schematic of a metasurface in which titanium dioxide dimer nanoresonators are arranged periodically on a silica substrate with a silica index-matching layer on their top faces" />
  <figcaption>Figure 1. All-dielectric metasurface made of titanium dioxide and silica. A localized index-matching layer sits on top of the dimer resonators on the substrate. <span class="src">Nanophotonics (2026) Figure 1, CC BY 4.0</span></figcaption>
</figure>

The unit cell is defined by the lattice period, the total length of the dimer, the pillar width, the gap between the two pillars, the titanium dioxide height, and the thickness of the index-matching layer.

## The numbers separate what each stage did

The researchers compared three structures side by side: a single resonator, paired resonators, and paired resonators with the matching layer on top. With a single resonator, the reflection peak was at 527.2 nm with a full width at half maximum of 20.58 nm and a Q factor, a measure of resonance sharpness, of 25.6. The average reflectance away from the peak was about 0.067.

Pairing the resonators reduced the full width at half maximum to 3.81 nm. Dimerization did the job of narrowing the peak.

Adding the index-matching layer kept the peak at 526.1 nm, narrowed the full width at half maximum slightly further to 3.45 nm, and raised the Q factor to about 152.5. The larger change was in the background. The average reflectance outside the peak fell from about 0.026 to about 0.007. This is where it becomes clear that the matching layer's job is background suppression.

<figure class="fig-single">
  <img src="/articles/2026-12-08-dimer-metasurface-color-gamut/spectral-multipole.webp" alt="Comparison of reflection spectra for the single-resonator, paired, and matching-layer structures, shown together with the multipole decomposition of each" />
  <figcaption>Figure 2. Reflection spectra and multipole decomposition of the three structures, showing where the narrow linewidth and low background reflection come from. <span class="src">Nanophotonics (2026) Figure 2, CC BY 4.0</span></figcaption>
</figure>

The narrow peak comes from magnetic dipole and electric quadrupole components, and the electric-dipole-like scattering that had produced the background was confirmed to be suppressed. The role of the periodic array was checked separately. An isolated dimer does not show the 526.1 nm peak, and changing the lattice period shifts the resonance wavelength along with it, approaching the Rayleigh anomaly on the substrate side. The resonance is a collective one produced by the array.

## The structure was optimized against color coordinates

With the mechanism established, the researchers optimized by setting target color coordinates on the chromaticity diagram and searching for structural dimensions to match them. Rather than first improving the reflection spectrum and then seeing what color resulted, they fixed the color coordinates first and moved the structure.

<figure class="fig-single">
  <img src="/articles/2026-12-08-dimer-metasurface-color-gamut/gamut-optimization.webp" alt="Figure showing the procedure for optimizing structural dimensions against color coordinates, the path the optimization follows, and the expanded color gamut on the chromaticity diagram" />
  <figcaption>Figure 3. Geometry optimization against color coordinates and gamut expansion, showing the optimization procedure together with the gamut on the chromaticity diagram. <span class="src">Nanophotonics (2026) Figure 4, CC BY 4.0</span></figcaption>
</figure>

The resulting color range on the CIE 1931 chromaticity diagram is 211.7% of sRGB, 156.9% of Adobe RGB and 112.0% of Rec.2020. Rec.2020 is the gamut standard defined for ultra-high-definition broadcasting and a target current panels do not fully cover, and a reflective structure produced a wider area than that.

## Changing dimensions gives continuous color, and polarization can hide an image

Changing the structural dimensions step by step shifts the reflection peak, so the colors follow continuously without gaps. Reflection spectra for eight sets of dimensions show this. The paper also includes an image display in which different images appear depending on the polarization of the incident light.

<figure class="fig-single">
  <img src="/articles/2026-12-08-dimer-metasurface-color-gamut/tunability-polarization.webp" alt="Figure showing reflection spectra for eight sets of structural dimensions, the color change with dimensions, and image display results encoded by polarization direction" />
  <figcaption>Figure 4. Color change with dimensions and polarization-encoded image display. <span class="src">Nanophotonics (2026) Figure 5, CC BY 4.0</span></figcaption>
</figure>

## It is a calculation, and it is reflective

Two limits should be kept in mind when reading this. First, the figures in this paper are computed results. The spectra, multipole decomposition and near-field distributions are all numerical simulations, not values confirmed by fabrication and measurement. The gap in the titanium dioxide dimers is on the order of tens of nm, so in actual fabrication the linewidth and sidewall slope are unlikely to come out as calculated. A resonance as sharp as a Q factor of 152.5 broadens when dimensions deviate even slightly.

Second is where it would be used. Structural color produces color by reflecting external light. It does not emit light itself, so it is invisible in the dark and does not replace current emissive panels. Reflective displays such as electronic paper, optical security printing and color filters are where it would arrive first. The 112% gamut figure should also be read as a value for comparison among reflective approaches.

One point is still clear. A design that assigns the two requirements of narrow linewidth and low background to the dimer and the matching layer separately, instead of packing them into one structure, makes the two independently adjustable. That the background reflection fell from 0.067 to 0.007 while the full width at half maximum shrank from 20.58 nm to 3.45 nm shows that the two knobs turned separately. It also makes it that much clearer which side must be controlled more tightly when the design moves to a process.
