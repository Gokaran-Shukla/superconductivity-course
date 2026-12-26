---
title: "Critical Field and Thermodynamics"
part: Part II · Type I Superconductors
focus: ★★★ Core
time: 7 h
summary: Type I superconductors as a thermodynamic phase. The condensation energy and the critical field; the parabolic law; Gibbs energy in a field; magnetisation of an ideal type I needle; entropy, latent heat and the order of the transition; the jump of the specific heat and Rutgers' relation; volume and pressure effects; and calorimetry as proof of bulk superconductivity. Project - from specific-heat data to critical field and condensation energy.
tag: One curve, the critical field against temperature, contains the energy, entropy and heat capacity of the superconducting state.
first: 1,2,3,4
---

Because the Meissner state doesn't depend on history, it can be treated like steam or ice. The one quantity we need is the critical field. From it follow the energy gained by condensing, the heat released, and the jump in the specific heat, without knowing anything about electrons.

:::start
plain: Becoming superconducting saves the metal a little energy. Keeping a magnetic field out costs energy. When the cost passes the saving, the metal gives up. The field where they balance is the critical field.
can: calculate the condensation energy from the critical field
can: say when the transition releases heat and when it doesn't
can: use the specific heat to prove bulk superconductivity
words: thermodynamic critical field, condensation energy, Gibbs free energy, entropy, latent heat, first-order transition, second-order transition, specific heat, Rutgers relation
:::

## 5.1 The condensation energy

Take a long needle along the field. At constant temperature and applied field $H$ the right quantity to minimise is the Gibbs energy $g(T,H)$ per volume, with $\mathrm dg=-s\,\mathrm dT-\mu_0M\,\mathrm dH$. In the superconducting state $M=-H$, so

$$g_s(T,H)=g_s(T,0)+\mu_0\int_0^HH'\,\mathrm dH'=g_s(T,0)+\frac{\mu_0H^2}{2}.$$

The normal metal is practically non-magnetic, $g_n(T,H)=g_n(T,0)$. The two phases are in balance at the **thermodynamic critical field** $\Bc=\mu_0H_c$:

$$\boxed{\;g_n(T,0)-g_s(T,0)=\frac{\Bc(T)^2}{2\mu_0}\;}$$

This is the **condensation energy**. For lead, with $\Bc=80$ mT, it is 2.5 kJ/m³. That is about $5\times10^{-7}$ eV per atom, some ten million times less than the energy of one electron at the Fermi level. Superconductivity is a very delicate order, and this is one reason it took 46 years to explain.

:::quiz single
Niobium has $\Bc(0)=0.2$ T, lead 0.08 T. How much larger is niobium's condensation energy per volume?
- [ ] 2.5 times
- [x] About 6 times
- [ ] The same, since both have similar $\Tc$
- [ ] 0.4 times
> The energy goes as the square: $(0.2/0.08)^2=6.25$.
:::

:::quiz single
Why does the Gibbs energy of the normal metal not depend on the field?
- [x] Its magnetisation is practically zero
- [ ] The field is too weak
- [ ] It has no electrons
- [ ] It does depend strongly
> $\partial g/\partial H=-\mu_0M$, and ordinary metals have a susceptibility of only about $10^{-5}$.
:::

## 5.2 The phase line

The critical field falls with temperature close to the empirical law

$$\Bc(T)\approx\Bc(0)\left[1-\left(\frac T{\Tc}\right)^2\right].$$

It begins flat at $T=0$, because the entropy difference vanishes there (third law), and ends at $\Tc$ with a finite slope. Real materials deviate from the parabola by a few per cent, and the sign of the deviation says whether the coupling is weak (below the parabola, as in aluminium) or strong (above, as in lead).

:::widget thermo
:::

An ideal type I needle has a very simple magnetisation curve: $M=-H$ up to $H_c$, then zero. The area under the curve is the condensation energy,

