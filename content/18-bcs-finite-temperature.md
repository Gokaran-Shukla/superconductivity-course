---
title: "BCS Theory at Finite Temperature"
part: Part V · Microscopic Theory
focus: ★★★ Core
time: 7 h
summary: Temperature in the microscopic theory. The gap equation with quasiparticles; the critical temperature and the universal ratio 3.53; the shape of the gap curve and its limits; a fast numerical method with Matsubara sums; entropy, specific heat and the jump 1.43; the critical field and its deviation from the parabola; penetration depth and superfluid density; and universal numbers as a test of weak coupling. Project - a complete BCS thermodynamics program.
tag: Broken pairs block the remaining ones, the gap closes, and every curve has a universal shape.
first: 1,2,3,5
---

At finite temperature some pairs are broken. The free electrons occupy states that the pairs need for scattering, so the gap shrinks, which makes breaking easier. The feedback ends in a sudden finish at $\Tc$. In weak coupling all superconductors follow the *same* curves once energies are measured in $\kB\Tc$. This gives sharp numbers to test.

:::start
plain: Musical chairs in reverse: each guest who sits down alone takes a chair that couples need for dancing. The more loners, the weaker the dance, and the more people leave it. At one temperature the dance collapses.
can: compute the gap at any temperature
can: name four universal numbers and use them to judge data
can: predict specific heat and critical field from the gap
words: gap equation, critical temperature, Matsubara frequency, specific heat jump, universal ratio, superfluid density, Yosida function, weak coupling
:::

## 18.1 The gap equation with heat

Quasiparticles are fermions with occupation $f(E)=1/(\ee^{E/\kB T}+1)$. Each occupied one blocks its pair state, so the pair average becomes $u_kv_k[1-2f(E_k)]$ and

$$\frac1{N(0)V}=\int_0^{\hbar\omega_D}\frac{\tanh\frac{E}{2\kB T}}{E}\,\mathrm d\xi,\qquad E=\sqrt{\xi^2+\Delta(T)^2}.$$

At $T=\Tc$ the gap is zero:

$$\kB\Tc=1.134\,\hbar\omega_D\,\ee^{-1/N(0)V},\qquad1.134=\frac{2\ee^{\gamma_E}}{\pi}.$$

Divide by the result for $\Delta_0$ and both unknowns, $\omega_D$ and $V$, drop out:

$$\boxed{\;\frac{2\Delta_0}{\kB\Tc}=\frac{2\pi}{\ee^{\gamma_E}}=3.528\;}$$

Measured: aluminium 3.4, tin 3.5, niobium 3.8, lead 4.4, mercury 4.6. The first two are weak-coupling metals. The excess in the others is a sign of strong coupling (module 20).

:::quiz single
A new superconductor with $\Tc=10$ K has a gap of $\Delta_0=1.52$ meV. What do you conclude?
- [x] $2\Delta_0/\kB\Tc=3.53$, consistent with weak-coupling BCS theory
- [ ] The ratio is 1.76, so it can't be BCS
- [ ] It's strongly coupled
- [ ] It must have nodes
> $\kB\Tc=0.862$ meV, so $2\times1.52/0.862=3.53$. Don't forget the factor of 2.
:::

## 18.2 The curve of the gap

Near zero temperature the gap falls only by an exponentially small amount. Near $\Tc$ it closes as a square root:

$$\frac{\Delta(T)}{\Delta_0}\approx1-\sqrt{\frac{2\pi\kB T}{\Delta_0}}\,\ee^{-\Delta_0/\kB T}\quad(T\ll\Tc),\qquad\frac{\Delta(T)}{\Delta_0}\approx1.74\sqrt{1-\frac T{\Tc}}\quad(T\to\Tc).$$

A handy interpolation, good to about 2 %, is $\Delta(T)=\Delta_0\tanh\left(1.74\sqrt{\Tc/T-1}\right)$.

:::widget gap
:::

