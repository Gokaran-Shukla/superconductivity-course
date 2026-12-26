---
title: "Magnetisation Curves, Anisotropy and Limits"
part: Part IV · Type II Superconductors
focus: ★★☆ Important
time: 6 h
summary: The complete behaviour of an ideal type II superconductor and the real limits of the upper critical field. The reversible magnetisation from zero to the upper field; specific heat in the mixed state; anisotropic and layered superconductors; Josephson and pancake vortices; the orbital limit in clean and dirty metals (WHH); the Pauli spin limit and the Maki parameter; and ways around it. Project - calculate the full WHH curve with spin effects and fit a set of data.
tag: How magnetisation, direction and electron spin shape the phase diagram of a type II material.
first: 1,2,4
---

The two ends of the mixed state are now known. This module fills in the middle, adds the crystal, and asks what finally stops the upper critical field: the orbits of the electrons or their spins.

:::start
plain: Two enemies attack a pair in a strong field. One tries to make the two electrons run in circles. The other tries to turn both spins the same way. Which one wins depends on the material.
can: sketch the magnetisation curve of an ideal type II superconductor
can: use the anisotropy to predict critical fields in any direction
can: estimate the orbital and the spin limit
words: reversible magnetisation, anisotropy, effective mass, pancake vortex, orbital limit, Pauli limit, Maki parameter, irreversibility field
:::

## 13.1 The reversible curve

For a needle along the field with no pinning:

| Range | $-\mu_0M$ | Picture |
|---|---|---|
| $B_a<\Bcone$ | $B_a$ | no flux |
| just above $\Bcone$ | falls steeply | few vortices, weak repulsion |
| $\Bcone\ll B_a\ll\Bctwo$ | $\approx\frac{\Phi_0}{8\pi\lambda^2}\ln\frac{\eta\Bctwo}{B_a}$ | many overlapping vortices (London) |
| near $\Bctwo$ | $\frac{\Bctwo-B_a}{(2\kappa^2-1)\beta_A}$ | Abrikosov lattice |

The third line is widely used: a plot of $M$ against $\ln B$ is a straight line, and its slope gives $\lambda$. The constant $\eta$ is about 1.

:::widget types
:::

:::exercise Penetration depth from the slope
From arrays of applied field `B` and `mu0M` (negative) in the middle range, write `lambda_from_slope(B, mu0M)` using $\mathrm d(\mu_0M)/\mathrm d\ln B=\Phi_0/8\pi\lambda^2$.

```python starter
import numpy as np
from sc import PHI0

def lambda_from_slope(B, mu0M):
    s = np.polyfit(B, mu0M, 1)[0]
    return np.sqrt(PHI0 / (8 * np.pi * s))
```

```python solution
import numpy as np
from sc import PHI0

def lambda_from_slope(B, mu0M):
    s = np.polyfit(np.log(B), mu0M, 1)[0]
    return np.sqrt(PHI0 / (8 * np.pi * s))
```

```python tests
import numpy as np
from sc import PHI0
B = np.geomspace(0.5, 10, 30); lam = 150e-9
M = -PHI0 / (8 * np.pi * lam**2) * np.log(1.2 * 120 / B)
check_close(lambda_from_slope(B, M) * 1e9, 150, "recovers lambda = 150 nm", tol=1e-6)
rng = np.random.default_rng(0)
check_close(lambda_from_slope(B, M + rng.normal(0, 1e-4, 30)) * 1e9, 150, "also with noise", tol=4)
```

**Line by line.**

- The slope is taken against $\ln B$, not $B$. It's positive, because $M$ is negative and rises towards zero.
- $\eta$ and $\Bctwo$ drop out: they shift the line but don't tilt it.
- The formula needs reversible data. Average the up and down branches if the loop is narrow.
:::

## 13.2 Heat in the mixed state

