---
title: "Strong Coupling and First Principles"
part: Part V · Microscopic Theory
focus: ★★☆ Important
time: 9 h
summary: Superconductivity with a real phonon spectrum. The electron–phonon spectral function and the coupling constant; mass enhancement; the Coulomb pseudopotential; the Eliashberg equations on the Matsubara axis; McMillan's formula and Allen–Dynes corrections; what strong coupling changes; phonon fingerprints in tunnelling; the isotope exponent; and how the critical temperature is computed from first principles. Project - an isotropic Eliashberg solver tested on lead.
tag: From the measured or computed phonon spectrum to the critical temperature, without free parameters except one.
first: 1,2,4,6
---

BCS theory replaces the whole interaction by one number $N(0)V$. For lead that isn't enough: its gap ratio is 4.4 and its tunnelling curve has bumps at the phonon energies. The theory of Migdal and Eliashberg keeps the frequency dependence of the interaction. It turns the subject into a quantitative science, and today it runs on top of density-functional calculations.

:::start
plain: BCS theory treats the mattress as if it reacted at once and always the same way. A real mattress has its own way of swinging. Eliashberg theory listens to how the lattice of a given metal vibrates and works out the pairing from that.
can: define λ, μ* and ω_log and estimate the critical temperature
can: solve the Eliashberg equations numerically
can: follow a first-principles calculation and see where it can go wrong
words: Eliashberg theory, spectral function, electron–phonon coupling constant, Coulomb pseudopotential, McMillan formula, strong coupling, mass enhancement, Migdal theorem
:::

## 20.1 The spectral function

All the lattice does for superconductivity in an isotropic metal is contained in one function,

$$\alpha^2F(\omega)=\frac1{N(0)}\sum_{\mathbf k\mathbf k'\nu}|g^\nu_{\mathbf k\mathbf k'}|^2\,\delta(\xi_{\mathbf k})\,\delta(\xi_{\mathbf k'})\,\delta(\omega-\omega_{\mathbf k'-\mathbf k,\nu}),$$

the phonon density of states weighted with the squared coupling $g$ of electrons on the Fermi surface. Two numbers summarise it:

$$\lambda=2\int_0^\infty\frac{\alpha^2F(\omega)}{\omega}\,\mathrm d\omega,\qquad \omega_{\log}=\exp\!\left[\frac2\lambda\int_0^\infty\frac{\alpha^2F(\omega)}{\omega}\ln\omega\,\mathrm d\omega\right].$$

$\lambda$ is the coupling constant (0.4 in aluminium, 0.8 to 1 in niobium, 1.55 in lead, 2 and more in hydrides). The factor $1/\omega$ says that **soft phonons couple more strongly**. $\omega_{\log}$ is a typical frequency.

Electrons also become heavier through the coupling: $m^*=(1+\lambda)m$ at low energy. This shows in the specific heat.

:::exercise λ and ω_log from a spectrum
Write `lam_wlog(w, a2f)` for arrays with `w[0] > 0`. Return `(lam, wlog)`.

```python starter
import numpy as np

def lam_wlog(w, a2f):
    lam = 2 * np.sum(a2f) * (w[1] - w[0])
    return lam, np.sum(a2f * w) / np.sum(a2f)
```

```python solution
import numpy as np

def lam_wlog(w, a2f):
    integ = lambda y: np.sum((y[1:] + y[:-1]) / 2 * np.diff(w))
    lam = 2 * integ(a2f / w)
    return lam, np.exp(2 / lam * integ(a2f / w * np.log(w)))
```

```python tests
import numpy as np
w = np.linspace(0.001, 20, 200001)
g = lambda c, a: a * c / 2 * np.exp(-((w - c) / 0.02) ** 2) / (0.02 * np.sqrt(np.pi))
l, wl = lam_wlog(w, g(6.0, 1.2)); check_close([l, wl], [1.2, 6.0], "one Einstein mode", tol=1e-3)
l, wl = lam_wlog(w, g(4.0, 0.5) + g(16.0, 0.5)); check_close([l, wl], [1.0, 8.0], "two modes: the geometric mean", tol=1e-3)
```

**Line by line.**

- An Einstein mode at $\Omega$ with coupling $\lambda$ is $\alpha^2F=\frac{\lambda\Omega}2\delta(\omega-\Omega)$.
- The logarithmic average gives a geometric mean, so low frequencies count strongly.
:::

