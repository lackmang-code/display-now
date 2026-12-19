---
title: "Y-OCTA Stack Structure with Self- and Mutual Capacitance"
searchTitle: "Y-OCTA stack structure with self- and mutual capacitance: metal layers and metal mesh electrodes of on-cell touch (On-Cell TSP) on thin-film encapsulation, self-capacitance and mutual-capacitance sensing, electrode layouts and leads in single-layer and two-layer structures"
summary: "Y-OCTA forms the touch electrodes directly on the thin-film encapsulation of a flexible OLED. To read the same 544 positions, mutual capacitance needs only 50 electrodes, while pad-type self-capacitance needs 544 leads. The challenge for mutual capacitance is the crossing where electrodes meet, and for self-capacitance it is the leads that run through the screen. How the two are solved decides whether there are one or two metal layers."
section: tech-note
reporter: TEKER
lang: en
translationOf: 2026-12-22-yocta-structure
publishedAt: 2026-12-22
collectWeekStart: '2026-12-14'
readingMinutes: 12
tags: [touchscreen, Y-OCTA, on-cell touch, metal mesh, self-capacitance, mutual capacitance, thin-film encapsulation, bridge]
series:
  id: teker-deep
  part: 4
  episode: 1
featured: false
sources:
  - type: patent
    title: "US20210313401A1 Input sensing device and display device having the same (Samsung Display, priority date 2020-04-02 · stacking order and low-temperature metal)"
    url: "https://patents.google.com/patent/US20210313401A1/en"
  - type: patent
    title: "US11360628B2 Self-capacitive touch substrate and display device (CSOT, priority date 2020-06-23 · five-layer mutual capacitance compared with single-layer self-capacitance)"
    url: "https://patents.google.com/patent/US11360628B2/en"
  - type: patent
    title: "US11609663B2 Self-capacitive touch display panel (CSOT, priority date 2019-12-26 · lead layer, shield layer and sensing layer)"
    url: "https://patents.google.com/patent/US11609663B2/en"
  - type: patent
    title: "US11561660B2 Display apparatuses and self-capacitance touch panels thereof (BOE, priority date 2020-07-29 · wiring layout of two-layer self-capacitance)"
    url: "https://patents.google.com/patent/US11561660B2/en"
  - type: patent
    title: "US12260057B2 Touch substrate and touch display panel (BOE, granted 2025-03-25 · visibility of cuts in two-layer self-capacitance)"
    url: "https://patents.google.com/patent/US12260057B2/en"
  - type: patent
    title: "US20140168536A1 Single-layer electrode mutual capacitive touch screen (FocalTech, priority date 2012-08-31 · touch panels in general)"
    url: "https://patents.google.com/patent/US20140168536A1/en"
  - type: patent
    title: "US20160291717A1 Mutual capacitance multi-touch control electrode structure using single layer metal mesh (Shenzhen CSOT, published 2016-10-06 · touch panels in general)"
    url: "https://patents.google.com/patent/US20160291717A1/en"
  - type: patent
    title: "US11703980B2 Touch display device (CSOT, priority date 2020-07-27 · node size, combined use of both methods)"
    url: "https://patents.google.com/patent/US11703980B2/en"
  - type: patent
    title: "US11709567B2 Display device including an input sensing part (Samsung Display, priority date 2021-06-29 · Fig. 6 mesh electrodes and two-branch bridge)"
    url: "https://patents.google.com/patent/US11709567B2/en"
  - type: patent
    title: "US12105905B2 Touch display panel and electronic device (BOE, granted 2024-10-01 · Figs. 5A to 5E dual path of the bridge)"
    url: "https://patents.google.com/patent/US12105905B2/en"
  - type: patent
    title: "US11592947B2 Touch structure and touch display panel (BOE, granted 2023-02-28 · pitch of on-cell touch electrodes)"
    url: "https://patents.google.com/patent/US11592947B2/en"
  - type: patent
    title: "US11604551B2 Display device comprising display substrate and touch control substrate (BOE, priority date 2020-12-24 · retransmission under low-ground conditions)"
    url: "https://patents.google.com/patent/US11604551B2/en"
  - type: patent
    title: "US11455064B2 Touch structure, touch display panel and touch display device (Wuhan CSOT · thickness of metal layers and insulating films)"
    url: "https://patents.google.com/patent/US11455064B2/en"
  - type: patent
    title: "US12356826B2 Display panel, manufacturing method thereof, and display device (Chengdu BOE, granted 2025-07-08 · FMLOC and FSLOC, pad size)"
    url: "https://patents.google.com/patent/US12356826B2/en"
  - type: patent
    title: "US10901557B2 PCAP with enhanced immunity to water contaminants (Elo · response of the two methods to water, touch panels in general)"
    url: "https://patents.google.com/patent/US10901557B2/en"
  - type: paper
    title: "J. Lee et al., Robust Touch Screen Readout System to Display Noise Using Multireference Differential Sensing Scheme for Flexible AMOLED Display, Micromachines 13(6):942 (2022)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9227910/"
  - type: paper
    title: "Lu et al., Integrated Self-Capacitance Touch Panel for Flexible OLED Display, SID 2022 Digest 17-2 (abstract checked)"
    url: "https://doi.org/10.1002/sdtp.15448"
  - type: paper
    title: "Yoo and Choi, Readout Circuits for Capacitive Sensors, Micromachines 12(8):960 (2021, review)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8400189/"
  - type: article
    title: "Synaptics, Latest Advances in Touch and Display Integration for Smartphones and Tablets (2015 · SLOC)"
    url: "https://www.synaptics.com/sites/default/files/touch-display-integration-smartphones-tablet.pdf"
  - type: article
    title: "Samsung Display, company history, 2010s (Y-OCTA mass production, July 2016)"
    url: "https://www.samsungdisplay.com/kor/intro/history/2010s.jsp"
  - type: article
    title: "Samsung Display Newsroom, development of touch-integrated OLED for laptops (2023-01)"
    url: "https://news.samsungdisplay.com/33944"