Vortex cores contain nearly normal electrons. So an s-wave superconductor gets a linear specific heat $\gamma(B)T$ even at low temperature, with $\gamma(B)\approx\gamma_nB/\Bctwo$: normal weight in proportion to the number of cores. For a gap with nodes the electrons *outside* the cores contribute more, because their energies are shifted by the current. Then $\gamma(B)\propto\sqrt B$ (Volovik). The two laws are a simple test for the symmetry of the gap, valid when impurities are few and only one band matters.

:::quiz single
In a cuprate the low-temperature specific heat coefficient grows as $\sqrt B$. What does it indicate?
- [ ] A full s-wave gap
- [x] A gap with nodes, where the flow around the vortices creates excitations
- [ ] A type I superconductor
- [ ] A phonon contribution
> The energy shift from the superflow, averaged over the distance between vortices, goes as $\sqrt B$. At nodes any shift creates excitations.
:::

## 13.3 Direction matters

In layered crystals the electrons move easily in the planes ($ab$) and badly between them ($c$). Describe it with an effective mass tensor and the **anisotropy**

$$\gamma=\sqrt{\frac{m_c}{m_{ab}}}=\frac{\xi_{ab}}{\xi_c}=\frac{\lambda_c}{\lambda_{ab}}.$$

The upper critical field depends on the angle $\theta$ from the $c$ axis:

$$\Bctwo(\theta)=\frac{\Bctwo^{\parallel c}}{\sqrt{\cos^2\theta+\gamma^{-2}\sin^2\theta}},\qquad \Bctwo^{\parallel c}=\frac{\Phi_0}{2\pi\xi_{ab}^2},\quad\Bctwo^{\parallel ab}=\frac{\Phi_0}{2\pi\xi_{ab}\xi_c}.$$

$\gamma$ is 1 to 2 in many iron-based compounds, about 5 to 7 in YBCO, and above 100 in Bi₂Sr₂CaCu₂O₈. There $\xi_c$ is shorter than the distance between the layers, and the picture of a continuous vortex line breaks down: a vortex along $c$ becomes a stack of **pancakes**, one in each layer, weakly coupled. A vortex parallel to the layers fits between them without a normal core, as a **Josephson vortex**.

:::exercise Critical field in any direction
Write `bc2_angle(theta_deg, Bc, gamma)` for the formula above, and `gamma_from(Bab, Bc)`.

```python starter
import numpy as np

def bc2_angle(theta_deg, Bc, gamma):
    t = np.radians(theta_deg)
    return Bc * np.cos(t) + gamma * Bc * np.sin(t)

def gamma_from(Bab, Bc):
    return (Bab / Bc) ** 2
```

```python solution
import numpy as np

def bc2_angle(theta_deg, Bc, gamma):
    t = np.radians(theta_deg)
    return Bc / np.sqrt(np.cos(t) ** 2 + np.sin(t) ** 2 / gamma**2)

def gamma_from(Bab, Bc):
    return Bab / Bc
```

```python tests
import numpy as np
check_close(bc2_angle(0, 120, 7), 120, "along c"); check_close(bc2_angle(90, 120, 7), 840, "in the plane", tol=1e-6)
check_close(bc2_angle(45, 1, 100), np.sqrt(2) / np.sqrt(1 + 1e-4), "strong anisotropy: only the c component counts")
check_close(gamma_from(30, 6), 5, "ratio of the two fields")
```

**Line by line.**