:::quiz single
Two metals have the same total area under $\alpha^2F(\omega)$, but in A it sits at low frequency. Which has the larger $\lambda$?
- [ ] B
- [ ] They are equal
- [ ] It can't be said
- [x] A
> $\lambda=2\int\alpha^2F/\omega\,\mathrm d\omega$ gives extra weight to low frequencies. But A's $\omega_{\log}$ is lower, so its $\Tc$ need not be higher.
:::

## 20.2 The Coulomb pseudopotential

The electrons also repel each other, with strength $\mu=N(0)U$, about 0.3 to 1 or more. This interaction acts over the whole range of electron energies $E_F$, not just the phonon range. Integrating out the high energies weakens it (Morel and Anderson):

$$\mu^*=\frac{\mu}{1+\mu\ln\dfrac{E_F}{\hbar\omega_{\rm ph}}}.$$

With $E_F/\hbar\omega_{\rm ph}\approx100$ even $\mu\to\infty$ gives only $\mu^*\approx0.22$, and typical values are 0.10 to 0.15. This is retardation in numbers. $\mu^*$ is usually the one number that isn't computed but chosen, and one should always say so.

## 20.3 The equations

Migdal showed that corrections to the simplest electron–phonon diagram are smaller by about $\hbar\omega_{\rm ph}/E_F$. With only that diagram, in the superconducting state, one gets the **Eliashberg equations** for the renormalisation $Z_n$ and the gap $\Delta_n$ at the Matsubara frequencies $\omega_n=\pi\kB T(2n+1)$:

$$Z_n=1+\frac{\pi\kB T}{\omega_n}\sum_m\lambda(n-m)\frac{\omega_m}{\sqrt{\omega_m^2+\Delta_m^2}},$$
$$Z_n\Delta_n=\pi\kB T\sum_m\left[\lambda(n-m)-\mu^*\theta(\omega_c-|\omega_m|)\right]\frac{\Delta_m}{\sqrt{\omega_m^2+\Delta_m^2}},$$
$$\lambda(n-m)=\int_0^\infty\frac{2\omega\,\alpha^2F(\omega)}{\omega^2+(\omega_n-\omega_m)^2}\,\mathrm d\omega .$$

BCS theory is the special case of a constant $\lambda(n-m)$ up to a cut-off, with $Z=1+\lambda$. The equations are solved by iteration. Everything in thermodynamics follows from $\Delta_n$. For tunnelling one needs $\Delta(\omega)$ at real frequencies, by analytic continuation.

:::quiz single
What does the factor $Z$ describe?
- [ ] The number of electrons per atom
- [x] The slowing of electrons by their phonon cloud, which also weakens pairing
- [ ] The strength of the Coulomb repulsion
- [ ] The number of Matsubara frequencies
> $Z\approx1+\lambda$ at low frequency. In the simplest estimate the effective pairing strength is $(\lambda-\mu^*)/(1+\lambda)$: the same coupling that binds the pairs also makes electrons spend part of their life as bare phonon cloud.
:::

## 20.4 A formula for Tc

McMillan fitted numerical solutions in 1968, and Allen and Dynes improved the fit in 1975:

$$\boxed{\;\kB\Tc=\frac{\hbar\omega_{\log}}{1.2}\exp\!\left[-\frac{1.04(1+\lambda)}{\lambda-\mu^*(1+0.62\lambda)}\right]\;}$$

It's good for $\lambda\lesssim1.5$. For larger $\lambda$ it is too low, and Allen and Dynes gave two factors to correct it. They also showed that there is **no upper limit** in the theory: for very large $\lambda$, $\Tc\approx0.18\,\omega_{\rm ph}\sqrt\lambda$. An earlier claim of a 30 to 40 K ceiling came from reading McMillan's formula outside its range. The real obstacle is the lattice: very strong coupling usually makes a crystal unstable.

:::widget mcmillan
:::

:::exercise What does it take to reach room temperature?
Write `needed_wlog(Tc, lam, mustar)` that returns the $\omega_{\log}$ (in kelvin) needed for a given `Tc`, with the formula above. Return `np.inf` if the exponent makes it impossible.

```python starter
import numpy as np

def needed_wlog(Tc, lam, mustar):
    return 1.2 * Tc * np.exp((1 + lam) / (lam - mustar))
```

```python solution
import numpy as np

def needed_wlog(Tc, lam, mustar):
    d = lam - mustar * (1 + 0.62 * lam)
    if d <= 0:
        return np.inf
    return 1.2 * Tc * np.exp(1.04 * (1 + lam) / d)
```