:::exercise How good is the interpolation?
Write `interp(t)` for the formula above (as a ratio to $\Delta_0$, zero for $t\ge1$) and `worst()` returning the largest absolute difference from `sc.gap_ratio` over $t=0.05,0.10,\dots,0.95$.

```python starter
import numpy as np
import sc

def interp(t):
    return np.sqrt(1 - t)

def worst():
    return max(abs(interp(t) - sc.gap_ratio(t)) for t in np.arange(0.05, 0.96, 0.05))
```

```python solution
import numpy as np
import sc

def interp(t):
    return np.tanh(1.74 * np.sqrt(1 / t - 1)) if t < 1 else 0.0

def worst():
    return max(abs(interp(t) - sc.gap_ratio(t)) for t in np.arange(0.05, 0.96, 0.05))
```

```python tests
check(worst() < 0.02, "the interpolation is good to 2 per cent of the gap")
check_close(interp(0.999), 1.74 * 0.001**0.5, "right behaviour at Tc", tol=2e-3)
check(interp(1.2) == 0, "no gap above Tc")
```

**Line by line.**

- Near $\Tc$, $\sqrt{\Tc/T-1}\approx\sqrt{1-t}$ and $\tanh x\approx x$, which gives the right prefactor.
- At low $T$ the argument is large and $\tanh\to1$.
- Use the interpolation for quick fits. For thermodynamic derivatives use the real solution, since small errors in $\Delta$ grow when differentiated.
:::

:::quiz single
At which temperature has the BCS gap fallen to about half of its zero-temperature value?
- [ ] $0.5\,\Tc$
- [x] About $0.9\,\Tc$
- [ ] $0.7\,\Tc$
- [ ] $0.99\,\Tc$
> The gap stays nearly constant up to $0.5\Tc$ and drops steeply at the end: 0.526 at $0.9\,\Tc$.
:::

## 18.3 Matsubara sums

Computers prefer another form. Use the identity $\frac{\tanh(E/2\kB T)}{2E}=\kB T\sum_{n}\frac1{\omega_n^2+E^2}$ with $\omega_n=\pi\kB T(2n+1)$. The integral over $\xi$ can be done first, and the cut-off disappears if the equation at $\Tc$ is subtracted:

$$\ln\frac{T}{\Tc}=2\pi\kB T\sum_{n\ge0}\left[\frac1{\sqrt{\omega_n^2+\Delta^2}}-\frac1{\omega_n}\right].$$

No Debye energy, no singular integrand, fast convergence. The library function `sc.gap` uses exactly this. The discrete **Matsubara frequencies** aren't just a trick: impurities, magnetic fields and strong coupling enter the theory most simply in this language.

## 18.4 Entropy and specific heat

The entropy is that of independent fermions,

$$S=-4N(0)\kB\int_0^\infty\left[f\ln f+(1-f)\ln(1-f)\right]\mathrm d\xi .$$

Differentiating gives two parts, the redistribution over levels and the change of the levels as $\Delta(T)$ moves. At $\Tc$ the second part switches on at once:

$$\frac{\Delta c}{\gamma\Tc}=\frac{12}{7\zeta(3)}=1.426 .$$

At low temperature $c_s\approx1.34\,\gamma\Tc\left(\frac{\Delta_0}{\kB T}\right)^{3/2}\ee^{-\Delta_0/\kB T}$. Many books simplify to $\ee^{-1.5\Tc/T}$ in the middle range. If measured data at low temperature follow $T^2$ or $T^3$ instead, the gap has nodes.

:::quiz multi
Which results point *away* from a weak-coupling, one-band s-wave superconductor?
- [x] $\Delta c/\gamma\Tc=2.6$
- [x] $c_s\propto T^2$ at low temperature
- [ ] $2\Delta_0/\kB\Tc=3.5$
- [x] $\Delta c/\gamma\Tc=0.7$ in a pure, fully superconducting crystal
> 2.6 suggests strong coupling (as in lead), a power law suggests nodes, and a small jump in a good crystal suggests several bands with different gaps or nodes. The third is the BCS value.
:::