- The inverse squares add, as for an ellipse.
- For large $\gamma$ the field is $\Bctwo^{\parallel c}/\cos\theta$ except very near the plane.
- In thin films a sharp cusp at 90° (Tinkham's formula) replaces the rounded ellipse. Comparing the two is a test for two-dimensional behaviour.
:::

:::quiz single
A layered crystal has $\Bctwo=6$ T along $c$ and 30 T in the plane. How are $\xi_{ab}$ and $\xi_c$ related?
- [x] $\xi_{ab}$ is five times longer
- [ ] $\xi_{ab}$ is 25 times longer
- [ ] They are equal
- [ ] $\xi_c$ is five times longer
> $\gamma=\Bctwo^{ab}/\Bctwo^c=\xi_{ab}/\xi_c=5$.
:::

## 13.4 The orbital limit

Near $\Tc$ the field $\Bctwo$ rises linearly. At low temperature it bends. Werthamer, Helfand and Hohenberg (WHH) calculated the curve from the microscopic theory:

$$\Bctwo^{\rm orb}(0)=A\,\Tc\left|\frac{\mathrm d\Bctwo}{\mathrm dT}\right|_{\Tc},\qquad A=0.69\ (\text{dirty}),\ 0.73\ (\text{clean}).$$

In the dirty limit the whole curve solves one equation, with $t=T/\Tc$ and $h$ proportional to the field:

$$\ln\frac1t=\Psi\!\left(\frac12+\frac{\bar h}{2t}\right)-\Psi\!\left(\frac12\right),$$

where $\Psi$ is the digamma function. The same equation describes magnetic impurities (module 21): anything that breaks the symmetry between time-reversed partners acts this way.

:::quiz single
$\Tc=40$ K and the slope of $\Bctwo$ at $\Tc$ is $-2$ T/K. Estimate the orbital limit of a dirty material.
- [ ] 2 T
- [ ] 80 T
- [x] 55 T
- [ ] 28 T
> $0.69\times40\times2=55$ T. The straight line would give 80 T, which is too high.
:::

## 13.5 The spin limit

The two electrons of a singlet pair have opposite spins. A field would like to align them. In a normal metal alignment gains the energy $\frac12\chi_nB^2/\mu_0$. When this exceeds the condensation energy, the pairs break. Clogston and Chandrasekhar found

$$B_P=\frac{\Delta_0}{\sqrt2\,\mu_B}\approx1.86\ \frac{\mathrm T}{\mathrm K}\times\Tc .$$

The ratio of the two limits is the **Maki parameter** $\alpha_M=\sqrt2\,\Bctwo^{\rm orb}/B_P$. If $\alpha_M\ll1$, orbits decide. If it is above 1, spins do.

:::widget limits
:::

The spin limit can be passed in several ways:

- **Spin–orbit scattering** at heavy atoms mixes the spins, so the superconductor keeps some spin susceptibility. This helps Nb₃Sn and NbTi.
- **Strong coupling** raises $\Delta_0/\kB\Tc$.
- **Triplet pairs** have parallel spins and no such limit (UTe₂, UCoGe).
- **Ising pairing** in single layers of NbSe₂ locks the spins out of plane.
- The **FFLO state**: near the limit the pairs take a finite momentum, and the order parameter varies in space. Evidence exists in some layered organic superconductors and in a few others.

:::quiz multi
A superconductor with $\Tc=2$ K stays superconducting up to 30 T. What can you say?
- [x] It exceeds the simple Pauli limit of about 3.7 T
- [x] Triplet pairing is one possible explanation
- [ ] It must have $\kappa<1/\sqrt2$
- [x] Measurements in different directions and of the Knight shift would help to decide
> UTe₂ is such a case, with fields above 30 T for some directions. The Knight shift tells whether the spin susceptibility drops below $\Tc$ (singlet) or not.
:::

## 13.6 The line that matters in practice

For applications $\Bctwo$ isn't the end of the story. Above the **irreversibility field** $B_{\rm irr}(T)$ vortices move freely and any current makes resistance, although the material is still superconducting. In NbTi the two lines are close. In YBCO at 77 K, $\Bctwo$ is perhaps 20 to 30 T, and $B_{\rm irr}$ around 5 to 10 T for a field along $c$. In Bi-2212 at 77 K the usable field is close to zero. Module 15 explains why.

## This module on one page

- Middle range: $-\mu_0M\approx\frac{\Phi_0}{8\pi\lambda^2}\ln(\Bctwo/B)$.
- $\gamma(B)\propto B$ for a full gap, $\propto\sqrt B$ for nodes.
- Anisotropy $\gamma=\xi_{ab}/\xi_c=\lambda_c/\lambda_{ab}$. Inverse squares of $\Bctwo$ add like an ellipse.
- Orbital limit: $0.69\,\Tc|\Bctwo'|$. Spin limit: $1.86\,\Tc$ in tesla per kelvin.
- Usable up to $B_{\rm irr}$, not $\Bctwo$.

| Common mistake | Better |
|---|---|
| Extending the straight line at $\Tc$ down to $T=0$ | Multiply by about 0.7 |
| "Above the Pauli limit means triplet" | Check spin–orbit effects and strong coupling first |
| Quoting one $\Bctwo$ for a layered crystal | Give both directions |

## Challenge questions

**1.** Derive the spin limit from the energies.

:::answer
Condensation energy: $\frac12N(0)\Delta_0^2$ with $N(0)$ states per spin. Polarisation energy of the normal metal: $\frac12\chi B^2/\mu_0=N(0)\mu_B^2B^2$, since the susceptibility is $\chi/\mu_0=2N(0)\mu_B^2$. Setting them equal gives $\mu_BB=\Delta_0/\sqrt2$. With $\Delta_0=1.764\,\kB\Tc$: $B_P=1.764\times1.381\times10^{-23}/(\sqrt2\times9.274\times10^{-24})\,\Tc=1.857\,\Tc$.
:::

**2.** Why is the orbital limit higher in dirty samples while $\Tc$ is unchanged?

:::answer
Disorder makes the electrons diffuse, so a pair of given lifetime covers a smaller distance, $\xi\sim\sqrt{\xi_0\ell}$. A smaller pair encloses less flux at a given field and is disturbed less. $\Tc$ is protected because time-reversed partners exist in a disordered metal too.
:::

## Plan your project: the WHH curve

Solve the dirty-limit equation for $\Bctwo(T)$, check the number 0.69, add the spin effect (Maki parameter $\alpha$, no spin–orbit scattering), and fit synthetic data to recover the slope and $\alpha$.

**Plan before you code.** With spins and no spin–orbit scattering the equation becomes $\ln\frac1t=\operatorname{Re}\Psi\!\left(\frac12+\frac{(1+i\alpha)\bar h}{2t}\right)-\Psi\!\left(\frac12\right)$. Instead of the digamma function use its sum: $\operatorname{Re}\sum_{n\ge0}\left[\frac1{n+1/2}-\frac1{n+1/2+z}\right]$. The unit of $\bar h$ is fixed by the slope at $t=1$, where $\bar h\approx\frac{4}{\pi^2}(1-t)$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

n = np.arange(200000) + 0.5

def rhs(z):                                     # Re[Psi(1/2 + z) - Psi(1/2)], with the tail of the sum
    s = np.sum((1 / n - 1 / (n + z)).real)
    return s + (np.log((n[-1] + 0.5 + z) / (n[-1] + 0.5))).real

def hbar(t, alpha=0.0):                         # solve by bisection
    lo, hi = 0.0, 2.0
    for _ in range(50):
        mid = (lo + hi) / 2
        if rhs((1 + 1j * alpha) * mid / (2 * t)) < -np.log(t):
            lo = mid
        else:
            hi = mid
    return lo

slope = (0 - hbar(0.99)) / 0.01                 # d h / d t at Tc
print("slope of h at Tc:", round(-slope, 4), " (4/pi^2 =", round(4 / np.pi**2, 4), ")")
print("Bc2(0) / (Tc |slope|) =", round(hbar(0.01) / (4 / np.pi**2), 4))
print("  t    alpha=0   alpha=1   alpha=3     (all in units of Tc |dBc2/dT|)")
for t in (0.1, 0.3, 0.5, 0.7, 0.9):
    print(f"{t:.1f}  " + "  ".join(f"{hbar(t, a) / (4/np.pi**2):7.4f} " for a in (0, 1, 3)))

# fit: hidden truth Tc = 15 K, slope 4 T/K, alpha = 1.3
rng = np.random.default_rng(2)
Tc, T = 15.0, np.linspace(2, 14.5, 14)
unit = 4 / np.pi**2
data = np.array([4.0 * Tc * hbar(x / Tc, 1.3) / unit for x in T]) * (1 + rng.normal(0, 0.01, T.size))
best = min((sum((data - s * m) ** 2), s, a)
           for a in np.arange(0, 3.01, 0.1)
           for m in [np.array([Tc * hbar(x / Tc, a) / unit for x in T])]
           for s in [np.sum(data * m) / np.sum(m * m)])
print(f"fit: slope {best[1]:.2f} T/K, alpha = {best[2]:.1f}   (truth 4.00 and 1.3)")
```

The program prints:

```text
slope of h at Tc: 0.4047  (4/pi^2 = 0.4053 )
Bc2(0) / (Tc |slope|) = 0.6925
  t    alpha=0   alpha=1   alpha=3     (all in units of Tc |dBc2/dT|)
0.1   0.6787    0.4890    0.2227 
0.3   0.5886    0.4593    0.2335 
0.5   0.4505    0.3796    0.2186 
0.7   0.2841    0.2566    0.1706 
0.9   0.0984    0.0951    0.0782 
fit: slope 4.00 T/K, alpha = 1.3   (truth 4.00 and 1.3)
```

**Line by line.**

- `rhs` sums the digamma series. The logarithm adds what lies beyond the last term, so no special-function library is needed.
- $h$ grows with $-\ln t$, so bisection is safe.
- The number 0.69 is the famous WHH factor. The slope test $4/\pi^2$ checks the unit.
- With $\alpha>0$ the spins pull the curve down at low temperature but leave the slope at $\Tc$ untouched. This is why extrapolating from $\Tc$ can badly overestimate $\Bctwo(0)$.
- For each $\alpha$ the best slope follows from linear least squares, so only one parameter needs scanning. Data at low temperature are essential to fix $\alpha$.
:::

**Going further.** Add the spin–orbit parameter $\lambda_{so}$ of WHH and see how it restores the orbital limit.

## The research frontier

Fields up to 100 T in pulsed magnets map the upper critical field of cuprates, iron-based compounds, nickelates and hydrides. In thin-film nickelates and in LaH₁₀ the extrapolated values exceed 100 T. For moiré graphene, with a $\Tc$ of 1 to 3 K, violations of the spin limit in a parallel field are among the arguments for unusual pairing.

**Read next.** Module 14: how pinning turns the mixed state into something useful.

## Ten books, one chapter

:::merge
all: The mixed state is described by λ, ξ and direction. Orbits and spins limit it at high field.
tinkham 5:13.1; 9:13.3,13.6 | treats intermediate fields and then the layered materials in depth.
degennes 3:13.1; 8:13.4 | shows that field and magnetic impurities enter the theory in the same way.
ketterson 11:13.3; 17:13.3; 41:13.5 | has separate chapters for anisotropy, layers and spin effects.
poole 9:13.1,13.3; 12:13.4,13.5 | devotes a chapter to the upper critical field with scattering.
fossheim 8:13.3,13.6 | discusses pancakes and the irreversibility line.
rose 12:13.1,13.2 | describes the magnetisation and specific heat of the ideal case.
differ: Two scales are called "Pauli limit": the one with 1.86 T/K for weak coupling, and the measured gap divided by √2 μ_B. Quote which one you use.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 9 | Anisotropy and layered superconductors
poole | Chapter 12 | The upper critical field with all kinds of scattering
:::
