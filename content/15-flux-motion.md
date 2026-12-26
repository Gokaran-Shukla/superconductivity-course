---
title: "Flux Flow, Creep and Vortex Matter"
part: Part IV · Type II Superconductors
focus: ★★☆ Important
time: 7 h
summary: What happens when vortices move. The voltage of moving flux; the Bardeen–Stephen resistance; the Hall and Nernst effects; thermal activation and flux creep; the slow decay of a persistent current; the irreversibility line; melting of the vortex lattice; the vortex glass and the power-law current–voltage curve; and why this decides the use of the cuprates. Project - simulate vortices in a random landscape and measure the current–voltage curve.
tag: Moving vortices make resistance. Heat lets them move even below the critical current.
first: 1,2,3
---

A superconductor with moving vortices isn't free of resistance. In conventional magnets at 4 K the motion is so slow that a coil keeps its field for centuries. In the cuprates at 77 K the same motion can spoil everything. This module describes vortices as a kind of matter that can be solid, liquid or glass.

:::start
plain: Honey in the refrigerator hardly flows, and on a warm day it runs. Vortices behave the same way: frozen at low temperature, slowly creeping when warmer, and at last as mobile as a liquid.
can: calculate the resistance of moving vortices
can: predict how fast a persistent current decays
can: say why the vortex lattice melts and what that means for wires
words: flux flow, Bardeen–Stephen model, flux creep, irreversibility line, vortex melting, vortex glass, Lindemann criterion, n-value
:::

## 15.1 Moving flux makes a voltage

Vortices with velocity $\mathbf v$ carry the electric field $\mathbf E=\mathbf B\times\mathbf v$. If a friction $\eta v$ per length opposes the push $J\Phi_0$, then $v=J\Phi_0/\eta$ and

$$\rho_{\rm ff}=\frac EJ=\frac{B\Phi_0}{\eta}.$$

John Bardeen and M. Stephen estimated the friction in 1965. The motion induces an electric field in the core, which is normal, and there the current dissipates. The result is

$$\eta\approx\frac{\Phi_0\Bctwo}{\rho_n},\qquad\boxed{\;\rho_{\rm ff}\approx\rho_n\frac{B}{\Bctwo}\;}$$

The resistance is that of the normal metal times the fraction of the volume taken by cores. It's as if the current passed through the cores.

:::quiz single
A NbTi film without pinning ($\Bctwo=11$ T at 4.2 K, $\rho_n=60\ \mu\Omega$ cm) is in a field of 1.1 T. What is its flux-flow resistivity?
- [ ] 0
- [x] About 6 µΩ cm
- [ ] 60 µΩ cm
- [ ] 0.6 µΩ cm
> $\rho_nB/\Bctwo=60\times0.1=6\ \mu\Omega$ cm, more than cold copper by a factor of several hundred. Superconductivity without pinning is worthless for wires.
:::

If the vortices also move partly *along* the current, a Hall voltage appears. And since cores carry entropy, a temperature gradient drives vortices too: they produce a sideways voltage, the **Nernst effect**. A large Nernst signal above $\Tc$ in the cuprates was read as a sign of vortices, and thus of pairs, surviving there.

:::quiz multi
Vortices move steadily under a current. What is true?
- [ ] The resistance is larger than in the normal state
- [x] Energy is dissipated, mostly in and near the cores
- [x] There is an electric field along the current
- [x] The voltage grows with the speed of the vortices
> $\mathbf E=\mathbf B\times\mathbf v$. The flux-flow resistance $\rho_nB/\Bctwo$ stays below the normal one.
:::

## 15.2 Creep

Below $J_c$ a vortex sits in a well of depth $U$. Heat lets it hop at the rate $\nu_0\ee^{-U/\kB T}$. The current tilts the landscape, so hops along the push are more frequent than those against it. P. W. Anderson and Y. B. Kim found

$$E(J)=2\rho_cJ_c\,\ee^{-U_0/\kB T}\sinh\!\left(\frac{J}{J_c}\frac{U_0}{\kB T}\right).$$

:::widget creep
:::

Three regimes follow:

- $J\ll J_c\,\kB T/U_0$: a **linear** resistance $\propto\ee^{-U_0/\kB T}$, called TAFF. The superconductor is ohmic after all.
- $J\lesssim J_c$: **creep**, with an exponential current–voltage curve.
- $J>J_c$: **flow**, with $\rho_{\rm ff}$.

In conventional wires $U_0/\kB T$ is 100 or more, and creep is hard to notice. In cuprates $\xi$ is small and $T$ is high, so $U_0/\kB T$ can be 10 to 30.

## 15.3 How a persistent current decays

With creep the current in a ring or the magnetisation of a sample decays **logarithmically**. Starting from the critical state,

