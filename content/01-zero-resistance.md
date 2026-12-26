---
title: "Zero Resistance"
part: Part I · Foundations
focus: ★★★ Core
time: 6 h
summary: What a superconductor is and how it was found. Resistance in a normal metal and where it comes from; the drop to zero at the critical temperature; persistent currents and how small the resistance really is; resistance to alternating current; the three limits of temperature, field and current; a first look at type I and type II; and a map of the materials. Project - a persistent-current ring, and the upper limit it puts on the resistivity.
tag: Below a certain temperature many metals lose their electrical resistance completely.
first: 1,2,3,5,6
---

In 1911 Heike Kamerlingh Onnes cooled mercury with liquid helium and watched its resistance. Near 4.2 K it did not fade away. It vanished, within a few hundredths of a degree. This module looks at that observation closely: what is zero, how sure we are of it, and what can bring the resistance back.

:::start
plain: A current in copper is like water in a pipe full of gravel: it needs a constant push. In a superconductor the gravel is gone. Start a current in a ring, take the battery away, and the current is still there years later.
can: explain where ordinary resistance comes from
can: say how small the resistance of a superconductor is, and how we know
can: name the three limits of superconductivity and the two types
words: critical temperature, resistivity, residual resistance, persistent current, type I superconductor, type II superconductor, critical field, critical current
:::

## 1.1 Resistance in a normal metal

In a metal the outer electrons are free to move. An electric field $E$ speeds them up, and collisions take the extra speed away after an average time $\tau$. The balance gives a steady drift and Ohm's law $J=\sigma E$ with the **Drude conductivity**

$$\sigma=\frac{1}{\rho}=\frac{ne^2\tau}{m},$$

where $n$ is the density of electrons and $m$ their mass. Two things cause collisions:

- **Impurities and defects.** They don't move, so their effect hardly depends on temperature. They set the **residual resistivity** $\rho_0$.
- **Lattice vibrations (phonons).** They die out on cooling. Their part goes as $T$ at high temperature and falls much faster, roughly as $T^5$, at low temperature.

To a good approximation the two add up: $\rho(T)=\rho_0+\rho_{\rm ph}(T)$, which is **Matthiessen's rule**. The purity of a sample is measured by the **residual resistance ratio**, RRR $=\rho(300\,\mathrm K)/\rho_0$. Copper wire from a shop has RRR near 50. Very pure niobium reaches 300 and more.

On cooling, then, a normal metal should level off at $\rho_0$. That is what copper, silver and gold do. It isn't what mercury does.

:::quiz single
A copper wire is cooled from 20 K to 1 K. What happens to its resistance?
- [ ] It drops to zero at some temperature
- [x] It stays nearly constant, at a value set by impurities and defects
- [ ] It falls in proportion to $T$
- [ ] It rises, because electrons freeze onto the atoms
> At 20 K the phonon part is already small, and what remains is the residual resistance. Copper has never been seen to superconduct at normal pressure.
:::

## 1.2 The transition

A superconductor follows the same curve until it reaches its **critical temperature** $\Tc$. There the resistance falls to zero. In a clean single crystal the drop can be narrower than a millikelvin.

:::widget resistance
:::

The transition isn't a sudden improvement of $\tau$. The impurities are still there. In fact, adding ordinary non-magnetic impurities to tin or lead changes $\Tc$ very little, though it can raise the normal resistance tenfold. Something new must have happened to the electrons *as a group*: they've condensed into a common quantum state that a single collision can't disturb.

Three warnings for reading real data:

- A drop in resistance is **not** proof of superconductivity. A short circuit, a filament or a change of contact can imitate it. The test is the expulsion of magnetic field (module 2).
- Papers quote different points of the curve: **onset**, **midpoint** (50 %) and **zero resistance**. In thin films and new materials they can differ by tens of kelvin. Always ask which one is meant.
- "Zero" means below the noise of the voltmeter. Section 1.3 shows a much better test.

:::exercise Read a transition
Write `transition(T, R)` for arrays sorted by rising temperature. Take the normal resistance `Rn` as the value at the highest temperature. Return `(T10, T50, T90)`, the temperatures where the resistance passes 10 %, 50 % and 90 % of `Rn`, by linear interpolation.

