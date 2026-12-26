---
title: "London Electrodynamics"
part: Part I · Foundations
focus: ★★★ Core
time: 8 h
summary: The equations that describe the Meissner effect. The two London equations and what each one says; the penetration depth; fields and currents in a half-space, a slab, a wire and a sphere; the two-fluid model and the temperature dependence of the penetration depth; the complex conductivity and the surface impedance; and why the superfluid behaves as one stiff quantum state. Project - extract the absolute penetration depth from cavity-frequency data.
tag: Two short equations explain how field and current live in a thin skin at the surface.
first: 1,2,3,4
---

Two years after Meissner's experiment the brothers Fritz and Heinz London wrote down the equations that a superconductor obeys. They didn't explain *why* the metal superconducts. They said precisely *what* it does, and nearly everything engineers calculate about superconductors in weak fields still starts there.

:::start
plain: A magnetic field enters a superconductor the way daylight enters murky water: strong at the surface, weaker with every step, gone after a short distance. That distance is the penetration depth.
can: write down the London equations and say what each one means
can: calculate the field in slabs, wires and spheres
can: describe the response to alternating fields with a complex conductivity
words: London equations, London penetration depth, two-fluid model, superfluid density, complex conductivity, surface impedance, kinetic inductance, rigidity
:::

## 3.1 The two equations

Let $n_s$ electrons per volume move without collisions. Newton's law $m\dot{\mathbf v}=-e\mathbf E$ and $\mathbf J_s=-n_se\mathbf v$ give the **first London equation**

$$\frac{\partial\mathbf J_s}{\partial t}=\frac{n_se^2}{m}\mathbf E .$$

It expresses perfect conduction: a field is needed only to *change* a current. Take the curl and use Faraday's law:

$$\frac{\partial}{\partial t}\left(\nabla\times\mathbf J_s+\frac{n_se^2}{m}\mathbf B\right)=0 .$$

For a perfect conductor the bracket is constant in time, whatever its value was. The Londons made a bolder claim: in a superconductor the bracket is not just constant but **zero**. This is the **second London equation**

$$\boxed{\;\nabla\times\mathbf J_s=-\frac{n_se^2}{m}\,\mathbf B\;}$$

and it contains the Meissner effect. In the gauge with $\nabla\cdot\mathbf A=0$ (and no normal component at the surface) both equations fit in one line:

$$\mathbf J_s=-\frac{n_se^2}{m}\mathbf A=-\frac{1}{\mu_0\lambda_L^2}\mathbf A .$$

:::quiz single
Which step in the derivation goes beyond classical mechanics of free electrons?
- [ ] $m\dot{\mathbf v}=-e\mathbf E$
- [ ] Using Faraday's law
- [x] Setting the constant bracket equal to zero
- [ ] Writing $\mathbf J_s=-n_se\mathbf v$
> Newton and Faraday only say that the bracket doesn't change. That it is zero for every history is a new physical statement, taken from Meissner's experiment and explained later by quantum mechanics.
:::

## 3.2 The penetration depth

Combine the second equation with Ampère's law $\nabla\times\mathbf B=\mu_0\mathbf J_s$, using $\nabla\times(\nabla\times\mathbf B)=-\nabla^2\mathbf B$:

$$\nabla^2\mathbf B=\frac{\mathbf B}{\lambda_L^2},\qquad \lambda_L=\sqrt{\frac{m}{\mu_0n_se^2}} .$$

At a flat surface with the superconductor in $x>0$ and the field parallel to it, the solution is

$$B(x)=B_a\,\ee^{-x/\lambda_L},\qquad J(x)=\frac{B_a}{\mu_0\lambda_L}\,\ee^{-x/\lambda_L}.$$

A uniform field is **not** a solution inside. That is the Meissner effect. For $n_s=6\times10^{28}$ m⁻³ the depth is about 22 nm. Measured values run from 40 nm to several hundred nanometres, because $n_s$ and $m$ are not the free-electron ones and because of impurities and nonlocality (module 4).

:::exercise The field in a slab
A slab fills $-d/2<x<d/2$ with the field $B_a$ parallel to its faces. Solve $B''=B/\lambda^2$ with $B(\pm d/2)=B_a$. Write `slab(x, d, lam)` returning $B/B_a$, and `chi_slab(d, lam)` returning the average magnetisation divided by the full Meissner value, $1-\langle B\rangle/B_a$.

