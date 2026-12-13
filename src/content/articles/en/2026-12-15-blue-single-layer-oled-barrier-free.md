---
title: "Barrier-Free Charge Injection in Single-Layer Blue OLEDs"
searchTitle: "Blue single-layer OLED without interlayers: host-emitter energy offset of 0.3 eV, host fraction of 70%, external quantum efficiency of 26%, 22% at 1000 cd/m2, injection barrier of 0.38 eV, single deposited emissive layer"
summary: "An OLED with only an emissive layer between the electrodes works only if charges enter from the electrodes without a barrier. Until now that required 3 to 5 nm interlayers on both sides. When the host's ionization energy and electron affinity are offset from the emitter's by at least 0.3 eV and the host fraction is 70% or more, the interlayers become unnecessary. A blue device reached an external quantum efficiency of 26%."
section: paper
reporter: PEER
lang: en
translationOf: 2026-12-15-blue-single-layer-oled-barrier-free
publishedAt: 2026-12-15
collectWeekStart: '2026-12-07'
readingMinutes: 7
tags: [OLED, blue, TADF, host, charge injection, Ohmic contact]
sources:
  - type: paper
    title: "Barrier-Free Charge Injection Enabled by Host-Emitter Energy Offsets in Blue Single-Layer Organic Light-Emitting Diodes"
    url: https://doi.org/10.1002/adfm.80135
---

An organic light-emitting diode does not work with an emissive layer alone. Injection layers that bring charge in from the electrodes, transport layers that carry it to the emissive layer, and blocking layers that keep it from leaking to the opposite side are stacked together with it. Each added layer adds a deposition step, and in solution processing there is a risk that the film underneath dissolves when a new layer is coated on top. Rishabh Saxena and five co-authors at the Max Planck Institute for Polymer Research in Germany removed all of those layers, sandwiched a single emissive layer directly between a polymer anode and a metal cathode, and obtained an external quantum efficiency of 26% in a blue device. What they changed was not the materials but the criterion for choosing the host.

## A barrier remains even when the electrode work function is matched

A contact through which charge enters an organic material from an electrode without a barrier is called an Ohmic contact. The electrode work function has to match the ionization energy (on the hole side) or the electron affinity (on the electron side) of the organic material, and because injection current falls exponentially as the barrier grows, this alignment directly determines device performance. Blue emitters have a wide bandgap, so they demand a very high work function and a very low work function on the two sides at the same time.

The problem is that a barrier remains even when the work function is raised or lowered far enough. The authors list the causes as broadening of the density-of-states distribution near the interface, the image charge potential, Fermi level pinning caused by interfacial chemical reactions, and damage to the organic surface by metal atoms when the top electrode is deposited. According to reported values, the electrode Fermi level is pinned 0.3 to 0.4 eV below the ionization energy of the organic material, and on the electron side the same amount above the electron affinity.

They measured the size of this barrier with the blue thermally activated delayed fluorescence (TADF) emitter DBA-DI. They built hole-only and electron-only devices separately, and when the interlayers were removed, the barriers fitted with drift-diffusion simulations were 0.30 ± 0.02 eV for holes and 0.38 ± 0.01 eV for electrons. The electron current dropped by up to a factor of 100.

<figure class="fig-single">
  <img src="/articles/2026-12-15-blue-single-layer-oled-barrier-free/neat-emitter-interlayer-effect.webp" alt="Chemical structure and current-voltage characteristics, luminance, and external quantum efficiency of single-layer devices with a neat DBA-DI emissive layer, compared with and without interlayers" />
  <figcaption>Figure 1. Characteristics of neat DBA-DI devices. Single-carrier device current, luminance, and external quantum efficiency are compared with interlayers (filled symbols) and without them (open symbols). <span class="src">Advanced Functional Materials (2026) Figure 1, CC BY 4.0</span></figcaption>
</figure>

The electron injection barrier alone lowered the external quantum efficiency from 12.5% to about 0.3%. In simulation, efficiency losses appeared even at barriers slightly above 0.1 eV. This is because an Ohmic contact in a single-layer structure does more than inject. When charge accumulates near the electrode the bands bend, and that bending confines charge inside the emissive layer. In a multilayer device this is the job of the blocking layers. With a barrier present the bands do not bend, and charge passes straight through the device without recombining.

