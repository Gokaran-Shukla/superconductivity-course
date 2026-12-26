---
title: "Measuring Superconductors"
part: Part VIII · Superconductors at Work
focus: ★★★ Core
time: 7 h
summary: From a new sample to reliable numbers. The four tests for superconductivity; resistance done right; magnetometry and the critical current; critical fields and what fakes them; lengths from muons, cavities and neutrons; heat capacity and heat conduction; spectroscopy; a step-by-step plan for a new material; and the common traps. Project - a complete analysis chain from raw data to the parameter table of a paper.
tag: How to prove that a sample superconducts, and how to get its numbers right.
first: 1,2,3,6
---

Hundreds of "new superconductors" have disappeared when somebody measured more carefully. This last module collects the methods from all previous ones and turns them into a work plan. It's written for the day when a sample of your own shows a drop in resistance.

:::start
plain: A doctor doesn't trust a single test. Fever, blood values and X-rays must tell the same story. For a superconductor the four tests are resistance, magnetism, heat and the gap.
can: plan the characterisation of a new superconductor
can: get Hc1, Hc2, λ, ξ and κ from data and check their consistency
can: recognise the usual false signals
words: four-point measurement, zero-field cooling, superconducting volume fraction, lower critical field, muon spin rotation, bulk superconductivity, irreversibility field, consistency check
:::

## 31.1 Four tests

1. **Zero resistance**, limited only by the noise.
2. **Flux expulsion or screening** with a volume fraction near 100 %, corrected for shape.
3. **A jump of the specific heat** of the right size.
4. **A gap** in a spectrum.

Numbers 1 and 2 are the minimum for a claim, and 3 makes it a *bulk* claim. If a magnetic field lowers the transition in all of them consistently, the case is good.

:::quiz single
A powder shows a resistance drop to 60 % of its value at 25 K and a ZFC signal of 0.5 % of full screening. What is the most likely story?
- [ ] A new bulk superconductor
- [x] A small amount of a superconducting second phase
- [ ] A type I superconductor
- [ ] A perfect superconductor with bad contacts
> Look for known superconductors with this $\Tc$ among possible by-products. Then change the composition and see whether the signal follows the main phase or the impurity.
:::

## 31.2 Resistance done right

Use **four contacts**: two for the current, two for the voltage, so contact resistance drops out. Reverse the current to remove thermal voltages. Check that the result doesn't depend on the size of the current: a superconducting transition shifts and broadens at high current, an ohmic resistance doesn't care.

Traps: a *drop to a negative or tiny value* in an uneven sample, because the current path moves away from the voltage contacts; heating at the contacts; a short circuit in the wiring. A good habit is to exchange current and voltage contacts. By reciprocity a linear sample must give the same resistance.

For $\Tc(B)$ choose a criterion (say 50 %) and keep it, but show 10 % and 90 % as well. With strong fluctuations the resistive curves fan out, and none of the criteria gives $\Bctwo$. Use the specific heat instead.

:::quiz single
Why should a resistance measurement be repeated with a lower current?
- [x] A real superconducting transition moves up or sharpens, while artefacts and ohmic parts behave differently
- [ ] To save energy
- [ ] Because of Ohm's law only
- [ ] To cool the sample
> High current shifts and broadens the transition through heating, vortex motion and the critical current of weak spots.
:::

## 31.3 Magnetism