---

Part 4 covers the touchscreen. Beneath the cover window lie the touch electrodes that measure the position of a finger. When these electrodes are formed directly on the thin-film encapsulation (TFE) of a flexible OLED rather than on a separate film, Samsung Display calls the structure Y-OCTA (Youm On Cell Touch AMOLED). The company's history page states that it began the world's first mass production of a 5.7-inch Y-OCTA panel in July 2016.

This episode covers structure. It first sets out the electrode position and the stack, then divides the sensing methods into self-capacitance and mutual capacitance, and compares how the electrodes and wiring change when each method is built with one metal layer or two. Because Y-OCTA is Samsung Display's name, structures from other companies are described as on-cell touch on thin-film encapsulation.

## Three structures by touch electrode position

Touch structures are divided by where the electrodes are made. In the add-on type, the electrodes are made on a film or glass and attached to the panel with adhesive. In the on-cell type, they are formed on the OLED encapsulation, and in the in-cell type, below it.

On-cell touch splits in two according to the encapsulation. A rigid OLED carries the electrodes on encapsulation glass, and a flexible OLED on thin-film encapsulation. A 2022 Micromachines paper gives 100 μm as the encapsulation thickness of a rigid AMOLED, and the thin-film encapsulation of the 6.7-inch flexible panel tested in the same paper was 15 μm. Samsung Display patent US20210313401A1 gives 10 μm or less as an example. Both structures are on-cell, but the encapsulation thickness differs by a factor of about 7 to more than 10.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/three-structures.svg" alt="Comparison of the add-on, rigid on-cell and Y-OCTA stacks. The add-on type attaches a touch film with adhesive, rigid on-cell forms the touch electrodes on encapsulation glass, and Y-OCTA forms them directly on thin-film encapsulation. The gap between electrode and cathode is smallest in Y-OCTA." />
  <figcaption>Comparison of touch electrode positions. Encapsulation thicknesses are from Micromachines 13:942 (100 μm, 15 μm) and the example in US20210313401A1 (10 μm or less). Layer thickness ratios differ from reality.</figcaption>
</figure>