$$J(t)=J_c\left[1-\frac{\kB T}{U_0}\ln\!\left(1+\frac t{t_0}\right)\right],$$

with $t_0$ of the order of microseconds to seconds. The normalised rate $S=-\mathrm d\ln J/\mathrm d\ln t\approx\kB T/U_0$ is a standard measurement. In good conventional wires it is below 0.001, in YBCO about 0.02 to 0.04.

The logarithm is kind: each decade of time takes away the same small amount. In an engineering sense a lower working current stops the decay almost completely.

:::exercise When has the field dropped by one part in a million?
A persistent magnet needs a relative drift below `tol` over the time `t`. The magnet is run at time zero after waiting for `tw` seconds. With $S$ constant and $J\propto1-S\ln(1+t/t_0)$, write `drift(S, t0, tw, t)` for the relative change between `tw` and `tw + t`.

```python starter
import numpy as np

def drift(S, t0, tw, t):
    return S * np.log(1 + t / t0)
```

```python solution
import numpy as np

def drift(S, t0, tw, t):
    J = lambda s: 1 - S * np.log(1 + s / t0)
    return 1 - J(tw + t) / J(tw)
```

```python tests
import numpy as np
check_close(drift(0.02, 1e-3, 0, 3600), 0.02 * np.log(1 + 3.6e6), "without waiting")
d0, d1 = drift(0.02, 1e-3, 0, 86400), drift(0.02, 1e-3, 30 * 86400, 86400)
check(d1 < d0 / 300, "waiting a month cuts the drift per day by more than 300")
check_close(d1, 0.02 * np.log(31 / 30) / (1 - 0.02 * np.log(1 + 30 * 86400e3)), "formula after waiting", tol=1e-9)
```

**Line by line.**

- The drift depends on the *ratio* of times. Old magnets are quiet.
- Even so, magnets for magnetic resonance need drifts below $10^{-7}$ per hour. They use low-loss wire at a fraction of $J_c$, where the exponential suppresses creep further.
:::

:::quiz single
A magnetisation decays by 2 % between 1 s and 10 s. How much more will it lose between 10 s and 100 s?
- [x] About 2 %
- [ ] Nothing
- [ ] About 0.2 %
- [ ] About 18 %
> Creep is logarithmic: equal amounts per decade of time.
:::

## 15.4 Melting

Heat shakes the vortices. When the mean displacement reaches a fraction $c_L\approx0.1$ to 0.2 of the spacing (**Lindemann criterion**) the lattice melts into a **vortex liquid**. The melting line lies far below $\Bctwo(T)$ in the cuprates:

$$B_m(T)\approx B_0\left(1-\frac T{\Tc}\right)^{\alpha},\qquad\alpha\approx1.3\text{ to }2 .$$

Experiments on clean YBCO crystals in the 1990s showed a sharp jump of the magnetisation and a latent heat of about half a $\kB T$ per vortex and layer: a true first-order transition. In a liquid no pin can hold the whole, because the vortices pass each other. So the material has resistance although it's "in the superconducting state".

How strong thermal fluctuations are is measured by the **Ginzburg number**

$$Gi=\frac12\left(\frac{2\pi\mu_0\kB\Tc\lambda_{ab}^2\gamma}{\Phi_0^2\,\xi_{ab}}\right)^2 .$$

It is about $10^{-8}$ for conventional metals, $10^{-3}$ to $10^{-2}$ for YBCO and close to 1 for Bi-2212. That one number contains most of the difference between old and new superconductors.

:::exercise The Ginzburg number
Write `ginzburg(Tc, lam, xi, gamma)` in SI units.

```python starter
import numpy as np
from sc import KB, MU0, PHI0

def ginzburg(Tc, lam, xi, gamma):
    return KB * Tc * lam**2 / (PHI0**2 * xi)
```

```python solution
import numpy as np
from sc import KB, MU0, PHI0

def ginzburg(Tc, lam, xi, gamma):
    return 0.5 * (2 * np.pi * MU0 * KB * Tc * lam**2 * gamma / (PHI0**2 * xi)) ** 2
```

```python tests
import numpy as np
check(1e-3 < ginzburg(92, 150e-9, 1.6e-9, 6) < 5e-2, "YBCO: about 1 per cent")
check(ginzburg(9.25, 39e-9, 38e-9, 1) < 1e-9, "niobium: tiny")
check(ginzburg(85, 200e-9, 2e-9, 150) > 1, "Bi-2212: of order one or more")
check_close(ginzburg(10, 1e-7, 1e-8, 2) / ginzburg(10, 1e-7, 1e-8, 1), 4, "it goes as the square of the anisotropy")
```

**Line by line.**

