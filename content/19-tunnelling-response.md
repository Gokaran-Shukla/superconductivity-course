---
title: "Tunnelling, Coherence Factors and Response"
part: Part V · Microscopic Theory
focus: ★★☆ Important
time: 8 h
summary: How we look at the gap. The density of states; tunnelling between a normal metal and a superconductor and between two superconductors; how data are fitted and what goes wrong; coherence factors and why nuclear relaxation rises where ultrasound falls; absorption of microwaves and light (Mattis–Bardeen); photoemission; and collective modes. Project - make synthetic tunnelling data and recover gap and broadening with an honest error.
tag: Electrons that tunnel in, sound, nuclei and light all see the energy gap, each in its own way.
first: 1,2,3
---

In 1960 Ivar Giaever pressed two metal films together with a thin oxide between them, cooled the sandwich and drew the current against voltage. The curve was the energy gap, plotted by a simple recorder. He had heard about the gap in a lecture course a short time before. The experiment brought a Nobel Prize and gave physics its sharpest tool for superconductors.

:::start
plain: A tunnel junction is a turnstile that counts the free seats at each energy. In a superconductor the turnstile finds no seats inside the gap and a crowd of them at its edge.
can: predict the current–voltage curve of a tunnel junction
can: fit a measured spectrum and know what broadening means
can: explain why two probes of the same gap can give opposite answers
words: density of states, quasiparticle tunnelling, Dynes broadening, coherence factors, Hebel–Slichter peak, optical conductivity, Mattis–Bardeen theory, scanning tunnelling microscopy
:::

## 19.1 The density of states

The states aren't lost when a gap opens. They are pushed aside. From $E=\sqrt{\xi^2+\Delta^2}$ and a constant number of states per $\mathrm d\xi$:

$$\frac{N_s(E)}{N(0)}=\frac{\mathrm d\xi}{\mathrm dE}=\frac{E}{\sqrt{E^2-\Delta^2}}\quad(E>\Delta),\qquad0\quad(E<\Delta).$$

There is a sharp peak at the edge. Real data are rounder. R. Dynes introduced a lifetime broadening by $E\to E-i\Gamma$:

$$\frac{N_s(E)}{N(0)}=\left|\operatorname{Re}\frac{E-i\Gamma}{\sqrt{(E-i\Gamma)^2-\Delta^2}}\right|.$$

It fits well and is used everywhere. Remember that it is a formula of convenience: $\Gamma$ may stand for true pair breaking, for a spread of gaps, or for electrical noise in the wires.

:::exercise States are conserved
Write `missing(delta, gamma, emax)` that integrates $N_s(E)/N(0)-1$ from 0 to `emax`, using `sc.dos`. The result should go to zero for large `emax`.

```python starter
import numpy as np
import sc

def missing(delta, gamma, emax):
    e = np.linspace(0, emax, 200001)
    return np.sum(sc.dos(e, delta, gamma)) * e[1]
```

```python solution
import numpy as np
import sc

def missing(delta, gamma, emax):
    e = np.linspace(0, emax, 200001)
    y = sc.dos(e, delta, gamma) - 1
    return np.sum((y[1:] + y[:-1]) / 2) * e[1]
```

```python tests
import numpy as np
check_close(missing(1.0, 0.05, 200), 0, "the pushed-out states reappear above the gap", tol=5e-3)
check_close(missing(1.0, 0.02, 10), np.sqrt(99) - 10, "up to 10 Delta: sqrt(E^2 - Delta^2) - E", tol=2e-3)
check(missing(1.0, 0.02, 0.8) < -0.7, "inside the gap almost all states are missing")
```

**Line by line.**

- For $\Gamma\to0$ the integral is $\sqrt{E^2-\Delta^2}-E\to-\Delta^2/2E$, which vanishes slowly.
- The sum rule is a good check of measured spectra: if the area doesn't balance, the normalisation is wrong or a second effect is present.
:::

:::quiz single
Where do the states go that disappear from inside the gap?
- [x] To energies just above the gap
- [ ] Below the band
- [ ] To the lattice
- [ ] They are lost
> The total number of states is conserved. They pile up at the edge and make the peak.
:::

## 19.2 Normal metal to superconductor

At voltage $V$ electrons with energy $E$ on the normal side meet states at $E+eV$:

$$I\propto\int N_s(E)\left[f(E)-f(E+eV)\right]\mathrm dE,\qquad\frac{\mathrm dI}{\mathrm dV}\propto\int N_s(E)\left[-\frac{\partial f(E+eV)}{\partial(eV)}\right]\mathrm dE .$$