Making the electrodes directly on the encapsulation removes the touch film and its adhesive. When Samsung Display announced a touch-integrated OLED for laptops in 2023, it explained that a touch film typically accounts for 6 to 11% of the total panel thickness. Why this thickness matters in foldables is covered in [Touch and Polarizer Integration for Foldable Displays](/en/article/2026-11-24-foldable-touch-polarizer-integration), and the patent litigation over the same structure in [the Issue 8 article](/en/article/2026-10-06-lgd-tianma-yocta-patent-lawsuit).

## The stack on thin-film encapsulation

The embodiment in Samsung Display's US20210313401A1 stacks a first conductive layer, an insulating layer, a second conductive layer and an upper insulating layer in order on the encapsulation. As an example of the metal it gives a three-layer titanium/aluminum/titanium (Ti/Al/Ti) film. CSOT's US11360628B2 likewise describes the conventional mutual-capacitance touch section as five layers, namely an inorganic film, a metal bridge layer, an inorganic film with contact holes, a metal mesh layer and an organic planarization film, and states that this takes four photomasks.

CSOT's US11455064B2 gives the most detail on layer thickness. The values below are the ranges stated in this patent, not mass-production values.

| Layer | Material | Thickness |
|---|---|---|
| Protective film | Organic film | 1.8 to 2.5 μm |
| Second metal layer | Ti/Al/Ti | 0.3 to 0.4 μm |
| Interlayer insulating film | SiN, SiON, etc. | Value not confirmed |
| First metal layer | Ti/Al/Ti | Ti 0.025 to 0.035 μm, Al 0.11 to 0.16 μm |
| Lower insulating film | SiN, SiON, etc. | 0.15 to 0.25 μm |

The metal lines are 1.5 to 3 μm wide. The second metal layer is about twice as thick as the first. Both metal layers and the lower insulating film are thinner than 1 μm, and the thickest layer is the organic protective film at the top.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/yocta-cross-section.svg" alt="Y-OCTA cross-section. From the top: upper insulating film, second metal layer with the Tx and Rx mesh, touch insulating film, first metal layer with the bridge lines, thin-film encapsulation made of inorganic, organic and inorganic films, cathode and OLED emission layer." />
  <figcaption>Conceptual cross-section of on-cell touch with two metal layers. The order of the two metal layers and insulating films follows the embodiment of US20210313401A1, and the cut is taken at a crossing in a layout that uses the lower metal layer as the bridge. Thickness ratios differ from reality.</figcaption>
</figure>

This stack comes with two conditions. The first is temperature. An organic emission layer has already been formed underneath, so the metals and insulating films must be deposited at low temperature. The second is optics. Metal blocks light, so the electrodes are made not as plates but as a metal mesh, thin lines that run between the sub-pixels.

Whether two metal layers are really needed depends on the sensing method and the electrode layout. Fewer layers mean fewer masks and process steps, but also less room for the wiring to pass.

## Sensing principles of self-capacitance and mutual capacitance

Capacitive touch divides into two methods according to what is measured. The self-capacitance method measures the capacitance between one electrode and ground. When a finger touches, the capacitance between the finger and the electrode is added and the measured value rises. Driving and sensing take place on the same electrode.

The mutual-capacitance method feeds a signal to a drive electrode, Tx, and reads it at a sense electrode, Rx, to measure the capacitance between the two. When a finger touches, part of the electric field lines escape to the finger and the measured value falls.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/self-vs-mutual.svg" alt="On the left, self-capacitance, where the capacitance between one electrode and the finger is added. On the right, mutual capacitance, where part of the electric field between Tx and Rx escapes to the finger." />
  <figcaption>Principles of the two sensing methods. On touch, the measured value rises in self-capacitance and falls in mutual capacitance.</figcaption>
</figure>

The difference shows when there are two fingers. Reading row and column electrodes by self-capacitance reveals only the two rows and two columns that responded. These rows and columns meet at four points, so two real positions are mixed with two ghosts. Mutual capacitance reads each crossing of Tx and Rx one by one, so the two positions are told apart. Self-capacitance also produces no ghosts if the electrode is divided into pads in a checkerboard layout and each pad is read separately. This pad array is what the patents on self-capacitance touch over thin-film encapsulation deal with.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/two-finger.svg" alt="A 5-row, 5-column example. Reading rows and columns by self-capacitance gives two ghosts, while mutual capacitance reading the crossings and self-capacitance reading pads separately find only the two real positions." />
  <figcaption>Positions told apart by each electrode layout when two fingers touch at once. A 5×5 example to show the principle.</figcaption>