```python starter
import numpy as np

def slab(x, d, lam):
    return np.exp(-(d / 2 - abs(x)) / lam)

def chi_slab(d, lam):
    return 1 - 2 * lam / d
```

```python solution
import numpy as np

def slab(x, d, lam):
    return np.cosh(np.asarray(x) / lam) / np.cosh(d / (2 * lam))

def chi_slab(d, lam):
    return 1 - 2 * lam / d * np.tanh(d / (2 * lam))
```

```python tests
import numpy as np
check_close(slab(np.array([-1.0, 1.0]), 2, 0.3), [1, 1], "the field is continuous at both faces")
x = np.linspace(-0.5, 0.5, 20001)
check_close(chi_slab(1, 0.4), 1 - np.mean((slab(x, 1, 0.4)[1:] + slab(x, 1, 0.4)[:-1]) / 2), "average of the profile", tol=1e-6)
check_close(chi_slab(0.1, 1.0), 0.1**2 / 12, "a thin slab: d^2 / 12 lambda^2", tol=1e-5)
check_close(chi_slab(1e4, 1.0), 1 - 2e-4, "a thick slab loses one lambda per face")
```

**Line by line.**

- The even solution of $B''=B/\lambda^2$ is a hyperbolic cosine. Two separate exponentials, as in the starter, don't join smoothly in the middle.
- Averaging $\cosh$ gives the $\tanh$ formula.
- A film with $d\ll\lambda$ is almost transparent to a parallel field. Its magnetisation is smaller by $d^2/12\lambda^2$. Module 7 uses this: a thin film gains little by staying diamagnetic, so it can survive in very large parallel fields.
:::

:::widget london
:::

## 3.3 Wires and spheres

In a round wire carrying a current $I$, the current also flows only in the skin. With $\nabla^2J=J/\lambda^2$ in cylindrical coordinates the solution is a Bessel function, $J\propto I_0(r/\lambda)$, and for a thick wire simply $J(r)\approx\frac{I}{2\pi a\lambda}\ee^{-(a-r)/\lambda}$. The core carries nothing. That is why a superconducting cable made of one thick wire would waste its inside, and why cables are made of thousands of fine filaments.

For a sphere the field outside is that of the applied field plus a dipole. If the radius $a$ is not much larger than $\lambda$, the dipole is smaller than in the perfect case by the factor

$$1-\frac{3\lambda}{a}\coth\frac a\lambda+\frac{3\lambda^2}{a^2}.$$

For $a\ll\lambda$ this becomes $a^2/15\lambda^2$. Measuring the susceptibility of a fine powder of known size is therefore an old way to find $\lambda$.

:::quiz single
A solid round lead wire, 2 mm thick, carries 10 A with no applied field. Where does the current flow?
- [ ] Evenly over the cross-section
- [ ] Along the axis
- [x] In a layer about 40 nm thick at the surface
- [ ] In thin filaments spread over the wire
> Inside the bulk $B=0$, and then $\nabla\times\mathbf B=\mu_0\mathbf J$ gives $J=0$. Current and field live together in the skin.
:::

## 3.4 Two fluids and temperature

Near $\Tc$ screening gets weaker and the field reaches deeper. The two-fluid model of Gorter and Casimir splits the electrons into $n=n_s+n_n$ with

$$\frac{n_s}{n}=1-\left(\frac T{\Tc}\right)^4,\qquad \lambda(T)=\frac{\lambda(0)}{\sqrt{1-(T/\Tc)^4}} .$$

The law is empirical and fits many conventional superconductors well. BCS theory (module 18) gives a similar curve near $\Tc$ but an exponentially flat one at low temperature. That difference is a powerful tool: **exponential** behaviour of $\lambda(T)-\lambda(0)$ at low $T$ means a full gap, **linear** behaviour means a gap with nodes, as in the cuprates (module 29).

The quantity $1/\lambda^2\propto n_s/m$ is called the **superfluid density**. It measures the stiffness of the superconducting state, that is, how strongly it resists a twist of its phase.

:::exercise Which kind of gap?
Write `gap_type(t, dlam)` for arrays of reduced temperature `t` (all below 0.3) and $\lambda(T)-\lambda(0)$. Fit $\log\Delta\lambda=p\log t+c$ and return `"nodes"` if the power $p$ is below 3 and `"full gap"` otherwise.