At $T=0$ the conductance *is* the density of states at $E=eV$. At finite temperature it is averaged over a width of $3.5\,\kB T$: 0.3 meV per kelvin. To resolve a 1 meV gap you need less than about 1 K.

:::widget tunnel
:::

A scanning tunnelling microscope does this with atomic resolution: maps of gaps, vortex cores and impurities. In 2003 and later such maps showed that the gap in Bi-2212 varies from one nanometre to the next.

## 19.3 Two superconductors

Now both sides have peaks. The current starts at $eV=\Delta_1+\Delta_2$ with a *jump*, and at finite temperature there is also a small peak at $eV=|\Delta_1-\Delta_2|$. From the two voltages follow both gaps. The jump isn't smeared by the Fermi function, because the initial states are sharp too. So a superconducting tip sharpens the resolution, and mixers in radio telescopes use the steep step as a detector.

There is also a current of *pairs* at zero voltage, the Josephson current (module 23).

:::quiz single
An Al–oxide–Pb junction at 1 K ($\Delta_{\rm Al}=0.12$ meV at this temperature, $\Delta_{\rm Pb}=1.36$ meV) has features at two voltages. Which?
- [ ] 0.12 mV and 1.36 mV
- [x] 1.24 mV and 1.48 mV
- [ ] 0.24 mV and 2.72 mV
- [ ] Only 1.48 mV, whatever the temperature
> Difference and sum of the gaps. The peak at the difference needs thermally excited quasiparticles in aluminium, which are present at 1 K.
:::

## 19.4 Coherence factors

A quasiparticle is part electron and part hole. When something scatters it, the two parts interfere, and the outcome depends on the symmetry of the disturbance under time reversal:

