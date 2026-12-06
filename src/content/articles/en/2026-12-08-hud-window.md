---
title: "HUD Windshields"
searchTitle: "HUD windshields: the windshield as head-up display combiner, ghost images from two-surface reflection, wedge PVB interlayers and wedge angle, AR-HUD virtual image distance, variable wedge, s- and p-polarized reflectance and Brewster's angle, p-polarized reflective layers and heated coatings"
summary: "In a HUD, the reflective surface is the windshield. Its inner and outer surfaces both reflect, splitting the image in two: with a windshield about 5 mm thick, an image 2.5 m ahead separates by about 4.3 arcmin. The standard fix is a wedge-shaped PVB interlayer that overlaps the two images; the measured wedge angle of a five-layer acoustic HUD windshield was 0.588 mrad. The other fix is polarization. At 65° incidence, one glass surface reflects about 23.6% of s-polarized light and about 1.2% of p-polarized light, so a p-polarized image with a reflective layer of 15% or more reduces ghosting without a wedge and stays visible through polarized sunglasses (Saint-Gobain)."
section: tech-note
reporter: TEKER
lang: en
translationOf: 2026-12-08-hud-window
publishedAt: 2026-12-08
collectWeekStart: '2026-11-30'
readingMinutes: 15
tags: [vehicle window, HUD, head-up display, windshield, ghost image, wedge PVB, AR-HUD, p-polarization, Brewster's angle]
series:
  id: teker-deep
  part: 3
  episode: 7
featured: false
sources:
  - type: patent
    title: "US5013134A Ghost-free automotive head-up display employing a wedged windshield (Hughes Aircraft, filed 1989-09-28)"
    url: "https://patents.google.com/patent/US5013134A/en"
  - type: patent
    title: "US7700179B2 Shaped interlayer for heads-up display windshields and process for preparing same (DuPont, now Kuraray America, priority date 2001-06-15)"
    url: "https://patents.google.com/patent/US7700179B2/en"
  - type: patent
    title: "US10350859B2 Composite glass having reduced thickness for a head-up display (Saint-Gobain, priority date 2014-12-08)"
    url: "https://patents.google.com/patent/US10350859B2/en"
  - type: article
    title: "M. Marcus (Lumetrics), Simultaneous head-up display windshield wedge-angle and layer-thickness measurements, SPIE Newsroom (2016-07-29)"
    url: "https://www.spie.org/news/6610-simultaneous-head-up-display-windshield-wedge-angle-and-layer-thickness-measurements"
  - type: patent
    title: "US11887220B2 Ghost image mitigation for heads-up display (Harman International, filed 2022-06-13)"
    url: "https://patents.google.com/patent/US11887220B2/en"
  - type: patent
    title: "US10678050B2 Projection arrangement for a contact analog head-up display (Saint-Gobain, priority date 2015-06-11)"
    url: "https://patents.google.com/patent/US10678050B2/en"
  - type: patent
    title: "US11340453B2 Testing device for a head-up display (Saint-Gobain, priority date 2018-08-29)"
    url: "https://patents.google.com/patent/US11340453B2/en"
  - type: patent
    title: "US10656414B2 Projection arrangement for a head-up display (Saint-Gobain, priority date 2015-06-11)"
    url: "https://patents.google.com/patent/US10656414B2/en"
  - type: paper
    title: "L. Spangler et al., Next Generation PVB Interlayer for Improved HUD Image Clarity, SAE Technical Paper 2016-01-1402 (abstract)"
    url: "https://saemobilus.sae.org/articles/next-generation-pvb-interlayer-improved-hud-image-clarity-2016-01-1402"
  - type: article
    title: "Eastman, Saflex Horizon Vision (product page)"
    url: "https://saflex-vanceva.eastman.com/en/automotive/interlayer-performance/horizon-vision"
  - type: article
    title: "M. Firth (Texas Instruments), Understanding and Managing Solar Loads for Augmented Reality Head-up Displays, SSZT795 (2018-02)"
    url: "https://www.ti.com/lit/pdf/sszt795"
  - type: patent
    title: "US7873233B2 Method and apparatus for rendering an image impinging upon a non-planar surface (Seiko Epson, filed 2006-10-17)"
    url: "https://patents.google.com/patent/US7873233B2/en"
  - type: patent
    title: "WO2020168069A1 Vehicle windshield for use with head-up display system (Central Glass, priority date 2019-02-14)"
    url: "https://patents.google.com/patent/WO2020168069A1/en"
  - type: article
    title: "Volkswagen Newsroom, From the luxury class to the compact segment: the augmented reality head-up display (2020-12-17)"
    url: "https://www.volkswagen-newsroom.com/en/press-releases/from-the-luxury-class-to-the-compact-segment-the-augmented-reality-head-up-display-6730"
  - type: article
    title: "Audi, Augmented reality head-up display, Q4 e-tron (2021-04-14)"
    url: "https://www.audi.com/en/electric-suvs-in-the-premium-compact-segment-the-audi-q4-e-tron-and-the-q4-sportback-e-tron-13887/augmented-reality-head-up-display-13897"
  - type: patent
    title: "US11914144B2 Projection arrangement for a head-up display with p-polarised radiation (Saint-Gobain, priority date 2018-11-09)"
    url: "https://patents.google.com/patent/US11914144B2/en"
  - type: patent
    title: "CN117083542A Composite glass pane for head-up display system with p-polarized radiation (Saint-Gobain, priority date 2021-12-07)"
    url: "https://patents.google.com/patent/CN117083542A/en"
  - type: patent
    title: "US10551621B2 Light-transmitting pane for displaying an image of a head-up display for polarized sunglasses (BMW, priority date 2013-04-12)"
    url: "https://patents.google.com/patent/US10551621B2/en"
---

The cover windows covered in Episodes 1 through 6 were sheets laid over a screen. Light leaves the panel, passes through the cover once, and that is the end of it. In a vehicle head-up display (HUD), the windshield does not cover a screen. It reflects light emitted by an image source inside the dashboard toward the driver's eyes, and the driver sees a virtual image floating several meters beyond the windshield. The windshield is both the transmissive window through which the road is seen and the last reflective surface of the HUD optics, that is, the combiner. Episodes 7 and 8 of Part 3 look at what is required of the window when these two roles overlap in one sheet of glass. This episode covers the ghost image that arises because there are two reflective surfaces, and the two ways of dealing with it: wedge-shaped interlayers and p-polarized reflective layers. Episode 8 covers placing a holographic optical film inside the windshield.

<figure class="fig-single">
  <img src="/articles/2026-12-08-hud-window/g7-1-hud-over-road.webp" alt="An evening road seen from the driver's seat. A green navigation arrow and lane markings appear to float on the road several meters ahead rather than on the windshield surface, and the road shows through the markings." />
  <figcaption>The HUD image forms not on the windshield but on the road beyond it (generated image, for illustrating the effect).</figcaption>
</figure>

## HUD optics and the combiner

The HUD image does not travel straight from the panel to the eye. Volkswagen's AR-HUD press release states that light from a very bright LCD picture generation unit (PGU) reaches the windshield via two plane mirrors. Audi's description of the Q4 e-tron lists two plane mirrors and a large concave mirror. The concave mirror magnifies the image and sets the image distance, and the windshield turns that light toward the driver.

The distance at which the image forms is called the virtual image distance (VID). A Texas Instruments (TI) technical document gives current HUDs as having a field of view (FOV) of 7 to 8° or less and a VID of 2.0 to 2.5 m, and states that augmented reality HUDs (AR-HUD), which overlay markings on objects on the road, need an FOV of 10° or more and a VID of 7.5 m or more. Published values for production vehicles are a far display distance of about 10 m and a diagonal of about 1.8 m for Volkswagen, and an AR area at about 10 m equivalent to a 70-inch diagonal and a status area at about 3 m for Audi.

<figure class="fig-single">
  <img src="/articles/2026-12-08-hud-window/hud-layout.svg" alt="Side view of HUD optics. Light from the picture generation unit inside the dashboard passes a fold mirror and a concave mirror, reflects off the inner surface of the windshield and goes to the driver's eye. The driver sees a virtual image floating beyond the windshield at the virtual image distance: 2 to 2.5 meters for a static HUD and 7.5 meters or more for an AR-HUD. The windshield is shown as three layers: outer glass, PVB interlayer and inner glass." />
  <figcaption>The windshield is the last reflective surface of the HUD optics. A static HUD image forms 2 to 2.5 m ahead, an AR-HUD image 7.5 m or more ahead (TI SSZT795, Volkswagen, Audi).</figcaption>
</figure>

When the windshield becomes a reflective surface, three issues fall on the window. First, the windshield is curved, so the reflected image is distorted. Seiko Epson's US7873233B2 states that most windshields are non-planar and that this non-planarity causes distortion, then claims projecting an image to which the inverse of the surface distortion has been applied in advance (pre-distortion). Curvature distortion is mainly corrected on the image side. Second, laminated glass has two surfaces in contact with air, inner and outer, and both reflect. Third, reflectance changes greatly with angle of incidence and polarization. This episode covers the second and third.

## Two-surface reflection and ghost images

A windshield is laminated glass with a PVB (polyvinyl butyral) interlayer between two sheets of glass. The refractive indices of glass and PVB are similar, so reflection at the internal boundaries is small, and reflection arises mainly at the two surfaces in contact with air. Central Glass's WO2020168069A1 states that the ghost image arises from two reflections, at the outer surface facing outside the vehicle (S1) and the inner surface facing the cabin (S4). Light reflected from the inner surface becomes the primary image, and light that enters the glass and reflects off the outer surface emerges offset to the side and becomes a second image, the ghost image.

For a parallel plate, the light reflected from the outer surface emerges parallel to the chief ray, shifted sideways by a distance s. With plate thickness t, angle of incidence θi and refraction angle inside the glass θt, s = 2t·tanθt·cosθi. Seen from the driver's eye, these two rays appear to come from a point as far away as the virtual image, so the angular separation of the two images is Δθ ≈ s/(Ri + Rv). Ri is the distance from the glass to the apparent source and Rv the distance from the eye to the glass, and their sum is the VID. This is the same as the small-angle approximation of equations (1) to (3) that Hughes Aircraft wrote for a flat plate in its 1989 patent US5013134A.

<div class="fig-grid-2">
  <img src="/articles/2026-12-08-hud-window/g7-2a-ghost-double.webp" alt="A HUD arrow and lane markings floating over a road at night appear doubled: a bright image and a faint image offset slightly upward." />
  <img src="/articles/2026-12-08-hud-window/g7-2b-ghost-merged.webp" alt="The same scene with the HUD arrow and lane markings appearing as a single sharp image." />
</div>
<p class="fig-caption-row">
  <span>Each of the two glass surfaces reflects, so the image appears doubled (a faint upward-offset image composited onto the generated image on the right).</span>
  <span>The two images overlapped with a wedge-shaped interlayer (generated image).</span>
</p>

| VID | Separation of the two images s | Angular separation Δθ | Arcmin |
|---|---|---|---|
| 2.5 m | 3.11 mm | 1.25 mrad | 4.3′ |
| 5 m | 3.11 mm | 0.62 mrad | 2.1′ |
| 7.5 m | 3.11 mm | 0.42 mrad | 1.4′ |
| 10 m | 3.11 mm | 0.31 mrad | 1.1′ |
| 15 m | 3.11 mm | 0.21 mrad | 0.7′ |

The table is calculated for a flat plate of two 2.1 mm sheets of glass and 0.76 mm PVB (4.96 mm total), an angle of incidence of 65° and a refractive index of 1.52. s does not depend on VID, and the angular separation is inversely proportional to VID. The Hughes patent's example (thickness 0.19 in, angle of incidence 68.8°, Rv 30 in, Ri 64.5 in) is stated in the patent text as 0.057°. Calculating the same conditions with the patent's own equations (1) to (3), the approximation above or ray tracing gives about 0.065°. The table and simulation in this article use the calculated value.

Whether a ghost image is visible is decided by comparison with the resolution of the human eye. Harman's US11887220B2 states that it determined experimentally the minimum angle at which a ghost image is noticed to be 1/60° (about 0.29 mrad, 1 arcmin). Lumetrics' SPIE article gives the angular resolution of the human eye as about 0.2 mrad. Taking 1 arcmin as the criterion, the windshield in the table above needs a VID above about 10.7 m to fall within the criterion without a wedge; taking 0.2 mrad, about 15.6 m (calculated). At the 2.5 m of a static HUD, the separation is more than 4 times the criterion. The Harman patent likewise calculated the VID at which the ghost image becomes 1/60° as about 10.5 m for 5 mm thick glass at an incidence of 23.9° measured from the surface.

## Wedge-shaped PVB interlayers and wedge angle

The standard way to overlap the two images is to make the two surfaces of the windshield non-parallel. If the interlayer thickness varies slightly from top to bottom so that the windshield cross-section becomes a wedge, the light reflected from the outer surface is bent toward the chief ray and the two images converge at one point. The glass sheets stay flat; only the PVB is wedge-shaped. The Hughes patent's example was a taper 8 mil thicker at the top over a 3 ft length, that is, a wedge angle of 0.013°, and it states that overlapping the two images makes the result about 40% brighter than the brighter of the two.

The required wedge angle α follows from the angle that bends the parallel offset s of the outer-surface reflection so that it meets the chief ray at the source-side distance Ri. Since the reflected light is bent at the wedge by about 2n·α·cosθt/cosθi, α ≈ s·cosθi/(2n·cosθt·Ri). With an eye-to-glass distance Rv of 0.8 m, the windshield in the table above needs 0.32 mrad at a VID of 2.5 m, 0.13 mrad at 5 m and 0.06 mrad at 10 m (calculated; with Rv of 1.0 m, 0.36 mrad at 2.5 m). Putting the Hughes example into the same equation gives 0.0143°, close to the 0.013° stated in the patent.

<figure class="fig-single">
  <img src="/articles/2026-12-08-hud-window/ghost-wedge.svg" alt="Two cross-sections compared. On the left, in a parallel windshield, light reflected from the inner surface and light reflected from the outer surface emerge parallel and separated by a distance s, and the driver sees two images, the primary image and the ghost image. On the right, in a wedge PVB windshield, the interlayer thicker at the top bends the outer-surface reflection so it overlaps the chief ray, and a single image is seen. The wedge angle alpha is marked." />
  <figcaption>In a parallel windshield, the reflections from the two surfaces are offset by s and form a ghost image. A wedge-shaped interlayer bends the outer-surface reflection and overlaps the two images.</figcaption>
</figure>

The range of patent and measured values is as follows. DuPont (now Kuraray) US7700179B2 claims a wedge angle of 0.1 to 1.0 mrad in a dependent claim, and the two regions in its example table are 0.29 mrad and 0.24 mrad. Saint-Gobain states in the background of several patents that the wedge angle of conventional HUD laminated glass is typically about 0.5 mrad, and in its testing device patent US11340453B2 gives a typical range of 0.2 to 1 mrad (in particular 0.3 to 0.7 mrad). Lumetrics measured the layer thicknesses of a five-layer acoustic HUD windshield position by position with low-coherence interferometry and obtained a combined wedge angle for the acoustic layer and PVB of 0.588 mrad (standard deviation 0.011 mrad). The measured span was 225 to 525 mm from the bottom edge, a span where the wedge angle is constant.

| Source | Wedge angle | Nature |
|---|---|---|
| Hughes US5013134A | 0.013° (about 0.23 mrad) | Specification example |
| DuPont US7700179B2 | 0.1–1.0 mrad · 0.24, 0.29 mrad | Dependent claim · example table |
| Saint-Gobain US11340453B2 | 0.2–1 mrad (in particular 0.3–0.7) | Typical range in specification |
| Lumetrics SPIE 2016 | 0.588 ± 0.011 mrad | Measured on five-layer acoustic HUD windshield |

The wedge angle also has an upper limit. The Hughes patent cites the ANSI Z26.1-1983 section 5.15 test, which limits the optical deviation of a windshield to 0.43° or less, and states that meeting it requires a wedge angle of 0.14° or less. The value a HUD needs is tens of times smaller than this upper limit.

<div class="sim-embed" data-sim="hud-ghost-wedge-3d-demo">
  <template data-sim-note>Change the windshield thickness, angle of incidence, virtual image distance, eye-to-windshield distance and wedge angle to see how far the HUD image splits in two. On the left is a 3D drawing of the windshield cross-section and the reflections from the two surfaces; at top right is the display as the driver sees it, and at bottom right a bar comparing the remaining angular separation with two human-eye criteria (1/60° from the Harman patent and 0.2 mrad from the Lumetrics article). The flat plate and wedge are calculated with a 2D geometric optics approximation. The ghost image angular separation is Δθ ≈ 2t·tanθt·cosθi/VID and the wedge angle that overlaps the images is α ≈ s·cosθi/(2n·cosθt·Ri); these agree within 1% with the flat-plate equations of Hughes US5013134A and with ray tracing. Windshield curvature, aberrations of the projection optics and the brightness difference between the two images due to polarization are not included. The refractive index is set to 1.52, and thicknesses and angles in the figure are enlarged for visibility.</template>
</div>

Because s is proportional to plate thickness, a thinner windshield reduces both the ghost image and the required wedge angle. Putting the automotive laminated cover stack from Episode 6 (two 1.1 mm sheets of glass and 0.76 mm PVB, 3.06 mm total) into the same conditions, the angular separation at a VID of 2.5 m falls from 4.3 arcmin to 2.6 arcmin and the required wedge angle from 0.32 mrad to 0.20 mrad (calculated).

Saint-Gobain's US10350859B2 turns this direction into claims. The inner glass is less than 1.2 mm, the interlayer is a single film, and the maximum wedge angle is 0.3 mrad or less. The example has outer glass of 1.6 mm, inner glass of 0.7 mm and PVB of 0.76 mm, with a wedge angle of about 0.1 mrad. In the simulation table of another patent from the same company, US10678050B2, the combination of 1.6 mm and 0.7 mm glass also gave 0.11 mrad at a VID of 10 m and a curvature radius of 9.6 m, smaller than the 0.19 mrad of two 2.1 mm sheets.

Thin windshields carry other constraints. The Hughes patent gives 70 to 90 mil per sheet and 170 to 210 mil for the whole windshield, and states that windshields thinner than 150 mil (about 3.8 mm) lack sufficient acoustic performance. Windshield thickness is set by weighing ghost images, acoustics and weight together.

## Virtual image distance and wedge angle in AR-HUDs

With a long VID, the same s is seen at a smaller angle, and the required wedge angle also shrinks. Saint-Gobain's US10678050B2 turns this into claims for AR-HUDs. With an installation angle of 55 to 75°, each sheet 5 mm thick or less, a projection distance of 5 m or more and a vertical curvature radius of 6 m or more in the HUD area, the maximum wedge angle is 0.3 mrad or less. The example has outer glass of 2.1 mm, inner glass of 1.6 mm, a projection distance of 10 m, a HUD area of 9% of the windshield area and a wedge angle of 0.27 mrad.

| Projection distance | Curvature radius | Wedge angle (Saint-Gobain simulation) | Flat-plate calculation |
|---|---|---|---|
| 4 m | 6 m · 9.6 m | 0.43 · 0.45 mrad | 0.17 mrad |
| 10 m | 6 m · 9.6 m | 0.30 · 0.19 mrad | 0.06 mrad |
| 13 m | 6 m | 0.23 mrad | 0.04 mrad |

The Saint-Gobain table is a simulation example with two 2.1 mm sheets of glass and an installation angle of 62.2 to 62.44°. The flat-plate calculation column is calculated by this article for the same thickness with an angle of incidence of 65° and an eye-to-glass distance of 0.8 m. Both columns fall as the projection distance grows, but the values for the curved windshield are larger than for the flat plate, and the difference grows relatively larger as the projection distance increases. Even at the same 10 m, the results for curvature radii of 6 m and 9.6 m split into 0.30 mrad and 0.19 mrad. The wedge angle of an AR-HUD windshield cannot be set with the flat-plate equation; it is set by a calculation that includes windshield curvature and the projection optics together.

AR-HUDs also use a larger area for reflection. US11340453B2 gives the HUD area of a static HUD as at most 4 to 5% of the windshield area, and that of a contact analog HUD as 7% or more (in particular 8% or more). Over a larger area, the angle of incidence and curvature differ from position to position. The TI document states that the large glare trap and 25 to 30 times magnification of an AR-HUD concentrate incoming sunlight onto a small area of the image panel and increase the solar load. Because this problem is caused by sunlight entering through the windshield, it is covered together with the reflective layer section below.


## Eye height and variable wedges

A single wedge angle is correct for only one eye position. When drivers differ in seated height, eye height changes, and the rays forming the image pass through a different position on the windshield at a different angle. The Lumetrics article states that a constant wedge angle is optimal at only one driver position and that a ghost image remains for taller or shorter drivers. The abstract of SAE 2016-01-1402, co-authored by Eastman, NS International and NSG, states that constant-angle wedge PVB corrects the ghost image at only one height, and reports that an interlayer whose wedge angle varies with seated height eliminated the ghost image at all driver positions. The abstract has no measured values, and it is a company presentation.

Saint-Gobain's US10656414B2 claims making the windshield so that the vertical curvature radius of the HUD area decreases monotonically from top to bottom, and in a dependent claim increases the wedge angle from top to bottom. The example's wedge angle is 0.3 mrad at the top of the HUD area, 0.5 mrad at the reference point and 0.8 mrad at the bottom, and the PVB thickness goes from 1.25 mm at the top edge of the windshield to 0.76 mm at the bottom edge. The patent states the purpose as suppressing ghost images at the various eye positions of drivers of different builds. Eastman presents variable-angle wedge PVB for dual-plane HUDs, which float images at two distances, near and far, and states that the two images need different wedge angles. It is a product page, so there are no figures.

<figure class="fig-single">
  <img src="/articles/2026-12-08-hud-window/variable-wedge.svg" alt="Windshield cross-section and wedge angle graph. In the cross-section on the left, the PVB interlayer thins from 1.25 millimeters at the top edge to 0.76 millimeters at the bottom edge. Within the HUD area, rays from the eyes of a tall driver, an average driver and a short driver pass through different heights. The graph on the right shows wedge angle by position in the HUD area: a constant wedge is a horizontal line at 0.5 milliradians, and the variable wedge rises from 0.3 at the top to 0.5 at the reference point and 0.8 milliradians at the bottom." />
  <figcaption>Example of a variable wedge. The Saint-Gobain US10656414B2 example has 0.3 mrad at the top of the HUD area, 0.5 at the reference point and 0.8 at the bottom, with PVB from 1.25 mm at the top edge of the windshield to 0.76 mm at the bottom edge.</figcaption>
</figure>

Inspection methods also follow eye position. Saint-Gobain's HUD testing device in US11340453B2 photographs the virtual image beyond the windshield from multiple eye positions with a camera moved by a robot arm or with several fixed cameras, and evaluates the occurrence, intensity and distortion of ghost images at each position. The Harman patent takes another direction. It states that wedge interlayers must be tailored to each vehicle model and are therefore costly, and claims instead adding visual elements to the displayed content that make the ghost image less noticeable, rather than changing the windshield.

## Glass surface reflectance and polarization

A wedge-shaped interlayer leaves the two reflective surfaces as they are and overlaps the two images. The other approach is to change the reflectance of the reflective surfaces themselves. Central Glass's WO2020168069A1 describes a configuration with an anti-reflection coating on the outer surface (S1) to eliminate reflection from that surface, and gives the anti-reflection property as a reflectance of 2.5% or less at 45° incidence. The Saint-Gobain and BMW patents use polarization.

Light divides by its direction of oscillation into s-polarization, perpendicular to the plane of incidence, and p-polarization, parallel to it. The reflectance of a surface where light enters glass from air is set by the Fresnel equations, and the reflectances of the two polarizations change differently with angle of incidence. At normal incidence the two are equal, but p-polarized reflectance falls as the angle of incidence increases and reaches 0 at Brewster's angle, while s-polarized reflectance keeps rising. For a refractive index of 1.52, Brewster's angle is arctan(1.52), about 56.7°. Saint-Gobain's US11914144B2 gives Brewster's angle for soda-lime glass as 57.2° and the HUD angle of incidence as about 65°.

| Angle of incidence | s-polarized reflectance | p-polarized reflectance |
|---|---|---|
| 0° | 4.26% | 4.26% |
| 45° | 9.67% | 0.94% |
| 56.7° (Brewster's angle) | 15.70% | 0% |
| 60° | 18.34% | 0.15% |
| 65° | 23.57% | 1.23% |
| 70° | 30.79% | 4.15% |

The table gives the reflectance of one surface calculated for a refractive index of 1.52 with no absorption. "Glass surface reflectance of about 4%" holds only at normal incidence; at HUD angles of incidence, the two polarizations differ by about 20 times. An s-polarized image is bright, with about 23.6% reflected at the inner surface, but light that enters the glass is reflected again at the outer surface and about 13.8% emerges as a ghost image (calculated, two-surface reflection only). The ghost image is more than half as bright as the primary image, so a wedge is needed. A p-polarized image has about 1.2% reflection at each of the two surfaces, so there is almost no ghost image, but the primary image is also dim.

Polarization also matters for drivers' sunglasses. BMW's US10551621B2 states that an s-polarized image reflected from the windshield is visible only to a very limited extent or not at all through polarized sunglasses, and that the lenses of polarized sunglasses generally transmit p-polarized light.

<figure class="fig-single">
  <img src="/articles/2026-12-08-hud-window/g7-3-polarized-sunglasses.webp" alt="A pair of polarized sunglasses held up in front of the view from the driver's seat. Outside the lenses, the green HUD arrow and lane markings are sharp; through the lenses, only the road is visible, darkened, and the HUD markings do not appear." />
  <figcaption>Through polarized sunglasses, an s-polarized HUD is almost invisible (generated image, corrected by removing the HUD inside the lenses to match the description in BMW US10551621B2).</figcaption>
</figure>

<div class="sim-embed" data-sim="hud-polarization-demo">
  <template data-sim-note>Change the angle of incidence, the polarization of the image and the reflectance of the reflective layer inside the windshield to see the brightness of the three reflections returning to the driver (inner surface, reflective layer, outer surface) and how much is visible through polarized sunglasses. On the left are the s and p reflectance curves of one surface of glass with a refractive index of 1.52, drawn with the Fresnel equations; on the right is a bar comparison of the three reflections. Because the reflections from the outer surface and the reflective layer travel through the glass, the inner-surface transmittance is multiplied in twice, and for the outer-surface reflection the transmittance through the reflective layer, passed twice, is also multiplied in. Absorption, multiple reflections, reflections at internal PVB-glass boundaries and the wavelength and angle dependence of the reflective layer are not included. Polarized sunglasses are assumed to transmit only p-polarized light (BMW US10551621B2 specification). The reflective layer reference lines at 10% and 15% are values from the claims and example of Saint-Gobain US11914144B2.</template>
</div>

## p-polarized reflective layers and heated coatings

With p-polarization, the glass surfaces reflect almost nothing, so a separate surface to reflect the image has to be added. Saint-Gobain's US11914144B2 places a conductive coating that reflects p-polarized light inside the windshield. Claim 1 requires p-polarized reflectance of 10% or more over the entire 450 to 650 nm range, four or more conductive layers, a total conductive layer thickness of 30 nm or less, and at least one of those layers of 5 nm or less. The specification gives 12% or more, more preferably 15% or more. The example coating was 15% or more over the entire 450 to 650 nm range, and the comparative example coating about 3%. The silver layers of the example are 6.6, 2.0, 8.5 and 6.0 nm, totaling 23.1 nm; those of the comparative example are 14.1, 14.2, 17.1 and 11.7 nm, totaling 57.1 nm. The comparative example, with more silver, had lower p-polarized reflectance. The patent states that when this reflective layer takes over reflection, ghost images do not arise or are barely visible, so a wedge film is unnecessary.

The same coating is also the windshield's heating element. In the example, with a stack of 2.1 mm glass, 0.76 mm PVB and 1.6 mm glass, the sheet resistance of the coating was 1.5 Ω/□, and applying 42 V heated it at about 2300 W/m². It is a structure in which the heating layer doubles as the HUD reflective surface. Calculating a p-polarized image with a 15% reflective layer in the way described above, the reflective layer image is about 14.6%, and the inner-surface and outer-surface reflections are about 1.2% and 0.9% respectively (calculated). Two-surface reflection remains, but below 1/10 of the primary image.

Another Saint-Gobain application, CN117083542A, creates p-polarized reflection with a dielectric coating stacking layers with a refractive index of 1.9 or more and layers of 1.6 or less, and makes the inner glass thinner than the outer glass. It gives 473, 550 and 630 nm as representative HUD wavelengths, and states that this configuration lowers the total transmitted solar (TTS) of the windshield by up to 3%. This application was deemed withdrawn in 2025. BMW's US10551621B2 places a cholesteric liquid crystal layer instead of metal or dielectric layers. The specification gives p-polarized reflectance of about 20 to 25% and transmittance of about 80% at an angle of incidence of 65°, and a dependent claim claims unpolarized transmittance of 70% or more.

Adding a reflective layer also changes how the windshield meets sunlight. The TI document states that it is not uncommon for AR-HUDs to be designed with 25 to 30 times magnification, and that this magnification concentrates sunlight entering through the windshield onto a small area of the image panel. The problem is not ambient temperature but the concentration of sunlight, and the large glare trap of an AR-HUD admits more light. The same document states that infrared and ultraviolet are easily filtered. No primary source dealing with both the windshield-side reflective layer and panel-side thermal measures was found in this survey.

## Summary of HUD windshield approaches

| Approach | How it handles the ghost image | What is required of the window | Source |
|---|---|---|---|
| Parallel windshield | Does not handle it | About 4.3 arcmin at a VID of 2.5 m (thickness 4.96 mm) | Calculated |
| Constant wedge PVB | Overlaps the two images | 0.2–1 mrad, optimal for one eye position | DuPont, Saint-Gobain, Lumetrics |
| Variable wedge PVB | Overlaps with a different angle at each position | Example: 0.3 / 0.5 / 0.8 mrad | Saint-Gobain US10656414B2 |
| Outer-surface anti-reflection | Removes one reflective surface | 2.5% or less at 45° | Central Glass |
| p-polarized reflective layer | Reduces glass surface reflection; the layer reflects | p-polarized 10% or more at 450–650 nm, total silver 30 nm or less | Saint-Gobain US11914144B2 |
| Cholesteric liquid crystal layer | The layer reflects p-polarized light | About 20–25% at 65°, transmittance 70% or more | BMW |

The design of a HUD windshield divides on how many reflective surfaces it uses and which polarization. Using the two glass surfaces as reflective surfaces means the wedge angle must match eye position and image distance; using p-polarization means adding a layer that combines reflectance and conductivity. Episode 8, "Holographic HUD Windshields," covers replacing the reflective surface, whether glass surface or thin metal layer, with a holographic optical film inside the windshield.