## 18.5 Critical field and superfluid density

From the free energy, $\Bc(0)=1.764\,\kB\Tc\sqrt{\mu_0N(0)}$, that is $\Bc(0)^2=\mu_0\cdot0.472\,\gamma\Tc^2$. The curve $\Bc(T)$ lies up to 4 % below the parabola (project of module 5).

In the local limit the penetration depth follows from the number of thermally excited quasiparticles:

$$\frac{\lambda^2(0)}{\lambda^2(T)}=1-2\int_\Delta^\infty\left(-\frac{\partial f}{\partial E}\right)\frac{E\,\mathrm dE}{\sqrt{E^2-\Delta^2}}\quad\text{(clean)},\qquad\frac{\lambda^2(0)}{\lambda^2(T)}=\frac{\Delta(T)}{\Delta_0}\tanh\frac{\Delta(T)}{2\kB T}\quad\text{(dirty)}.$$

Near $\Tc$ the clean form gives $2(1-t)$, like the two-fluid model with a different slope (the two-fluid value is 4).

:::exercise Superfluid density of a clean superconductor
Write `rho_s(t)` for the clean formula. Substitute $E=\sqrt{\xi^2+\Delta^2}$, which turns the integral into $2\int_0^\infty\left(-\frac{\partial f}{\partial E}\right)\mathrm d\xi$, with $-\frac{\partial f}{\partial E}=\frac{1}{4\kB T\cosh^2(E/2\kB T)}$.

```python starter
import numpy as np
import sc

def rho_s(t):
    return 1 - t**4
```

```python solution
import numpy as np
import sc

def rho_s(t):
    d = sc.gap(t)                                  # units of kB Tc
    x = np.linspace(0, 40 * t + 5 * d, 20001)
    E = np.sqrt(x**2 + d**2)
    y = 1 / (4 * t * np.cosh(np.minimum(E / (2 * t), 300)) ** 2)
    return 1 - 2 * np.sum((y[1:] + y[:-1]) / 2) * (x[1] - x[0])
```

```python tests
import numpy as np
check_close(rho_s(0.05), 1, "all electrons take part at low temperature", tol=1e-6)
check_close(rho_s(0.99) / 0.01, 2, "slope 2 near Tc", tol=0.05)
check_close(rho_s(0.5), 0.834, "a value in the middle", tol=2e-3)
check(rho_s(0.2) > 1 - 1e-2, "exponentially flat at low T")
```

**Line by line.**

- In the variable $\xi$ the singularity at the gap edge disappears.
- `np.minimum` avoids overflow of $\cosh$.
- Compare with the two-fluid law $1-t^4$ in the starter: similar at first sight, but the low-temperature behaviour is a power law there and exponential here.
:::

## 18.6 Universal numbers

| Quantity | Weak-coupling BCS | Pb |
|---|---|---|
| $2\Delta_0/\kB\Tc$ | 3.53 | 4.4 |
| $\Delta c/\gamma\Tc$ | 1.43 | 2.7 |
| $\gamma\Tc^2\mu_0/\Bc(0)^2$ | 2.12 | 1.69 |
| $-\frac{\Tc}{\Bc(0)}\frac{\mathrm d\Bc}{\mathrm dT}\big|_{\Tc}$ | 1.74 | 2.1 |

If a compound shows all four close to the BCS values, there is little doubt about its nature. Deviations in the *same* direction as lead mean strong coupling. Deviations the other way hint at an uneven gap.

## This module on one page

- $\kB\Tc=1.13\,\hbar\omega_D\ee^{-1/N(0)V}$ and $2\Delta_0=3.53\,\kB\Tc$.
- $\Delta(T)\approx1.74\Delta_0\sqrt{1-t}$ near $\Tc$.
- The Matsubara form is the best for numerical work.
- $\Delta c=1.43\,\gamma\Tc$, and at low $T$ everything is exponential.
- Weak coupling: one curve for all.

