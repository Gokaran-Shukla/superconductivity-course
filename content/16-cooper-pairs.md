---
title: "Attraction and Cooper Pairs"
part: Part V · Microscopic Theory
focus: ★★★ Core
time: 7 h
summary: How electrons that repel each other come to attract. The normal metal and Landau's quasiparticles; the lattice as a mediator; the effective interaction and its retardation; the isotope effect; Cooper's problem of two electrons above a filled Fermi sea; binding energy and size of a pair; why the sea is essential; and which pairs are possible. Project - Cooper's problem solved exactly on a grid, with and without the Fermi sea.
tag: Two electrons outside a full Fermi sea bind, however weak the attraction between them.
first: 1,2,4,5
---

Electrons repel each other. Yet in a superconductor they go in pairs. Two questions must be answered: where does an attraction come from, and why does even a very weak one have such a dramatic effect? The first answer is the lattice. The second is the Fermi sea.

:::start
plain: Two people on a soft mattress roll towards each other, although neither pulls the other. The mattress does it. In a metal the crystal lattice is the mattress, and the electrons are the sleepers. Because the lattice is slow, the first electron is already far away when the second one uses the dent it left.
can: explain how lattice vibrations produce an attraction
can: solve Cooper's two-electron problem
can: say what the Fermi sea has to do with it
words: Fermi sea, quasiparticle, phonon, electron–phonon interaction, retardation, isotope effect, Cooper pair, Debye energy, density of states
:::

## 16.1 The normal state is not simple, but it acts simply

In a metal the electrons fill all states up to the Fermi energy $E_F$, typically several electronvolts. Only those within about $\kB T$ of the surface can react to anything. Although electrons interact strongly, Landau showed that the low-energy excitations behave like independent particles, the **quasiparticles**: with the same charge and spin, a changed mass, and a finite lifetime that grows as $1/(E-E_F)^2$ near the surface. This is a **Fermi liquid**.

The key number for superconductivity is the density of states per spin at the Fermi level, $N(0)$. It enters the specific heat, $\gamma=\frac{2\pi^2}{3}\kB^2N(0)$, and it multiplies every interaction.

:::exercise Density of states from calorimetry
Write `dos(gamma_mol, atoms=1)` that turns the measured coefficient in mJ/(mol K²) into states per eV per atom, counting **both** spins: $\gamma=\frac{\pi^2}3\kB^2N_{\rm both}$. Use $N_A=6.02214076\times10^{23}$.

```python starter
import numpy as np
from sc import KB, E

def dos(gamma_mol, atoms=1):
    return 3 * gamma_mol * 1e-3 / (np.pi**2 * KB**2) * E
```

```python solution
import numpy as np
from sc import KB, E

def dos(gamma_mol, atoms=1):
    NA = 6.02214076e23
    per_joule = 3 * gamma_mol * 1e-3 / (np.pi**2 * KB**2 * NA * atoms)
    return per_joule * E
```

```python tests
check_close(dos(2.357), 1.0, "2.357 mJ/mol K^2 is one state per eV and atom", tol=1e-3)
check_close(dos(7.8), 3.31, "niobium: 3.3 (band theory without phonons: about 1.5)", tol=0.01)
check_close(dos(9.0, atoms=3), dos(3.0), "per atom in a compound")
```

**Line by line.**

- Divide by Avogadro's number to go from a mole to one atom, and multiply by $e$ to go from 1/J to 1/eV.
- For niobium the measured value is about twice what band theory gives. The factor is $1+\lambda$: electrons drag a cloud of phonons with them. The same $\lambda$ will set $\Tc$ (module 20).
:::

## 16.2 The lattice as go-between

An electron passes and attracts the positive ions near its path. They move, but slowly, being tens of thousands of times heavier. When their displacement is largest, after a time of about $1/\omega_D\approx10^{-13}$ s, the electron is already some 100 nm away. It leaves a trail of positive charge that attracts a second electron.

