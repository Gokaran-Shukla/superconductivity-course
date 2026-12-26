---
title: "Unconventional Superconductors"
part: Part VII · Materials and Unconventional Superconductors
focus: ★★★ Core
time: 8 h
summary: Superconductors whose order parameter breaks more than one symmetry, or whose pairs aren't bound by phonons. Classifying gaps by symmetry; the cuprates, their phase diagram and d-wave pairs; the experiments that proved the sign change; iron-based superconductors and s± pairing; nickelates; heavy fermions and triplet candidates; topological superconductors; charge order and kagome metals; and pairing by spin fluctuations. Project - pairing symmetry from a repulsive interaction on a square lattice.
tag: Gaps with nodes, gaps that change sign, and what they say about the glue.
first: 1,2,3,4
---

In 1986 Georg Bednorz and Karl Alex Müller found superconductivity at 30 K in an oxide that is an insulator without doping. Within a year YBa₂Cu₃O₇ reached 92 K, above liquid nitrogen. Forty years later we know precisely *what* the superconducting state of these compounds is, and still argue about *why* it forms.

:::start
plain: In ordinary superconductors all couples dance the same step. In the cuprates the step depends on the direction: couples along the bonds and across them move in opposite sense, and along the diagonals nobody dances at all.
can: classify a gap by its symmetry
can: explain how the d-wave state was proved
can: tell the main families apart
words: unconventional superconductor, d-wave pairing, gap node, cuprate, pseudogap, iron-based superconductor, nickelate, spin fluctuation, spin-triplet pairing, topological superconductor
:::

## 29.1 Symmetry

The gap $\Delta(\mathbf k)$ must be even for singlets and odd for triplets. In a crystal it also belongs to one of the irreducible representations of the point group. For a square lattice the common singlet cases are:

| Name | Basis function | Nodes |
|---|---|---|
| $s$ ($A_{1g}$) | $1$ or $\cos k_x+\cos k_y$ | none required |
| $d_{x^2-y^2}$ ($B_{1g}$) | $\cos k_x-\cos k_y$ | on the diagonals |
| $d_{xy}$ ($B_{2g}$) | $\sin k_x\sin k_y$ | on the axes |

A superconductor is called **unconventional** if $\Delta$ has lower symmetry than the crystal, so that its average over the Fermi surface vanishes. (Many authors also use the word for any non-phonon mechanism.) Two components with a phase shift, such as $p_x+ip_y$ or $d+id$, break time-reversal symmetry too.

Consequences of nodes: power laws instead of exponentials ($c\propto T^2$, $\Delta\lambda\propto T$), a V-shaped density of states, sensitivity to all impurities.

:::widget sym
:::

:::quiz multi
Which observations are natural for a clean d-wave superconductor?
- [x] $\lambda(T)-\lambda(0)\propto T$ at low temperature
- [x] A V-shaped tunnelling spectrum
- [ ] A Hebel–Slichter peak in nuclear relaxation
- [x] $\Tc$ falls when non-magnetic zinc is added
> The coherence peak needs a large, uniform density of states at the gap edge and a coherence factor that doesn't average out. Both are missing.
:::

## 29.2 Cuprates

The common part is the **CuO₂ plane**. Without doping, strong repulsion between electrons on the same copper atom makes it an antiferromagnetic insulator, although band theory says metal (a Mott, or charge-transfer, insulator). Take electrons out (holes in):

- 0 to 5 %: antiferromagnet, then disorder.
- 5 to 27 %: superconductor with a dome, highest at 16 %.
- Below optimal doping: the **pseudogap**, a loss of states near the edges of the zone, starting far above $\Tc$, with charge order in part of the range.
- Near the top: the **strange metal**, resistivity linear in $T$ up to high temperature.
- Overdoped: a more and more ordinary metal.

$\Tc$ increases with the number of neighbouring planes up to three. The record at normal pressure was 133 to 134 K in HgBa₂Ca₂Cu₃O$_{8+\delta}$ from 1993 on. In March 2026 L. Deng, C.-W. Chu and co-workers reported **151 K** at normal pressure in the same compound after releasing a high pressure quickly at 4 K. The state is metastable and must be kept cold. Under pressure the material had reached about 164 K long before.

