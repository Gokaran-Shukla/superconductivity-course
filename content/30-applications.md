---
title: "Magnets, Wires, Cavities and Power"
part: Part VIII · Superconductors at Work
focus: ★★☆ Important
time: 7 h
summary: Superconductivity as technology. How a wire is made and why it contains copper; stability and quench protection; the load line of a magnet; NbTi, Nb₃Sn and the high-temperature tapes; MRI, accelerators and fusion; superconducting cavities; power cables, fault-current limiters, motors and levitation; electronics; and the cost of cold. Project - design a solenoid with its load line, margin and quench energy.
tag: From a brittle compound to a 20-tesla magnet.
first: 1,2,3,4
---

Tens of thousands of MRI scanners contain a superconducting magnet. The Large Hadron Collider keeps its beams on course with 1232 superconducting dipoles. New fusion machines are built around ceramic tapes that didn't exist 30 years ago. This module follows the way from a critical current to a working machine.

:::start
plain: A superconducting magnet is like a dam. The water behind it is energy, and a tiny leak can become a flood. Good design keeps the level below the top, and gives the water a safe way out.
can: draw the load line of a magnet
can: explain the job of the copper in a superconducting wire
can: choose a conductor for a given field and temperature
words: quench, minimum quench energy, multifilamentary wire, load line, coated conductor, superconducting cavity, quality factor, fault-current limiter
:::

## 30.1 Making a wire

A useful wire must carry high current in high field, be stable, and survive winding and enormous forces. A typical NbTi strand is 0.8 mm thick and contains thousands of filaments, 5 to 50 µm thick, in pure copper, twisted with a pitch of about 2 cm (module 14 gives the reasons).

| Conductor | $\Tc$ (K) | Used up to | Remarks |
|---|---|---|---|
| NbTi | 9.5 | 9 T (4.2 K), 11 T (1.9 K) | ductile, cheap |
| Nb₃Sn | 18 | 16 to 20 T | brittle: wind first, then react at 650 °C |
| MgB₂ | 39 | 5 T at 20 K | cheap elements, works without liquid helium |
| Bi-2212 wire, Bi-2223 tape | 85, 110 | > 25 T at 4 K | round wire possible with 2212, contains silver |
| REBCO tape | 92 | > 40 T at 4 K, several T at 65 K | thin film on steel or nickel alloy |

A REBCO **coated conductor** solves the grain-boundary problem of YBCO (module 29) by growing the film with all grains aligned within a few degrees, over hundreds of metres.

:::quiz single
You need 12 T at 4.2 K at moderate cost. Which conductor?
- [ ] Lead
- [ ] NbTi
- [ ] Pure niobium
- [x] Nb₃Sn
> NbTi ends near 9 T at 4.2 K. Nb₃Sn is brittle but works well at 12 T.
:::

## 30.2 The load line

In a coil the field is proportional to the current. The point of the winding with the highest field moves along a straight **load line** $J=B_{\rm peak}/k$ as the current is raised. Where it meets the critical curve $J_c(B,T)$ is the **short-sample limit**. Magnets are operated at 50 to 85 % of it.

:::widget magnet
:::

For a long solenoid with winding thickness $w$ and average current density $J_e$, $B=\mu_0J_ew$. Forces grow with the square: the magnetic pressure $B^2/2\mu_0$ is 40 MPa at 10 T and 160 MPa at 20 T. Above some 20 T the limit is usually not the superconductor but the **strength** of the steel around it.

:::exercise Working temperature margin
At fixed field and current the wire stays superconducting up to the current-sharing temperature $T_{cs}$. For NbTi use the linear approximation $J_c(T)=J_c(T_0)\frac{T_c(B)-T}{T_c(B)-T_0}$ with $T_c(B)=9.2\,(1-B/14.5)^{0.59}$. Write `margin(B, T0, fraction)` returning $T_{cs}-T_0$ when the magnet runs at `fraction` of $J_c(T_0)$.