Because the attraction is **delayed**, the two electrons needn't be close to each other at the same time. So they avoid most of their Coulomb repulsion, which acts at once and is screened over an atomic distance. This is the trick: *space* and *time* both keep the partners apart.

In formulas, the exchange of a phonon with frequency $\omega_q$ between electrons gives

$$V(\mathbf q,\omega)=\frac{4\pi e^2}{q^2+k_s^2}\left[1+\frac{\omega_q^2}{\omega^2-\omega_q^2}\right]\quad\text{(Gaussian units, simple metal).}$$

For energy transfers $\hbar\omega$ below $\hbar\omega_q$ the second term is negative and larger in size than 1: net attraction. Above, it is repulsion. BCS replaced this function by a constant $-V$ for all electrons within $\hbar\omega_D$ of the Fermi energy, and zero otherwise.

:::quiz single
Why doesn't the Coulomb repulsion simply win?
- [ ] It's zero in a metal
- [ ] The phonon force is stronger at every distance and time
- [x] The phonon force acts later, when the first electron has gone, while the screened Coulomb force needs both at the same place at the same time
- [ ] Paired electrons have no charge
> This is retardation. It reduces the effective repulsion $\mu$ to the small $\mu^*\approx0.1$ (module 20).
:::

## 16.3 The isotope effect

If lattice vibrations are responsible, the mass of the ions must matter. In 1950 two groups found that different isotopes of mercury have different $\Tc$:

$$\Tc\propto M^{-\alpha},\qquad\alpha\approx\tfrac12 ,$$

as expected if $\Tc\propto\omega_D\propto M^{-1/2}$. Fröhlich had proposed the phonon idea independently in the same year. Not all metals show $\frac12$: the Coulomb term lowers it, and in ruthenium and some others it's close to zero. So a small $\alpha$ doesn't exclude phonons, and a large one supports them.

## 16.4 Cooper's problem

In 1956 Leon Cooper asked: take a full, inert Fermi sea and add just **two** electrons that attract each other. Do they bind? In empty space a weak attraction in three dimensions doesn't bind anything. Here the answer is different.

Let the pair have total momentum zero and opposite spins, $\psi=\sum_{k>k_F}g_k\,\ee^{i\mathbf k\cdot(\mathbf r_1-\mathbf r_2)}$. The Schrödinger equation with the constant attraction $-V$ in the shell $0<\xi_k<\hbar\omega_D$ becomes

$$\frac1V=\sum_{k>k_F}\frac1{2\xi_k-E}=N(0)\int_0^{\hbar\omega_D}\frac{\mathrm d\xi}{2\xi-E},$$

with $E$ the energy measured from $2E_F$. The integral gives

$$\boxed{\;E=-\frac{2\hbar\omega_D}{\ee^{2/N(0)V}-1}\approx-2\hbar\omega_D\,\ee^{-2/N(0)V}\;}$$

Always negative: a bound state for **any** $V>0$.

:::widget cooper
:::

The reason is the density of states. At the edge of the sea the pair finds a finite number of states $N(0)$ at once, as in two dimensions. In empty 3D space the density of states starts from zero as $\sqrt E$, and a weak force doesn't suffice. So the *other* electrons, by blocking states, make the binding possible.

The function $\ee^{-2/N(0)V}$ can't be expanded in powers of $V$. No perturbation theory starting from the normal metal could ever find it, and that's why the problem resisted for so long.

:::exercise Solve Cooper's equation
For `n` equally spaced levels $\xi_i=(i+\frac12)\,\omega/n$ in the shell the condition is $1=\frac{g}{n}\sum_i\frac{\omega}{2\xi_i-E}$ with $g=N(0)V$. Write `bind(g, w, n)` that returns the binding energy $-E$ by bisection.

```python starter
import numpy as np

def bind(g, w=1.0, n=20000):
    return 2 * w * np.exp(-1 / g)
```