$$-\mu_0\int_0^{\infty}M\,\mathrm dH=\frac{\Bc^2}{2\mu_0}.$$

This holds for *every* reversible superconductor, type II as well. It is how one defines $\Bc$ for a type II material, where nothing visible happens at $\Bc$ itself.

:::exercise Critical field from a magnetisation curve
Given arrays `B` (applied field $\mu_0H$ in tesla) and `mu0M` (also in tesla, negative) for a reversible needle, write `bc_from_curve(B, mu0M)`. The area gives $\Bc^2/2=-\int\mu_0M\,\mathrm dB$.

```python starter
import numpy as np

def bc_from_curve(B, mu0M):
    return B[np.argmin(mu0M)]
```

```python solution
import numpy as np

def bc_from_curve(B, mu0M):
    B, m = np.asarray(B, float), np.asarray(mu0M, float)
    area = -np.sum((m[1:] + m[:-1]) / 2 * np.diff(B))
    return np.sqrt(2 * area)
```

```python tests
import numpy as np
B = np.linspace(0, 0.2, 20001)
check_close(bc_from_curve(B, np.where(B < 0.08, -B, 0)), 0.08, "an ideal type I needle", tol=1e-5)
b = np.array([0, 0.1, 0.9]); m = np.array([0, -0.1, 0])
check_close(bc_from_curve(b, m), 0.3, "a triangle: Bc1 = 0.1, Bc2 = 0.9 gives sqrt(0.1 * 0.9) = 0.3", tol=1e-9)
```

**Line by line.**

- The trapezoid sum approximates the integral.
- In the triangle the peak of $-M$ sits at $\Bcone=0.1$ T, but $\Bc$ is 0.3 T. The starter mixes up the two.
- Use this only on reversible data. A hysteresis loop has no equilibrium area.
:::

## 5.3 Entropy and latent heat

The entropy is $s=-\partial g/\partial T$. Differentiating the boxed formula gives

$$s_n-s_s=-\frac{\Bc}{\mu_0}\frac{\mathrm d\Bc}{\mathrm dT}\ \ge0,$$

since $\Bc$ falls with $T$. The superconducting state has the **lower entropy**: it is more ordered. The difference vanishes at $T=0$ and at $\Tc$, where $\Bc=0$.

- **In a field** you cross the line at $T<\Tc$, where the entropies differ. There is a **latent heat** $q=T(s_n-s_s)$ and the transition is **first order**.
- **In zero field** you cross at $\Tc$, where the entropies are equal. There is no latent heat, and the transition is **second order**.

If you switch on a field at constant heat (no exchange), the sample becomes normal, needs the extra entropy, and **cools**. Before other methods took over, this was tried as a refrigerator.

:::quiz multi
A tin needle at 2 K is driven normal by a slowly rising field. Which statements hold?
- [x] The transition is first order
- [x] Heat flows into the sample if the temperature is kept constant
- [x] The entropy of the sample goes up
- [ ] The transition releases heat, as freezing water does
> The normal state has more entropy, so going normal absorbs heat, like melting. Freezing corresponds to becoming superconducting.
:::

## 5.4 The specific heat

One more derivative, $c=T\,\partial s/\partial T$, gives

$$c_s-c_n=\frac T{\mu_0}\left[\left(\frac{\mathrm d\Bc}{\mathrm dT}\right)^2+\Bc\frac{\mathrm d^2\Bc}{\mathrm dT^2}\right],$$

and at $\Tc$, where $\Bc=0$, the **Rutgers relation**

$$\frac{\Delta c}{\Tc}=\frac1{\mu_0}\left(\frac{\mathrm d\Bc}{\mathrm dT}\right)^2_{\Tc}.$$

So the specific heat **jumps up** on cooling through $\Tc$. In BCS theory the jump is $\Delta c=1.43\,\gamma\Tc$, where $\gamma T$ is the electronic specific heat of the normal metal (module 18). At low temperature $c_s$ falls exponentially, the first sign that there is an energy gap.