```python starter
import numpy as np

def transition(T, R):
    Rn = R.max()
    i = np.argmin(abs(R - Rn / 2))
    return T[i], T[i], T[i]
```

```python solution
import numpy as np

def transition(T, R):
    T, R = np.asarray(T, float), np.asarray(R, float)
    Rn = R[-1]
    out = []
    for f in (0.1, 0.5, 0.9):
        i = np.argmax(R >= f * Rn)              # first point at or above the level
        t = (f * Rn - R[i - 1]) / (R[i] - R[i - 1])
        out.append(T[i - 1] + t * (T[i] - T[i - 1]))
    return tuple(out)
```

```python tests
import numpy as np
T = np.array([1, 2, 3, 4, 5, 6.0]); R = np.array([0, 0, 0, 1, 1, 1.0])
check_close(transition(T, R), (3.1, 3.5, 3.9), "a straight ramp between 3 K and 4 K")
T = np.linspace(80, 100, 2001); R = 5 / (1 + np.exp(-(T - 92) / 0.5))
a, b, c = transition(T, R)
check_close(b, 92, "midpoint of a smooth transition", tol=1e-3)
check_close(c - a, 2 * 0.5 * np.log(9), "10-90 % width of a logistic curve is 2 w ln 9", tol=1e-3)
```

**Line by line.**

- `np.argmax(R >= level)` gives the index of the first `True`, so the crossing lies between points `i-1` and `i`.
- `t` is the fraction of the way between the two points. Picking the nearest data point, as the starter does, limits you to the spacing of the data.
- The width $T_{90}-T_{10}$ is a standard measure of sample quality.
:::