```python solution
import numpy as np

def bind(g, w=1.0, n=20000):
    xi = (np.arange(n) + 0.5) * w / n
    lo, hi = 0.0, 100 * w
    for _ in range(80):
        mid = (lo + hi) / 2
        if g / n * np.sum(w / (2 * xi + mid)) > 1:
            lo = mid                      # the sum is too big: the binding energy must be larger
        else:
            hi = mid
    return (lo + hi) / 2
```

```python tests
import numpy as np
for g in (0.3, 0.5, 1.0):
    check_close(bind(g), 2 / (np.exp(2 / g) - 1), f"g = {g}: agrees with the formula", tol=2e-6)
check_close(bind(0.4, 30.0) / bind(0.4, 1.0), 30, "it scales with the width of the shell", tol=1e-3)
```

**Line by line.**

- The sum falls when the binding energy grows, so bisection works.
- With finitely many levels a small $g$ still gives a lower energy, but the exponential law needs a dense spectrum. Tiny metal grains, where the level spacing exceeds the gap, lose superconductivity ("Anderson's criterion").
- The starter has $\ee^{-1/g}$, which will be right for the full BCS gap but not for Cooper's two electrons.
:::

:::quiz single
Which feature of the Fermi sea makes Cooper's bound state possible for any attraction?
- [ ] The sea screens the Coulomb force completely
- [x] The pair finds a finite density of states at its lowest allowed energy
- [ ] The sea is at rest
- [ ] The sea attracts the pair
> In empty 3D space the density of states starts at zero, and weak attraction doesn't bind.
:::

## 16.5 What a pair is like

- **Momentum.** The largest number of partner states is available for total momentum zero: $(\mathbf k\up,-\mathbf k\dn)$. A pair with momentum $q$ loses binding energy as $v_Fq/2$.
- **Spin and shape.** Two electrons must have an antisymmetric wave function. A spatially even state ($s$, $d$) goes with spin **singlet**, an odd state ($p$, $f$) with **triplet**. A constant attraction favours $s$.
- **Size.** $\hbar v_F$ divided by the binding energy: hundreds of nanometres in simple metals. Within the volume of one pair are the centres of about a million others.

So a Cooper pair isn't a small molecule. The picture of a gas of pairs that condense like helium atoms is wrong for aluminium. All pairs overlap and must be described together, which is the work of module 17. In materials with very short $\xi$, and in cold atoms, one gets closer to the molecular picture (module 27).

:::quiz multi
Which statements about Cooper pairs in aluminium are true?
- [x] Partners have opposite momenta and spins
- [x] The pair is much larger than the distance between electrons
- [ ] Pairs form first at high temperature and condense at $\Tc$
- [x] The binding depends on the presence of the other electrons
> In conventional superconductors pairs form and condense at the same temperature. Preformed pairs above $\Tc$ are discussed for underdoped cuprates and are real in strongly coupled Fermi gases.
:::

## 16.6 Other glues

Any boson that electrons exchange may bind them, if the interaction is attractive in *some* channel. Spin fluctuations repel at all momenta but most strongly at one wave vector $\mathbf Q$. If the gap has opposite signs at points connected by $\mathbf Q$, repulsion works as attraction. This leads to $d$-wave pairs in the cuprates and to $s_\pm$ in iron-based compounds (module 29). Even pure repulsion always gives an attraction in some high-angular-momentum channel at very low temperature (Kohn and Luttinger, 1965).

:::exercise Repulsion that binds
A model has two Fermi pockets. The interaction between electrons in the same pocket is `U` and between pockets `J`, both positive (repulsive). The pairing strengths are the eigenvalues of $-\begin{pmatrix}U&J\\J&U\end{pmatrix}$, and a positive one means pairing. Write `channel(U, J)` returning `(g, kind)` with the largest eigenvalue and `"same sign"`, `"opposite sign"` or `"none"`.