| Common mistake | Better |
|---|---|
| Confusing $\Delta_0/\kB\Tc=1.76$ with $2\Delta_0/\kB\Tc=3.53$ | State which one |
| Fitting $\sqrt{1-t}$ over the whole range | Valid only near $\Tc$ |

## Challenge questions

**1.** Why does the transition stay second order when the gap closes with feedback?

:::answer
The feedback only makes the drop steep (infinite slope at $\Tc$). The free-energy difference still goes smoothly to zero as $(1-t)^2$, and the entropy is continuous. A first-order jump needs a second minimum of the energy. That happens if an exchange field acts on the spins (Pauli limit at low temperature) or if the outer field is expelled (module 5).
:::

**2.** Show that the jump of the specific heat comes only from the change of the gap.

:::answer
$c=T\frac{\mathrm dS}{\mathrm dT}=\frac{4N(0)}{T}\int\left(-\frac{\partial f}{\partial E}\right)\left[E^2-\frac T2\frac{\mathrm d\Delta^2}{\mathrm dT}\right]\mathrm d\xi$, up to units. At $\Tc$ the first term equals the normal value, because $E=\xi$. The second is new: $\Delta c=2N(0)\left(-\frac{\mathrm d\Delta^2}{\mathrm dT}\right)_{\Tc}\int_0^\infty\left(-\frac{\partial f}{\partial\xi}\right)\mathrm d\xi=N(0)\left(-\frac{\mathrm d\Delta^2}{\mathrm dT}\right)_{\Tc}$. With $\Delta^2=9.38\,(\kB\Tc)^2(1-t)$ and $\gamma=\frac{2\pi^2}3\kB^2N(0)$ the ratio is $9.38/6.58=1.426$.
:::

## Plan your project: a BCS thermodynamics program

From the gap alone, compute entropy, specific heat, critical field and superfluid density, and print the universal numbers. Then turn the program into a tool: give it $\Tc$ and $\gamma$ of tin and compare with measurements.

**Plan before you code.** Work in units of $\kB\Tc$. For $c_s$ use the formula from challenge 2 with $\mathrm d\Delta^2/\mathrm dT$ by a small difference. For $\Bc$ integrate the entropy difference.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
import sc

x = np.linspace(0, 60, 12001)
integrate = lambda y: np.sum((y[1:] + y[:-1]) / 2) * x[1]
K = 6 / np.pi**2                                      # turns integrals into units of gamma * Tc

def state(t):
    d = sc.gap(t)
    E = np.sqrt(x**2 + d**2)
    f = 1 / (np.exp(np.minimum(E / t, 700)) + 1)
    S = -K * integrate(np.where(f > 0, f * np.log(np.maximum(f, 1e-300)), 0) + (1 - f) * np.log1p(-f))
    h = 1e-3
    dd2 = (sc.gap(min(t + h, 1)) ** 2 - sc.gap(t - h) ** 2) / (min(t + h, 1) - (t - h))
    c = K / t * integrate(f * (1 - f) / t * (E**2 - t / 2 * dd2))
    return d, S, c

ts = np.linspace(0.04, 1.0, 97)
D, S, C = np.array([state(t) for t in ts]).T
gain = 0.5 * ts[0] ** 2 + np.sum(((ts - S)[1:] + (ts - S)[:-1]) / 2 * np.diff(ts))
print(f"2 Delta0 / kTc        {2*D[0]:.3f}")
print(f"jump / gamma Tc       {C[-1]-1:.3f}")
print(f"gamma Tc^2 mu0/Bc0^2  {1/(2*gain):.3f}")
rest = np.array([np.sum(((ts - S)[i+1:] + (ts - S)[i:-1]) / 2 * np.diff(ts[i:])) for i in range(len(ts))])
b = np.sqrt(np.maximum(rest, 0) / gain)               # Bc(T)/Bc(0)
print(f"-Tc Bc'(Tc)/Bc(0)     {(b[-9]-b[-1])/(ts[-1]-ts[-9]):.3f}")