```python tests
import numpy as np
import sc
w = needed_wlog(293, 2.0, 0.1)
check_close(sc.allen_dynes(2.0, 0.1, w), 293, "round trip")
check(1900 < w < 2100, "lambda = 2 needs about 2000 K: only hydrogen vibrates that fast")
check(np.isinf(needed_wlog(10, 0.1, 0.1)), "too weak a coupling never works")
check(needed_wlog(293, 1.0, 0.1) > 2 * w, "weaker coupling needs much stiffer phonons")
```

**Line by line.**

- 2000 K is 170 meV, reached by vibrations of hydrogen atoms. That's the reasoning behind the hydrides (module 28).
- $\lambda$ and $\omega$ usually work against each other: stiff bonds give large $\omega$ and small $\lambda$, because $\lambda\propto1/\omega^2$ at fixed electronic coupling. Covalent metals such as MgB₂ and hydrides combine both.
:::

:::quiz single
A formula predicts 300 K with $\lambda=3$ for a new compound. Which problem should worry you first?
- [ ] The mass of the electron
- [x] The crystal may be unstable at such a strong coupling
- [ ] $\lambda$ can't exceed 2
- [ ] $\Tc$ can't exceed 40 K
> There is no upper limit for $\Tc$ in Eliashberg theory, but lattices with very strong coupling tend to distort.
:::

## 20.5 What changes at strong coupling

With $\lambda$ the universal numbers become functions of $\Tc/\omega_{\log}$ (Carbotte and co-workers):

$$\frac{2\Delta_0}{\kB\Tc}\approx3.53\left[1+12.5\left(\frac{\Tc}{\omega_{\log}}\right)^2\ln\frac{\omega_{\log}}{2\Tc}\right].$$

For lead ($\Tc/\omega_{\log}=0.128$) it gives 4.5. The specific-heat jump rises towards 2.7, and the critical field exceeds the parabola.

**The fingerprint.** In lead the tunnelling conductance shows small structures at $eV=\Delta+\hbar\omega_{\rm ph}$. McMillan and Rowell inverted them in 1965 to get $\alpha^2F(\omega)$ from the data. It matched the phonon spectrum known from neutron scattering, and the computed $\Tc$ was right. No other pairing mechanism has been established with such certainty.

:::quiz multi
Which observations support phonon pairing in a given metal?
- [x] Structures in the tunnelling spectrum at phonon energies plus the gap
- [x] An isotope exponent near one half
- [ ] A high critical temperature
- [x] Agreement of the computed and measured $\Tc$, gap and specific heat with one reasonable $\mu^*$
> High $\Tc$ alone says nothing about the mechanism: H₃S is conventional at 203 K, and cuprates aren't.
:::

## 20.6 From first principles

A modern calculation has these steps:

1. Density-functional theory for crystal structure and bands.
2. Density-functional perturbation theory for phonons and couplings $g$ on a coarse grid.
3. Interpolation to very fine grids with Wannier functions (as in the EPW code). The double delta function in $\alpha^2F$ needs tens of thousands of points or more.
4. $\alpha^2F$, $\lambda$, $\omega_{\log}$, then Allen–Dynes, or the isotropic or anisotropic Eliashberg equations.

Sources of error, in the usual order of size:

- **Convergence** of the Fermi-surface sums. Always show $\lambda$ against grid and smearing.
- **$\mu^*$**. A change from 0.10 to 0.15 can shift a $\Tc$ of 10 K by 2 to 3 K.
- **Anharmonic motion**, important for hydrogen (it changed H₃S by tens of kelvin) and near structural instabilities.
- **The functional**, if correlation is strong, and **anisotropy** (in MgB₂ the isotropic average gives far too low a $\Tc$).
- **Migdal's theorem** for flat bands, where the electron energy isn't large compared with phonons.

*Density-functional theory for superconductors* (SCDFT) treats the Coulomb part from first principles too, and removes $\mu^*$.

:::quiz single
A paper reports $\Tc=34$ K for a predicted compound with $\lambda=2.8$ from the plain Allen–Dynes formula and $\mu^*=0.1$. What would you ask first?
- [ ] Whether the compound contains copper
- [x] Whether the crystal is dynamically stable with converged grids and anharmonic effects, and what the full Eliashberg equations give
- [ ] Why the gap ratio is not 3.53
- [ ] Nothing, the formula is exact
> Such a large $\lambda$ often comes from a nearly unstable phonon. A tiny shift in that phonon changes everything. The simple formula is also out of its range.
:::

## This module on one page

