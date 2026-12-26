---
title: "The Meissner Effect"
part: Part I · Foundations
focus: ★★★ Core
time: 7 h
summary: The property that defines a superconductor. A perfect conductor compared with a superconductor; the expulsion of field; the meaning of B, H and M inside a superconductor; surface currents; samples of real shape and the demagnetising factor; field-cooled and zero-field-cooled measurements; forces and levitation. Project - the field around a superconducting sphere, solved on a grid and compared with the exact answer.
tag: A superconductor pushes magnetic field out, whatever its history. This is more than zero resistance.
first: 1,2,3,6
---

In 1933 Walther Meissner and Robert Ochsenfeld cooled tin and lead cylinders in a magnetic field and measured the field outside. When the metal became superconducting, the field around it changed: the flux that had been inside was pushed out. Nobody had expected that. It turned superconductivity from a curiosity of conduction into a new state of matter.

:::start
plain: A perfect conductor is stubborn: it keeps whatever magnetic field it had when it became perfect. A superconductor isn't stubborn but strict: it always throws the field out, whether the field came before or after the cooling.
can: tell a perfect conductor from a superconductor by one experiment
can: use B, H and M correctly in a superconductor
can: explain levitation and the field at the edge of a sphere
words: Meissner effect, perfect diamagnetism, magnetisation, susceptibility, demagnetising factor, surface current, zero-field cooling, field cooling
:::

## 2.1 What a perfect conductor would do

Suppose a material had zero resistance and nothing else. Inside it $E=0$, otherwise the current would grow without limit. Faraday's law then says

$$\frac{\partial\mathbf B}{\partial t}=-\nabla\times\mathbf E=0 .$$

The field inside **can't change**. If the material was cooled in zero field, it stays at zero when a field is switched on. If it was cooled in a field, the field stays inside, even when the magnet is removed. The final state depends on the *order* of the steps.

A real superconductor gives $B=0$ in both orders.

:::widget meissner
:::

This matters for more than magnetism. If the final state depended on history, it could not be an equilibrium state, and thermodynamics could not be applied. Because the result is always the same, the superconducting state is a true **phase**, like ice, with a free energy of its own. Module 5 makes full use of this.

:::quiz single
Which experiment separates a superconductor from an ideal perfect conductor?
- [ ] Measure the resistance below $\Tc$
- [ ] Cool without a field, then apply a field and check that $B=0$ inside
- [x] Cool in a field and check whether the field is expelled
- [ ] Start a persistent current in a ring
> The other three have the same outcome for both. Only expulsion on cooling *in* the field shows the Meissner effect.
:::

## 2.2 B, H and M

Three field quantities appear, and mixing them up is the most common error in the subject. In SI units

$$\mathbf B=\mu_0(\mathbf H+\mathbf M).$$

$\mathbf B$ is the total average field, $\mathbf M$ is the magnetic moment per volume, and $\mathbf H$ is a helper whose sources are the currents in your magnet coils. For a long needle parallel to the field, $H$ inside equals the applied $H$.

There are two honest ways to describe the same superconductor:

1. **Screening currents.** The body carries real currents at its surface, and there is no magnetisation. Then $B=0$ inside because the currents cancel the applied field.
2. **Magnetisation.** Forget the currents and say the body has $\mathbf M=-\mathbf H$, so that $\mathbf B=0$. The **susceptibility** is $\chi=M/H=-1$, the most negative value possible: **perfect diamagnetism**.

They give the same field outside. Books switch between them, so check which one is in use. This course quotes fields in tesla: "a critical field of 80 mT" means $\Bc=\mu_0H_{\rm c}=80$ mT.

:::quiz multi
A long needle of lead is in a parallel field of 50 mT at 1 K. Which statements hold deep inside?
- [x] $B=0$
- [x] $\mu_0H=50$ mT
- [x] $\mu_0M=-50$ mT
- [ ] $\chi=0$
> For a long needle along the field, $H$ inside is the applied $H$. $B=0$ needs $M=-H$, so $\chi=-1$. An ordinary diamagnet such as copper has $\chi\approx-10^{-5}$.
:::

## 2.3 Surface currents

Where the field drops from $B_a$ outside to 0 inside, Ampère's law asks for a current at the surface. Per metre of length,

$$K=\frac{B_a}{\mu_0}.$$

In a field of 10 mT that is 8000 A for each metre of the needle. If the current flowed in a mathematically thin sheet, its density would be infinite. In reality it occupies a layer of thickness $\lambda$, the **penetration depth**, usually 30 to 300 nm. Module 3 derives it. The density is then about $B_a/\mu_0\lambda\approx10^{11}$ A/m² at 10 mT, a huge value that explains why there is a critical current.