```python starter
def margin(B, T0, fraction):
    return 9.2 - T0
```

```python solution
def margin(B, T0, fraction):
    Tc = 9.2 * (1 - B / 14.5) ** 0.59
    return (Tc - T0) * (1 - fraction)
```

```python tests
check_close(margin(0, 4.2, 0), 5.0, "no field, no current: the full distance to Tc")
check_close(margin(8.33, 1.9, 0.5), 1.84, "an LHC-like dipole at half the critical current", tol=0.03)
check(margin(5, 4.2, 0.9) < 0.3, "at 90 per cent only a fraction of a kelvin is left")
```

**Line by line.**

- Setting $J_c(T_{cs})=\text{fraction}\cdot J_c(T_0)$ and solving gives the simple product.
- One to two kelvin sounds safe, but at 1.9 K the heat capacity of metals is so small that microjoules per cubic millimetre use it up.
:::

## 30.3 Stability and quenches

A crack in the epoxy or a wire that moves by micrometres sets free enough energy to heat a spot above $T_{cs}$. Now the copper carries the current. If the heat flows away faster than it's made, the spot recovers. If not, the normal zone grows with metres to tens of metres per second in low-temperature wires: a **quench**.

The stored energy $\frac{B^2}{2\mu_0}\times$ volume must then go somewhere: 7 MJ in an LHC dipole, 10 GJ in the whole ring, about the energy of a few tonnes of explosive. **Protection**: detect the voltage in milliseconds, fire heaters to make the *whole* coil normal, or dump the energy in an outside resistor. The hottest spot follows from

$$\int_0^\infty J^2\,\mathrm dt=\int_{T_0}^{T_{\max}}\frac{c(T)}{\rho(T)}\,\mathrm dT .$$

In high-temperature tapes the zone spreads only centimetres per second. That makes them hard to quench and hard to protect: the heat stays in one place. Coils wound *without insulation* between the turns let the current find its way around a bad spot, and helped a small insert reach a total of 45.5 T inside a resistive magnet.

:::quiz single
What is the main job of the copper in a NbTi strand?
- [ ] It raises the critical temperature
- [ ] It carries the current in normal operation
- [x] It carries the current and spreads the heat for a short time when a spot turns normal
- [ ] It pins the vortices
> NbTi in the normal state has a resistivity several hundred times that of cold copper or more. Without copper the wire would burn at the first disturbance.
:::

## 30.4 Magnets in use

- **MRI**: 1.5 and 3 T, NbTi, persistent mode, 1 m bore. 7 T and more for research.
- **NMR**: up to 1.2 GHz (28.2 T), with an inner coil of REBCO.
- **Accelerators**: LHC dipoles, 8.3 T at 1.9 K, NbTi. The upgrade uses Nb₃Sn quadrupoles.
- **Fusion**: ITER with 10 000 tonnes of magnets, mainly Nb₃Sn and NbTi. SPARC and similar machines use REBCO at 20 K: a test coil reached 20 T in 2021. Fusion power goes as $B^4$, which is why the field matters so much.
- **Records**: a direct-current field of 45.5 T with a small REBCO insert in a resistive magnet, and 32 T in an all-superconducting user magnet, both at the National High Magnetic Field Laboratory in the United States.

## 30.5 Cavities

Particle accelerators and light sources push electrons with microwaves in **niobium cavities**. The quality factor is $Q_0=G/R_s$ with a geometry constant $G\approx270\ \Omega$. The surface resistance has a BCS part and a rest:

$$R_s\approx\frac{A\,\omega^2}{T}\,\ee^{-\Delta/\kB T}+R_{\rm res}.$$

At 1.3 GHz and 2 K, $R_s\approx10$ to 20 nΩ, so $Q_0\approx2\times10^{10}$. A church bell with this $Q$ would ring for years. The accelerating field is limited by the magnetic field at the wall: when it reaches the **superheating field**, near $\Bc$ of niobium (200 mT), vortices enter. That's about 50 MV/m. Nitrogen in the surface layer raises $Q_0$ two- to threefold, and layers of Nb₃Sn may allow operation at 4 K.