</figure>

In exchange, the number of wires changes. The panel tested in the Micromachines paper has 16×34 channels. Mutual capacitance reads 544 crossings with 50 electrodes. Reading the same number of positions one by one with pad-type self-capacitance also takes 544 leads. The challenge for mutual capacitance is the crossing, and the challenge for pad-type self-capacitance is the lead. Choosing the number of metal layers is a matter of how these two challenges are solved.

<div class="sim-embed" data-sim="touch-two-finger-demo">
  <template data-sim-note>Change the spacing of the two fingers and the electrode pitch to see the positions each of the three sensing methods finds and the number of leads it needs. The screen is 6.7 inches, with an assumed 20:9 aspect ratio. A pitch of 4.5 mm gives 16×34, the same as the test panel in the Micromachines paper, and 3.7 mm and 5 mm are the two ends of the range given in BOE's US11592947B2. The finger signal is not a measurement but an assumed Gaussian distribution with a standard deviation of 4 mm. Two fingers close together can merge into one point, and the distance at which they merge depends on this assumption. The ghost removal processing of real touch ICs is not included.</template>
</div>

In row-and-column self-capacitance, reducing the short-side spacing to 0 so that both fingers sit on the same row makes the ghosts disappear. Only one row responds, so it meets the two columns at just two points.

The response to water also differs. Elo's US10901557B2, which deals with capacitive touch panels in general, explains that a water droplet not touched by a hand barely changes the self-capacitance baseline, so splashed water is unlikely to cause false touches. In mutual capacitance, water alone can produce a signal. The same patent states that without water, mutual capacitance, which obtains a value at every crossing, has the better multi-touch performance.

| Item | Mutual capacitance | Self-capacitance (rows and columns) | Self-capacitance (pads) |
|---|---|---|---|
| Measured between | Tx and Rx | Electrode and ground | Electrode and ground |
| On finger touch | Falls | Rises | Rises |
| Telling two fingers apart | Possible | Ghosts occur | Possible |
| Electrodes to read 16×34 positions | 50 | 50 | 544 |
| Water droplet not touched by a hand | Can produce a signal | Small effect | Not confirmed in this survey |

In touch over thin-film encapsulation, this distinction carries over into the names of the layer structures. Chengdu BOE's US12356826B2 divides touch on thin-film encapsulation into FMLOC (Flexible Multi Layer On Cell) and FSLOC (Flexible Single Layer On Cell). FMLOC is mutual capacitance that usually makes Tx and Rx from two metal layers, and FSLOC is self-capacitance that makes its electrodes from one metal layer. The two names do not cover every structure, however. Self-capacitance is sometimes built with two metal layers, and there are designs that build mutual capacitance in one.

## Two-layer mutual capacitance and the bridge at the crossing

Tx and Rx are orthogonal, so connecting both straight through in a single metal layer would short them where they cross. The meshes of both electrodes are therefore placed in one layer, and at the crossing one electrode is carried over by a bridge in the other layer. The two layers are joined through contact holes in the insulating film. Some designs instead place the electrode mesh itself in both layers and connect them through contact holes, and the embodiment of US20210313401A1 is one of these.

Seen as a mesh, the shapes of the electrodes and the bridge become clearer. The electrodes are not separately drawn figures. A continuous mesh covers the whole screen, and cutting the metal lines along the electrode boundaries separates Tx from Rx. Parts left unconnected to either electrode become dummies.

The bridge, too, is neither a plate nor a bar but metal lines that follow the mesh. In the embodiment of Samsung Display's US11709567B2, the bridge splits into two symmetrical branches, left and right. Each branch leaves the upper electrode, runs diagonally through the area overlapping the mesh of the neighboring electrode, then turns and enters the lower electrode. One branch is a pair of parallel metal lines, joined at both ends through contact holes. This layout keeps the bridge between the pixels while leaving the center of the crossing open for the other electrode to pass.