- Measure **ZFC and FC** in 1 mT or less. Correct with $N$ (module 2). $4\pi\chi$ in old units, $-1$ in SI, means full screening.
- **$\Bcone$**: find where $M(B)$ leaves the straight line at low field. It needs a resolution of $10^{-3}$, and correction for shape: $\Bcone=B_{\rm dev}/(1-N)$ (for a thin platelet Brandt's formula $\Bcone=B_{\rm dev}/\tanh\sqrt{0.36\,b/a}$). Surface barriers and pinning shift it upward.
- **$J_c$** from the loop width with Bean's formula (module 14).
- **Loops**: a centre that isn't symmetric means a surface barrier or a magnetic background.

:::exercise Lower critical field from a virgin curve
Pinning lets flux in as $\Delta M\propto(B-B_p)^2$ beyond the penetration field $B_p$. Then $\sqrt{\Delta M}$ is a straight line in $B$. Write `find_bp(B, M)`: fit the slope of the first 20 % of the points through the origin, form $\Delta M=M-sB$, fit $\sqrt{\Delta M}$ where it is between 20 % and 80 % of its maximum, and return the zero.

```python starter
import numpy as np

def find_bp(B, M):
    return B[np.argmin(M)]
```

```python solution
import numpy as np

def find_bp(B, M):
    n = len(B) // 5
    s = np.sum(B[:n] * M[:n]) / np.sum(B[:n] ** 2)
    r = np.sqrt(np.maximum(M - s * B, 0))
    m = (r > 0.2 * r.max()) & (r < 0.8 * r.max())
    a, b = np.polyfit(B[m], r[m], 1)
    return -b / a
```

```python tests
import numpy as np
B = np.linspace(0, 40, 401)
M = -B + np.where(B > 12, 0.01 * (B - 12) ** 2, 0)
check_close(find_bp(B, M), 12, "clean data", tol=0.05)
rng = np.random.default_rng(1)
check_close(find_bp(B, M + rng.normal(0, 0.005, B.size)), 12, "with noise", tol=0.4)
```

**Line by line.**

- The minimum of $M$ (starter) lies far above the first entry of flux, a common mistake that overestimates $\Bcone$ several times.
- The square-root plot makes the onset visible: it rises linearly from zero, while $\Delta M$ itself starts too gently to see.
:::

## 31.4 Lengths

| Quantity | Method |
|---|---|
| $\lambda$, absolute | muon spin rotation, neutrons, $\Bcone$, slope of $M(\ln B)$ |
| $\Delta\lambda(T)$ | microwave cavity, tunnel-diode oscillator (parts in $10^9$) |
| $\xi$ | from $\Bctwo$, vortex cores with a tunnelling microscope |
| anisotropy | $\Bctwo$ in two directions, torque |

**Muon spin rotation.** Muons stop in the sample and turn at the local field. In the vortex state the fields vary, and the signal is damped with the rate $\sigma$. For a triangular lattice at $\Bcone\ll B\ll\Bctwo$:

$$\frac{\sigma}{\gamma_\mu}=0.0609\,\frac{\Phi_0}{\lambda^2},\qquad\gamma_\mu=2\pi\times135.5\ \mathrm{MHz/T}.$$

The temperature dependence of $\sigma$ is that of the superfluid density, and in *zero field* extra damping below $\Tc$ signals broken time-reversal symmetry.

:::exercise Muons to nanometres
Write `lam_musr(sigma)` for $\sigma$ in µs⁻¹, returning $\lambda$ in nm.

```python starter
import numpy as np
from sc import PHI0

def lam_musr(sigma):
    return np.sqrt(0.0609 * PHI0 / sigma) * 1e9
```

```python solution
import numpy as np
from sc import PHI0

def lam_musr(sigma):
    gamma = 2 * np.pi * 135.5e6
    dB = sigma * 1e6 / gamma             # width of the field distribution in tesla
    return np.sqrt(0.0609 * PHI0 / dB) * 1e9
```

```python tests
check_close(lam_musr(1.0), 327, "1 per microsecond means about 330 nm", tol=1.5)
check_close(lam_musr(4.0) / lam_musr(1.0), 0.5, "four times the damping, half the length")
```

**Line by line.**

- `dB` is the root-mean-square width of the field distribution: about 1 mT here.
- Subtract the nuclear damping (measured above $\Tc$) in squares before using the formula: $\sigma^2=\sigma_{\rm tot}^2-\sigma_n^2$.
:::

:::quiz single
Muon damping of an unknown superconductor is four times that of another. What about $\lambda$?
- [ ] The same
- [ ] Four times longer
- [x] Two times shorter
- [ ] Four times shorter
> $\sigma\propto1/\lambda^2$.
:::

## 31.5 Heat

Fit the normal state (in a field above $\Bctwo$) to $c/T=\gamma+\beta T^2$. The Debye temperature follows from $\beta$. Subtract the phonons and check the entropy balance (module 5). The size $\Delta c/\gamma\Tc$, the low-temperature law and $\gamma(B)$ tell the kind of gap. A leftover $\gamma_r$ at $T\to0$ in zero field means a normal part or strong pair breaking.

**Thermal conductivity** at millikelvin temperatures is a sharp test for nodes: electrons at nodes carry heat, and $\kappa/T$ for $T\to0$ is finite. Pairs carry none.

## 31.6 A work plan

1. X-ray diffraction, composition. What else could be in the sample?
2. $\rho(T)$ with four contacts, two currents, two fields.
3. ZFC/FC in 1 mT. Volume fraction with shape correction.
4. $c(T)$ in zero field and above $\Bctwo$.
5. $\Bctwo(T)$ from $c$ or $\rho$, both directions. Compare with the WHH curve and the Pauli limit.
6. $\Bcone(T)$, or muons. Then $\lambda,\xi,\kappa,\Bc$.
7. **Consistency**: does $\Bc$ from the lengths agree with $\Bc$ from the specific heat?
8. The gap: tunnelling, ARPES or optics. $\lambda(T)$ at low temperature.
9. Theory: bands, phonons, $\lambda_{ep}$, $\Tc$.

:::quiz multi
Your new compound gives $\Bc=0.05$ T from calorimetry and 0.20 T from $\Bcone$ and $\Bctwo$. What may be wrong?
- [x] $\Bcone$ was overestimated because of pinning or a surface barrier
- [x] $\Bctwo$ was taken from the onset of the resistive transition
- [x] The sample isn't fully superconducting, so the calorimetric value is too low
- [ ] Thermodynamics doesn't hold for type II superconductors
> $\Bc$ is a thermodynamic quantity and must come out the same. A factor of four in the field is a factor of 16 in energy: something is badly off.
:::

## This module on one page

- Resistance, magnetism, heat, gap: at least two for a claim, three for a bulk claim.
- Four contacts, reversed current, several currents.
- Shape correction for every magnetic number.
- $\Bcone$ from the *first* deviation, $\Bctwo$ from a thermodynamic probe.
- Check $\Bc$ two ways.

| Common mistake | Better |
|---|---|
| Quoting only the onset temperature | Give onset, midpoint and zero |
| Bulk claim from ZFC | Add the specific heat |
| Extrapolating $\Bctwo(0)$ in a straight line | Use WHH and compare with the Pauli limit |

## Challenge questions

**1.** A thin film shows a clear resistive transition, but the magnetometer sees nothing. Is it superconducting?

:::answer
Probably yes. The volume of a film is tiny, and in a parallel field a film thinner than $\lambda$ hardly screens. Use a perpendicular field and a mutual-inductance setup: two coils on either side of the film. The signal gives $\lambda^2/d$ directly.
:::

**2.** How would you check whether a zero-bias peak in tunnelling is a Majorana state?

:::answer
Look for alternatives first: Andreev states, magnetic impurities, Josephson current, heating. A Majorana state should stay at zero while field, gate and position change, have a height of $2e^2/h$ at low temperature, appear at *both* ends, and vanish when the bulk gap closes and reopens in the expected way. No single item suffices.
:::

## Plan your project: from raw data to a parameter table

You get synthetic raw data for one crystal: specific heat, $\Bctwo(T)$ and $\Bcone(T)$. Produce $\Tc$, $\gamma$, $\Delta c/\gamma\Tc$, $\Bctwo(0)$, $\Bcone(0)$, $\kappa$, $\xi$, $\lambda$, $\Bc$ from both routes, and a verdict.

**Plan before you code.** Fit $c/T$ above $\Tc$, find $\Tc$ by an entropy-conserving step, extrapolate $\Bctwo$ with the WHH factor, solve $\Bcone=\frac{\Phi_0}{4\pi\lambda^2}(\ln\kappa+0.5)$ for $\kappa$ by iteration.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
import sc
rng = np.random.default_rng(11)

# ---------- synthetic crystal: Tc = 7.4 K, xi = 6 nm, lambda = 180 nm, weak coupling
Tc0, xi0, lam0 = 7.4, 6e-9, 180e-9
Bc_true = sc.PHI0 / (2 * np.sqrt(2) * np.pi * lam0 * xi0)
gam0 = Bc_true**2 / (sc.MU0 * 0.473 * Tc0**2)            # J/(m^3 K^2), from the BCS relation of module 18
beta0 = 1.1
T = np.linspace(1.5, 14, 126)
x = np.linspace(0, 40, 4001)
def c_over_gT(t):                                         # BCS, module 18
    if t >= 1: return 1.0
    d, h = sc.gap(t), 1e-3
    E = np.sqrt(x**2 + d**2); f = 1 / (np.exp(np.minimum(E / t, 600)) + 1)
    dd = (sc.gap(min(t + h, 1))**2 - sc.gap(t - h)**2) / (min(t + h, 1) - t + h)
    y = f * (1 - f) / t * (E**2 - t / 2 * dd)
    return 6 / np.pi**2 / t**2 * np.sum((y[1:] + y[:-1]) / 2) * x[1]
CT = np.array([gam0 * c_over_gT(v / Tc0) + beta0 * v**2 for v in T]) * (1 + rng.normal(0, 0.004, T.size))
Tb = np.linspace(4.5, 7.2, 10)
B2 = sc.PHI0 / (2 * np.pi * xi0**2) / 0.69 * (1 - Tb / Tc0) * (1 + rng.normal(0, 0.01, 10))
B1 = lambda t: sc.fields(lam0, xi0)[1] * (1 - t**2)
T1 = np.linspace(1.8, 6, 9); H1 = B1(T1 / Tc0) * (1 + rng.normal(0, 0.03, 9))

# ---------- analysis: from here on only the "measured" arrays are used
hot = T > 8
beta, gamma = np.polyfit(T[hot]**2, CT[hot], 1)
el = CT - beta * T**2
def balance(Tc):                                          # entropy: integral of (c_s - c_n)/T from 0 to Tc must vanish
    m = T < Tc
    Ts, y = np.append(T[m], Tc), np.append(el[m], np.interp(Tc, T, el))
    return np.sum((y[1:] + y[:-1]) / 2 * np.diff(Ts)) + el[0] * T[0] / 4 - gamma * Tc
jump_at = T[np.argmin(np.gradient(np.convolve(el, np.ones(3) / 3, "same"), T))]
low = (T > jump_at - 1.2) & (T < jump_at - 0.15)
s, c0 = np.polyfit(T[low], el[low], 1)
ratio = (s * jump_at + c0) / gamma - 1
print(f"Tc = {jump_at:.2f} K, gamma = {gamma:.0f} J/m3K2, jump = {ratio:.2f}, entropy mismatch = {100*balance(jump_at)/(gamma*jump_at):+.1f} %")

m = T <= jump_at                                          # condensation energy from the entropy difference
Ti, yi = T[m], el[m] - gamma
dS = np.array([-np.sum((yi[i+1:] + yi[i:-1]) / 2 * np.diff(Ti[i:])) if i < len(Ti) - 1 else 0 for i in range(len(Ti))])
dS = -dS                                                  # s_n - s_s = integral of (c_s - c_n)/T from T to Tc
U = np.sum((dS[1:] + dS[:-1]) / 2 * np.diff(Ti)) + dS[0] * Ti[0] / 2
Bc_cal = np.sqrt(2 * sc.MU0 * U)

slope, off = np.polyfit(Tb, B2, 1)
Bc2 = -0.69 * jump_at * slope
Bc1 = np.polyfit(1 - (T1 / jump_at)**2, H1, 1)[0]
kappa = 10.0
for _ in range(100):                                      # Bc2/Bc1 = 2 kappa^2 / (ln kappa + 0.5)
    kappa = np.sqrt(Bc2 / Bc1 * (np.log(kappa) + 0.5) / 2)
xi = np.sqrt(sc.PHI0 / (2 * np.pi * Bc2)); lam = kappa * xi
Bc_len = sc.PHI0 / (2 * np.sqrt(2) * np.pi * lam * xi)
print(f"Bc2(0) = {Bc2:.2f} T, Bc1(0) = {Bc1*1e3:.1f} mT, kappa = {kappa:.1f}, xi = {xi*1e9:.2f} nm, lambda = {lam*1e9:.0f} nm")
print(f"Bc from calorimetry {Bc_cal*1e3:.0f} mT, from the lengths {Bc_len*1e3:.0f} mT, true value {Bc_true*1e3:.0f} mT")
print("Pauli limit", round(1.86 * jump_at, 1), "T:", "orbital limiting" if Bc2 < 0.5 * 1.86 * jump_at else "spins matter")
print("verdict:", "bulk, type II, consistent" if abs(Bc_cal / Bc_len - 1) < 0.15 and ratio > 1.0 else "check the data")
```

The program prints:

```text
Tc = 7.40 K, gamma = 1428 J/m3K2, jump = 1.43, entropy mismatch = -1.0 %
Bc2(0) = 9.16 T, Bc1(0) = 21.2 mT, kappa = 28.9, xi = 5.99 nm, lambda = 173 nm
Bc from calorimetry 211 mT, from the lengths 224 mT, true value 215 mT
Pauli limit 13.8 T: spins matter
verdict: bulk, type II, consistent
```

**Line by line.**

- The first block makes the data. The analysis below the line uses only the measured arrays, as you would.
- $\gamma$ and $\beta$ come from a straight line in $c/T$ against $T^2$ above $\Tc$.
- $\Tc$ is where the electronic part falls fastest. The jump is read by extending a line from below, which comes out close to the ideal 1.43.
- The entropy mismatch is a test of the phonon subtraction. A few per cent is good.
- $\kappa$ is found by iteration from the ratio of the two critical fields.
- The two routes to $\Bc$ agree within the errors. If they didn't, the paper wouldn't be ready.
:::

**Going further.** Make 20 % of the sample non-superconducting in the generator and see which numbers move and which don't.

## The research frontier

Automated laboratories now synthesise and screen samples day and night, and the four tests are what their software must decide on. Data repositories with raw curves are becoming a condition for publication after the retractions of recent years. The best protection against self-deception is still a second method.

**Where to go now.** Pick a material you care about, collect its data, and run them through this chain. That's the beginning of research.

## Ten books, one chapter

:::merge
all: No single measurement proves superconductivity or gives reliable parameters. Consistency between several does.
poole 3:31.2; 5:31.3; 11:31.4; 14:31.4; 4:31.5 | is the most useful of the ten in a laboratory, with methods for nearly every quantity.
rose 1:31.2; 4:31.3 | explains how the basic quantities are measured, simply and critically.
tinkham 2:31.4; 9:31.2 | discusses what the transition of a layered superconductor really shows.
mangin 7:31.3 | shows how to read magnetisation loops.
differ: Criteria. There is no agreed percentage for the resistive critical temperature or for the irreversibility field. State yours.
:::

**Further reading on this topic**

:::books
poole | Chapters 3 to 5, 11 and 14 | Methods and typical data
rose | Sections on measurement in Chapters 1, 4 and 8 | Clear thinking about simple experiments
:::
