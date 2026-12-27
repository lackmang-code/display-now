---
title: "Nonmechanical Beam Steering with Tunable Cascaded Liquid Crystal Polarization Gratings"
searchTitle: "Tunable cascaded liquid crystal polarization gratings for nonmechanical beam steering: from a 2.5° diffraction angle and 5° steering range in a single layer to a 10° field of view, 54.2% relative diffraction efficiency, grating periods of 24/32/40/48 µm, 2 µm stripe electrodes, 4.4 µm liquid crystal layer, numerical analysis at 1064 nm"
summary: "Steering a beam with liquid crystal polarization gratings has meant stacking one more stage of grating and waveplate for every added angle. Making all three layers electrically tunable removed the half-wave plates between layers and widened the steering range from ±2.5° in a single layer to ±5°, a field of view of 10°. The relative diffraction efficiency is 54.2%. These are results of numerical analysis at 1064 nm, not measurements on a fabricated device."
section: paper
reporter: PEER
lang: en
translationOf: 2026-12-29-tunable-cascaded-lcpg-beam-steering
publishedAt: 2026-12-29
collectWeekStart: '2026-12-21'
readingMinutes: 6
tags: [liquid crystals, polarization gratings, beam steering, near-eye displays, augmented reality, Pancharatnam-Berry phase]
sources:
  - type: paper
    title: "Nonmechanical beam steering based on tunable cascaded liquid crystal polarization gratings"
    url: https://doi.org/10.1364/oe.621415
---

A device that deflects a beam without moving parts is a prerequisite in near-eye displays for foveated imaging, which concentrates resolution where the eye is looking, and for holographic near-eye display. Liquid crystal polarization gratings have long been considered a candidate, but adding one steering angle required stacking one more stage of grating and waveplate. Zhou Guo of the Changchun Institute of Optics, Fine Mechanics and Physics, Chinese Academy of Sciences, and 10 co-authors removed the half-wave plates between layers and made all three layers electrically tunable, widening the steering range from ±2.5° in a single layer to ±5°, a field of view of 10°. The relative diffraction efficiency is 54.2%. However, no device was fabricated and measured; all of this is numerical analysis.

## More angles meant more plates

A liquid crystal polarization grating is a Pancharatnam-Berry phase device. It diffracts normally incident circularly polarized light into the +1 or −1 order. The handedness of the incoming light decides which order it exits in, and the diffraction efficiency is theoretically close to 100%. To change the exit direction, it is enough to reverse the handedness of the incident circular polarization.

The catch is that this device is passive. The grating period is set at fabrication, so the diffraction angle is also fixed to a single value. Active steering requires alternating the gratings with waveplates that change the incident polarization state, and one stage made of one waveplate and one grating handles only two angles. More angles require more stages, and the stack grows thicker accordingly. The authors write that the intermediate waveplates not only add bulk to the device but also lose light through interface reflection and material absorption. The limitation of the conventional structure is that the number of stages needed to obtain the desired number of discrete angles becomes excessive.

Tunable liquid crystal polarization gratings, which change the grating period with electrodes, had been proposed as an alternative. They can produce several angles within one layer, but the maximum diffraction angle is limited by the spatial resolution of the driving electrodes.

<figure class="fig-single">
  <img src="/articles/2026-12-29-tunable-cascaded-lcpg-beam-steering/01-tunable-lcpg-structure.webp" alt="Perspective view of a tunable liquid crystal polarization grating. A planar electrode, an insulating layer and stripe electrodes are stacked on glass substrates, with the liquid crystal layer between them. Below, the liquid crystal alignments in the initial state and the driven state are shown side by side." />
  <figcaption>Figure 1. Structure of the tunable liquid crystal polarization grating and its two states. The stripe electrodes sit in the upper and lower insulating layers respectively, and top and bottom are aligned with each other. The initial state with no voltage applied (b) is uniformly aligned, and in the driven state (c) the liquid crystal azimuthal angle rotates within one period. <span class="src">Optics Express (2026) Figure 1</span></figcaption>
</figure>

## Removing the waveplates and changing the period with electrodes

In this device, a planar electrode and an insulating layer are laid on a glass substrate, stripe electrodes are placed on top, and the cell is filled with a liquid crystal of negative dielectric anisotropy. Applying a separate voltage to each electrode rotates the liquid crystal director locally in the plane. When the azimuthal angle rotates almost continuously from −90° to 90° within one period, a cycloidal distribution forms, and this is the driven state.

In the initial state with no voltage applied, the device acts like a half-wave plate and reverses the handedness of the incoming circular polarization. This is why waveplates between the layers are no longer needed: a layer that is switched off does the job of the waveplate.

The number of electrodes sets the grating period. If N is the number of stripe electrodes per substrate in one period, the period is N(w₁+w₂), and with the electrode width and gap each set to 2 µm, the period becomes 4N µm. The minimum condition for a symmetric director distribution is six electrodes per substrate, so the minimum period is 24 µm. The voltage steps differ by period. The 24 µm period is divided into three levels of 10.5 V, 2.5 V and 0 V, and the 48 µm period into six levels from 10.5 V to 0 V. The liquid crystal layer thickness was set to 4.4 µm to meet the half-wave condition, with a birefringence of 0.121.