```python starter
import numpy as np

def gap_type(t, dlam):
    p = (dlam[-1] - dlam[0]) / (t[-1] - t[0])
    return "nodes" if p < 3 else "full gap"
```

```python solution
import numpy as np

def gap_type(t, dlam):
    p, c = np.polyfit(np.log(t), np.log(dlam), 1)
    return "nodes" if p < 3 else "full gap"
```

```python tests
import numpy as np
t = np.linspace(0.08, 0.28, 40)
check(gap_type(t, 40 * t) == "nodes", "linear: a clean d-wave superconductor")
check(gap_type(t, 90 * t**2) == "nodes", "quadratic: d-wave with impurities")
check(gap_type(t, 5 * np.sqrt(np.pi * 1.764 / (2 * t)) * np.exp(-1.764 / t)) == "full gap", "BCS s-wave")
check(gap_type(t, 1e-3 * t) == "nodes", "the absolute size doesn't matter")
```

**Line by line.**

- On a log-log plot a power law is a straight line, and its slope is the power.
- An exponential isn't a power law, but over a small window it looks like one with a high power. Experimenters use this: a fitted power above 3 or 4 can't be told from an exponential.
- The s-wave formula is the low-temperature limit $\Delta\lambda/\lambda_0=\sqrt{\pi\Delta_0/2\kB T}\,\ee^{-\Delta_0/\kB T}$.
:::

:::quiz multi
The penetration depth of a new superconductor rises linearly with $T$ at low temperature. Which statements fit?
- [x] There are excitations at very low energy
- [ ] It is a clean s-wave superconductor with a full gap
- [x] The gap probably has nodes
- [x] Adding impurities will probably turn the law into $T^2$
> A full gap gives an exponential law. Line nodes give a linear one, and scattering changes it to a quadratic one.
:::

## 3.5 Alternating fields: complex conductivity

For fields that vary as $\ee^{i\omega t}$ the first London equation says $\mathbf J_s=\frac{1}{i\omega\mu_0\lambda^2}\mathbf E$. Add the normal electrons with conductivity $\sigma_n$ for their share:

$$\mathbf J=(\sigma_1-i\sigma_2)\mathbf E,\qquad \sigma_1\approx\frac{n_n}{n}\sigma_n,\qquad \sigma_2=\frac{1}{\mu_0\omega\lambda^2}.$$

The superfluid is an inductor: it stores energy in the motion of its electrons. For a film of thickness $d\ll\lambda$ this **kinetic inductance** is $L_k=\mu_0\lambda^2/d$ per square, and it can exceed the ordinary magnetic inductance many times over. Detectors and quantum circuits use it.

The fields of a microwave cavity see the **surface impedance** $Z_s=\sqrt{i\mu_0\omega/(\sigma_1-i\sigma_2)}=R_s+iX_s$. For $\sigma_1\ll\sigma_2$

$$R_s=\tfrac12\mu_0^2\omega^2\lambda^3\sigma_1,\qquad X_s=\mu_0\omega\lambda .$$

So the reactance measures $\lambda$ directly, and the loss grows as $\omega^2$, as promised in section 1.4.

:::quiz multi
Which statements follow from the two-fluid conductivity?
- [x] The surface resistance grows as the square of the frequency
- [x] A film with a longer penetration depth has a larger kinetic inductance
- [ ] The surface resistance is zero below $\Tc$ at every frequency
- [x] At very low temperature the loss disappears together with the normal electrons
> $R_s\propto\omega^2\lambda^3\sigma_1$, and $\sigma_1$ is proportional to the number of normal electrons. In practice a small residual resistance remains, from surface oxides, trapped flux and the like.
:::

:::quiz single
A film is made half as thick, with the same $\lambda\gg d$. What happens to its kinetic inductance per square?
- [ ] It stays the same
- [ ] It halves
- [x] It doubles
- [ ] It becomes four times larger
> $L_k=\mu_0\lambda^2/d$. Fewer carriers must move faster for the same current, so they store more kinetic energy.
:::

## 3.6 Where the equation comes from: rigidity

For a charged particle the momentum is $\mathbf p=m\mathbf v+q\mathbf A$. In the ground state of a metal without a field the average momentum is zero. London's idea: if the wave function is so **rigid** that a weak field can't change it, then $\langle\mathbf p\rangle$ stays zero, and