Two uses in practice:

- **Bulk test.** A filament or a surface layer can short out the resistance and screen the field, but it can't produce a full jump. A jump close to $1.43\gamma\Tc$ means that the whole sample takes part.
- **Entropy balance.** Since the two entropies agree at $\Tc$, the areas of $c/T$ must match: $\int_0^{\Tc}(c_s-c_n)/T\,\mathrm dT=0$. If your data violate this, the background subtraction is wrong.

:::exercise Rutgers in practice
Write `jump(Bc0, Tc)` for the jump $\Delta c$ in J/(K m³) from the parabolic law, and `gamma(Bc0, Tc)` for the normal coefficient $\gamma$ that follows from the same law. (From the parabola, $c_s-c_n$ at low temperature is $-\frac{2\Bc(0)^2}{\mu_0\Tc^2}T$, and there $c_s$ is negligible.)

```python starter
import numpy as np
MU0 = 4e-7 * np.pi

def jump(Bc0, Tc):
    return Bc0**2 / (MU0 * Tc)

def gamma(Bc0, Tc):
    return Bc0**2 / (MU0 * Tc**2)
```

```python solution
import numpy as np
MU0 = 4e-7 * np.pi

def jump(Bc0, Tc):
    slope = -2 * Bc0 / Tc                 # dBc/dT at Tc for the parabola
    return Tc * slope**2 / MU0

def gamma(Bc0, Tc):
    return 2 * Bc0**2 / (MU0 * Tc**2)
```

```python tests
import numpy as np
mu0 = 4e-7 * np.pi
check_close(jump(0.0305, 3.72), 4 * 0.0305**2 / (mu0 * 3.72), "tin: Delta c = 4 Bc0^2 / mu0 Tc")
check_close(jump(0.0305, 3.72) / (gamma(0.0305, 3.72) * 3.72), 2, "the parabola implies Delta c = 2 gamma Tc")
check_close(gamma(0.0305, 3.72), 107.0, "gamma of tin in J / K^2 m^3 (measured: about 110)", tol=0.6)
```

**Line by line.**

- The slope of $\Bc(0)(1-t^2)$ at $t=1$ is $-2\Bc(0)/\Tc$.
- The parabolic law contains its own prediction for the jump, $2\gamma\Tc$. BCS theory gives $1.43\gamma\Tc$. The parabola is good for $\Bc$ itself, but two derivatives magnify its small errors.
- That $\gamma$ comes out near the calorimetric value was an early success of thermodynamics.
:::

:::quiz single
Integrating $(c_s-c_n)/T$ from 0 to $\Tc$ gives $-8\,\%$ of $\gamma\Tc$ instead of zero. What is the most likely reason?
- [ ] The superconductor has two gaps
- [x] The phonon background was subtracted incorrectly
- [ ] The sample is type II
- [ ] The third law fails
> The entropies must agree at $\Tc$ whatever the mechanism or number of gaps. A wrong background is the usual cause.
:::

## 5.5 Pressure and volume

$\Bc$ also depends on pressure. The same reasoning with $v=\partial g/\partial p$ gives the relative change of length and volume at the transition, about $10^{-8}$ to $10^{-7}$. It is tiny but measurable, and its derivatives (expansion coefficient and compressibility) jump at $\Tc$. The **Ehrenfest relation** ties them together:

$$\frac{\mathrm d\Tc}{\mathrm dp}=\Tc\,V_{\rm mol}\,\frac{\Delta\alpha}{\Delta c_p}.$$

From two measurements at normal pressure you can predict how $\Tc$ will respond to pressure, even for each crystal direction separately. This is a favourite tool for cuprates and iron-based compounds, where strain along different axes can act in opposite directions.