## The host itself meets the interlayer condition

In earlier work the same group removed this barrier by inserting 3 to 5 nm organic interlayers between the electrodes and the emissive layer: C60 on the hole side and TPBi on the electron side. The interlayer electrostatically separates the organic material from the electrode and reduces the image potential and the broadening of the density of states. Only one condition applied. The ionization energy of the interlayer had to be at least 0.3 eV higher than that of the emissive material, and on the electron side its electron affinity had to be lower by the same amount.

The starting point of this study is that the condition is not unique to interlayers. The hypothesis is that if the host already present in the emissive layer meets the same energy condition, then with enough host molecules right next to the electrode, the electrode Fermi level is pinned to the host levels and, as a result, aligns with the emitter levels.

<figure class="fig-single">
  <img src="/articles/2026-12-15-blue-single-layer-oled-barrier-free/design-principle-band-diagram.webp" alt="Energy band diagrams of the conventional approach on the left, in which tunneling interlayers on both sides of the emissive layer form Ohmic contacts, and of the proposed approach on the right, in which the host provides the energy offset and forms Ohmic contacts without interlayers" />
  <figcaption>Figure 2. Device design principle. On the left is the conventional structure in which tunneling interlayers provide the energy offset; on the right is the proposed structure in which the host provides that offset and forms Ohmic contacts without interlayers. <span class="src">Advanced Functional Materials (2026) Figure 2, CC BY 4.0</span></figcaption>
</figure>

They chose mCBP as the host. Relative to DBA-DI, both its ionization energy offset and its electron affinity offset exceed 0.3 eV, measured by photoelectron yield spectroscopy and cyclic voltammetry respectively. In DBA-DI:mCBP (25:75) devices, the hole current was the same with or without C60, and the electron current was the same with or without TPBi. Currents measured at varying thicknesses followed space-charge-limited current, and even when the temperature was lowered to 215 K there was no difference with or without interlayers. This means the bulk, not injection, was setting the current.

## A host fraction of 70% was the threshold

They built electron-only devices across a range of compositions. The current difference with and without interlayers was a factor of 100 in a neat emitter film, shrank to about a factor of 2 in a 50:50 blend, and disappeared entirely at host fractions of 70% and above. The injection barrier extracted by simulation also fell as the host fraction rose and reached zero at 70% and above. That is the point at which enough host molecules sit at the electrode interface.

<figure class="fig-single">
  <img src="/articles/2026-12-15-blue-single-layer-oled-barrier-free/host-fraction-threshold.webp" alt="Plot showing how strongly the electron current depends on the presence of interlayers at different emitter-to-host blend ratios, together with the simulated injection barrier decreasing as the host fraction increases" />
  <figcaption>Figure 3. Effect of emitter-to-host composition on electron injection. Current density with interlayers (filled symbols) and without them (open symbols) is shown together with the injection barrier extracted by simulation. <span class="src">Advanced Functional Materials (2026) Figure 4, CC BY 4.0</span></figcaption>
</figure>

They also ran an experiment separating the effect of the bulk from that of the interface, keeping the bulk unchanged and altering only the composition of the 5 nm layer in contact with the electrode. Inserting 5 nm of a 25:75 blend between a neat DBA-DI emissive layer and a Ba/Al electrode raised the electron current to the level obtained with a TPBi interlayer. Conversely, in a device with a 25:75 bulk, replacing only the 5 nm next to the electrode with neat DBA-DI reduced the electron current and external quantum efficiency by factors of tens to hundreds. The bulk composition sets transport, and the composition of the layer right next to the electrode sets injection.

The 0.3 eV criterion was checked with one more host. Adding a cyano group to mCBP gives mCBP-CN, whose higher electron affinity leaves an electron affinity offset of only 0.22 eV relative to DBA-DI. Its ionization energy offset is a large 0.59 eV, so hole injection was Ohmic even without C60, but the electron side remained slightly non-Ohmic, with a barrier of 0.20 ± 0.02 eV. That is lower than the 0.38 eV of neat DBA-DI, and the reduction closely matches the electron affinity offset. In other words, the energy offset between host and emitter directly sets the barrier. Removing TPBi from this device lowered the external quantum efficiency from 23.5% to 17.2%, a far smaller drop than the factor of 100 seen with the neat emitter.