At a superconducting surface in the Meissner state **the field is parallel to the surface**. No line can enter, because lines of $B$ never end and none may pass inside.

:::quiz single
The field just outside a flat superconducting surface in the Meissner state points
- [x] along the surface
- [ ] away from the surface at 45°
- [ ] in a random direction
- [ ] straight into the surface
> No line may enter, so the normal component is zero. The jump of the parallel component is carried by the surface current $K=B/\mu_0$.
:::

## 2.4 Shape matters: the demagnetising factor

A needle along the field hardly disturbs it. A sphere does: the field lines must go around, so they crowd together at the equator. For an ellipsoid, and only for an ellipsoid, the field inside is uniform, and

$$H_{\rm in}=H_a-N M ,\qquad\text{so in the Meissner state } H_{\rm in}=\frac{H_a}{1-N},\quad M=-\frac{H_a}{1-N}.$$

The **demagnetising factor** $N$ depends only on the shape and direction:

| Shape and direction | $N$ |
|---|---|
| Long needle along the field | 0 |
| Sphere | 1/3 |
| Long cylinder across the field | 1/2 |
| Wide thin plate across the field | near 1 |

The three factors along the axes of an ellipsoid always add up to 1. The field at the equator is $B_a/(1-N)$: 1.5 times the applied field for a sphere, twice for a cylinder across the field. So the equator is where superconductivity gives way first. This is the origin of the **intermediate state** (module 6).

For a disc with radius $R$ much larger than its thickness $d$, the field at the rim is enhanced by roughly $\sqrt{R/d}$, and $N\approx1-\pi d/4R$ for an oblate ellipsoid of that ratio of axes. A thin film in a perpendicular field is therefore an extreme case.

:::quiz single
A superconducting sphere sits in a uniform field of 30 mT. What is the field right at its equator?
- [ ] 0
- [ ] 30 mT
- [x] 45 mT
- [ ] 90 mT
> $N=1/3$, so the equatorial field is $30/(1-1/3)=45$ mT. At the poles it's zero.
:::

:::exercise Correct a measured susceptibility
A magnetometer gives the moment $m$ of a sample with volume $V$ in the applied field $B_a$. The *apparent* susceptibility is $\chi_a=\mu_0 m/(VB_a)$. Because the field inside differs from the applied one, the true value is $\chi=\chi_a/(1-N\chi_a)$. Write `true_chi(m, V, Ba, N)`.

```python starter
import numpy as np
MU0 = 4e-7 * np.pi

def true_chi(m, V, Ba, N):
    return MU0 * m / (V * Ba)
```

```python solution
import numpy as np
MU0 = 4e-7 * np.pi

def true_chi(m, V, Ba, N):
    chi_a = MU0 * m / (V * Ba)
    return chi_a / (1 - N * chi_a)
```

```python tests
import numpy as np
mu0 = 4e-7 * np.pi
V, Ba = 1e-9, 2e-3
m = -1.5 * V * Ba / mu0
check_close(true_chi(m, V, Ba, 1/3), -1, "a full Meissner sphere: apparent -1.5, true -1")
check_close(true_chi(-V * Ba / mu0, V, Ba, 0), -1, "a needle needs no correction")
check_close(true_chi(-0.5 * V * Ba / mu0, V, Ba, 0.9), -0.5 / 1.45, "a plate with half the signal")
```

**Line by line.**

- $M=\chi H_{\rm in}$ and $H_{\rm in}=H_a-NM$. Solve for $M/H_a=\chi/(1+N\chi)$, and turn it around to get $\chi$ from $\chi_a$.
- An apparent $\chi_a$ below $-1$ is no miracle. It's the shape. Papers that report "150 % superconducting volume" forgot this step.
:::

## 2.5 Field-cooled and zero-field-cooled measurements

A magnetometer run usually has two parts:

- **ZFC**: cool without a field, switch on a small field, measure while warming. This shows **screening**: closed superconducting paths keep the field out. A thin shell or a network of filaments around a normal core gives the same signal as a solid body.
- **FC**: cool in the field and measure. This shows real **expulsion**. In type II materials with strong pinning much of the flux gets stuck, so the FC signal can be only a few per cent even in a perfect bulk superconductor.

So a large ZFC signal doesn't prove bulk superconductivity, and a small FC signal doesn't disprove it. The specific heat jump (module 5) is the cleanest proof that the whole volume takes part.

:::quiz multi
A new compound shows a ZFC signal of $-0.9$ and an FC signal of $-0.05$, after the shape correction. What may you conclude?
- [x] Currents screen most of the volume
- [ ] Only 5 % of the volume is superconducting
- [x] Flux may be pinned during field cooling
- [x] A specific-heat measurement would help to show bulk superconductivity
> Screening of 90 % is certain. The small FC value can come from pinning. Whether the inside is superconducting stays open until a bulk probe answers it.
:::