:::quiz single
In a compound, the thermal expansion coefficient jumps *up* on cooling through $\Tc$, with a positive specific-heat jump. What will pressure do?
- [x] Raise $\Tc$
- [ ] Lower $\Tc$
- [ ] Nothing
- [ ] Destroy superconductivity
> With $\Delta\alpha>0$ and $\Delta c_p>0$ the Ehrenfest relation gives $\mathrm d\Tc/\mathrm dp>0$, for small pressure.
:::

## This module on one page

- $g_n-g_s=\Bc^2/2\mu_0$, and $\Bc(T)\approx\Bc(0)(1-t^2)$.
- The superconductor has less entropy. In a field the transition is first order with latent heat, at $B=0$ it is second order.
- $\Delta c/\Tc=(\mathrm d\Bc/\mathrm dT)^2/\mu_0$ (Rutgers).
- The area of any reversible magnetisation curve gives $\Bc$.
- A full specific-heat jump proves bulk superconductivity.

| Common mistake | Better |
|---|---|
| "The transition at $\Tc$ is first order because it's sharp" | Sharpness isn't the point. Latent heat is |
| Reading $\Bc$ of a type II material from the peak of $M(H)$ | Use the area |
| Minimising the Helmholtz energy at fixed applied field | Use the Gibbs energy |

## Challenge questions

**1.** Show that the phase line must start with zero slope at $T=0$.

:::answer
$s_n-s_s=-\Bc\Bc'/\mu_0$. By the third law both entropies go to zero at $T=0$. $\Bc(0)$ is not zero, so $\Bc'(0)=0$.
:::

**2.** Above what field would a superconductor have to be as strongly bound as a chemical bond (1 eV per atom)?

:::answer
With about $5\times10^{28}$ atoms per m³ the energy density would be $8\times10^9$ J/m³, so $\Bc=\sqrt{2\mu_0u}\approx140$ T. Real values are below about 1 T for conventional materials and near 1 T for cuprates. The type II route gives high *upper* critical fields without needing a large condensation energy.
:::

## Plan your project: from calorimetry to the critical field

You measure $c_s$ and $c_n$ (the latter in a field above $\Bc$) of an aluminium-like metal. Integrate the data to get $\Bc(T)$, the condensation energy and the deviation from the parabola. Use BCS theory to create the synthetic data.