:::exercise Choose the temperature
Write `Rs(T, f_GHz, Rres)` in nΩ with $R_{BCS}=2\times10^5\left(\frac{f}{1.5}\right)^2\frac1T\ee^{-17.67/T}$ (a common fit for niobium), and `loss_ratio(T1, T2, f, Rres)`, the ratio of the *electric power at the plug*, where the refrigerator needs a factor proportional to $\frac{300-T}{T}$.

```python starter
import numpy as np

def Rs(T, f_GHz, Rres):
    return 2e5 * (f_GHz / 1.5) ** 2 / T * np.exp(-17.67 / T)

def loss_ratio(T1, T2, f_GHz, Rres):
    return Rs(T1, f_GHz, Rres) / Rs(T2, f_GHz, Rres)
```

```python solution
import numpy as np

def Rs(T, f_GHz, Rres):
    return 2e5 * (f_GHz / 1.5) ** 2 / T * np.exp(-17.67 / T) + Rres

def loss_ratio(T1, T2, f_GHz, Rres):
    plug = lambda T: Rs(T, f_GHz, Rres) * (300 - T) / T
    return plug(T1) / plug(T2)
```

```python tests
check_close(Rs(2.0, 1.3, 5), 5 + 10.9, "1.3 GHz at 2 K, in nano-ohm", tol=0.3)
check(loss_ratio(4.2, 2.0, 1.3, 5) > 10, "at 1.3 GHz it pays to cool to 2 K")
check(loss_ratio(4.2, 2.0, 0.35, 5) < 4, "at 350 MHz it matters much less")
```

**Line by line.**