- $\alpha^2F(\omega)$ contains the lattice, $\lambda=2\int\alpha^2F/\omega$, and $\omega_{\log}$ is its typical frequency.
- $\mu^*=\mu/(1+\mu\ln E_F/\omega_{\rm ph})\approx0.1$.
- Allen–Dynes for estimates, Eliashberg for numbers.
- Strong coupling raises $2\Delta_0/\kB\Tc$ and $\Delta c/\gamma\Tc$.
- First-principles results need convergence tests and an honest $\mu^*$.

| Common mistake | Better |
|---|---|
| "$\Tc$ can't exceed 40 K with phonons" | No such limit in the theory |
| Tuning $\mu^*$ until $\Tc$ fits | Then the calculation predicts nothing |
| Using one coarse grid for $\lambda$ | Interpolate and converge |

## Challenge questions

**1.** Derive the isotope exponent with $\mu^*$.

:::answer
Let $\omega\propto M^{-1/2}$ and $\lambda$ independent of $M$ (harmonic lattice). $\mu^*$ depends on $\omega$ through the logarithm: $\frac{\mathrm d\mu^*}{\mathrm d\ln\omega}=\mu^{*2}$. With McMillan's formula, $\alpha=-\frac{\mathrm d\ln\Tc}{\mathrm d\ln M}=\frac12\left[1-\frac{1.04(1+\lambda)(1+0.62\lambda)\mu^{*2}}{[\lambda-\mu^*(1+0.62\lambda)]^2}\right]$. For small $\lambda$ the second term can bring $\alpha$ to zero or below.
:::

**2.** Why does the gap function change sign at high frequency in the solution with $\mu^*$?

:::answer
At frequencies above the phonon range only repulsion is left. Repulsion favours a gap of opposite sign relative to the low-frequency part. By changing sign the pair avoids the repulsion in time. This is the pseudopotential effect in the language of $\Delta(\omega)$, and it resembles the way a $d$-wave gap avoids repulsion in momentum.
:::

## Plan your project: an Eliashberg solver

Solve the isotropic equations for a lead-like spectrum: a transverse peak near 4.5 meV, a longitudinal one near 8.5 meV, $\lambda=1.55$, $\mu^*=0.105$ with cut-off. Find $\Tc$ from the largest eigenvalue of the linear problem, the gap at low temperature, and compare with Allen–Dynes and with experiment (7.2 K, 1.36 meV).

**Plan before you code.** At $\Tc$ the equations are linear: $\Delta_n=\sum_mK_{nm}\Delta_m$. $\Tc$ is where the largest eigenvalue is 1. Use only positive frequencies, combining $m$ and $-m-1$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
from sc import allen_dynes
kB = 0.0861733                                        # meV/K

w = np.linspace(0.05, 12, 1200)
peak = lambda c, s: np.exp(-((w - c) / s) ** 2)
a2f = (w / 4.5) ** 2 * (w < 3) * 0.2 + peak(4.5, 0.9) + 0.75 * peak(8.4, 0.5)
integ = lambda y: np.sum((y[1:] + y[:-1]) / 2 * np.diff(w))
a2f *= 1.55 / (2 * integ(a2f / w))                    # set lambda = 1.55
lam = 2 * integ(a2f / w)
wlog = np.exp(2 / lam * integ(a2f / w * np.log(w)))
mu, wc = 0.105, 80.0                                  # Coulomb pseudopotential and its cut-off (meV)

def kernel(T):
    N = int(wc / (2 * np.pi * kB * T))                # positive Matsubara frequencies below the cut-off
    wn = np.pi * kB * T * (2 * np.arange(N) + 1)
    nu = 2 * np.pi * kB * T * np.arange(2 * N + 1)
    l = np.array([integ(2 * w * a2f / (w**2 + v**2)) for v in nu])
    n = np.arange(N)
    return wn, l[abs(n[:, None] - n[None])], l[n[:, None] + n[None] + 1]     # lambda(n-m), lambda(n+m+1)

def eigen(T):                                         # largest eigenvalue of the linearised equations
    wn, lm, lp = kernel(T)
    Z = 1 + np.pi * kB * T / wn * (lm - lp).sum(1)
    K = np.pi * kB * T * (lm + lp - 2 * mu) / wn[None] / Z[:, None]
    S = np.sqrt(Z / wn)                               # make it symmetric for a stable eigenvalue
    return np.linalg.eigvalsh((K * S[:, None] / S[None]))[-1]

lo, hi = 3.0, 15.0
for _ in range(25):
    mid = (lo + hi) / 2
    lo, hi = (mid, hi) if eigen(mid) > 1 else (lo, mid)
Tc = lo