**Plan before you code.** $\Delta s(T)=\int_T^{\Tc}\frac{c_s-c_n}{T'}\mathrm dT'$ with $\Delta s=s_n-s_s$, then $\Bc^2/2\mu_0=\int_T^{\Tc}\Delta s\,\mathrm dT'$. BCS entropy per unit $\gamma\Tc$: $s_s=-\frac{6}{\pi^2 }\int_0^\infty[f\ln f+(1-f)\ln(1-f)]\,\mathrm dx$ with energies in units of $\kB\Tc$ and $f=1/(\ee^{E/t}+1)$, $E=\sqrt{x^2+\delta(t)^2}$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
import sc

Tc, gam = 1.18, 135.0                          # aluminium: K, J / K^2 m^3
x = np.linspace(0, 40, 8001)

def entropy(t):                                # BCS entropy in units of gamma * Tc
    E = np.sqrt(x**2 + sc.gap(t) ** 2)
    f = 1 / (np.exp(E / t) + 1)
    g = np.where(f > 1e-300, f * np.log(np.maximum(f, 1e-300)), 0) + (1 - f) * np.log1p(-f)
    return -6 / np.pi**2 * np.sum((g[1:] + g[:-1]) / 2) * (x[1] - x[0])

t = np.linspace(0.05, 1.0, 191)
s = np.array([entropy(u) for u in t])          # "measured" data start here
c_over_T = np.gradient(s, t)                   # c_s / (gamma T) = (1/t) t ds/dt
print(f"entropy at Tc: {s[-1]:.4f} (normal metal: 1)")
print(f"specific heat jump: {(s[-1]-s[-2])/(t[-1]-t[-2]) - 1:.3f} gamma Tc (theory 1.426)")

ds = t - s                                      # s_n - s_s in units of gamma Tc
def tail(f):                                    # integral from t to 1
    seg = (f[1:] + f[:-1]) / 2 * np.diff(t)
    return np.append(np.cumsum(seg[::-1])[::-1], 0)
u = tail(ds) * gam * Tc**2                      # energy density, J/m^3
Bc = np.sqrt(2 * sc.MU0 * u)
B0 = np.sqrt(2 * sc.MU0 * (u[0] + 0.5 * gam * (t[0] * Tc) ** 2))   # add the piece below t = 0.05
print(f"condensation energy {B0**2/(2*sc.MU0):.1f} J/m^3, Bc(0) = {B0*1e3:.2f} mT (measured: 10.5 mT)")
print(" t     Bc (mT)   deviation from the parabola")
for v in (0.2, 0.4, 0.6, 0.8, 0.95):
    i = np.argmin(abs(t - v))
    print(f"{t[i]:.2f}  {Bc[i]*1e3:7.3f}   {Bc[i]/B0-(1-t[i]**2):+.4f}")
```

The program prints:

```text
entropy at Tc: 1.0000 (normal metal: 1)
specific heat jump: 1.420 gamma Tc (theory 1.426)
condensation energy 44.4 J/m^3, Bc(0) = 10.57 mT (measured: 10.5 mT)
 t     Bc (mT)   deviation from the parabola
0.20   10.112   -0.0032
0.40    8.691   -0.0177
0.60    6.403   -0.0341
0.80    3.455   -0.0331
0.95    0.905   -0.0119
```

**Line by line.**

- `entropy` is the standard formula for independent fermions with energies $E$. The factor $6/\pi^2$ makes the normal metal give $s=\gamma T$.
- The entropies meet at $\Tc$, the first test of any data set.
- `tail` integrates from $T$ up to $\Tc$, first for the entropy difference and then for the energy. Integrating is kind to noisy data. Differentiating is not.
- Below the last data point the superconducting entropy is negligible, so the missing energy is $\frac12\gamma T^2$.
- The deviation from the parabola is negative and at most a few per cent, as for a weak-coupling metal. Lead would come out positive.
:::

**Going further.** Add 1 % noise and an unknown phonon term $\beta T^3$ to the data and see how the entropy balance helps to fix the background.

## The research frontier

Calorimetry on crystals of a few nanograms, in magnetic fields up to tens of tesla and under pressure, is now routine in a few laboratories. The change of the specific heat when a field is *rotated* tells where the gap is small. For compounds with two transitions, such as UTe₂ samples or strained Sr₂RuO₄, the question whether there is one jump or two decides between theories of the order parameter.

**Read next.** Module 6: what a type I superconductor does when its shape makes the field uneven.

## Ten books, one chapter

:::merge
all: The critical field measures the condensation energy, and its temperature dependence fixes entropy and specific heat.
rose 4:5.1,5.2; 5:5.3,5.4,5.5 | takes two chapters over it, with heat effects and mechanical effects.
mangin 4:5.1,5.2,5.3,5.4 | derives every relation from the thermodynamic potentials.
poole 4:5.1,5.3,5.4 | is the most detailed, with data for many materials.
ketterson 4:5.1,5.3,5.4 | needs only a few pages.
degennes 2:5.1 | defines the critical field of a long cylinder and moves on.
tinkham 1:5.1,5.2 | gives the result in its overview and returns to it with BCS theory.
annett 3:5.1,5.4 | adds a clear discussion of the magnetic work term.
fossheim 1:5.1 | gives the short version.
differ: The sign and form of the magnetic work. Some books use $-\mu_0\mathbf M\cdot\mathrm d\mathbf H$, others keep the field energy of empty space in the sample energy. The difference is the same for both phases, so $B_c$ comes out equal.
:::

**Further reading on this topic**

:::books
rose | Chapters 4 and 5 | Thermodynamics with very little mathematics
poole | Chapter 4 | Data and all derivations
:::