```python starter
import numpy as np

def channel(U, J):
    w, v = np.linalg.eigh(np.array([[U, J], [J, U]]))
    return w[-1], "same sign"
```

```python solution
import numpy as np

def channel(U, J):
    w, v = np.linalg.eigh(-np.array([[U, J], [J, U]], float))
    g, vec = w[-1], v[:, -1]
    if g <= 0:
        return g, "none"
    return g, "same sign" if vec[0] * vec[1] > 0 else "opposite sign"
```

```python tests
g, k = channel(1.0, 1.5); check_close(g, 0.5, "strong repulsion between the pockets"); check(k == "opposite sign", "gives a sign-changing gap")
check(channel(1.0, 0.5)[1] == "none", "weak repulsion between pockets: no pairing")
g, k = channel(0.2, -1.0); check(k == "same sign" and abs(g - 0.8) < 1e-12, "attraction between pockets: ordinary s-wave")
```

**Line by line.**

- The eigenvectors are $(1,1)$ with $-(U+J)$ and $(1,-1)$ with $J-U$.
- For $J>U$ the state with opposite signs is bound. This is the simplest version of the $s_\pm$ idea for iron-based superconductors.
:::

## This module on one page

- Slow ions make a delayed attraction that avoids the fast Coulomb repulsion.
- $\Tc\propto M^{-1/2}$ in simple cases.
- Two electrons above a full sea bind with $2\hbar\omega_D\ee^{-2/N(0)V}$, for any attraction.
- Pairs are $(\mathbf k\up,-\mathbf k\dn)$, large and overlapping.
- Repulsion can pair electrons if the gap changes sign.

| Common mistake | Better |
|---|---|
| "The two electrons sit next to each other" | They are hundreds of nanometres apart and keep changing partners |
| "Zero isotope effect rules out phonons" | Coulomb effects and anharmonic motion can hide it |

## Challenge questions

**1.** Why does the exponent in Cooper's result contain $2/N(0)V$ and the BCS gap $1/N(0)V$?

:::answer
Cooper's pair uses only states above the sea, a one-sided shell. In BCS theory electrons and holes both take part, on both sides of the Fermi level, so twice as many states are available. The binding of all pairs together is much stronger than that of one.
:::

**2.** What happens to Cooper's pair if it moves with momentum $q$?

:::answer
States $\mathbf k+\mathbf q/2$ and $-\mathbf k+\mathbf q/2$ must both lie outside the sea. That removes states near the surface, and the binding energy falls as $|E_q|\approx|E_0|-\hbar v_Fq/2$. It vanishes for $q\sim|E_0|/\hbar v_F$, about the inverse pair size: another way to see the depairing velocity.
:::

## Plan your project: with and without the sea

Show numerically that the Fermi sea makes the difference. Solve the two-body problem with a separable attraction in three dimensions (a) in empty space, with density of states $\propto\sqrt\epsilon$, and (b) above a filled sea. Find the critical attraction in (a) and test the exponential law in (b).

**Plan before you code.** Bound state: $1=V\int\frac{N(\epsilon)\,\mathrm d\epsilon}{2\epsilon+|E|}$ over the range of the interaction. In (a) the integral stays finite for $|E|\to0$, in (b) it diverges as a logarithm.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

def binding(integral, V):
    """Solve V * integral(E) = 1 for the binding energy E; 0 if there is no bound state."""
    if V * integral(1e-14) < 1:
        return 0.0
    lo, hi = 1e-14, 1e3
    for _ in range(200):
        mid = np.sqrt(lo * hi)                       # bisection on a logarithmic scale
        lo, hi = (mid, hi) if V * integral(mid) > 1 else (lo, mid)
    return mid

# units: width of the shell = 1, density of states normalised to 1 at the top of the shell
x = np.linspace(0, 1, 200001)
def vacuum(E):                                       # N = sqrt(e); substitute e = x^2
    y = 2 * x**2 / (2 * x**2 + E)
    return np.sum((y[1:] + y[:-1]) / 2) * x[1]