print("  t    gap ratio   S/gamma Tc   c/gamma T   Bc/Bc0")
for t in (0.2, 0.4, 0.6, 0.8, 0.98):
    i = np.argmin(abs(ts - t))
    print(f"{ts[i]:.2f}   {D[i]/D[0]:8.4f}   {S[i]:9.4f}   {C[i]/ts[i]:9.4f}   {b[i]:7.4f}")

Tc, gam = 3.72, 109.0                                 # tin: K, J/(m^3 K^2)
print(f"tin: gap {D[0]*sc.KB*Tc/sc.E*1e3:.3f} meV (measured 0.56-0.60), "
      f"Bc(0) = {np.sqrt(2*sc.MU0*gain*gam)*Tc*1e3:.1f} mT (measured 30.5)")
```

The program prints:

```text
2 Delta0 / kTc        3.528
jump / gamma Tc       1.425
gamma Tc^2 mu0/Bc0^2  2.115
-Tc Bc'(Tc)/Bc(0)     1.697
  t    gap ratio   S/gamma Tc   c/gamma T   Bc/Bc0
0.20     0.9999      0.0007      0.0307    0.9568
0.40     0.9850      0.0524      0.5764    0.8223
0.60     0.9070      0.2410      1.2987    0.6059
0.80     0.7110      0.5643      1.9152    0.3269
0.98     0.2436      0.9519      2.3790    0.0345
tin: gap 0.565 meV (measured 0.56-0.60), Bc(0) = 29.9 mT (measured 30.5)
```

**Line by line.**

- `K` comes from $\gamma=\frac{2\pi^2}3\kB^2N(0)$. With it the normal metal has $S=t$ and $c=t$.
- `dd2` is the slope of $\Delta^2$. At $\Tc$ only the lower side exists.
- `gain` is the condensation energy in units of $\gamma\Tc^2$. The exact value is $\frac{1.764^2\cdot3}{4\pi^2}=0.2365$, which gives 2.11 for the third number.
- The slope of $\Bc$ at $\Tc$ is estimated over a finite interval and comes out slightly low.
- Tin with two measured inputs yields gap and critical field to a few per cent. It's hard to overstate how much this impressed people in 1957.
:::

**Going further.** Replace the constant gap by $\Delta\cos2\phi$ and repeat. Which universal numbers change, and in which direction?

## The research frontier

A quick fit of $c(T)$ or $\lambda(T)$ with one or two BCS gaps ("alpha model") appears in almost every paper on a new superconductor. Such fits are flexible and can hide an uneven gap. Groups now combine several probes and calculate all of them from the same first-principles gap function (module 20).

**Read next.** Module 19: look at the gap directly.

## Ten books, one chapter

:::merge
all: Quasiparticles weaken the pairing, and all weak-coupling superconductors share the same reduced curves.
tinkham 3:18.1,18.2,18.4,18.5 | is short and complete, up to the specific heat and beyond.
combescot 3:18.1,18.2,18.4,18.5,18.6 | has the most detailed derivation of the thermodynamics.
degennes 4:18.1,18.2 | gives the finite-temperature theory in a few pages.
annett 6:18.1,18.2 | explains the gap equation and its solution graphically.
ketterson 28:18.1,18.2,18.4,18.5 | calculates all quantities with the Bogoliubov–Valatin operators.
poole 7:18.1,18.2; 4:18.4 | tabulates limits and compares with data.
rose 9:18.1,18.6 | presents the predictions without derivation.
schrieffer 2:18.1; 3:18.4 | derives and then applies the theory.
mangin 8:18.2,18.6 | lists what BCS predicts.
differ: Presentation only. Some use the variational free energy, others Green's functions with Matsubara frequencies. The second pays off as soon as impurities or strong coupling appear.
:::

**Further reading on this topic**

:::books
combescot | Chapter 3 | Full derivations
tinkham | Chapter 3 | Compact derivations
carbotte | First part | How the universal numbers shift with strong coupling
:::