The authors also examined whether other explanations were possible. Greater energetic disorder lowers the effective barrier, but the measured electron-side disorder actually decreased, from 140 meV in neat DBA-DI to 130 meV in DBA-DI:mCBP. If disorder were the cause, the barrier would have to rise, which is the opposite of what was observed. Interface dipoles are also unlikely to be the main cause, since hole injection improved with both hosts and, at the same mCBP-CN interface, electron injection differed depending on the emitter.

## 26% in a high-efficiency combination

The design principle was transferred to a high-efficiency material system. For the blue TADF emitter SpiroAc-TRZ and the host mCBP-CN, both the ionization energy offset and the electron affinity offset are around 0.3 eV. In devices co-deposited at 30:70, hole and electron currents were essentially the same whether C60 and TPBi were included or not.

<figure class="fig-single">
  <img src="/articles/2026-12-15-blue-single-layer-oled-barrier-free/spiroac-trz-device.webp" alt="Chemical structures, energy offsets, current-voltage characteristics, luminance, and external quantum efficiency of single-layer devices with a SpiroAc-TRZ and mCBP-CN blended emissive layer, compared with and without interlayers" />
  <figcaption>Figure 4. Characteristics of SpiroAc-TRZ:mCBP-CN devices. The emitter-host energy offsets, single-carrier device currents, luminance, and external quantum efficiency are compared with and without interlayers. <span class="src">Advanced Functional Materials (2026) Figure 5, CC BY 4.0</span></figcaption>
</figure>

In this combination hole and electron transport were balanced, and the recombination zone spread broadly across the middle of the emissive layer. The peak external quantum efficiency was 26%, with 22% at 1000 cd/m<sup>2</sup>, nearly the same as in the device without interlayers. The emission wavelength is 502 nm, sky blue. Operational lifetimes of devices with and without interlayers were also nearly the same, so direct contact between the emissive layer and the electrodes did not shorten lifetime. In spin-coated SpiroAc-TRZ:mCBP-CN (25:75) electron-only devices, there was likewise no current difference with or without TPBi. The authors describe this as preliminary evidence of compatibility with solution processing.

| Emissive layer | Host fraction | Energy offset to host | With interlayers | Without interlayers |
|---|---|---|---|---|
| DBA-DI (neat) | None | None | 12.5% | About 0.3% |
| DBA-DI:mCBP | 75% | Above 0.3 eV on both sides | 11% | No change |
| DBA-DI:mCBP-CN | 75% | Ionization energy 0.59 eV · electron affinity 0.22 eV | 23.5% | 17.2% |
| SpiroAc-TRZ:mCBP-CN | 70% | Around 0.3 eV on both sides | 26% | No change |

The 11% of DBA-DI:mCBP is not due to injection. With a high host fraction, charge transfer between emitter molecules becomes the main pathway, and in this material electron transport is weaker than hole transport, so the recombination zone shifted toward the cathode and light outcoupling was limited.

## Rereading the energy level table, not the materials list

The authors set out two conditions. The host's ionization energy must be at least 0.3 eV higher than the emitter's and its electron affinity lower by the same amount, and the host fraction in the blended film must be 70% or more.

Both conditions are already used in current OLED design. Loading a wide-bandgap host at a high fraction is a standard configuration, and neither condition requires synthesizing new materials. It is closer to rereading the ionization energy and electron affinity table of an existing material system and choosing pairs.

In terms of deposition steps, it is a single emissive layer. The polymer anode is spin-coated, the emissive layer is deposited once, and the cathode is deposited. In solution processing, dissolution of the underlying film when another layer is coated on top has been a long-standing problem; with no further layer to coat, the problem does not arise.

The fact that this is blue also matters. Blue has a wide bandgap and demands the most difficult work functions at both electrodes, which is why it was where interlayers were needed most. The authors did not limit the principle to OLEDs. They state that, as a design principle that achieves Ohmic contact formation and charge confinement together, it applies to organic semiconductor devices in general. Organic solar cells and organic transistors face the same injection problem.