$$m\langle\mathbf v\rangle=-q\mathbf A\quad\Rightarrow\quad\mathbf J_s=nq\langle\mathbf v\rangle=-\frac{nq^2}{m}\mathbf A .$$

This is his equation. In a normal metal the wave functions do adjust, and the diamagnetic current is cancelled almost completely by a paramagnetic one. In a superconductor the energy gap prevents the adjustment. The formula stays the same for pairs with charge $-2e$, mass $2m$ and density $n_s/2$: the factors of 2 cancel, so **$\lambda$ can't tell you the charge of the carriers**. Flux quantisation can (module 10).

:::quiz single
Pairs have twice the charge of electrons. What does this do to the London penetration depth?
- [x] Nothing, because half as many carriers with twice the mass and charge give the same value
- [ ] It becomes shorter by a factor of 2
- [ ] It becomes shorter by a factor of 4
- [ ] It becomes longer by $\sqrt2$
> $\lambda^2=m^*/\mu_0n^*q^2$ with $m^*=2m$, $n^*=n_s/2$, $q^2=4e^2$ gives $m/\mu_0n_se^2$ again.
:::

## This module on one page

- $\partial_t\mathbf J_s\propto\mathbf E$ says no resistance. $\nabla\times\mathbf J_s\propto-\mathbf B$ says no field.
- $\lambda_L=\sqrt{m/\mu_0n_se^2}$. Field and current decay together in the skin.
- Two fluids: $\lambda(T)=\lambda(0)/\sqrt{1-t^4}$. The low-temperature behaviour shows the kind of gap.
- $\sigma=\sigma_1-i\sigma_2$, $R_s\propto\omega^2\lambda^3$, kinetic inductance $\mu_0\lambda^2/d$ per square.
- The London equation is the statement that the quantum state is rigid.

| Common mistake | Better |
|---|---|
| Using $\mathbf J=-\mathbf A/\mu_0\lambda^2$ in any gauge | It holds in the London gauge only |
| "The London equation is derived from $R=0$" | The second equation is an extra assumption |
| Adding exponentials from both faces of a thin film | Use $\cosh$ |

## Challenge questions

**1.** Show that the total magnetic plus kinetic energy is lowest when the London equation holds.

:::answer
The energy is $\int\left[\frac{B^2}{2\mu_0}+\frac12n_smv^2\right]\mathrm dV=\frac1{2\mu_0}\int\left[B^2+\lambda^2(\nabla\times\mathbf B)^2\right]\mathrm dV$, since $n_smv^2=mJ^2/n_se^2=\mu_0\lambda^2J^2$. Vary $\mathbf B\to\mathbf B+\delta\mathbf B$ and integrate by parts: the change vanishes for every $\delta\mathbf B$ if $\mathbf B+\lambda^2\nabla\times(\nabla\times\mathbf B)=0$. This is the London equation. de Gennes builds his whole introduction on this argument.
:::

**2.** A film with $d=10$ nm and $\lambda=300$ nm lies across a perpendicular field. Over what length do currents and fields vary along the film?

:::answer
In a thin film the current sheet has the strength $K=Jd$, and the screening spreads outside the film. The length is not $\lambda$ but the **Pearl length** $\Lambda=2\lambda^2/d=18\ \mu$m. Films much smaller than this don't screen a perpendicular field at all.
:::

**3.** Why is the reactance, and not the resistance, the better way to measure $\lambda$?

:::answer
$X_s=\mu_0\omega\lambda$ depends on $\lambda$ alone. $R_s$ also contains $\sigma_1$, the poorly known contribution of the normal electrons, and any extra loss of the surface. In experiments one follows the resonance frequency of a cavity: a change of $\lambda$ changes the volume filled by the field.
:::

## Plan your project: penetration depth from a cavity

When the sample inside a microwave cavity warms, the field reaches deeper and the frequency drops: $f(T)=f_0-G\,[\lambda(T)-\lambda(0)]$. You know the geometry constant $G$ but you can only measure *changes*. Find the absolute $\lambda(0)$ by fitting the two-fluid law to noisy synthetic data, and give the uncertainty.

**Plan before you code.** With $y=1/\sqrt{1-t^4}$ the data are linear: $f=f_0+G\lambda_0-G\lambda_0\,y$. The slope gives $\lambda_0$. This is the plot experimenters make.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
rng = np.random.default_rng(1)