The coherence length is 1 to 2 nm in the plane and 0.2 to 0.3 nm across it, so fluctuations are strong and grain boundaries act as weak links.

## 29.3 How the d-wave state was proved

By 1993 several experiments pointed to nodes: linear $\lambda(T)$ (Hardy and Bonn), ARPES with no gap on the diagonal, $\sqrt B$ in the specific heat. But a very uneven $s$ gap looks similar. The question was the **sign**. Two experiments answered it:

- **Corner SQUID** (Wollman, Van Harlingen and others 1993). A lead film connects two faces of a YBCO crystal at right angles. With a sign change the pattern is shifted by half a flux quantum: a minimum at zero field.
- **Tricrystal ring** (Tsuei, Kirtley and others 1994). A film grown on three crystals with chosen angles forms a ring with an odd number of sign changes. In its ground state it holds **half a flux quantum**. A scanning SQUID saw exactly $\Phi_0/2$.

:::exercise Count the signs in a ring
Each contact between grains with angles $\theta_1,\theta_2$ (of the crystal axis relative to the normal of the boundary) carries $I_c\propto\cos2\theta_1\cos2\theta_2$. A ring with an odd number of negative contacts is frustrated and holds $\Phi_0/2$. Write `half_flux(contacts)` for a list of angle pairs in degrees.

```python starter
import numpy as np

def half_flux(contacts):
    return any(np.cos(np.radians(2 * a)) < 0 for a, b in contacts)
```

```python solution
import numpy as np

def half_flux(contacts):
    neg = 0
    for a, b in contacts:
        if np.cos(np.radians(2 * a)) * np.cos(np.radians(2 * b)) < 0:
            neg += 1
    return neg % 2 == 1
```

```python tests
check(half_flux([(0, 0), (0, 90)]), "corner geometry: one contact on a, one on b")
check(not half_flux([(0, 0), (0, 0)]), "both contacts on the same face")
check(not half_flux([(60, 0), (0, 70)]), "two sign changes cancel")
check(half_flux([(73, 0), (30, 15), (10, 20)]), "three boundaries, one of them negative")
```

**Line by line.**

- The sign of one grain can be redefined, which flips *two* contacts of the ring. So only the parity of the number of negative contacts has a meaning.
- An extended $s$ gap that keeps its sign can never give an odd number.
:::

:::quiz single
What does half a flux quantum in a tricrystal ring prove?
- [x] That the order parameter changes sign around the Fermi surface
- [ ] That the ring is normal
- [ ] That the gap is large
- [ ] That pairs have charge $4e$
> An uneven gap without a sign change can't produce it. This settled the d-wave question.
:::

## 29.4 Glue from repulsion

Near antiferromagnetism electrons exchange **spin fluctuations**. The interaction in the singlet channel is repulsive and peaked at $\mathbf Q=(\pi,\pi)$:

$$V(\mathbf q)\approx U+\frac32U^2\chi_s(\mathbf q)>0 .$$

The gap equation $\Delta_k=-\sum_{k'}V_{kk'}\frac{\Delta_{k'}}{2E_{k'}}$ has a solution with a positive interaction if $\Delta_{k+Q}=-\Delta_k$. On the cuprate Fermi surface $d_{x^2-y^2}$ does precisely that. In real space, $V$ is repulsive on the same site and *attractive* on neighbouring sites: the $d$-wave pair avoids double occupation and uses the neighbours. The spin picture explains the symmetry very naturally. Whether it gives the whole story, together with the pseudogap and the strange metal, is open. The Hubbard and $t$–$J$ models show $d$-wave pairing numerically, in close competition with stripes.

:::quiz single
How can a repulsive interaction bind pairs?
- [x] If the gap has opposite sign at points connected by the strongest repulsion
- [ ] If it is weak enough
- [ ] It can't
- [ ] If the electrons are at rest
> The minus sign in the gap equation is then cancelled by the sign change of the gap.
:::

## 29.5 Iron-based superconductors and nickelates