## 2.6 Forces and levitation

Keeping a field $B$ out of a volume costs the magnetic energy $B^2/2\mu_0$ per cubic metre. So a superconductor is pushed towards weaker field, and a surface with field $B$ along it feels the **magnetic pressure**

$$p=\frac{B^2}{2\mu_0}.$$

At 0.1 T that is 4 kPa, enough to carry a layer of rock about 15 cm thick. At 1 T it is 400 kPa, four atmospheres.

A magnet above a flat superconductor acts as if a mirror image of itself were below the surface. For a small magnet with moment $m$ at height $h$, magnetised horizontally, the force is

$$F=\frac{3\mu_0m^2}{64\pi h^4},$$

and twice that if it is magnetised vertically. The height settles where $F$ equals the weight. In a type I superconductor the magnet slides around freely. The famous stable levitation, even hanging *below* the superconductor, needs a type II material whose vortices are pinned (module 14).

:::exercise How high does the magnet float?
Write `height(m, mass)` for a small magnet with horizontal moment `m` (A m²) and mass `mass` (kg) above a wide flat type I superconductor. Balance the force above with the weight, $g=9.81$ m/s².

```python starter
import numpy as np
MU0 = 4e-7 * np.pi

def height(m, mass):
    return (3 * MU0 * m**2 / (64 * np.pi * mass)) ** 0.5
```

```python solution
import numpy as np
MU0 = 4e-7 * np.pi

def height(m, mass):
    return (3 * MU0 * m**2 / (64 * np.pi * mass * 9.81)) ** 0.25
```

```python tests
import numpy as np
mu0 = 4e-7 * np.pi
M, rho = 1.0e6, 7500.0                       # a strong NdFeB magnet
V = (3e-3) ** 3
h = height(M * V, rho * V)
check_close(3 * mu0 * (M * V) ** 2 / (64 * np.pi * h**4), rho * V * 9.81, "the force carries the weight", tol=1e-9)
check_close(h * 1e3, 9.11, "a 3 mm cube floats at about 9 mm", tol=0.05)
check_close(height(2 * M * V, rho * V) / h, 2 ** 0.5, "twice the moment: sqrt(2) times the height")
```

**Line by line.**

- Setting $3\mu_0m^2/64\pi h^4=Mg$ and solving for $h$ gives a fourth root.
- The height grows only slowly with the strength of the magnet, because the force falls as $1/h^4$.
- Check the field at the surface as well: near the magnet it must stay below $\Bc$, or the superconductor turns normal there.
:::

:::quiz single
A magnet floats over a flat type I superconductor and can be pushed sideways without resistance. What changes over a pinned type II superconductor?
- [x] It is held in place sideways as well, and may even hang below
- [ ] Nothing
- [ ] It floats higher and spins faster
- [ ] It no longer floats
> Pinned vortices remember the position of the magnet. Moving it means dragging vortices over pins.
:::

## This module on one page

- Zero resistance freezes the flux. The Meissner effect removes it. Only the second makes superconductivity a phase.
- Inside: $B=0$, $M=-H$, $\chi=-1$. The currents flow in a layer of thickness $\lambda$.
- The field at the equator is $B_a/(1-N)$.
- ZFC shows screening, FC shows expulsion.
- Magnetic pressure is $B^2/2\mu_0$.

| Common mistake | Better |
|---|---|
| "$H=0$ inside a superconductor" | $B=0$. $H$ is not zero |
| "The Meissner effect follows from $R=0$" | $R=0$ gives only $\partial B/\partial t=0$ |
| "$\chi=-1.4$, better than perfect" | Correct for the shape |

## Challenge questions

**1.** Explain without formulas why the demagnetising factor of a thin plate across the field is close to 1.

:::answer
The field lines must go around the whole plate. Near its centre the plate acts like an infinite wall. The surface currents, spread over the plate, must cancel the entire applied field inside, and for a very flat body the magnetisation needed for this grows without limit. $1/(1-N)$ large means $N\to1$.
:::

**2.** A hollow superconducting cylinder is cooled in an axial field. Where does the flux go?

:::answer
From the *wall* it is expelled, partly outward and partly into the hole. The flux in the hole is then kept by a persistent current on the inner surface, and it stays after the outer field is removed. Expulsion works in the material, not in the hole. Module 10 shows that the trapped amount is a whole number of flux quanta.
:::

**3.** Someone claims a room-temperature superconductor because a sample tilts and partly floats over a magnet. What else could do this?

:::answer
Any strong diamagnet, such as pyrolytic graphite, floats over strong magnets. A ferromagnetic impurity can make a flake stand up on one edge. This is what happened with LK-99 in 2023. Ask for zero resistance, a susceptibility near $-1$ with the shape correction, FC and ZFC curves, and a specific-heat anomaly.
:::