- The bracket compares $\kB\Tc$ with the condensation energy in the volume of one Cooper pair, $\Bc^2\xi_{ab}^2\xi_c/\mu_0$, up to numbers.
- Short $\xi$, long $\lambda$, high $\Tc$ and layers all push the same way. Unfortunately these are the very features of high-temperature superconductors.
:::

:::quiz multi
What makes the vortex lattice melt easily?
- [x] High temperature
- [ ] Small anisotropy
- [x] Short coherence length
- [x] Long penetration depth
> Large $Gi$ means strong fluctuations. *Large* anisotropy makes melting easier, because the layers are weakly coupled.
:::

## 15.5 Glass

With disorder the solid isn't a perfect lattice but a **vortex glass** (or, with weak disorder, a *Bragg glass* with nearly perfect order). Its key property: the barrier *grows without limit* when the current goes to zero, $U(J)\propto(J_c/J)^\mu$. Then

$$E\propto\exp\!\left[-\left(\frac{J_T}{J}\right)^{\mu}\right],$$

and the linear resistance is truly zero. This answers an old worry: in the liquid and in Anderson–Kim creep the resistance is small but not zero, and only the glass is a superconductor in the strict sense in a field.

In practice measured curves near $J_c$ are fitted with a power law

$$E=E_c\left(\frac J{J_c}\right)^{n},\qquad E_c=1\ \mu\text{V/cm},$$

where the **n-value** says how sharp the transition is: above 50 for NbTi, 20 to 40 for YBCO tape, 10 to 20 for Bi-2223.

:::quiz multi
A tape has $n=25$. It's operated at $0.8J_c$. Which statements are correct?
- [x] The electric field is $0.8^{25}\approx0.004$ of the criterion
- [x] At $1.2J_c$ the electric field is about 95 times the criterion
- [ ] The resistance is exactly zero
- [x] A tape with $n=50$ would lose far less at the same fraction of $J_c$
> $1.2^{25}=95$. A power law never gives exactly zero, only very small numbers. Persistent-mode magnets need high $n$ and a good distance from $J_c$.
:::

## 15.6 The map of vortex matter

In a clean type II superconductor with weak fluctuations: Meissner, Abrikosov lattice, normal metal. In a real cuprate: Meissner, Bragg glass at low field, vortex glass at high field, liquid, and then the normal state with no sharp line in between, since $\Bctwo$ is only a crossover once fluctuations are strong. The practical line is where the glass or lattice ends. It decides the choice of material for a given temperature and field more than $\Tc$ does.

## This module on one page

- $\mathbf E=\mathbf B\times\mathbf v$, $\rho_{\rm ff}\approx\rho_nB/\Bctwo$.
- Creep rate $\propto\ee^{-U/\kB T}$, and currents decay as a logarithm of time.
- The lattice melts when the vibrations reach 10 to 20 % of the spacing.
- $Gi$ measures fluctuations: $10^{-8}$ in metals, $10^{-2}$ in YBCO.
- Only a pinned solid or glass has zero resistance in a field.

| Common mistake | Better |
|---|---|
| "Below $\Bctwo$ the resistance is zero" | Only if the vortices are held |
| "Higher $\Tc$ always means better wire" | Check the irreversibility line |
| Fitting $E(J)$ far from $J_c$ with the same $n$ | The power law is local |

## Challenge questions

**1.** Show that the dissipated power per volume equals the work done on the vortices.

:::answer
Work per time on the lattice: $\mathbf F_L\cdot\mathbf v=(\mathbf J\times\mathbf B)\cdot\mathbf v=\mathbf J\cdot(\mathbf B\times\mathbf v)=\mathbf J\cdot\mathbf E$. All the energy delivered by the source goes into friction.
:::

**2.** Why does magnetisation measured with a fast sweep give a larger $J_c$?

:::answer
A fast sweep means a larger electric field in the sample, $E\sim a\,\mathrm dB/\mathrm dt$. On the steep $E(J)$ curve this corresponds to a larger $J$. With $E\propto J^n$, ten times the rate gives $10^{1/n}$ times the current: 12 % for $n=20$. A magnetometer that waits at each point has a very low $E$ and shows a smaller $J_c$ than a transport test.
:::

## Plan your project: vortices on rough ground

Simulate vortices in two dimensions that repel each other, feel random pins and a driving force, and move with friction. Measure the mean velocity against the force: this is the current–voltage curve. Compare a clean and a pinned system, at zero and finite temperature.

**Plan before you code.** Overdamped motion: $\eta\dot{\mathbf r}_i=\mathbf F_{\rm drive}+\sum_j\mathbf F_{vv}+\sum_p\mathbf F_{\rm pin}+$ noise, in a periodic box. Use $K_1$ for the repulsion (a table is fast), Gaussian wells for pins.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
rng = np.random.default_rng(4)