Splitting the bridge in two also has a yield reason. BOE's US12105905B2 explains that the area where the two electrodes overlap is prone to shorting by electrostatic discharge. If one branch shorts, it can be cut with a laser and the signal still flows through the other.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/mesh-crossing.svg" alt="Enlarged view of the metal mesh at a crossing. The blue Tx mesh continues through the center and the orange Rx mesh is split above and below. The metal lines are cut at the boundaries. Black bridge lines bend in two branches, left and right, pass along the Tx mesh and join the upper and lower Rx through contact holes." />
  <figcaption>Crossing in two-layer mutual capacitance. Redrawn with fewer grid cells based on US11709567B2 Fig. 6 and US12105905B2 Fig. 5A. Which electrode is joined by the bridge and how many branches the bridge has differ by design.</figcaption>
</figure>

The unit covered by one crossing is the node. Node size is matched to the finger. BOE's US11592947B2 gives a pitch of 3.7 to 5 mm on the grounds that the area where a finger touches the panel is about 4 mm in diameter. The node calculated in CSOT's US11703980B2 is also about 3.98 mm on a side.

## Single-layer mutual capacitance and wiring inside the screen

Building mutual capacitance in one metal layer means removing the crossings. FocalTech's US20140168536A1 points out that conventional single-layer ITO mutual capacitance is not truly single-layer either, because its crossings are joined by bridges. This patent places Tx and Rx on the same plane without overlap and arranges the connecting lines so that they do not cross one another inside the touch area. One electrode runs long and unbroken, the other is divided into pieces, and one connecting line is drawn from each piece.

The space taken by the added connecting lines becomes an area that cannot read touch. Shenzhen CSOT's US20160291717A1 explains that in existing single-layer structures all the drive electrode wiring passes through the screen, which creates a touch blind zone, and that when a finger crosses this zone the coordinates shift toward the preceding node. Citing the difficulty of making thin wiring from high-resistance ITO, the patent proposes a single layer of metal mesh.

The approach also exists in on-cell touch made directly on the display. In a 2015 document, Synaptics uses the name SLOC (Single-Layer-On-Cell) for a structure that removes the jumpers at the crossings through a special arrangement of Tx and Rx, and describes it as low in cost and high in yield. The on-cell structure drawn in that document has the sensor on glass.

The sources checked for this episode showed no mass-produced example or prototype of mutual capacitance made in a single layer without bridges on OLED thin-film encapsulation.

## Single-layer self-capacitance and the leads

Pad-type self-capacitance has no crossings. The embodiment of CSOT's US11360628B2 places a single metal mesh layer on an insulating film over the thin-film encapsulation and covers it with a planarization film. Unlike the five-layer structure described earlier, it has one metal layer and no contact holes.

Pad size is similar to the node size in mutual capacitance. BOE's US12356826B2 gives about 4×4 mm to 5×5 mm as examples. This patent divides the screen into alternating vertical strips of electrode area and wiring area, and if one column has M pads, M leads run side by side in the adjacent wiring area.

The problem is these leads. One line comes out of each pad, and the lines pass between the pads inside the screen toward the side where the flexible printed circuit (FPC) is attached. More lines pass by closer to the FPC, so the layout the patent cites as conventional makes the pads smaller toward the FPC. The patent states that as the screen gets longer and the number of pads grows, the capacitance difference between the far and near sides increases and affects touch performance. As a solution, it presents a configuration that draws the leads out along the short direction of the screen and groups them with thin-film transistor switches at the screen edge, cutting the number of lines to the FPC to one quarter.

A prototype has also been reported. The abstract of a 2022 SID paper states that single-layer-pattern self-capacitance on-cell touch was made on a 6.2-inch foldable OLED and that it is less affected by retransmission than mutual capacitance. BOE's US11604551B2 explains this phenomenon for the case where the device and the human body do not share a ground. Charge that has moved to the finger cannot easily escape to ground, so the measured change in mutual capacitance becomes smaller.