def sea(E):                                          # N = 1: exact integral
    return 0.5 * np.log((2 + E) / E)

print("   V    empty space      above the Fermi sea    2/(exp(2/V)-1)")
for V in (0.2, 0.4, 0.8, 0.99, 1.01, 1.2, 2.0):
    print(f"{V:5.2f}  {binding(vacuum, V):11.3e}  {binding(sea, V):18.3e}  {2/np.expm1(2/V):18.3e}")

V = np.array([0.1, 0.15, 0.2, 0.3])
E = np.array([binding(sea, v) for v in V])
slope = np.polyfit(1 / V, np.log(E), 1)[0]
print("slope of ln(E) against 1/V:", round(slope, 3))
```

The program prints:

```text
   V    empty space      above the Fermi sea    2/(exp(2/V)-1)
 0.20    0.000e+00           9.080e-05           9.080e-05
 0.40    0.000e+00           1.357e-02           1.357e-02
 0.80    0.000e+00           1.789e-01           1.789e-01
 0.99    0.000e+00           3.058e-01           3.058e-01
 1.01    8.010e-05           3.203e-01           3.203e-01
 1.20    2.617e-02           4.657e-01           4.657e-01
 2.00    3.680e-01           1.164e+00           1.164e+00
slope of ln(E) against 1/V: -2.0
```

**Line by line.**

- In empty space there is a threshold: with these units $V=1$. Below it no bound state exists.
- Above the sea the energy is tiny for weak coupling but never zero. For $V=0.2$ it is already $10^{-4}$ of the shell width, and at $V=0.1$ about $4\times10^{-9}$.
- The slope of $-2$ is the exponent in Cooper's formula.
- Bisection on a logarithmic scale is needed, since the answers span many powers of ten.
:::

**Going further.** Give the pair a finite momentum by cutting the shell, and find where the binding is lost.

## The research frontier

In 2016 a group at the Weizmann Institute used two carbon nanotubes, one as the system and one as the polarisable partner, to show that electrons can attract each other through purely repulsive forces. This is the "excitonic" mechanism that W. Little had proposed in 1964. In twisted graphene the size of the pairs can be tuned with a gate from many times the electron distance down to about the same, the crossover discussed in module 27.

**Read next.** Module 17: all the pairs at once.

## Ten books, one chapter

:::merge
all: A Fermi sea plus any attraction is unstable against pairs. Phonons supply the attraction in ordinary metals.
tinkham 3:16.2,16.4,16.5 | opens the chapter on BCS theory with Cooper's problem and a short discussion of the attraction.
schrieffer 2:16.4,16.5; 4:16.2,16.3; 6:16.1 | derives the electron–phonon system from the start.
degennes 4:16.2,16.4 | treats the instability and the origin of the attraction in a few pages.
annett 6:16.2,16.4 | is the best first reading on the topic.
combescot 1:16.2; 2:16.2,16.4 | solves the problem in detail, including the effective interaction.
ketterson 24:16.1; 25:16.4; 31:16.2,16.6 | has separate chapters on Fermi liquids, Cooper's problem and mechanisms.
fossheim 3:16.1,16.2 | explains Fermi liquids and attractive interactions carefully.
mangin 8:16.2,16.4,16.5 | keeps to the results that an experimenter needs.
rose 9:16.2,16.3,16.5 | explains pairs and phonons without quantum field theory.
poole 1:16.1; 7:16.4 | collects the facts on normal metals first.
differ: Whether N(0) counts one spin or both. Here, and in BCS, one. A factor of 2 in the exponent hides in this choice.
:::

**Further reading on this topic**

:::books
annett | Chapter 6, first sections | Cooper's problem step by step
schrieffer | Chapters 2 and 4 | The physics behind the attraction
:::