L, Nv, Np = 12.0, 36, 60                              # box (units of lambda), vortices, pins
pins = rng.uniform(0, L, (Np, 2))
u = np.linspace(0, 12, 1201)
grid = np.linspace(0.05, L, 2000)                     # table of K1, the repulsive force
K1 = np.array([np.sum(np.exp(-g * np.cosh(u)) * np.cosh(u)) * (u[1] - u[0]) for g in grid])

def wrap(d):
    return d - L * np.round(d / L)                    # nearest image in the periodic box

def run(force, Apin, T=0.0, steps=2500, dt=0.02, rp=0.25):
    s = int(np.sqrt(Nv))
    q = (np.stack(np.meshgrid(np.arange(s), np.arange(s)), -1).reshape(-1, 2) + 0.5) * L / s
    q += rng.normal(0, 0.05, q.shape)
    drift, noise = 0.0, np.sqrt(2 * T * dt)
    for k in range(steps):
        d = wrap(q[:, None] - q[None])
        r = np.sqrt((d**2).sum(-1)) + np.eye(Nv) * 99
        F = (np.interp(r, grid, K1, right=0.0) / r)[:, :, None] * d
        F = F.sum(1)
        e = wrap(q[:, None] - pins[None])
        F -= Apin * (e / rp * np.exp(0.5 - (e**2).sum(-1, keepdims=True) / (2 * rp**2))).sum(1)
        F[:, 0] += force
        step = F * dt + (noise * rng.normal(size=q.shape) if T else 0)
        q = (q + step) % L
        if k >= steps // 3:
            drift += step[:, 0].mean()
    return drift / (steps - steps // 3) / dt

print("force   clean    pinned, T = 0   pinned, T > 0")
for f in (0.1, 0.3, 0.5, 0.8, 1.2, 2.0, 4.0):
    print(f"{f:4.1f}  {run(f, 0.0):7.3f}   {run(f, 1.0):11.3f}   {run(f, 1.0, T=0.08):13.3f}")
```

The program prints:

```text
force   clean    pinned, T = 0   pinned, T > 0
 0.1    0.100         0.002           0.034
 0.3    0.300         0.005           0.115
 0.5    0.500         0.015           0.272
 0.8    0.800         0.203           0.595
 1.2    1.200         0.826           1.012
 2.0    2.000         1.821           1.911
 4.0    4.000         3.926           3.958
```

**Line by line.**

- Friction is set to 1, so a free vortex moves with $v=F$. The clean column confirms that: the repulsions between vortices cancel in the average, and pure flux flow is linear from zero force on.
- `wrap` makes the box periodic. Each vortex sees the nearest copy of every other one.
- The pin force has its largest value `Apin` at the distance `rp` from the centre of the well.
- With pins at $T=0$ the velocity is practically zero up to a threshold: this is $J_c$. Above it the curve bends towards the flux-flow line.
- With heat the threshold is washed out: small forces already produce a slow drift, which is creep.
- The sample is small, so numbers near the threshold scatter from run to run. Larger systems and averages over many pin arrangements are needed for a proper $J_c$.
:::

**Going further.** Plot the paths near the threshold. You will see narrow rivers of moving vortices between frozen islands: plastic flow.

## The research frontier

Even at zero temperature, creep doesn't stop in cuprates: vortices tunnel. Recent work asks if there is a lowest possible creep rate for a material, and finds $S\gtrsim Gi^{1/2}(T/\Tc)$. If this limit holds, it tells in advance which new superconductors can ever make quiet magnets.

**Read next.** Module 16: the microscopic theory begins with just two electrons.

## Ten books, one chapter

:::merge
all: Moving vortices dissipate, heat makes them hop, and strong fluctuations melt the lattice.
tinkham 5:15.1,15.2,15.3; 9:15.4,15.5,15.6 | builds from friction to creep, and devotes a large part of the cuprate chapter to melting and glass.
fossheim 8:15.4,15.5,15.6; 10:15.4 | is a specialist's account by people who work on vortex matter.
rose 13:15.1 | explains flow resistance in simple terms.
degennes 3:15.1,15.2 | describes the first creep experiments soon after they were made.
ketterson 20:15.1,15.2; 21:15.1 | adds the time-dependent Ginzburg–Landau derivation.
poole 9:15.1; 10:15.2,15.3 | collects data and pictures.
mangin 7:15.1,15.2 | gives a compact model of flow and creep.
differ: The words "irreversibility line", "melting line" and "glass line" are used loosely. They're found by different measurements and coincide only roughly.
:::

**Further reading on this topic**

:::books
blatter | Sections 1 to 4 to begin with | The standard review on vortex matter
tinkham | Chapters 5 and 9 | Flow, creep and the cuprates
:::