**Iron.** Since 2008 (H. Hosono's group) many families: LaFeAsO (up to 55 K with other rare earths), BaFe₂As₂ (38 K), FeSe (8 K, 37 K under pressure, and 65 K or so by some probes as a single layer on SrTiO₃). They are multi-band *metals* with small hole pockets at Γ and electron pockets at the zone corner, next to a striped antiferromagnet and to **nematic** order. The leading candidate is $s_\pm$: a full gap on each pocket with opposite signs between hole and electron pockets, as in the exercise of module 16. A neutron resonance and quasiparticle interference support it. The picture isn't the same for all compounds, and those with only electron pockets are a puzzle. $\Bctwo$ is very high and the anisotropy small, which makes them interesting for magnets.

**Nickel.** Nickelates with nickel close to Cu²⁺ were sought for 30 years. (Nd,Sr)NiO₂ films with 9 to 15 K came in 2019 (H. Hwang's group). In 2023 La₃Ni₂O₇ showed signs of superconductivity near 80 K under more than 14 GPa, and since late 2024 strained films of it superconduct at normal pressure above 40 K. In March 2026 films of (La,Pr)₃Ni₂O₇ with an onset of 63 K and zero resistance at 37 K were published, and pressurised crystals reach up to 96 K. The bilayer structure and the strong bond between the two layers are essential. Whether the gap is $s_\pm$ or $d$ is being tested.

:::quiz single
A film has an "onset $\Tc$ of 63 K and zero resistance at 37 K". What does the wide transition suggest?
- [ ] It isn't a superconductor
- [x] An uneven film, vortex motion or two-dimensional fluctuations between the two temperatures
- [ ] Two different kinds of pairs
- [ ] A measurement error of 26 K
> In thin films both material variation and BKT physics broaden the transition. Mutual-inductance measurements show at what temperature screening sets in.
:::

## 29.6 Heavy fermions, triplets, topology

- **Heavy fermions** (CeCu₂Si₂ 1979, CeCoIn₅ 2.3 K, UPt₃). Electrons with masses of 100 to 1000 $m_e$ pair, next to magnetism. UPt₃ has three superconducting phases: a multi-component order parameter.
- **Sr₂RuO₄** (1.5 K, 1994) was the model of a chiral p-wave triplet for 25 years. In 2019 a careful repetition of the Knight-shift measurement showed a drop below $\Tc$: singlet-like. Its true symmetry is still open.
- **UTe₂** (up to 2.1 K) is the strongest triplet candidate today, with fields above 60 T for some directions.
- **Topological superconductors** have protected states at edges and vortices. In 1D (Kitaev's chain) and in 2D chiral p-wave states these are **Majorana** modes. Artificial structures and Fe(Te,Se) are explored.
- **Kagome metals** AV₃Sb₅ (0.9 to 2.5 K) combine charge order, a van Hove singularity near the Fermi level and superconductivity. The gap appears to be full but uneven, and signs of broken time-reversal symmetry in the charge-ordered state are debated.
- **Twisted graphene** (1 to 3 K at the magic angle, 2018) superconducts at tiny electron density in flat bands, with signs of nodes.

:::exercise Nodes from a power law
At low temperature a line of nodes gives $c_e\propto T^2$, point nodes $T^3$, and a full gap an exponential. Write `node_type(t, c)` for reduced temperatures below 0.25. Fit the slope on a log-log scale and return `"line"` for a power between 1.5 and 2.5, `"point"` for 2.5 to 3.5 and `"none"` above 3.5.

```python starter
import numpy as np

def node_type(t, c):
    p = np.polyfit(t, c, 1)[0]
    return "line" if p < 2.5 else "point"
```

```python solution
import numpy as np

def node_type(t, c):
    p = np.polyfit(np.log(t), np.log(c), 1)[0]
    if p > 3.5:
        return "none"
    return "point" if p > 2.5 else "line"
```

```python tests
import numpy as np
t = np.linspace(0.08, 0.25, 30)
check(node_type(t, 3 * t**2) == "line", "d-wave"); check(node_type(t, 9 * t**3) == "point", "point nodes")
check(node_type(t, 1.34 * (1.764 / t) ** 1.5 * np.exp(-1.764 / t) ) == "none", "s-wave")
```

**Line by line.**

- Density of states: line nodes in 3D give $N(E)\propto E$, point nodes $\propto E^2$. One more power comes from the thermal average.
- In reality phonons ($T^3$) and nuclear Schottky terms must be subtracted first, and impurities add a linear term. Use several probes.
:::

## This module on one page

- Unconventional: the average of the gap vanishes by symmetry.
- Cuprates: doped Mott insulators with $d_{x^2-y^2}$ pairs, proved by half flux quanta.
- Repulsion binds if the gap changes sign between points connected by $\mathbf Q$.
- Iron: $s_\pm$ in many compounds. Nickelates: the youngest family, up to 63 K onset at normal pressure in films.
- Triplet and topological states: few candidates, each needing several tests.

| Common mistake | Better |
|---|---|
| "Nodes prove d-wave" | Nodes may be accidental. The sign needs a phase-sensitive test |
| "The mechanism of the cuprates is known/unknown" | Symmetry: known. Mechanism: leading ideas, no consensus |

## Challenge questions

**1.** Why can't a phonon mechanism easily give $d_{x^2-y^2}$?

:::answer
Phonon exchange is attractive for most momentum transfers, which favours a gap of one sign. If the interaction is peaked at *small* momentum transfer, each part of the Fermi surface couples mostly to itself and the $d$ state can come close to $s$. Combined with strong on-site repulsion, which punishes $s$, phonons may then support $d$-wave pairing.
:::

**2.** What is the ground state of a corner junction between an s-wave and a d-wave superconductor?

:::answer
One arm wants a phase of 0 and the other π. A loop with enough inductance has a spontaneous current and flux $\pm\Phi_0/2$. A single junction around the corner has zero critical current at $B=0$ and a maximum at about half a flux quantum on each side.
:::

## Plan your project: symmetry from repulsion

On a square lattice take the band $\xi_k=-2t(\cos k_x+\cos k_y)+4t'\cos k_x\cos k_y-\mu$ and a repulsion peaked at $(\pi,\pi)$, $V(\mathbf q)=\frac{V_0}{1+2\xi_s^2(2+\cos q_x+\cos q_y)}$. Solve the linearised gap equation and find the leading solution and its symmetry. Then see what a simple attraction does.

**Plan before you code.** Eigenvalue problem $\Lambda\Delta_k=-\frac1N\sum_{k'}V(\mathbf k-\mathbf k')\frac{\tanh(\xi_{k'}/2T)}{2\xi_{k'}}\Delta_{k'}$. The kernel is a convolution, but for a 32 × 32 grid the full matrix is fine. Symmetrise it with the square root of the pair factor.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

N, T = 32, 0.05
k = 2 * np.pi * np.arange(N) / N - np.pi
KX, KY = np.meshgrid(k, k, indexing="ij")

def band(mu, tp=0.3):
    return -2 * (np.cos(KX) + np.cos(KY)) + 4 * tp * np.cos(KX) * np.cos(KY) - mu

def leading(V, xi, count=3):
    p = np.where(abs(xi) < 1e-6, 1 / (4 * T), np.tanh(xi / (2 * T)) / (2 * np.where(abs(xi) < 1e-6, 1, xi))).ravel()
    q = np.arange(N)
    I, J = [a.ravel() for a in np.meshgrid(q, q, indexing="ij")]
    M = -V[(I[:, None] - I[None]) % N, (J[:, None] - J[None]) % N] / N**2       # V on the grid of q = 0 ... 2pi
    S = np.sqrt(p)
    w, v = np.linalg.eigh(S[:, None] * M * S[None])
    return w[::-1][:count], [(v[:, -1 - i] / S).reshape(N, N) for i in range(count)]

forms = {"s": np.ones((N, N)), "extended s": np.cos(KX) + np.cos(KY), "d(x2-y2)": np.cos(KX) - np.cos(KY),
         "d(xy)": np.sin(KX) * np.sin(KY), "p": np.sin(KX) + 0.37 * np.sin(KY)}

def overlap(D, f, w):
    return abs(np.sum(w * D * f)) / np.sqrt(np.sum(w * D**2) * np.sum(w * f**2))

def name(D, xi):
    w = 1 / np.cosh(xi / (2 * T)) ** 2                                           # weight near the Fermi surface
    o = {n: overlap(D, f, w) for n, f in forms.items()}
    b = max(o, key=o.get)
    return f"{b} (overlap {o[b]:.2f})"

qx = 2 * np.pi * np.arange(N) / N
QX, QY = np.meshgrid(qx, qx, indexing="ij")
spin = lambda V0, L: V0 / (1 + 2 * L**2 * (2 + np.cos(QX) + np.cos(QY)))

xi = band(-1.0)
print(f"band filling: {np.mean(xi < 0):.2f} of the zone")
for label, V in [("repulsion at (pi,pi), length 2", spin(8.0, 2.0)), ("repulsion at (pi,pi), length 0.5", spin(8.0, 0.5)),
                 ("same + on-site repulsion", spin(8.0, 2.0) + 4.0), ("constant attraction", np.full((N, N), -1.0))]:
    w, D = leading(V, xi)
    print(f"{label:34s} leading eigenvalue {w[0]:6.3f}   {name(D[0], xi)}")
D = leading(spin(8.0, 2.0), xi)[1][0]
print("sign of the gap near (pi,0):", int(np.sign(D[0, N//2])), "  near (0,pi):", int(np.sign(D[N//2, 0])), "  on the diagonal:", f"{abs(D[8, 8])/abs(D).max():.1e}")
```

The program prints:

```text
band filling: 0.42 of the zone
repulsion at (pi,pi), length 2     leading eigenvalue  0.551   d(x2-y2) (overlap 0.99)
repulsion at (pi,pi), length 0.5   leading eigenvalue  0.961   d(x2-y2) (overlap 1.00)
same + on-site repulsion           leading eigenvalue  0.551   d(x2-y2) (overlap 0.99)
constant attraction                leading eigenvalue  0.913   s (overlap 1.00)
sign of the gap near (pi,0): 1   near (0,pi): -1   on the diagonal: 1.3e-16
```

**Line by line.**

- `spin` is the usual model for antiferromagnetic fluctuations: a peak at $(\pi,\pi)$ with a width of the inverse correlation length.
- The minus sign in `M` turns a repulsive $V$ into the right-hand side of the gap equation. A positive eigenvalue means a tendency to pair, and superconductivity sets in where it reaches 1.
- The winner is $d_{x^2-y^2}$, for long and short correlation lengths, although the interaction is positive everywhere. (The eigenvalue is larger for the short length only because the peak height is fixed, so a broader peak contains more interaction.)
- Adding a constant on-site repulsion leaves the $d$ solution untouched: a $d$-wave pair has no amplitude on the same site. An $s$ state would suffer.
- A constant attraction gives plain $s$-wave: the BCS case.
- The last line shows the opposite signs at $(\pi,0)$ and $(0,\pi)$ and the node on the diagonal.
:::

**Going further.** Use a Fermi surface of the iron type (pockets at Γ and at M) and find $s_\pm$.

## The research frontier

Large numerical studies agree by now that the doped Hubbard model with realistic hopping has $d$-wave superconductivity, close in energy to stripes. The strange metal, whose resistance seems to follow a universal time $\hbar/\kB T$, is as big a puzzle as the pairing. New families, nickelates above all, allow old ideas to be tested on fresh ground.

**Read next.** Module 30: what superconductors are used for.

## Ten books, one chapter

:::merge
all: Symmetry classifies the possible gaps, and phase-sensitive experiments decide among them.
annett 7:29.1,29.6 | gives the clearest introduction to symmetry and unconventional pairing.
tinkham 9:29.2,29.3 | discusses the cuprates, with the pairing question as it stood in the mid-1990s.
poole 16:29.2; 17:29.5,29.6; 18:29.5 | has data for all families, including a chapter on the penetration depth of iron compounds.
rose 14:29.2 | is an early short survey of the oxides.
ketterson 23:29.1; 51:29.6 | works out the Ginzburg–Landau theory of multi-component states.
combescot 3:29.1 | introduces other pairing symmetries and mechanisms.
fossheim 2:29.2; 13:29.2,29.6 | surveys the materials and includes contributed sections by specialists.
differ: The books stop at different years. For cuprates, iron compounds and nickelates, use recent reviews such as those below.
:::

**Further reading on this topic**

:::books
sigrist | Sections I to III | Symmetry classification
tsuei | All | The phase-sensitive experiments
keimer | All | The cuprate phase diagram
nickel | All | Nickelates up to spring 2026
sato | First half | Topological superconductors
:::