## Plan your project: the field around a sphere

Solve for the magnetic field around a superconducting sphere in a uniform field. Outside there are no currents, so $\mathbf B=-\nabla\phi$ with $\nabla^2\phi=0$. On the sphere the normal component is zero. Compare with the exact solution $\phi=-B_a\left(r+\frac{R^3}{2r^2}\right)\cos\theta$, which gives $B_\theta=\frac32B_a\sin\theta$ on the surface.

**Plan before you code.** Use the symmetry: write $\phi=f(r)\cos\theta$. The equation for $f$ is $r^2f''+2rf'-2f=0$, an ordinary boundary value problem. Finite differences give a tridiagonal system.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

def solve(n, rmax=30.0):
    """phi = f(r) cos(theta) outside a sphere of radius 1 in a unit field; f'(1) = 0, f = -r far away."""
    s = np.linspace(0, np.log(rmax), n)          # s = ln r gives fine steps near the sphere
    h, r = s[1] - s[0], np.exp(s)
    A, b = np.zeros((n, n)), np.zeros(n)
    for i in range(1, n - 1):                    # in s: f'' + f' - 2 f = 0
        A[i, i - 1] = 1 / h**2 - 1 / (2 * h)
        A[i, i] = -2 / h**2 - 2
        A[i, i + 1] = 1 / h**2 + 1 / (2 * h)
    A[0, :3] = [-3, 4, -1]                       # one-sided derivative at the surface = 0
    A[-1, -1], b[-1] = 1, -(rmax + 1 / (2 * rmax**2))
    return r, np.linalg.solve(A, b)

print("   n    equator field    error")
for n in (50, 100, 200, 400):
    r, f = solve(n)
    print(f"{n:4d}   {-f[0]:12.6f}   {abs(-f[0]-1.5):.1e}")
r, f = solve(400)
exact = -(r + 1 / (2 * r**2))
print("largest relative error of the potential:", f"{np.max(abs(f/exact-1)):.1e}")
print("first normal at the equator when Ba/Bc =", round(1 / -f[0], 4))
```

The program prints:

```text
   n    equator field    error
  50       1.503913   3.9e-03
 100       1.500999   1.0e-03
 200       1.500253   2.5e-04
 400       1.500064   6.4e-05
largest relative error of the potential: 4.2e-05
first normal at the equator when Ba/Bc = 0.6666
```

**Line by line.**

- With $s=\ln r$ the radial equation has constant coefficients, and the grid is fine where the field changes fast.
- Row 0 sets the radial derivative to zero with a second-order one-sided formula: no flux enters the sphere.
- On the surface $B_\theta=-\frac1r\partial_\theta\phi=f(1)\sin\theta$, up to the sign of the direction. Its size is $|f(1)|$.
- The error falls by a factor of 4 when the grid is doubled, as it should for a second-order method.
- The last line is a preview of module 6: a type I sphere starts to let flux in at $B_a=\frac23\Bc$, because the equator already feels $\Bc$ there.
:::

**Going further.** Replace the sphere by an ellipsoid with axis ratio $c/a$ and find $N(c/a)$ numerically. Check that the three factors sum to 1.

## The research frontier

Diamond-anvil cells now carry sensors inside the pressure chamber: nitrogen-vacancy centres in diamond image the field around samples a few micrometres wide. They were used to see the Meissner effect in cerium hydride at over a million atmospheres. The question behind such work is the one of this module: does the field really leave?

**Read next.** Module 3: how deep the field goes, and what equation it obeys.

## Ten books, one chapter

:::merge
all: Expulsion of the field, not zero resistance, defines the superconducting phase.
tinkham 1:2.1; 2:2.4 | states perfect diamagnetism as the second hallmark and gives the demagnetising argument for a sphere.
rose 2:2.1,2.2,2.3 | compares a perfect conductor and a superconductor step by step, with an appendix on B and H.
poole 2:2.5; 5:2.2,2.4,2.5 | has the most complete treatment of shapes, shells and field-cooled data.
degennes 1:2.1 | derives the effect from an energy argument in a few lines.
annett 3:2.1,2.2 | explains why expulsion means a thermodynamic phase.
mangin 1:2.1,2.2 | introduces both descriptions, by currents and by magnetisation.
differ: Older books use Gaussian units, where $B=H+4\pi M$ and perfect diamagnetism is $\chi=-1/4\pi$. There the demagnetising factor may run from 0 to $4\pi$.
:::

**Further reading on this topic**

:::books
rose | Chapter 2 and Appendix A | The clearest discussion of B and H in superconductors
poole | Chapter 5 | Susceptibility, demagnetisation and what magnetometers measure
:::