Tc, lam0, G, f0 = 7.2, 52.0, 3.1, 1.0e10        # K, nm, Hz per nm, Hz (the "hidden" truth: 52 nm)
T = np.linspace(2.0, 7.1, 60)
y = 1 / np.sqrt(1 - (T / Tc) ** 4)
f = f0 - G * lam0 * (y - 1) + rng.normal(0, 2.0, T.size)      # 2 Hz noise on 10 GHz

def fit(mask):
    A = np.column_stack([np.ones(mask.sum()), y[mask]])
    coef, *_ = np.linalg.lstsq(A, f[mask] - f0, rcond=None)
    res = f[mask] - f0 - A @ coef
    cov = np.linalg.inv(A.T @ A) * res.var(ddof=2)
    return -coef[1] / G, np.sqrt(cov[1, 1]) / G

for name, m in [("all data", T > 0), ("T < 5 K only", T < 5), ("T > 6 K only", T > 6)]:
    v, s = fit(m)
    print(f"{name:14s} lambda(0) = {v:6.1f} +- {s:.1f} nm")

# a wrong Tc by 20 mK: how much does the answer move?
for dT in (-0.02, 0.02):
    y = 1 / np.sqrt(1 - (T / (Tc + dT)) ** 4)
    print(f"Tc off by {dT*1e3:+.0f} mK   lambda(0) = {fit(T < 7.0)[0]:.1f} nm")
```

The program prints:

```text
all data       lambda(0) =   52.1 +- 0.1 nm
T < 5 K only   lambda(0) =   50.4 +- 2.8 nm
T > 6 K only   lambda(0) =   52.2 +- 0.2 nm
Tc off by -20 mK   lambda(0) = 49.8 nm
Tc off by +20 mK   lambda(0) = 54.0 nm
```

**Line by line.**

- `y` is the two-fluid variable. The noise of 2 Hz on 10 GHz is realistic for a good cavity.
- `lstsq` fits a straight line, and `cov` is the usual covariance of the fit.
- The low-temperature data alone say little: there $y$ hardly changes. The information sits near $\Tc$.
- An error of 20 mK in $\Tc$ shifts the result by more than the statistical error. In real papers this systematic error dominates. Reporting only the $\pm$ of the fit would be misleading.
- The method assumes the two-fluid law. If the true $\lambda(T)$ differs, so does the fitted $\lambda(0)$. Muon spin rotation gives the absolute value without this assumption (module 31).
:::

**Going further.** Generate data from the BCS law of module 18 and fit them with the two-fluid law. How wrong is $\lambda(0)$?

## The research frontier

Superfluid density has become a central quantity for new superconductors. In magic-angle twisted graphene, groups measured the kinetic inductance of flakes a few micrometres wide and found a stiffness larger than ordinary band theory allows. This points to a contribution from the **quantum geometry** of the electron states, a topic of current research.

**Read next.** Module 4: why real penetration depths are longer than London's, and the second length of superconductivity.

## Ten books, one chapter

:::merge
all: The second London equation gives an exponential skin of thickness λ. The first gives loss-free acceleration.
tinkham 1:3.1,3.2,3.4; 2:3.1,3.2,3.3,3.5,3.6 | derives the equations from rigidity and goes straight on to thin films, strips and high frequency.
rose 2:3.2; 3:3.1,3.2,3.3 | separates cleanly what follows from zero resistance and what doesn't.
mangin 2:3.1,3.2,3.3,3.5 | solves many geometries in full, with complex conductivity.
ketterson 2:3.1,3.2 | is a compact derivation.
degennes 1:3.1,3.2; 2:3.2 | gets the equation by minimising the energy.
annett 3:3.1,3.2 | connects the equation with the wave function.
combescot 1:3.1,3.2,3.5,3.6 | includes the electromagnetic response and the microscopic idea.
poole 5:3.2; 11:3.2,3.3,3.4 | has a whole chapter on the penetration depth, with data.
fossheim 1:3.2 | gives the essentials.
schrieffer 1:3.1,3.6 | shows what a microscopic theory has to deliver.
differ: The definition of n_s. Some books count electrons, others pairs with mass 2m or m. Only the ratio n_s/m can be measured, so check the convention before comparing numbers.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 2 | The equations at work in films, strips and microwave circuits
mangin | Chapter 2 | Worked geometries
poole | Chapter 11 | Methods for measuring the penetration depth
:::