## Two-layer self-capacitance and wiring under the pads

Moving the leads to another metal layer allows the pads to be the same size. CSOT's US11609663B2 places the leads in the lower layer and the sensing pads in the upper layer, and joins them through contact holes. The patent explains that this removes the touch blind zone caused by lines crowding toward the FPC, and that the far and near sides of the screen perform equally. Interference from leads passing under other pads is blocked by a grounded shield layer between the two layers. Counting the shield layer, there are three conductive layers.

BOE's US11561660B2 changes the layout instead of adding a shield layer. Where a lead passes a pad it is not connected to, the upper and lower mesh lines are offset so that they do not overlap, which reduces the parasitic capacitance between them.

The cuts that divide the pads can be visible. BOE's US12260057B2 explains that because the two metal layers differ in reflectance, the cut metal lines at pad boundaries appear as mura, and presents an embodiment that places electrically unconnected metal lines at the cuts.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/four-layouts.svg" alt="Four electrode layouts and their cross-sections. In single-layer mutual capacitance the wiring passes beside the electrodes, and in two-layer mutual capacitance a bridge joins the crossing. In single-layer self-capacitance the leads pass between the pads and the pads near the connector become smaller, and in two-layer self-capacitance the leads pass under the pads and all pads are the same size." />
  <figcaption>Four layouts by sensing method and number of metal layers. Simplified with reference to US20160291717A1, US11703980B2, US11360628B2 and US11609663B2. Single-layer mutual capacitance is based on a patent for touch panels in general, and the shield layer of two-layer self-capacitance is omitted.</figcaption>
</figure>

## Comparison of the four structures

| Structure | Role of the metal layers | What is gained | Burden |
|---|---|---|---|
| Two-layer mutual capacitance | Electrode mesh + bridge | Many nodes measured with few channels | Contact hole process, shorts and resistance at the crossing |
| Single-layer mutual capacitance | Electrodes and wiring in one layer | No bridges or contact holes | Wiring inside the screen and touch blind zones |
| Single-layer self-capacitance | Pads and leads in one layer | One metal layer, no contact holes | Number of leads, pad size varying by position |
| Two-layer self-capacitance | Pads + leads | Pads of equal size | Contact hole process, interference between leads and pads |

On thin-film encapsulation, one condition applies to all four structures: the electrodes are close to the OLED cathode. The 2022 Micromachines paper cited above states that the parasitic capacitance between the touch electrode and the cathode is several tens of pF in a rigid AMOLED but grows to about 1 nF per Rx electrode in a flexible one. The values measured on the test panel were 470 to 549 pF. The capacitance changed by a finger is several tens of fF, so the parasitic capacitance is about 10,000 times larger.

Sources disagree on which method is better under this condition. A 2021 review paper on capacitive sensor circuits explains that self-capacitance measures all the capacitance on one electrode, so the parasitic capacitance becomes very large in large panels, while mutual capacitance does not suffer the same signal loss. BOE's US11561660B2, in contrast, states that in mutual-capacitance on-cell touch the parasitic capacitance grows and the signal-to-noise ratio can fall as panels get larger and covers thinner, and that large panels tend to use self-capacitance.

The thin cover of a foldable is another variable. CSOT's US11609663B2 explains that in foldables with a thin cover of 50 to 200 μm, mutual capacitance has a problem when several fingers touch while the device ground is floating, and that self-capacitance solves it. The BOE and CSOT documents are patents that put forward self-capacitance as their invention, and the review paper's explanation is not limited to on-cell touch. No public data was found that measured the signal-to-noise ratio of the two methods side by side on the same flexible panel.

Nor are the two methods mutually exclusive in one panel. The embodiment of CSOT's US11703980B2 performs both a mutual-capacitance scan and a self-capacitance scan within one frame on mutual-capacitance electrodes with Tx and Rx. The self-capacitance here reads row and column electrodes, not pads. The name self-capacitance alone therefore does not identify the structure. Whether the electrodes are rows and columns or pads, and how many metal layers there are, must be checked together.

Most of the structures in this episode are patent embodiments and do not indicate the structure used in any particular product.