def gap(T, steps=300):                                # iterate the nonlinear equations
    wn, lm, lp = kernel(T)
    d = np.full(len(wn), 1.5)
    for _ in range(steps):
        r = np.sqrt(wn**2 + d**2)
        Z = 1 + np.pi * kB * T / wn * ((lm - lp) * (wn / r)).sum(1)
        new = np.pi * kB * T * ((lm + lp - 2 * mu) * (d / r)).sum(1) / Z
        if np.max(abs(new - d)) < 1e-9:
            break
        d = new
    return wn, d, Z

print(f"lambda = {lam:.3f}, w_log = {wlog:.2f} meV = {wlog/kB:.0f} K")
print(f"Tc: Eliashberg {Tc:.2f} K, Allen-Dynes {allen_dynes(lam, mu, wlog/kB):.2f} K, experiment 7.19 K")
wn, d, Z = gap(0.8)
print(f"gap at the lowest frequency {d[0]:.3f} meV (experiment 1.36), 2 Delta/kTc = {2*d[0]/(kB*Tc):.2f}, Z = {Z[0]:.2f}")
print("frequency (meV):", *[f"{x:7.1f}" for x in wn[[0, 10, 25, 60, 150]]])
print("gap (meV):      ", *[f"{x:7.3f}" for x in d[[0, 10, 25, 60, 150]]])
for t in (0.5, 0.8, 0.95):
    print(f"T = {t:.2f} Tc: gap / gap(0) = {gap(t*Tc)[1][0]/d[0]:.3f}")
```

The program prints:

```text
lambda = 1.550, w_log = 4.48 meV = 52 K
Tc: Eliashberg 7.30 K, Allen-Dynes 6.02 K, experiment 7.19 K
gap at the lowest frequency 1.390 meV (experiment 1.36), 2 Delta/kTc = 4.42, Z = 2.39
frequency (meV):     0.2     4.5    11.0    26.2    65.2
gap (meV):         1.390   1.066   0.446  -0.108  -0.290
T = 0.50 Tc: gap / gap(0) = 0.961
T = 0.80 Tc: gap / gap(0) = 0.732
T = 0.95 Tc: gap / gap(0) = 0.396
```

**Line by line.**

- The model spectrum imitates that of lead: two peaks and an acoustic tail, scaled to the known $\lambda$.
- Using positive frequencies only, $\Delta$ is even and $\omega$ odd. So the gap equation contains $\lambda(n-m)+\lambda(n+m+1)$ and the $Z$ equation their difference.
- The scaling with `S` makes the matrix symmetric. Then `eigvalsh` gives reliable real eigenvalues.
- $\Tc$ comes out close to the measured value, with nothing fitted here except $\mu^*$, whose value is the usual one for lead. (It belongs to a certain cut-off: change `wc` and you must change `mu`.)
- The gap ratio is well above 3.53, as in experiment.
- The gap falls with frequency and turns negative above the phonon range: the answer to challenge question 2.
- The value on the imaginary axis is close to, but not the same as, the tunnelling gap. That needs a continuation to real frequencies.
:::

**Going further.** Replace the spectrum by that of a compound you computed yourself, converge the grids, and report $\Tc$ for $\mu^*=0.10$, 0.13 and 0.16.

## The research frontier

High-throughput projects have computed electron–phonon coupling for many thousands of crystals and trained neural networks on the results to propose new superconductors. Most candidates are below 40 K, and stability is the main filter. Methods beyond Migdal's approximation, needed for flat bands and hydrides, are under active development.

**Read next.** Module 21: superconductors that aren't uniform.

## Ten books, one chapter

:::merge
all: The phonon spectrum, weighted by coupling, determines Tc, with the Coulomb repulsion reduced by retardation.
schrieffer 4:20.1; 5:20.3; 6:20.1,20.3; 7:20.2,20.3,20.5 | builds the field theory and derives the strong-coupling equations, with lead as the test.
combescot 9:20.1,20.2,20.3,20.4,20.5 | has the most readable modern derivation, with Migdal's theorem as further reading.
ketterson 31:20.1; 32:20.2 | explains mechanisms and the Coulomb term simply.
poole 7:20.4; 15:20.4,20.5 | collects coupling constants for many materials.
tinkham 3:20.4,20.5 | gives only a brief outlook, and refers to others.
differ: The definition of μ* depends on the frequency cut-off. Values from different codes can't be exchanged without conversion.
:::

**Further reading on this topic**

:::books
combescot | Chapter 9 | Eliashberg theory step by step
carbotte | All of it | Predictions and data
epw | Sections II and III | How modern codes do it
:::