- The BCS part falls exponentially with temperature and rises with $f^2$.
- Below about 1.8 K the residual resistance dominates, and further cooling costs more than it saves.
- That is why low-frequency cavities (CERN's 400 MHz) run at 4.5 K and 1.3 GHz ones at 2 K.
:::

:::quiz single
Why do large accelerators cool niobium cavities to 2 K and not 4.2 K, at 1.3 GHz?
- [ ] To strengthen the metal
- [x] The surface resistance falls exponentially and saves more power than the extra cooling costs
- [ ] Helium is cheaper at 2 K
- [ ] To raise $\Tc$
> At 4.2 K the BCS losses at this frequency are several tens of times larger.
:::

## 30.6 Power, transport, electronics

- **Cables** in cities: ten times the power in the same duct, cooled by liquid nitrogen, in service over a kilometre or so in Essen, near Seoul and in Shanghai.
- **Fault-current limiters**: a short circuit drives the superconductor normal within a millisecond, and its resistance protects the grid. No other device does this by itself.
- **Motors and generators** for ships, wind turbines and aircraft: half the size and weight.
- **Levitation**: Japan's SCMaglev, over 600 km/h, uses superconducting coils on the train.
- **Electronics**: SQUIDs (module 24), photon detectors (22), qubits (25), filters for mobile-phone stations, and logic with single flux quanta.

The **price of cold**: removing 1 W takes ideally $\frac{300-T}{T}$ W, in practice 3 to 10 times more: some 250 to 1000 W at 4.2 K and only 10 to 20 W at 77 K. That's the whole economic argument for high-temperature superconductors, and also why MgB₂ and REBCO at 20 to 30 K are often the best compromise.

:::quiz multi
Why isn't the whole power grid superconducting?
- [x] The tapes are still several times more expensive than copper for the same current
- [x] Cooling runs all day, whatever the load
- [x] Losses with alternating current don't vanish
- [ ] Superconductors can't carry more than 100 A
> Cables with thousands of amperes run today. They pay where space is short or where currents are very high.
:::

## This module on one page

- Wire: many thin, twisted filaments in copper.
- The load line meets $J_c(B,T)$ at the short-sample limit.
- Quench: a small spot, a large energy. Detect, spread, dump.
- NbTi below 10 T, Nb₃Sn to 20 T, REBCO beyond or warmer.
- Cavities: $Q_0\sim10^{10}$, limited by residual resistance and the superheating field.
- 1 W at 4 K costs several hundred watts at the plug.

| Common mistake | Better |
|---|---|
| Designing at the short-sample limit | Keep a margin in current *and* temperature |
| "HTS doesn't quench" | It does, slowly and locally, which is dangerous |

## Challenge questions

**1.** Why do fusion designers prefer 20 K for REBCO magnets over 4 K or 77 K?

:::answer
At 77 K in 20 T there is no usable current. At 4 K the current is higher than the steel can hold. At 20 K the current is still large, refrigeration is about five times cheaper than at 4 K, and the heat capacity of the metals is some 50 to 100 times larger, so the magnet tolerates neutron heating and disturbances.
:::

**2.** Estimate the energy in a 3 T MRI magnet with 1 m bore and 1.5 m length, and the helium it would boil.

:::answer
$\frac{B^2}{2\mu_0}=3.6$ MJ/m³. Volume about 1.2 m³, plus outside field: 5 to 10 MJ. The latent heat of helium is 2.6 kJ per litre, so 5 MJ would evaporate up to 1900 litres if all of it went into the liquid. In reality much heats the coil itself. The gas takes 700 times the volume, hence the vent pipe through the roof.
:::

## Plan your project: a 9 T laboratory magnet

Design a NbTi solenoid with 50 mm bore and 200 mm length for 9 T at 4.2 K. Choose the thickness of the winding, compute the field with the real geometry, find the working point on the load line, the temperature margin, the stored energy and the hot-spot temperature.

**Plan before you code.** Centre field of a thick solenoid: $B_0=\mu_0J\,a\beta'\ln\frac{\alpha+\sqrt{\alpha^2+\beta^2}}{1+\sqrt{1+\beta^2}}$ with inner radius $a$, $\alpha=r_o/a$, $\beta=\ell/2a$. For $J_c$ of NbTi use a published-type fit, copper:superconductor 1.5, filling factor 0.7.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
from sc import MU0

def jc_nbti(B, T):                                   # A/mm^2 in the superconductor (Bottura-type fit)
    t = T / 9.2
    bc2 = 14.5 * (1 - t**1.7)
    b = np.clip(B / bc2, 1e-6, 1)
    return 3000 * 27.04 / B * b**0.57 * (1 - b) ** 0.9 * (1 - t**1.7) ** 1.9

a, length = 0.025, 0.2                               # inner radius, length (m)
cu_sc, fill = 1.5, 0.7
share = fill / (1 + cu_sc)                           # superconductor in the winding

def field_per_J(ro):                                 # T per (A/mm^2) of average current density
    al, be = ro / a, length / (2 * a)
    return MU0 * 1e6 * a * be * np.log((al + np.sqrt(al**2 + be**2)) / (1 + np.sqrt(1 + be**2)))

def limit(k, T):                                     # short-sample field: k * share * jc(B) = B
    lo, hi = 0.1, 14.0
    for _ in range(60):
        B = (lo + hi) / 2
        lo, hi = (B, hi) if k * share * jc_nbti(1.03 * B, T) > B else (lo, B)
    return lo

print("winding    limit at 4.2 K   share used at 9 T   margin (K)")
for w in (0.02, 0.03, 0.04, 0.05, 0.06):
    k = field_per_J(a + w)
    B = limit(k, 4.2)
    J = 9.0 / k
    if B > 9:
        T = np.linspace(4.2, 9, 4801)
        Tcs = T[np.argmax(share * jc_nbti(9.27, T) < J)]
        print(f"{w*1e3:4.0f} mm   {B:10.2f} T   {100*J/(share*jc_nbti(9.27, 4.2)):13.0f} %   {Tcs-4.2:12.2f}")
    else:
        print(f"{w*1e3:4.0f} mm   {B:10.2f} T        too thin")

w = 0.05
J = 9.0 / field_per_J(a + w)
r = np.linspace(0, a + w, 400)                       # stored energy, long-coil estimate of the field profile
B = np.where(r < a, 9.0, 9.0 * (a + w - r) / w)
E = length * np.sum((B**2 * 2 * np.pi * r)[1:] * np.diff(r)) / (2 * MU0)
print(f"\nchosen: 50 mm winding, J = {J:.0f} A/mm^2, stored energy about {E/1e3:.0f} kJ")

T = np.linspace(4.2, 900, 9000)                      # hot spot: copper properties, rough fits
rho = 1.7e-10 + 6.5e-11 * np.maximum(T - 30, 0) + 4e-10    # magnetoresistance at 9 T included
c = 3.45e6 / (1 + (90 / T) ** 2.4)                         # J/(m^3 K)
Q = np.cumsum(c / rho) * (T[1] - T[0])
j_cu = J * 1e6 * (1 + cu_sc) / cu_sc / fill
for td in (0.2, 0.5, 1.0):                           # effective decay time of the current (s)
    miits = j_cu**2 * td / 2 * (cu_sc / (1 + cu_sc))
    print(f"current gone with time constant {td:.1f} s: hot spot about {T[np.argmax(Q > miits)]:.0f} K")
```

The program prints:

```text
winding    limit at 4.2 K   share used at 9 T   margin (K)
  20 mm         8.07 T        too thin
  30 mm         8.69 T        too thin
  40 mm         9.04 T              97 %           0.03
  50 mm         9.27 T              79 %           0.20
  60 mm         9.42 T              67 %           0.31

chosen: 50 mm winding, J = 161 A/mm^2, stored energy about 38 kJ
current gone with time constant 0.2 s: hot spot about 44 K
current gone with time constant 0.5 s: hot spot about 79 K
current gone with time constant 1.0 s: hot spot about 139 K
```

**Line by line.**

- `jc_nbti` follows the usual form of critical-surface fits. Real designs use the measured curve of the actual wire.
- The field at the winding is a little higher than in the centre, taken here as 3 %.
- Thin windings need such a high current density that 9 T lies beyond the critical curve. Thicker ones relax it, but cost more wire: volume grows as the square.
- The margin in temperature is at most about 0.3 K at 9 T. This is why 9 T is roughly the end of the road for NbTi at 4.2 K, and why the LHC cools to 1.9 K.
- The hot spot estimate shows the race against time: here even one second leaves the wire below 150 K, thanks to the moderate current density and the copper. The heating goes as $J^2t$, so at three times the current density the same second would burn the coil.
- The material fits for copper are rough. Good enough to choose a concept, not to build the magnet.
:::

**Going further.** Replace the inner third of the winding with Nb₃Sn and see how much further you get.

## The research frontier

Compact fusion devices have multiplied the production of REBCO tape since 2020, and prices have fallen. Accelerator laboratories work on 16 to 20 T dipoles for a machine after the LHC. In quantum technology, the need is the opposite: superconducting circuits with the smallest possible loss in zero field.

**Read next.** Module 31: measure it yourself, and don't fool yourself.

## Ten books, one chapter

:::merge
all: Superconductors pay off where fields are high, losses must be tiny or signals are weak.
fossheim 11:30.5,30.6; 12:30.1,30.3,30.4 | is the only one of the ten with full chapters on wires, cables and devices.
tinkham 5:30.3; 11:30.3 | explains flux jumps, stability and magnets in the type II chapter.
rose 13:30.1 | shows how critical currents are raised in practice.
combescot 6:30.4 | discusses high currents and fields as an application of Ginzburg–Landau theory.
mangin 7:30.2 | connects critical states with magnets.
poole 10:30.1 | gives data for practical conductors.
differ: Numbers age quickly. Take the principles from the books, and current densities and prices from recent conference papers.
:::

**Further reading on this topic**

:::books
wilson | All | Still the best book on magnet design
fossheim | Chapters 11 and 12 | Small and large applications
:::