When the three layers are given different periods, the diffraction angles of the layers add to or subtract from one another. Left-handed circularly polarized input gives eight exit angles, and switching to right-handed circular polarization with a tunable waveplate at the front gives eight more. Because 0° is common to both, three layers yield fifteen discrete angles.

<figure class="fig-single">
  <img src="/articles/2026-12-29-tunable-cascaded-lcpg-beam-steering/02-cascaded-configuration.webp" alt="Configuration of a beam steering system with three stacked layers, and the exit angle expressions for the eight combinations of layer states." />
  <figcaption>Figure 2. Cascaded configuration (a) and exit angles by state combination (b to i). Gray is the initial state and orange the driven state. The exit angle expression changes simply with the combination of layers switched on and off. <span class="src">Optics Express (2026) Figure 4</span></figcaption>
</figure>

## The azimuthal angle flies back at the period boundary

When the liquid crystal director distribution was calculated for periods of 24, 32 and 40 µm, the azimuthal angle varied almost linearly along the y axis in the middle of each period. The problem is the boundary. Where a period ends, a flyback region appears in which the azimuthal angle abruptly returns. The authors write that this region is the dominant factor lowering the diffraction efficiency.

Solving the x component of the electric field inside the liquid crystal layer with the finite element method reveals the same location. Normally incident light has no x component to begin with, and that component grows as the light is deflected while propagating through the layer. The tilting of the wavefront is directly visible in this. At the period boundary, the electric field is locally distorted.

<figure class="fig-single">
  <img src="/articles/2026-12-29-tunable-cascaded-lcpg-beam-steering/03-director-distribution.webp" alt="Liquid crystal director alignments at grating periods of 24 µm, 32 µm and 40 µm, with three curves of azimuthal angle distribution along the y axis corresponding to each period." />
  <figcaption>Figure 3. Liquid crystal director distributions by period (a to c) and azimuthal angle along the y axis (d to f). Color indicates local electric potential. The middle section is close to a straight line, and the curve bends sharply where the period ends. <span class="src">Optics Express (2026) Figure 5</span></figcaption>
</figure>

## From a 2.5° diffraction angle in a single layer to a 10° field of view in cascade

Because of the condition on electrode count, a single-layer tunable liquid crystal polarization grating cannot reduce its period below 24 µm, so its maximum diffraction angle is limited to 2.5°. Increasing N enlarges the period and makes the angle smaller instead. In addition, because of the slope of the arcsine function, the angular spacing widens rapidly at small N, leaving angles in between that cannot be reached.

Cascading three layers and letting each choose its period from 24, 32, 40 and 48 µm fills those gaps. With left-handed circularly polarized input, thirty-four angles from −2.5° to 5° were reached, and reversing the input polarization opens −5° to 2.5°. Together, 10° is the field of view of this structure.

Efficiency is lost at every layer. In the 24 µm layer, the energy carried in the −1 order was 87.1% of the sum of the 0 and ±1 orders, and the degree of circular polarization of the output light was 0.99. When that light enters the 32 µm layer tilted by 2.5°, the figure is 75.9%, and when it then enters the 40 µm layer tilted by 0.6°, it is 82.1%. The product of the three layers is 54.2%.

<figure class="fig-single">
  <img src="/articles/2026-12-29-tunable-cascaded-lcpg-beam-steering/04-steering-angles.webp" alt="Left, a graph of exit angle versus number of electrodes in a single layer. Right, the thirty-four addressable angles of the cascaded configuration with color bands showing the period combination of each layer." />
  <figcaption>Figure 4. Exit angles of a single layer (a) and addressable angles of the cascaded configuration (b). In a single layer the angle shrinks as the number of electrodes grows, so 2.5° is the upper limit; in cascade, a period is chosen for each layer to fill in between. <span class="src">Optics Express (2026) Figure 6</span></figcaption>
</figure>

## Still within calculation

No device was fabricated in this paper. The director distribution was solved with Frank-Oseen elastic continuum theory, and the diffraction efficiency with the finite element method and Floquet-Bloch phase-matching conditions. The voltage-transmittance curve that confirmed the half-wave condition was also obtained by numerically inserting an electrically controlled birefringence cell. The authors' own wording in the conclusion is that numerical results at 1064 nm provide the verification.

The absence of a response speed has the same cause. The time the liquid crystal takes to change its azimuthal angle with voltage determines how fast the grating period can be switched, and that value is not in the paper. It is a figure that must be measured before the steering can be used in real time.

There is also only one wavelength. 1064 nm is an infrared wavelength used in lidar and free-space optical communication, and the birefringence and half-wave condition of a liquid crystal are tied to wavelength. Bringing the structure to displays requires meeting the same condition at the three visible primaries, and this paper does not go that far. A field of view of 10° is also on the narrow side as a lidar scan range.

Still, what the structure leaves is clear. Removing the waveplates between layers reduces thickness and interface loss together, and stacking layers whose periods change electrically to fill the angular gaps is a way around the resolution limit of a single layer. The prior work the authors cite includes achromatic diffractive liquid crystal optics for virtual reality displays and binocular holographic near-eye three-dimensional display using liquid crystal polarization gratings. This means near-eye optics already uses this family of devices, and if the present structure moves to visible light, that is where it will be used first.