$$F=\frac12\left(1\mp\frac{\Delta^2}{EE'}\right).$$

- **Minus sign, case I** (even: charge density, ultrasound). At the gap edge $F\to0$. The cancelling beats the peak of the density of states, and the absorption falls steeply below $\Tc$. For ultrasound the ratio is simply $\alpha_s/\alpha_n=2f(\Delta)$.
- **Plus sign, case II** (odd: spins, currents). At the edge $F\to1$. The peaks add up, and the rate *rises* first: the nuclear spin relaxation shows the **Hebel–Slichter peak** just below $\Tc$ before it falls exponentially.

A simple two-fluid model predicts the same behaviour for both. The opposite signs, seen in 1957 before the theory was even printed, were the most convincing evidence for *pairs* with phase coherence. The peak's absence in the cuprates was one of the first hints that their pairing is different.

:::exercise Ultrasound as a gap meter
From $\alpha_s/\alpha_n=2f(\Delta)=\frac2{\ee^{\Delta/\kB T}+1}$, write `gap_from_ultrasound(ratio, T)` returning $\Delta$ in meV.

```python starter
import numpy as np
from sc import KB, E

def gap_from_ultrasound(ratio, T):
    return KB * T * np.log(1 / ratio) / E * 1e3
```

```python solution
import numpy as np
from sc import KB, E

def gap_from_ultrasound(ratio, T):
    return KB * T * np.log(2 / ratio - 1) / E * 1e3
```

```python tests
import numpy as np
import sc
check_close(gap_from_ultrasound(1.0, 3.72), 0, "at Tc the gap is zero")
T = 0.6 * 3.72; d = sc.gap(0.6) * sc.KB * 3.72
r = 2 / (np.exp(d / (sc.KB * T)) + 1)
check_close(gap_from_ultrasound(r, T), d / sc.E * 1e3, "round trip for tin at 0.6 Tc")
check_close(gap_from_ultrasound(0.1, 1.0), 0.0862 * np.log(19), "attenuation of 10 per cent at 1 K", tol=1e-3)
```

**Line by line.**

- Invert $r=2/(\ee^x+1)$: $x=\ln(2/r-1)$.
- By turning the direction of the sound one can measure the gap around the Fermi surface, since sound couples to electrons moving at right angles to it.
:::

:::quiz single
Why does the ultrasound absorption fall steeply below $\Tc$ although the density of states has a peak?
- [x] For this kind of scattering the coherence factor cancels the peak
- [ ] The sound is reflected
- [ ] Pairs absorb sound better
- [ ] Phonons freeze
> Case I: the electron and hole parts interfere destructively at the gap edge.
:::

## 19.5 Microwaves and light

The response to a field at frequency $\omega$ in the dirty limit was calculated by Mattis and Bardeen in 1958. At $T=0$ the real part $\sigma_1$ is zero below $\hbar\omega=2\Delta$ and rises slowly above (case II factor, no peak at the threshold):

- Below $2\Delta$: no absorption. The film reflects, and $\sigma_2/\sigma_n\approx\frac{\pi\Delta}{\hbar\omega}$ gives the superfluid response.
- Above: pairs are broken by photons. For $\Delta=1$ meV the threshold is 0.48 THz.

The **missing area** in $\sigma_1$ (Ferrell, Glover and Tinkham) has moved to a delta function at zero frequency, and its weight is the superfluid density. Tinkham's infrared work with Glover in 1956 saw the gap even before BCS theory. This sum rule ties optics to the penetration depth.

:::quiz multi
Which statements follow from Mattis–Bardeen theory for a dirty superconductor at low temperature?
- [x] A 1 mm wave (0.3 THz) isn't absorbed by NbN with $2\Delta=5$ meV
- [x] The imaginary conductivity is proportional to $\Delta/\omega$
- [ ] The absorption has a sharp peak at $2\Delta$
- [x] A single photon with $\hbar\omega\gg2\Delta$ can break many pairs
> 5 meV is 1.2 THz. The last point is the basis of kinetic-inductance and nanowire single-photon detectors.
:::

## 19.6 Photoemission and collective modes

**Photoemission** (ARPES) kicks electrons out with light and measures their energy and momentum. It shows the bent band $-\sqrt{\xi_k^2+\Delta_k^2}$ directly and the gap at each point of the Fermi surface. It proved the four-lobed shape of the gap in cuprates.

The order parameter itself can vibrate. A vibration of its **phase** would be a sound-like mode, but charge pushes it up to the plasma frequency (Anderson, and the ancestor of the Higgs mechanism). A vibration of its **size**, the **Higgs mode**, has the frequency $2\Delta/\hbar$. It was seen in NbSe₂ by Raman scattering and with terahertz pulses in NbN from 2013 on.

## This module on one page

- $N_s/N(0)=E/\sqrt{E^2-\Delta^2}$, with Dynes' $\Gamma$ for real data.
- Normal–superconductor: $\mathrm dI/\mathrm dV$ is the density of states, smeared by $3.5\kB T$.
- Two superconductors: steps at $\Delta_1+\Delta_2$ and a peak at $|\Delta_1-\Delta_2|$.
- Coherence factors: ultrasound drops, nuclear relaxation peaks.
- Light is absorbed above $2\Delta$. The missing area is the superfluid.

| Common mistake | Better |
|---|---|
| Reading the gap from the peak position | At finite $T$ and $\Gamma$ the peak lies above $\Delta$: fit the curve |
| "$\Gamma$ is the quasiparticle lifetime" | Often it's noise or a spread of gaps |

## Challenge questions

**1.** Why does the current between two superconductors jump, while the density of states only diverges?

:::answer
$I\propto\int\frac{E}{\sqrt{E^2-\Delta^2}}\frac{E'}{\sqrt{E'^2-\Delta^2}}\,\mathrm dE$ with $E'=eV-E$. At $eV=2\Delta$ the range of integration shrinks to zero, but both factors diverge as inverse square roots. $\int_0^\epsilon\frac{\mathrm dx}{\sqrt{x(\epsilon-x)}}=\pi$ for every $\epsilon$. So the current starts with a finite value, $\frac\pi4$ of the normal one at $2\Delta$.
:::

**2.** Give two reasons why the Hebel–Slichter peak may be missing.

:::answer
The gap changes sign or has nodes (the average of the coherence term vanishes and the divergence is weak), or strong damping smears the peak at the gap edge, as in strongly coupled superconductors with high $\Tc$. So a missing peak alone doesn't prove unconventional pairing.
:::

## Plan your project: fit a spectrum honestly

Create a noisy $\mathrm dI/\mathrm dV$ curve with known $\Delta$, $\Gamma$ and temperature. Fit $\Delta$ and $\Gamma$, estimate the errors by repeating the experiment many times, and test what happens if the sample is really warmer than your thermometer says.

**Plan before you code.** Precompute the thermal smearing as a matrix acting on the density of states. Gauss–Newton with numerical derivatives is enough for two parameters.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
import sc
rng = np.random.default_rng(7)

kB = 0.08617                                         # meV/K
V = np.linspace(-6, 6, 121)                           # mV
e = np.linspace(-12, 12, 4801); de = e[1] - e[0]

def smear(T):                                         # matrix: density of states -> dI/dV
    k = 1 / (4 * kB * T * np.cosh(np.clip((e[None] - V[:, None]) / (2 * kB * T), -300, 300)) ** 2)
    return k * de

def model(p, M):
    return M @ sc.dos(abs(e), abs(p[0]), abs(p[1]))

def fit(y, M, p=(1.2, 0.2)):
    p = np.array(p, float)
    for _ in range(40):
        r = y - model(p, M)
        J = np.column_stack([(model(p + dp, M) - model(p - dp, M)) / 2e-4 for dp in np.eye(2) * 1e-4])
        step = np.linalg.lstsq(J, r, rcond=None)[0]
        p = p + np.clip(step, -0.2, 0.2)
        if np.max(abs(step)) < 1e-7:
            break
    return abs(p)

true, T = (1.55, 0.08), 1.6                           # niobium-like: meV, meV, K
M = smear(T)
clean = model(true, M)
print(f"peak of the curve at {abs(V[np.argmax(clean)]):.2f} mV, true gap {true[0]} meV")
runs = np.array([fit(clean + rng.normal(0, 0.03, V.size), M) for _ in range(60)])
print(f"60 repeated fits: gap = {runs[:,0].mean():.4f} +- {runs[:,0].std():.4f}, broadening = {runs[:,1].mean():.4f} +- {runs[:,1].std():.4f} meV")
for Twrong in (1.2, 1.4, 1.6, 1.8, 2.2):
    p = fit(clean, smear(Twrong)); r = clean - model(p, smear(Twrong))
    print(f"analysed with T = {Twrong} K: gap = {p[0]:.3f}, broadening = {p[1]:.3f}, rms misfit = {np.sqrt(np.mean(r**2)):.4f}")
```

The program prints:

```text
peak of the curve at 1.80 mV, true gap 1.55 meV
60 repeated fits: gap = 1.5504 +- 0.0028, broadening = 0.0800 +- 0.0035 meV
analysed with T = 1.2 K: gap = 1.553, broadening = 0.120, rms misfit = 0.0159
analysed with T = 1.4 K: gap = 1.551, broadening = 0.101, rms misfit = 0.0080
analysed with T = 1.6 K: gap = 1.550, broadening = 0.080, rms misfit = 0.0000
analysed with T = 1.8 K: gap = 1.549, broadening = 0.059, rms misfit = 0.0079
analysed with T = 2.2 K: gap = 1.545, broadening = 0.014, rms misfit = 0.0234
```

**Line by line.**

- `smear` holds the derivative of the Fermi function. It is computed once, and each trial then costs one matrix product.
- The peak sits clearly above the true gap, so reading it off would be wrong by several per cent.
- Repeating the whole experiment with new noise gives an honest statistical error.
- If the assumed temperature is too low, the fit hides the extra smearing in $\Gamma$, and the misfit stays smaller than the noise. You would never notice from the quality of the fit. Quote $\Gamma$ only together with a measured electron temperature.
- If the assumed temperature is too high, $\Gamma$ comes out too small and tends to zero. The misfit grows in both directions but stays below the noise of 0.03. The gap itself is robust, the broadening isn't.
:::

**Going further.** Fit two-gap data (weights 0.6 and 0.4, gaps 1.5 and 0.8 meV) with one gap and look at the result for $\Gamma$.

## The research frontier

Josephson scanning tunnelling microscopy maps the *pair* density, not just the electron states, and has found pair-density waves in cuprates, NbSe₂ and UTe₂. Shot-noise measurements with atomic resolution count whether charge arrives in lumps of $e$ or $2e$, and have found signs of pairs above $\Tc$ in some materials.

**Read next.** Module 20: when the attraction is strong and has a frequency.

## Ten books, one chapter

:::merge
all: The gap shows directly in tunnelling, and coherence factors make different probes behave differently.
tinkham 2:19.5; 3:19.1,19.2,19.3,19.4,19.5 | has the best discussion of coherence factors and of optics, his own field.
rose 10:19.1,19.2,19.3 | explains tunnelling with energy-level drawings.
schrieffer 3:19.2,19.4; 8:19.5 | derives all response functions, including gauge invariance.
combescot 3:19.2; 4:19.4,19.5 | treats linear response systematically.
poole 13:19.1,19.2,19.3; 14:19.5,19.6 | covers tunnelling and spectroscopy with much data.
ketterson 29:19.2,19.3; 34:19.4; 50:19.5; 54:19.6 | has separate short chapters, up to collective modes.
annett 6:19.1,19.4 | introduces the spectrum and its tests.
degennes 4:19.4 | explains absorption and coherence.
mangin 8:19.1,19.2 | shows the main curves.
fossheim 11:19.2 | describes detectors and mixers based on tunnelling.
differ: "Case I" and "case II" are labels from Schrieffer and Tinkham. Others say "even" and "odd" under time reversal.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 3, second half | Coherence factors, tunnelling and optics
poole | Chapters 13 and 14 | Methods and spectra
:::