:::quiz single
Tin with 0.1 % of a non-magnetic impurity has ten times the residual resistance of pure tin. How does its Tc compare?
- [x] Almost the same
- [ ] Zero
- [ ] Ten times higher
- [ ] Ten times lower
> Non-magnetic impurities scatter electrons but hardly disturb the common paired state. Module 21 explains why (Anderson's theorem).
:::

## 1.3 Persistent currents

The best test for zero resistance uses no voltmeter. Make a closed ring, start a current in it, and watch the magnetic field that the current produces. In a ring with inductance $L$ and resistance $R$ the current decays as

$$I(t)=I_0\,\ee^{-t/\tau},\qquad \tau=\frac LR .$$

For a copper ring a few centimetres across, $\tau$ is a fraction of a millisecond. In a superconducting ring nobody has seen a decay. In 1963 File and Mills followed the field of a coil with nuclear magnetic resonance and concluded that the current would last for more than 100 000 years. The resistivity must be below about $10^{-25}\ \Omega\,$m, at least fourteen orders of magnitude below that of good cold copper.

How do you start the current? Cool the ring in a magnetic field, then switch the field off. The flux through the hole can't change, because $\mathrm d\Phi/\mathrm dt=-RI=0$. So the ring takes over and supplies the missing flux with its own current. This is how the magnet of an MRI scanner works: it is filled with current once and then runs with no power supply.

:::quiz multi
A superconducting ring sits in a field that is then switched off. Which statements are true?
- [x] The flux through the hole stays the same
- [x] A current is now flowing in the ring
- [ ] The current decays within the time $L/R$ of the same ring made of copper
- [x] Heating the ring above $\Tc$ destroys the current
> With $R=0$ the induced voltage must be zero, so the flux stays. The ring's own current now supplies it. Above $\Tc$ the resistance returns and the current dies in $L/R$.
:::

:::exercise How long would it last?
Write `decay_time(radius, wire, rho)` for a ring of the given radius made of round wire with radius `wire` and resistivity `rho`. Use $L=\mu_0a\,[\ln(8a/w)-2]$ and $R=\rho\,2\pi a/(\pi w^2)$, and return $L/R$ in seconds.

```python starter
import numpy as np
MU0 = 4e-7 * np.pi

def decay_time(radius, wire, rho):
    L = MU0 * radius
    R = rho * 2 * np.pi * radius / wire**2
    return L / R
```

```python solution
import numpy as np
MU0 = 4e-7 * np.pi

def decay_time(radius, wire, rho):
    L = MU0 * radius * (np.log(8 * radius / wire) - 2)
    R = rho * 2 * np.pi * radius / (np.pi * wire**2)
    return L / R
```

```python tests
import numpy as np
t = decay_time(0.02, 0.001, 1.7e-8)
check_close(t * 1e3, 0.1137, "a small copper ring at room temperature, in ms", tol=5e-3)
check_close(decay_time(0.02, 0.001, 1.7e-10) / t, 100, "a hundred times lower resistivity lasts a hundred times longer")
check(decay_time(0.02, 0.001, 1e-25) > 3.15e7 * 1e5, "rho = 1e-25 ohm m would last longer than 100 000 years")
```

**Line by line.**

- The inductance of a thin ring depends only weakly on the wire through the logarithm.
- The cross-section of the wire is $\pi w^2$. The starter forgets the $\pi$ and the logarithm.
- The last check is the argument of File and Mills read backwards: no decay in years means an extremely small $\rho$.
:::

## 1.4 Alternating currents

Zero resistance holds for direct current. With alternating current a superconductor does lose a little energy. The reason is that the condensed electrons have mass. To change their speed you need an electric field, and that field also acts on the electrons that are not condensed, which behave normally and collide.

This is the **two-fluid** picture: a super part and a normal part in parallel. At constant current the superfluid carries everything and there is no field. At frequency $\omega$ the superfluid acts like an inductor, with impedance growing as $\omega$, and the normal part in parallel acts like a resistor. The loss grows as $\omega^2$. It is tiny at 50 Hz and matters at gigahertz, where it limits accelerator cavities (module 30). At very high frequency, above about 100 GHz to a few THz depending on the material, the photon can break a pair, and the superconductor absorbs like a normal metal.

:::quiz single
Why does a superconductor lose energy at 10 GHz but not with direct current?
- [ ] The critical temperature is zero for alternating current
- [x] Accelerating the superfluid needs an electric field, and this field also drives the normal electrons
- [ ] The resistance of the superfluid grows with frequency
- [ ] The wire radiates all its energy
> With direct current the superfluid needs no field. With alternating current it does, because it has inertia, and the leftover normal electrons dissipate energy in the same field.
:::

## 1.5 Three limits and two types

Superconductivity ends when it gets too hot. It also ends in too strong a **magnetic field** and at too large a **current**. The three limits belong together: they form a surface in the space of $T$, $B$ and $J$, and the material superconducts only below it.

How the field destroys superconductivity separates all superconductors into two families, and that division is the backbone of this course.

| | Type I | Type II |
|---|---|---|
| Field up to the critical value | kept out completely | kept out only up to $\Bcone$ |
| Then | normal at once, at $\Bc$ | field enters as thin tubes (vortices) between $\Bcone$ and $\Bctwo$ |
| Size of the critical field | below about 0.1 T | up to tens of tesla and more |
| Examples | Al, Sn, In, Hg, Pb | Nb, V, NbTi, Nb₃Sn, MgB₂, all cuprates and iron-based compounds |
| Used for | quantum circuits, detectors | magnets, cables, cavities |

:::widget types
:::

Type I is treated in full in modules 5 to 7. Module 9 shows why two types must exist. Modules 11 to 15 are about type II.

:::quiz multi
Which statements about the two types are correct?
- [x] Most pure elements are type I
- [x] Every superconducting high-field magnet uses a type II material
- [ ] Type II means that the material has a high critical temperature
- [x] Between $\Bcone$ and $\Bctwo$ a type II superconductor contains magnetic flux
> Niobium is type II with a $\Tc$ of 9 K, and lead is type I with 7 K. The type depends on a ratio of two lengths, not on $\Tc$. Among the pure elements niobium and vanadium are the best-known type II cases.
:::

:::quiz single
Lead has $\Bc(0)=80$ mT and NbTi has $\Bctwo(0)=14$ T. Which one would you use for an 8 T magnet at 4 K?
- [ ] Neither
- [ ] Either of them
- [ ] Lead, because it is purer
- [x] NbTi
> Lead would be normal at a hundredth of the field. High-field magnets need type II materials with strong pinning.
:::

## 1.6 The materials

About thirty elements superconduct at normal pressure, and around twenty more under pressure or as films. The best normal conductors, copper, silver and gold, don't. This is a clue: strong interaction between electrons and lattice vibrations gives high resistance in the warm metal *and* favours superconductivity in the cold one.

:::widget history
:::

The library has a small table of typical values.

```python
import sc
print(f"{'':6s}{'Tc (K)':>8s}{'field (T)':>11s}{'type':>6s}")
for name, m in sc.MATERIALS.items():
    field = m.get("Bc2", m.get("Bc"))
    print(f"{name:6s}{m['Tc']:8.2f}{field:11.3g}{'I' if m['type'] == 1 else 'II':>6s}")
```

:::exercise Which materials will do?
Write `usable(T, B)` that returns the sorted names of the materials in `sc.MATERIALS` that are still superconducting at temperature `T` and field `B`. Use the simple law $B_{\max}(T)=B_{\max}(0)\,[1-(T/\Tc)^2]$, with `Bc2` where it exists and `Bc` otherwise.

```python starter
import sc

def usable(T, B):
    return sorted(n for n, m in sc.MATERIALS.items() if T < m["Tc"])
```

```python solution
import sc

def usable(T, B):
    out = []
    for name, m in sc.MATERIALS.items():
        b0 = m.get("Bc2", m.get("Bc"))
        if T < m["Tc"] and B < b0 * (1 - (T / m["Tc"]) ** 2):
            out.append(name)
    return sorted(out)
```

```python tests
import sc
check(usable(4.2, 8) == ["MgB2", "Nb3Sn", "NbTi", "YBCO"], "an 8 T magnet in liquid helium")
check(usable(77, 1) == ["YBCO"], "liquid nitrogen leaves only the cuprate")
check(usable(4.2, 0.0) == sorted(["Pb", "Nb", "NbTi", "Nb3Sn", "MgB2", "YBCO"]), "no field at 4.2 K")
check(usable(0.01, 0.02) == sorted(["In", "Sn", "Hg", "Pb", "Nb", "NbTi", "Nb3Sn", "MgB2", "YBCO"]), "aluminium is out at 20 mT")
```

**Line by line.**

- `m.get("Bc2", m.get("Bc"))` takes the upper critical field if there is one.
- Both conditions are needed: below $\Tc$, and below the field limit *at that temperature*.
- A real design must also check the current density. That's the magnet problem of module 30.
:::

## This module on one page

- Normal resistance comes from impurities (constant) and phonons (falling with temperature).
- At $\Tc$ the direct-current resistance goes to zero. Persistent currents show $\rho<10^{-25}\ \Omega\,$m.
- Flux through a closed superconducting loop can't change.
- Alternating current costs a little energy, growing as $\omega^2$.
- Temperature, field and current each have a critical value. Type I and type II differ in what they do in a field.

| Common mistake | Better |
|---|---|
| "The resistance dropped, so it superconducts" | Look for field expulsion as well |
| "Superconductors have very low resistance" | Zero for direct current, and small but finite losses for alternating current |
| "Type II means high $\Tc$" | It means a large ratio of penetration depth to coherence length |

## Challenge questions

**1.** Good conductors such as copper are not superconductors, while the poor conductor lead is one. Is that an accident?

:::answer
No. In a warm metal, resistance comes mostly from the scattering of electrons by phonons. A strong coupling between the two makes a poor conductor. The same coupling supplies the attraction that pairs the electrons in conventional superconductors. Copper's coupling is too weak: its $\Tc$, if it has one, is far below anything reached.
:::

**2.** An MRI magnet is charged and then disconnected. What closes the circuit, and what happens if a small part of the coil warms above $\Tc$?

:::answer
A **persistent switch**, a piece of superconducting wire across the terminals, closes it. During charging a heater keeps the switch normal. If a part of the coil becomes normal, the full current flows through its resistance and heats it, and the normal zone spreads. All the stored energy turns into heat within seconds. This is a **quench**, and the helium boils off through a safety line.
:::

**3.** Matthiessen's rule says that the two contributions to the resistivity add. When would you expect it to fail?

:::answer
It assumes that every electron sees both kinds of scattering with rates independent of each other and of direction. If different parts of the Fermi surface have different ratios of the two rates, currents redistribute between them and the sum rule breaks. Very strong scattering, where the mean free path approaches the atomic spacing, breaks it as well: the resistivity saturates.
:::

## Plan your project: how zero is zero?

A lead ring of radius 5 cm and wire radius 1 mm carries 100 A. A nuclear magnetic resonance probe can detect a relative change of field of $10^{-9}$. Find the inductance, the stored flux and energy, and the largest resistivity that would escape detection after a month. Compare it with cold copper, and find how the limit improves with waiting time.

**Plan before you code.** Small decay: $\Delta I/I\approx t/\tau$. So no change larger than $\varepsilon$ after a time $t$ means $\tau>t/\varepsilon$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
from sc import MU0

a, w, I0 = 0.05, 1e-3, 100.0            # ring radius, wire radius (m), current (A)
L = MU0 * a * (np.log(8 * a / w) - 2)    # inductance of a thin ring
area = np.pi * w**2
length = 2 * np.pi * a
print(f"L = {L*1e6:.3f} uH, flux = {L*I0*1e6:.1f} uWb, energy = {0.5*L*I0**2*1e3:.2f} mJ")
print(f"field at the centre = {MU0*I0/(2*a)*1e3:.3f} mT")

eps = 1e-9                               # smallest detectable relative change
day, year = 86400.0, 3.156e7
rho_cu = 1e-10                           # good copper at 4 K (ohm m)
print(f"copper ring decays in {L*area/(rho_cu*length)*1e3:.0f} ms")
for name, t in [("1 day", day), ("1 month", 30 * day), ("1 year", year)]:
    tau = t / eps                        # no change seen -> tau is at least this
    rho = L * area / (tau * length)      # R = L/tau, rho = R * area / length
    print(f"{name:8s} tau > {tau/year:9.2e} years   rho < {rho:.1e} ohm m   copper/limit = {rho_cu/rho:.0e}")
```

The program prints:

```text
L = 0.251 uH, flux = 25.1 uWb, energy = 1.25 mJ
field at the centre = 1.257 mT
copper ring decays in 25 ms
1 day    tau >  2.74e+06 years   rho < 2.9e-26 ohm m   copper/limit = 3e+15
1 month  tau >  8.21e+07 years   rho < 9.7e-28 ohm m   copper/limit = 1e+17
1 year   tau >  1.00e+09 years   rho < 7.9e-29 ohm m   copper/limit = 1e+18
```

**Line by line.**

- The inductance formula is for a current that flows on the surface of a thin round wire, which is right for a superconductor (module 3).
- `tau = t / eps` uses $1-\ee^{-t/\tau}\approx t/\tau$. The expansion is excellent because $\varepsilon$ is so small.
- $R=L/\tau$ turns the time into a resistance, and $\rho=RA/\ell$ into a resistivity.
- Waiting ten times longer improves the limit only tenfold. A better detector does the same. Neither can ever *prove* zero: an experiment gives an upper limit, and theory explains why the true value is zero for all practical purposes.
:::

**Going further.** Treat the ring in a slowly drifting background field. How stable must the field be for the same limit?

## The research frontier

A robust superconductor at room temperature and normal pressure is still not known. Several loud claims of recent years, such as LK-99 in 2023, turned out to be wrong, and some papers on hydrides were withdrawn. The checks in this module, together with those of modules 2 and 31, are the ones that decided these cases.

**Read next.** Module 2: what makes a superconductor more than a perfect conductor.

## Ten books, one chapter

:::merge
all: Resistance vanishes at a sharp temperature, persistent currents prove it better than any voltmeter, and field and current can destroy the state.
tinkham 1:1.2,1.3,1.5,1.6 | tells the history in a dozen pages and names the ideas that shape the rest of his book.
rose 1:1.1,1.2,1.3,1.4 | is the most careful about what "zero" means, and explains alternating-current losses without mathematics.
poole 1:1.1; 2:1.2,1.5,1.6; 3:1.1,1.3 | starts from the normal metal and supplies the numbers.
mangin 1:1.2,1.5 | gives a compact overview of both types.
ketterson 1:1.2,1.6 | is a short list of the basic facts.
fossheim 1:1.2,1.5; 2:1.6 | adds a broad survey of the material families.
schrieffer 1:1.2 | reviews the facts that a theory must explain.
differ: Older books call type I "soft" or "first kind" and type II "hard" or "second kind". "Hard" often means type II with strong pinning. This course says type I and type II.
:::

**Further reading on this topic**

:::books
rose | Chapter 1 | Persistent currents and resistance to alternating current
tinkham | Chapter 1 | The history, and an outline of the whole subject
fossheim | Chapter 2 | A tour of the materials
:::
